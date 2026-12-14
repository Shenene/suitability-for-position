# Suitability for Position

A reusable PHP and JavaScript web application for creating professional, tailored job suitability documents that compare a candidate's skills, qualifications and experience against an employer's position requirements and company values.

## Project Overview

This project was developed to explore PHP through a practical, real-world application while combining my existing software development and UX design skills.

The application streamlines the creation of personalised suitability documents through a dynamic editor, reusable document template and multiple export options.

## Key Features

- Dynamic document editor
- Add, remove and reorder sections and position criteria
- Automatic draft saving and restoration
- JSON import and export
- Document preview
- Standalone HTML export
- Print-ready A4 layout and PDF support through browser printing
- Responsive document layout
- Configurable résumé and GitHub links
- Automatic candidate initials

## Technologies Used

- PHP
- JavaScript
- HTML5
- CSS3
- JSON
- Browser Local Storage
- Git and GitHub

## Application Architecture

| File             | Responsibility                                   |
| ---------------- | ------------------------------------------------ |
| index.php        | Document editor interface                        |
| generate.php     | Server-side processing and document generation   |
| template.php     | Reusable document template                       |
| js/editor.js     | Dynamic editing, storage and document management |
| css/shared.css   | Shared styling                                   |
| css/editor.css   | Editor layout and styling                        |
| css/document.css | Document layout and print styling                |

## Development Practices

- Separation of concerns
- Reusable functions and templates
- Server-side input validation
- HTML output escaping
- URL validation
- Responsive and user-centred design
- Feature branches, pull requests and incremental development

## Running Locally

PHP must be installed on your machine.

From the project root directory, run:

```bash
php -S localhost:8000
```

Open http://localhost:8000 in your browser.

## Privacy

Individual suitability documents and personal information are maintained separately from the application source code.

Exported HTML documents can be hosted independently without requiring a PHP server.

## Author

Shenene Carstens

## Copyright

Copyright © 2026 Shenene Carstens.

All rights reserved. See the LICENSE file for details.
