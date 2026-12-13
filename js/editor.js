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

// Update section and criterion numbering
function updateIndexes() {
  const sections = sectionsContainer.querySelectorAll(".section-editor");

  sections.forEach((section, sectionIndex) => {
    section.querySelector("legend").textContent = `Section ${sectionIndex + 1}`;

    const heading = section.querySelector('input[name$="[heading]"]');

    updateField(heading, `section-${sectionIndex}-heading`, `sections[${sectionIndex}][heading]`);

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

// Event listeners
addSectionButton.addEventListener("click", addSection);

sectionsContainer.addEventListener("click", (event) => {
  const button = event.target.closest(".add-criterion-button");

  if (button) {
    const section = button.closest(".section-editor");

    addCriterion(section);
  }
});

// Initialise the editor
addSectionButton.disabled = false;

updateIndexes();
