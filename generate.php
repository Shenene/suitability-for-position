<?php

// Only accept POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    header('Allow: POST');
    exit('Please submit the document through the editor.');
}

// Prevent the browser from caching personal document previews
header('Cache-Control: no-store');

// Read and trim submitted text
function readText(array $data, string $key): string
{
    $value = $data[$key] ?? '';

    return is_string($value) ? trim($value) : '';
}

// Return a validation error
function validationError(string $message): never
{
    http_response_code(422);
    header('Content-Type: text/plain; charset=UTF-8');

    exit($message);
}

// Prepare document details
$document = [
    'companyName' => readText($_POST, 'companyName'),
    'positionTitle' => readText($_POST, 'positionTitle'),
    'candidateName' => readText($_POST, 'candidateName'),
    'date' => readText($_POST, 'date'),
    'resumeUrl' => readText($_POST, 'resumeUrl'),
    'githubUrl' => readText($_POST, 'githubUrl'),
    'sections' => []
];

// Validate required document details
if (
    $document['companyName'] === '' ||
    $document['positionTitle'] === '' ||
    $document['candidateName'] === '' ||
    $document['date'] === ''
) {
    validationError('Please complete all required document details.');
}

// Validate the document date
$date = DateTimeImmutable::createFromFormat('!Y-m-d', $document['date']);

if (!$date || $date->format('Y-m-d') !== $document['date']) {
    validationError('Please enter a valid document date.');
}

// Retrieve submitted sections
$sections = $_POST['sections'] ?? [];

if (!is_array($sections) || empty($sections)) {
    validationError('Please add at least one section.');
}

// Process each section
foreach ($sections as $section) {

    if (!is_array($section)) {
        validationError('Invalid section information.');
    }

    $heading = readText($section, 'heading');
    $criteria = $section['criteria'] ?? [];

    if ($heading === '') {
        validationError('Please enter a heading for every section.');
    }

    if (!is_array($criteria) || empty($criteria)) {
        validationError('Each section must contain at least one criterion.');
    }

    $documentSection = [
        'heading' => $heading,
        'criteria' => []
    ];

    // Process each criterion
    foreach ($criteria as $criterion) {

        if (!is_array($criterion)) {
            validationError('Invalid criterion information.');
        }

        $requirement = readText($criterion, 'requirement');
        $suitability = readText($criterion, 'suitability');

        if ($requirement === '' || $suitability === '') {
            validationError('Please complete all criteria and suitability fields.');
        }

        // Convert individual lines into bullet points
        $evidence = [];

        foreach (preg_split('/\r\n|\r|\n/', $suitability) as $line) {

            $line = trim($line);

            if ($line !== '') {
                $evidence[] = $line;
            }
        }

        $documentSection['criteria'][] = [
            'requirement' => $requirement,
            'suitability' => $evidence
        ];
    }

    $document['sections'][] = $documentSection;
}

// Determine the requested action
$action = $_POST['action'] ?? 'preview';

if ($action !== 'preview') {
    validationError('This document action is not available yet.');
}

// Render the document
require __DIR__ . '/template.php';
