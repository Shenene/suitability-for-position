<!DOCTYPE html>
<html lang="en-NZ">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex, nofollow">

    <title>Document Editor | Suitability for Position</title>

    <link href="css/shared.css" rel="stylesheet">
    <link href="css/editor.css" rel="stylesheet">

    <script src="js/editor.js" defer></script>
</head>

<body>

    <!-- Editor Header -->
    <header class="editor-header">
        <div class="container">

            <p class="eyebrow">Document Editor</p>

            <h1>Suitability for Position</h1>

            <p>Create and customise your suitability document.</p>

        </div>
    </header>

    <!-- Main Editor Content -->
    <main class="editor-content">
        <div class="container">

            <form id="document-form" action="generate.php" method="POST">

                <!-- Document Details -->
                <section class="editor-section"
                         aria-labelledby="document-details-heading">

                    <h2 id="document-details-heading">
                        Document Details
                    </h2>

                    <div class="form-grid">

                        <div class="form-group">
                            <label for="company-name">Company name</label>

                            <input type="text"
                                   id="company-name"
                                   name="companyName"
                                   required>
                        </div>

                        <div class="form-group">
                            <label for="position-title">Position title</label>

                            <input type="text"
                                   id="position-title"
                                   name="positionTitle"
                                   required>
                        </div>

                        <div class="form-group">
                            <label for="candidate-name">Your name</label>

                            <input type="text"
                                   id="candidate-name"
                                   name="candidateName"
                                   required>
                        </div>

                        <div class="form-group">
                            <label for="document-date">Date</label>

                            <input type="date"
                                   id="document-date"
                                   name="date"
                                   required>
                        </div>

                        <div class="form-group">
                            <label for="resume-url">Resume URL</label>

                            <input type="url"
                                   id="resume-url"
                                   name="resumeUrl"
                                   placeholder="https://">
                        </div>

                        <div class="form-group">
                            <label for="github-url">GitHub URL</label>

                            <input type="url"
                                   id="github-url"
                                   name="githubUrl"
                                   placeholder="https://github.com/">
                        </div>

                    </div>

                </section>

                <!-- Position Criteria and Suitability -->
                <section class="editor-section"
                         aria-labelledby="criteria-heading">

                    <h2 id="criteria-heading">
                        Position Criteria &amp; Suitability
                    </h2>

                    <div id="sections-container">

                        <!-- Section -->
                        <fieldset class="section-editor">

                            <legend>Section 1</legend>

                            <div class="section-actions">

                                <button type="button"
                                    data-action="move-up" 
                                    disabled>
                                    Move up
                                </button>

                                <button type="button"
                                    data-action="move-down" 
                                    disabled>
                                    Move down
                                </button>

                                <button type="button"
                                    data-action="remove" 
                                    disabled>
                                    Remove section
                                </button>

                            </div>

                            <div class="form-group">

                                <label for="section-0-heading">
                                    Section heading
                                </label>

                                <input type="text"
                                       id="section-0-heading"
                                       name="sections[0][heading]"
                                       placeholder="Enter section heading"
                                       required>

                            </div>

                            <div class="criteria-container">

                                <!-- Criterion -->
                                <fieldset class="criterion-editor">

                                    <legend>Criterion 1</legend>

                                    <div class="criterion-actions">

                                        <button type="button" 
                                            data-action="move-up"
                                            disabled>
                                            Move up
                                        </button>

                                        <button type="button"
                                            data-action="move-down"
                                            disabled>
                                            Move down
                                        </button>

                                        <button type="button"
                                            data-action="remove"
                                            disabled>
                                            Remove criterion
                                        </button>

                                    </div>

                                    <div class="form-group">

                                        <label for="section-0-criterion-0-requirement">
                                            Position criteria
                                        </label>

                                        <textarea
                                            id="section-0-criterion-0-requirement"
                                            name="sections[0][criteria][0][requirement]"
                                            rows="4"
                                            placeholder="Enter the employer's requirement"
                                            required></textarea>

                                    </div>

                                    <div class="form-group">

                                        <label for="section-0-criterion-0-suitability">
                                            My suitability
                                        </label>

                                        <textarea
                                            id="section-0-criterion-0-suitability"
                                            name="sections[0][criteria][0][suitability]"
                                            rows="6"
                                            aria-describedby="suitability-help-0-0"
                                            placeholder="Enter your supporting evidence"
                                            required></textarea>

                                        <small id="suitability-help-0-0"
                                               class="form-help">
                                            Enter one bullet point per line.
                                        </small>

                                    </div>

                                </fieldset>

                            </div>

                            <button type="button"
                                    class="add-criterion-button"
                                    disabled>
                                + Add criterion
                            </button>

                        </fieldset>

                    </div>

                    <button type="button"
                            id="add-section-button"
                            disabled>
                        + Add section
                    </button>

                </section>

                <!-- Document Actions -->
                <div class="editor-actions">

                    <button type="button"
                            id="load-document-button"
                            disabled>
                        Load
                    </button>

                    <button type="button"
                            id="save-document-button"
                            disabled>
                        Save
                    </button>

                    <button type="submit"
                            name="action"
                            value="preview"
                           formtarget="_blank">
                        Preview
                    </button>

                    <button type="submit"
                            name="action"
                            value="export"
                            formtarget="_blank">
                        Generate document
                    </button>

                </div>

            </form>

        </div>
    </main>

    <!-- Editor Footer -->
    <footer class="editor-footer">
        <div class="container">
            <p>Suitability for Position</p>
        </div>
    </footer>

</body>
</html>
