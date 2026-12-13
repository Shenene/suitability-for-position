<?php

// Sample document data
$document ??= [
    'companyName' => 'Example Company',
    'positionTitle' => 'Example Position',
    'candidateName' => 'Your Name',
    'date' => '2026-12-15',
    'githubUrl' => 'https://github.com/',
    'sections' => [
        [
            'heading' => 'Role Responsibilities',
            'criteria' => [
                [
                    'requirement' => 'Experience developing and delivering software solutions.',
                    'suitability' => [
                        'Relevant software development qualifications and training.',
                        'Practical experience designing, developing and testing applications.'
                    ]
                ],
                [
                    'requirement' => 'Ability to work collaboratively within Agile project teams.',
                    'suitability' => [
                        'Knowledge of Agile methodologies and sprint-based working.',
                        'Experience communicating progress, identifying blockers and discussing upcoming priorities.',
                        'Experience applying an iterative approach to design and development.',
                        'Experience using project management tools to organise tasks and track progress.'
                    ]
                 ]
            ]
        ], 
        [
                    'heading' => 'Technical Skills & Experience',
                    'criteria' => [
                [
                    'requirement' => 'Experience building and consuming APIs.',
                    'suitability' => [
                        'Experience designing and implementing application programming interfaces.',
                        'Experience integrating frontend applications with backend services.',
                        'Knowledge of API testing, request handling and authentication.'
                    ]
                ]

            ]
        ]        
    ]
];

// Format the document date
$formattedDate = (new DateTimeImmutable($document['date']))->format('F Y');

// Escape content before displaying it in HTML
function escapeHtml(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

?>

<!DOCTYPE html>
<html lang="en-NZ">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex, nofollow">

    <title>Suitability for Position | <?= escapeHtml($document['candidateName']) ?></title>

    <link href="css/shared.css" rel="stylesheet">
    <link href="css/document.css" rel="stylesheet">
</head>

<body>

    <!-- Document Header -->
    <header class="document-header">
        <div class="container">

            <div class="header-top">
                <span class="candidate-initials">YN.</span>
                <time datetime="<?= escapeHtml($document['date']) ?>">
                    <?= escapeHtml($formattedDate) ?>
                </time>
            </div>

            <div class="header-content">
                <p class="company-name">Prepared for <?= escapeHtml($document['companyName']) ?></p>

                <h1>Suitability for Position</h1>

                <h2 class="position-title">
                    <?= escapeHtml($document['positionTitle']) ?></h2>

                <p class="candidate-name">
                    <?= escapeHtml($document['candidateName']) ?> 
                </p>
            </div>

            <nav class="document-actions" aria-label="Document actions">
                <button type="button" disabled>Resume</button>

                <a href="<?= escapeHtml($document['githubUrl']) ?>"
                   target="_blank"
                   rel="noopener noreferrer">
                    GitHub
                </a>

                <button type="button" disabled>Print</button>
            </nav>

        </div>
    </header>

    <!-- Main Document Content -->
    <main class="document-content">
        <div class="container">

            <!-- Role Responsibilities -->
            <?php foreach ($document['sections'] as $section): ?>


            <section class="criteria-section">

                <h2 class="section-heading">
                    <?= escapeHtml($section['heading']) ?>        
                </h2>

                <table class="criteria-table"
                       aria-label="<?= escapeHtml($section['heading'] . 'and suitability') ?>">

                    <thead>
                        <tr>
                            <th scope="col">Position Criteria</th>
                            <th scope="col">My Suitability</th>
                        </tr>
                    </thead>

                    <tbody>
                        <?php foreach ($section['criteria'] as $criterion): ?>

                        <tr>
                            <th scope="row">
                                <?= escapeHtml($criterion['requirement']) ?>
                            </th>

                            <td>
                                <ul>
                                    <?php foreach($criterion['suitability'] as $evidence): ?>

                                    <li><?= escapeHtml($evidence) ?></li>

                                    <?php endforeach; ?>

                                </ul>
                            </td>
                        </tr>

                        <?php endforeach; ?>
                        
                    </tbody>

                </table>

            </section>

            <?php endforeach; ?>
            
        </div>
    </main>

    <!-- Document Footer -->
    <footer class="document-footer">
        <div class="container">
            <p><?= escapeHtml($document['candidateName']) ?></p>

            <p>Suitability for Position &middot; 
                <?= escapeHtml($document['companyName']) ?>
            </p>
        </div>
    </footer>

</body>
</html>
