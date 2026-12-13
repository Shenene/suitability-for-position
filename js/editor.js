"use strict";

// Editor elements
const sectionsContainer = document.querySelector("#sections-container");
const addSectionButton = document.querySelector("#add-section-button");

// Store reusable copies of the original HTML structure
const sectionTemplate = sectionsContainer.querySelector(".section-editor").cloneNode(true);

const criterionTemplate = sectionTemplate.querySelector(".criterion-editor").cloneNode(true);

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

  section.querySelector('input[name$="[heading]"]').focus();
}

// Add a new criterion to a section
function addCriterion(section) {
  const criteriaContainer = section.querySelector(".criteria-container");
  const criterion = createBlankCopy(criterionTemplate);

  criteriaContainer.appendChild(criterion);

  updateIndexes();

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

  nextItem?.querySelector("input, textarea")?.focus();
}

// Event listeners
addSectionButton.addEventListener("click", addSection);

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

updateIndexes();
