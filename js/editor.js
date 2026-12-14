"use strict";

// Editor elements
const documentForm = document.querySelector("#document-form");
const sectionsContainer = document.querySelector("#sections-container");
const addSectionButton = document.querySelector("#add-section-button");
const saveDocumentButton = document.querySelector("#save-document-button");
const loadDocumentButton = document.querySelector("#load-document-button");

const draftStorageKey = "suitability-for-position-draft";

const documentFields = ["companyName", "positionTitle", "candidateName", "date", "resumeUrl", "githubUrl"];

// Store reusable copies of the original HTML structure
const sectionTemplate = sectionsContainer.querySelector(".section-editor").cloneNode(true);

const criterionTemplate = sectionTemplate.querySelector(".criterion-editor").cloneNode(true);

// Create a file input for loading JSON documents
const fileInput = document.createElement("input");

fileInput.type = "file";
fileInput.accept = ".json,application/json";
fileInput.hidden = true;

document.body.appendChild(fileInput);

// Create an autosave status message
const draftStatus = document.createElement("p");

draftStatus.className = "form-help";
draftStatus.setAttribute("role", "status");
draftStatus.textContent = "Autosave ready. Use Save for a JSON backup.";

documentForm.appendChild(draftStatus);

// Create an empty copy of a template
function createBlankCopy(template) {
  const copy = template.cloneNode(true);

  copy.querySelectorAll("input, textarea").forEach((field) => {
    field.value = "";
  });

  return copy;
}

// Update a field's name, ID and associated label
function updateField(field, id, name) {
  field.id = id;
  field.name = name;

  const label = field.closest(".form-group").querySelector("label");

  label.htmlFor = id;
}

// Update Move and Remove button states
function updateActionButtons(actions, index, total) {
  actions.querySelector('[data-action="move-up"]').disabled = index === 0;

  actions.querySelector('[data-action="move-down"]').disabled = index === total - 1;

  actions.querySelector('[data-action="remove"]').disabled = total === 1;
}

// Update section and criterion numbering
function updateIndexes() {
  const sections = sectionsContainer.querySelectorAll(".section-editor");

  sections.forEach((section, sectionIndex) => {
    section.querySelector("legend").textContent = `Section ${sectionIndex + 1}`;

    const heading = section.querySelector('input[name$="[heading]"]');

    updateField(heading, `section-${sectionIndex}-heading`, `sections[${sectionIndex}][heading]`);

    updateActionButtons(section.querySelector(".section-actions"), sectionIndex, sections.length);

    const criteria = section.querySelectorAll(".criterion-editor");

    criteria.forEach((criterion, criterionIndex) => {
      criterion.querySelector("legend").textContent = `Criterion ${criterionIndex + 1}`;

      const idPrefix = `section-${sectionIndex}-criterion-${criterionIndex}`;

      const namePrefix = `sections[${sectionIndex}][criteria][${criterionIndex}]`;

      const requirement = criterion.querySelector('textarea[name$="[requirement]"]');

      const suitability = criterion.querySelector('textarea[name$="[suitability]"]');

      updateField(requirement, `${idPrefix}-requirement`, `${namePrefix}[requirement]`);

      updateField(suitability, `${idPrefix}-suitability`, `${namePrefix}[suitability]`);

      // Maintain the accessibility association
      const help = criterion.querySelector(".form-help");

      help.id = `suitability-help-${sectionIndex}-${criterionIndex}`;

      suitability.setAttribute("aria-describedby", help.id);

      updateActionButtons(criterion.querySelector(".criterion-actions"), criterionIndex, criteria.length);
    });

    section.querySelector(".add-criterion-button").disabled = false;
  });
}

// Add a new section
function addSection() {
  const section = createBlankCopy(sectionTemplate);

  sectionsContainer.appendChild(section);

  updateIndexes();
  saveDraft();

  section.querySelector('input[name$="[heading]"]').focus();
}

// Add a new criterion to a section
function addCriterion(section) {
  const criteriaContainer = section.querySelector(".criteria-container");
  const criterion = createBlankCopy(criterionTemplate);

  criteriaContainer.appendChild(criterion);

  updateIndexes();
  saveDraft();

  criterion.querySelector('textarea[name$="[requirement]"]').focus();
}

// Move a section or criterion
function moveItem(item, action) {
  if (action === "move-up" && item.previousElementSibling) {
    item.previousElementSibling.before(item);
  } else if (action === "move-down" && item.nextElementSibling) {
    item.nextElementSibling.after(item);
  }

  updateIndexes();
  saveDraft();
}

// Remove a section or criterion
function removeItem(item) {
  const parent = item.parentElement;

  if (parent.children.length <= 1) {
    return;
  }

  const hasContent = Array.from(item.querySelectorAll("input, textarea")).some((field) => field.value.trim() !== "");

  const itemType = item.classList.contains("section-editor") ? "section" : "criterion";

  if (hasContent) {
    const confirmed = window.confirm(`Remove this ${itemType} and its entered information?`);

    if (!confirmed) {
      return;
    }
  }

  const nextItem = item.nextElementSibling || item.previousElementSibling;

  item.remove();

  updateIndexes();
  saveDraft();

  nextItem?.querySelector("input, textarea")?.focus();
}

// Collect the current document information
function getDocumentData() {
  const data = {};

  documentFields.forEach((key) => {
    data[key] = documentForm.elements.namedItem(key).value;
  });

  const sections = sectionsContainer.querySelectorAll(".section-editor");

  data.sections = Array.from(sections).map((section) => {
    const heading = section.querySelector('input[name$="[heading]"]');

    const criteria = section.querySelectorAll(".criterion-editor");

    return {
      heading: heading.value,

      criteria: Array.from(criteria).map((criterion) => {
        const requirement = criterion.querySelector('textarea[name$="[requirement]"]');

        const suitability = criterion.querySelector('textarea[name$="[suitability]"]');

        return {
          requirement: requirement.value,
          suitability: suitability.value.split(/\r\n|\r|\n/),
        };
      }),
    };
  });

  return data;
}

// Save the document as a JSON file
function saveDocument() {
  const data = getDocumentData();

  const json = JSON.stringify(data, null, 4);

  const blob = new Blob([json], {
    type: "application/json",
  });

  const companyName = data.companyName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const filename = `${companyName || "untitled"}-suitability.json`;

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;

  document.body.appendChild(link);

  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Validate the structure of a saved document
function isValidDocument(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return false;
  }

  const validDetails = documentFields.every((key) => typeof data[key] === "string");

  if (!validDetails) {
    return false;
  }

  if (!Array.isArray(data.sections) || data.sections.length === 0) {
    return false;
  }

  return data.sections.every((section) => section && typeof section.heading === "string" && Array.isArray(section.criteria) && section.criteria.length > 0 && section.criteria.every((criterion) => criterion && typeof criterion.requirement === "string" && Array.isArray(criterion.suitability) && criterion.suitability.every((line) => typeof line === "string")));
}

// Populate the editor using saved document information
function populateDocument(data) {
  const fragment = document.createDocumentFragment();

  data.sections.forEach((sectionData) => {
    const section = createBlankCopy(sectionTemplate);

    section.querySelector('input[name$="[heading]"]').value = sectionData.heading;

    const criteriaContainer = section.querySelector(".criteria-container");

    criteriaContainer.replaceChildren();

    sectionData.criteria.forEach((criterionData) => {
      const criterion = createBlankCopy(criterionTemplate);

      criterion.querySelector('textarea[name$="[requirement]"]').value = criterionData.requirement;

      criterion.querySelector('textarea[name$="[suitability]"]').value = criterionData.suitability.join("\n");

      criteriaContainer.appendChild(criterion);
    });

    fragment.appendChild(section);
  });

  documentFields.forEach((key) => {
    documentForm.elements.namedItem(key).value = data[key];
  });

  sectionsContainer.replaceChildren(fragment);

  updateIndexes();

  documentForm.elements.namedItem("companyName").focus();
}

// Load a saved JSON document
async function loadDocument(file) {
  try {
    const text = await file.text();
    const data = JSON.parse(text);

    if (!isValidDocument(data)) {
      window.alert("This file is not a valid suitability document.");
      return;
    }

    const hasContent = Array.from(documentForm.querySelectorAll("input, textarea")).some((field) => field.value.trim() !== "");

    if (hasContent) {
      const confirmed = window.confirm("Loading this document will replace the current information. Continue?");

      if (!confirmed) {
        return;
      }
    }

    populateDocument(data);
    saveDraft();
  } catch (error) {
    window.alert("Unable to load the document. Please select a valid JSON file.");
  }
}

// Automatically save the current draft
function saveDraft() {
  try {
    const data = getDocumentData();

    localStorage.setItem(draftStorageKey, JSON.stringify(data));

    const message = "Draft autosaved in this browser. Use Save for a JSON backup.";

    if (draftStatus.textContent !== message) {
      draftStatus.textContent = message;
    }
  } catch (error) {
    draftStatus.textContent = "Autosave unavailable. Use Save to keep a copy of your document.";
  }
}

// Restore the previous draft
function restoreDraft() {
  try {
    const savedDraft = localStorage.getItem(draftStorageKey);

    if (!savedDraft) {
      return;
    }

    const data = JSON.parse(savedDraft);

    if (!isValidDocument(data)) {
      draftStatus.textContent = "Previous draft could not be restored. Use Load to open a saved document.";

      return;
    }

    const confirmed = window.confirm("Restore your previous draft? Select Cancel to discard it and start a new document.");

    if (confirmed) {
      populateDocument(data);

      draftStatus.textContent = "Previous draft restored. Use Save for a JSON backup.";
    } else {
      localStorage.removeItem(draftStorageKey);

      draftStatus.textContent = "New document started. Autosave ready.";
    }
  } catch (error) {
    draftStatus.textContent = "Unable to restore the previous draft. Use Load to open a saved document.";
  }
}

// Event listeners
addSectionButton.addEventListener("click", addSection);

saveDocumentButton.addEventListener("click", saveDocument);

documentForm.addEventListener("input", saveDraft);

loadDocumentButton.addEventListener("click", () => {
  fileInput.value = "";
  fileInput.click();
});

fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];

  if (file) {
    loadDocument(file);
  }
});

sectionsContainer.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button || button.disabled) {
    return;
  }

  if (button.classList.contains("add-criterion-button")) {
    const section = button.closest(".section-editor");

    addCriterion(section);

    return;
  }

  const action = button.dataset.action;

  const item = button.closest(".criterion-editor, .section-editor");

  if (!action || !item) {
    return;
  }

  if (action === "remove") {
    removeItem(item);
  } else if (action === "move-up" || action === "move-down") {
    moveItem(item, action);

    if (!button.disabled) {
      button.focus();
    } else {
      item.querySelector("input, textarea")?.focus();
    }
  }
});

// Initialise the editor
addSectionButton.disabled = false;
saveDocumentButton.disabled = false;
loadDocumentButton.disabled = false;

updateIndexes();
restoreDraft();
