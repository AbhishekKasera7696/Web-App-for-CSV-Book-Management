# Book Data Manager - CSV Editor
A comprehensive web application for managing book data in CSV format. This application allows users to upload, view, edit, filter, and download CSV files containing book information.

# Features Implemented
## Core Functionality
CSV Upload: Upload large CSV files (≈10,000 rows) with book data

Data Viewing: Display book records in a paginated table format

Inline Editing: Click on any cell to edit its content directly

Data Filtering: Filter records by Title, Author, Genre, or Published Year

CSV Download: Export edited data as a new CSV file

## Data Management
Sample Data Generation: Generate 10,000+ realistic book records for testing

Pagination: Navigate through large datasets efficiently (50 records per page)

Column Sorting: Sort data by clicking on column headers (ascending/descending)

Real-time Statistics: Display total rows, filtered count, and page information

## User Experience
Visual Feedback: Highlight modified cells and rows in yellow

Reset Functionality: "Reset All Edits" button to revert to original data

Loading Indicators: Visual feedback during data processing

Responsive Design: Optimized for desktop, tablet, and mobile devices

# Technical Specifications
## Supported CSV Format
The application expects CSV files with the following columns:

Title: Book title (string)

Author: Author name (string)

Genre: Book genre/category (string)

PublishedYear: Publication year (number)

ISBN: International Standard Book Number (string)

# Data Handling
File Size: Optimized for handling ≈10,000 records

Memory Efficiency: Processes data in chunks for large files

Data Integrity: Maintains original data alongside edits

CSV Parsing: Handles quoted values and special characters

# How to Use
 ## Getting Started
Open index.html in a web browser

No additional installation or dependencies required

## Loading Data
Option A: Upload CSV File

Click "Choose File" and select a CSV file with book data

File must contain the required columns: Title, Author, Genre, PublishedYear, ISBN

Option B: Generate Sample Data

Click "Generate Sample Data" to create 10,000+ realistic book records

Uses Faker.js for realistic data generation

## Working with Data
Viewing: Data displays in a paginated table (50 records per page)

Editing: Click any cell to edit its content (modified cells highlighted in yellow)

Filtering: Use the filter inputs to narrow down records

Sorting: Click column headers to sort data (click again to reverse order)

## Data Management
Download: Click "Download Edited CSV" to export modified data

Reset: Click "Reset All Edits" to revert all changes

Navigation: Use pagination controls to browse through pages

# Technical Implementation
## Frontend Technologies
HTML5: Semantic structure and accessibility

CSS3: Responsive design with CSS Grid and Flexbox

Vanilla JavaScript: No external frameworks required

## Key JavaScript Features
FileReader API: Client-side CSV parsing

Blob API: CSV file generation and download

Event Delegation: Efficient handling of dynamic content

Local Storage: Optional data persistence (can be implemented)

## Performance Optimizations
Virtual Scrolling: Efficient rendering of large datasets

Debounced Filtering: Optimized search performance

Lazy Loading: Progressive data processing

## Sample Data Generation
The application includes a robust data generator that creates realistic book records with:

Diverse book titles and author names

Multiple genres and publication years (1900-2023)

Valid ISBN-13 format numbers

Balanced distribution across categories

## Error Handling
CSV format validation with user-friendly error messages

Graceful handling of malformed data

Loading states and progress indicators

Comprehensive input validation

## Future Enhancements
Data validation rules for specific fields

Bulk editing operations

Advanced search with multiple criteria

Data visualization charts

Export to additional formats (JSON, Excel)

User authentication and data persistence

# Development Notes
This project demonstrates proficiency in:

Modern JavaScript (ES6+) without external libraries

Responsive web design principles

Data processing and manipulation

User interface design and UX best practices

Performance optimization for large datasets









