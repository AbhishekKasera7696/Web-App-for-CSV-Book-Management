        // Global variables
        let originalData = [];
        let currentData = [];
        let filteredData = [];
        let currentPage = 1;
        const rowsPerPage = 50;
        let sortColumn = 'title';
        let sortDirection = 'asc';
        let isDataLoaded = false;

        // DOM elements
        const csvFileInput = document.getElementById('csvFile');
        const generateDataBtn = document.getElementById('generateData');
        const downloadBtn = document.getElementById('downloadBtn');
        const resetBtn = document.getElementById('resetBtn');
        const tableBody = document.getElementById('tableBody');
        const rowCount = document.getElementById('rowCount');
        const filteredCount = document.getElementById('filteredCount');
        const pageInfo = document.getElementById('pageInfo');
        const titleFilter = document.getElementById('titleFilter');
        const authorFilter = document.getElementById('authorFilter');
        const genreFilter = document.getElementById('genreFilter');
        const yearFilter = document.getElementById('yearFilter');
        const firstPageBtn = document.getElementById('firstPage');
        const prevPageBtn = document.getElementById('prevPage');
        const nextPageBtn = document.getElementById('nextPage');
        const lastPageBtn = document.getElementById('lastPage');
        const pageNumbers = document.getElementById('pageNumbers');
        const tableHeaders = document.querySelectorAll('th[data-sort]');

        // Event listeners
        csvFileInput.addEventListener('change', handleFileUpload);
        generateDataBtn.addEventListener('click', generateSampleData);
        downloadBtn.addEventListener('click', downloadCSV);
        resetBtn.addEventListener('click', resetEdits);
        
        titleFilter.addEventListener('input', applyFilters);
        authorFilter.addEventListener('input', applyFilters);
        genreFilter.addEventListener('input', applyFilters);
        yearFilter.addEventListener('input', applyFilters);
        
        firstPageBtn.addEventListener('click', () => goToPage(1));
        prevPageBtn.addEventListener('click', () => goToPage(currentPage - 1));
        nextPageBtn.addEventListener('click', () => goToPage(currentPage + 1));
        lastPageBtn.addEventListener('click', () => goToPage(Math.ceil(filteredData.length / rowsPerPage)));
        
        // Add sorting to table headers
        tableHeaders.forEach(header => {
            header.addEventListener('click', () => {
                const column = header.getAttribute('data-sort');
                if (sortColumn === column) {
                    sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
                } else {
                    sortColumn = column;
                    sortDirection = 'asc';
                }
                
                // Update header classes
                tableHeaders.forEach(h => {
                    h.classList.remove('sort-asc', 'sort-desc');
                });
                header.classList.add(`sort-${sortDirection}`);
                
                sortData();
                renderTable();
            });
        });

        // Handle CSV file upload
        function handleFileUpload(event) {
            const file = event.target.files[0];
            if (!file) return;
            
            showLoading();
            
            const reader = new FileReader();
            reader.onload = function(e) {
                try {
                    const csvText = e.target.result;
                    parseCSV(csvText);
                } catch (error) {
                    alert('Error reading CSV file: ' + error.message);
                    hideLoading();
                }
            };
            reader.readAsText(file);
        }

        // Parse CSV text into JSON data
        function parseCSV(csvText) {
            const lines = csvText.split('\n');
            const headers = lines[0].split(',').map(h => h.trim());
            
            // Validate required columns
            const requiredColumns = ['Title', 'Author', 'Genre', 'PublishedYear', 'ISBN'];
            const missingColumns = requiredColumns.filter(col => !headers.includes(col));
            
            if (missingColumns.length > 0) {
                alert(`CSV is missing required columns: ${missingColumns.join(', ')}`);
                hideLoading();
                return;
            }
            
            // Parse data rows
            const data = [];
            for (let i = 1; i < lines.length; i++) {
                if (lines[i].trim() === '') continue;
                
                const values = parseCSVLine(lines[i]);
                if (values.length !== headers.length) continue;
                
                const row = {};
                headers.forEach((header, index) => {
                    row[header.toLowerCase()] = values[index].trim();
                });
                
                data.push(row);
            }
            
            processData(data);
        }

        // Parse a CSV line considering quoted values
        function parseCSVLine(line) {
            const result = [];
            let current = '';
            let inQuotes = false;
            
            for (let i = 0; i < line.length; i++) {
                const char = line[i];
                
                if (char === '"') {
                    inQuotes = !inQuotes;
                } else if (char === ',' && !inQuotes) {
                    result.push(current);
                    current = '';
                } else {
                    current += char;
                }
            }
            
            result.push(current);
            return result;
        }

        // Generate sample data using Faker.js (if available) or a simple generator
        function generateSampleData() {
            showLoading();
            
            // Use Faker if available, otherwise use simple generator
            if (typeof faker !== 'undefined') {
                generateDataWithFaker();
            } else {
                generateSimpleData();
            }
        }

        // Generate data using Faker.js
        function generateDataWithFaker() {
            const genres = [
                'Fiction', 'Non-Fiction', 'Science Fiction', 'Fantasy', 'Mystery',
                'Thriller', 'Romance', 'Biography', 'History', 'Science',
                'Self-Help', 'Business', 'Travel', 'Cooking', 'Art'
            ];
            
            const data = [];
            for (let i = 0; i < 10000; i++) {
                data.push({
                    title: faker.lorem.words(3),
                    author: `${faker.name.firstName()} ${faker.name.lastName()}`,
                    genre: genres[Math.floor(Math.random() * genres.length)],
                    publishedyear: faker.datatype.number({min: 1900, max: 2023}),
                    isbn: faker.datatype.uuid().substring(0, 13)
                });
            }
            
            processData(data);
        }

        // Generate simple data without Faker
        function generateSimpleData() {
            const firstNames = ['John', 'Jane', 'Michael', 'Emily', 'David', 'Sarah', 'Robert', 'Lisa', 'William', 'Karen'];
            const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Miller', 'Davis', 'Garcia', 'Rodriguez', 'Wilson'];
            const genres = [
                'Fiction', 'Non-Fiction', 'Science Fiction', 'Fantasy', 'Mystery',
                'Thriller', 'Romance', 'Biography', 'History', 'Science'
            ];
            const words = [
                'The', 'Secret', 'Life', 'Of', 'Time', 'Space', 'Love', 'War', 'Peace',
                'Journey', 'Adventure', 'Mystery', 'Hidden', 'Lost', 'Found', 'Last',
                'First', 'Dark', 'Light', 'Red', 'Blue', 'Green', 'Yellow', 'Black', 'White'
            ];
            
            const data = [];
            for (let i = 0; i < 10000; i++) {
                const title = `${words[Math.floor(Math.random() * words.length)]} ${words[Math.floor(Math.random() * words.length)]} ${words[Math.floor(Math.random() * words.length)]}`;
                const author = `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`;
                const genre = genres[Math.floor(Math.random() * genres.length)];
                const publishedYear = Math.floor(Math.random() * 124) + 1900; // 1900-2023
                const isbn = Math.random().toString(36).substring(2, 15).toUpperCase();
                
                data.push({
                    title,
                    author,
                    genre,
                    publishedyear: publishedYear,
                    isbn
                });
            }
            
            processData(data);
        }

        // Process and display the data
        function processData(data) {
            originalData = JSON.parse(JSON.stringify(data));
            currentData = JSON.parse(JSON.stringify(data));
            isDataLoaded = true;
            
            updateGenreFilter();
            applyFilters();
            enableButtons();
            hideLoading();
        }

        // Update genre filter dropdown with unique genres
        function updateGenreFilter() {
            const genres = [...new Set(currentData.map(book => book.genre))].sort();
            genreFilter.innerHTML = '<option value="">All Genres</option>';
            
            genres.forEach(genre => {
                const option = document.createElement('option');
                option.value = genre;
                option.textContent = genre;
                genreFilter.appendChild(option);
            });
        }

        // Apply filters to the data
        function applyFilters() {
            if (!isDataLoaded) return;
            
            const titleValue = titleFilter.value.toLowerCase();
            const authorValue = authorFilter.value.toLowerCase();
            const genreValue = genreFilter.value;
            const yearValue = yearFilter.value;
            
            filteredData = currentData.filter(book => {
                return (
                    book.title.toLowerCase().includes(titleValue) &&
                    book.author.toLowerCase().includes(authorValue) &&
                    (genreValue === '' || book.genre === genreValue) &&
                    (yearValue === '' || book.publishedyear.toString().includes(yearValue))
                );
            });
            
            sortData();
            currentPage = 1;
            updateStats();
            renderTable();
            updatePagination();
        }

        // Sort the filtered data
        function sortData() {
            filteredData.sort((a, b) => {
                let aValue = a[sortColumn];
                let bValue = b[sortColumn];
                
                // Handle numeric sorting for year
                if (sortColumn === 'publishedyear') {
                    aValue = parseInt(aValue);
                    bValue = parseInt(bValue);
                }
                
                if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
                if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
                return 0;
            });
        }

        // Render the table with current page data
        function renderTable() {
            if (!isDataLoaded || filteredData.length === 0) {
                tableBody.innerHTML = '<tr><td colspan="5" class="no-data">No data matches your filters.</td></tr>';
                return;
            }
            
            const startIndex = (currentPage - 1) * rowsPerPage;
            const endIndex = Math.min(startIndex + rowsPerPage, filteredData.length);
            const pageData = filteredData.slice(startIndex, endIndex);
            
            let html = '';
            
            pageData.forEach((book, index) => {
                const originalBook = originalData.find(
                    b => b.isbn === book.isbn
                ) || book;
                
                const isModified = JSON.stringify(book) !== JSON.stringify(originalBook);
                const rowClass = isModified ? 'modified' : '';
                
                html += `<tr class="${rowClass}">`;
                
                ['title', 'author', 'genre', 'publishedyear', 'isbn'].forEach(field => {
                    const isFieldModified = book[field] !== originalBook[field];
                    const cellClass = isFieldModified ? 'modified' : 'editable';
                    
                    html += `<td class="${cellClass}" data-field="${field}" data-isbn="${book.isbn}">${book[field]}</td>`;
                });
                
                html += '</tr>';
            });
            
            tableBody.innerHTML = html;
            
            // Add event listeners to editable cells
            document.querySelectorAll('td.editable, td.modified').forEach(cell => {
                cell.addEventListener('click', handleCellClick);
            });
        }

        // Handle cell editing
        function handleCellClick(event) {
            const cell = event.target;
            const field = cell.getAttribute('data-field');
            const isbn = cell.getAttribute('data-isbn');
            const currentValue = cell.textContent;
            
            // Create input element
            const input = document.createElement('input');
            input.type = field === 'publishedyear' ? 'number' : 'text';
            input.value = currentValue;
            input.style.width = '100%';
            input.style.border = 'none';
            input.style.padding = '8px';
            input.style.fontSize = 'inherit';
            
            // Replace cell content with input
            cell.textContent = '';
            cell.appendChild(input);
            input.focus();
            
            // Handle input completion
            const finishEdit = () => {
                const newValue = input.value.trim();
                cell.textContent = newValue;
                
                // Update data if value changed
                if (newValue !== currentValue) {
                    const bookIndex = currentData.findIndex(book => book.isbn === isbn);
                    if (bookIndex !== -1) {
                        currentData[bookIndex][field] = newValue;
                        
                        // Update filtered data if needed
                        const filteredIndex = filteredData.findIndex(book => book.isbn === isbn);
                        if (filteredIndex !== -1) {
                            filteredData[filteredIndex][field] = newValue;
                        }
                        
                        // Update cell class to indicate modification
                        const originalBook = originalData.find(book => book.isbn === isbn);
                        if (originalBook && newValue !== originalBook[field]) {
                            cell.classList.add('modified');
                            cell.classList.remove('editable');
                            
                            // Update row class
                            const row = cell.parentElement;
                            row.classList.add('modified');
                        }
                    }
                }
                
                // Re-add click event
                cell.addEventListener('click', handleCellClick);
            };
            
            input.addEventListener('blur', finishEdit);
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    finishEdit();
                }
            });
            
            // Remove click event during editing
            cell.removeEventListener('click', handleCellClick);
        }

        // Update statistics
        function updateStats() {
            rowCount.textContent = `Total Rows: ${currentData.length}`;
            filteredCount.textContent = `Filtered: ${filteredData.length}`;
            pageInfo.textContent = `Page: ${currentPage} of ${Math.ceil(filteredData.length / rowsPerPage)}`;
        }

        // Update pagination controls
        function updatePagination() {
            const totalPages = Math.ceil(filteredData.length / rowsPerPage);
            
            firstPageBtn.disabled = currentPage === 1 || totalPages === 0;
            prevPageBtn.disabled = currentPage === 1 || totalPages === 0;
            nextPageBtn.disabled = currentPage === totalPages || totalPages === 0;
            lastPageBtn.disabled = currentPage === totalPages || totalPages === 0;
            
            // Generate page numbers
            let pageHtml = '';
            const maxPagesToShow = 5;
            let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
            let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);
            
            // Adjust if we're near the end
            if (endPage - startPage + 1 < maxPagesToShow) {
                startPage = Math.max(1, endPage - maxPagesToShow + 1);
            }
            
            for (let i = startPage; i <= endPage; i++) {
                if (i > totalPages) break;
                pageHtml += `<button class="btn-primary ${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
            }
            
            pageNumbers.innerHTML = pageHtml;
        }

        // Navigate to a specific page
        function goToPage(page) {
            const totalPages = Math.ceil(filteredData.length / rowsPerPage);
            
            if (page < 1) page = 1;
            if (page > totalPages) page = totalPages;
            
            currentPage = page;
            renderTable();
            updateStats();
            updatePagination();
        }

        // Download edited CSV
        function downloadCSV() {
            if (!isDataLoaded) return;
            
            // Create CSV content
            const headers = ['Title', 'Author', 'Genre', 'PublishedYear', 'ISBN'];
            let csvContent = headers.join(',') + '\n';
            
            currentData.forEach(book => {
                const row = [
                    `"${book.title.replace(/"/g, '""')}"`,
                    `"${book.author.replace(/"/g, '""')}"`,
                    `"${book.genre.replace(/"/g, '""')}"`,
                    book.publishedyear,
                    `"${book.isbn}"`
                ];
                csvContent += row.join(',') + '\n';
            });
            
            // Create download link
            const blob = new Blob([csvContent], { type: 'text/csv' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'edited_books.csv';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }

        // Reset all edits
        function resetEdits() {
            if (!isDataLoaded) return;
            
            if (confirm('Are you sure you want to reset all edits? This cannot be undone.')) {
                currentData = JSON.parse(JSON.stringify(originalData));
                applyFilters();
            }
        }

        // Enable/disable buttons based on data state
        function enableButtons() {
            downloadBtn.disabled = !isDataLoaded;
            resetBtn.disabled = !isDataLoaded;
        }

        // Show loading state
        function showLoading() {
            tableBody.innerHTML = '<tr><td colspan="5" class="loading">Loading data...</td></tr>';
        }

        // Hide loading state
        function hideLoading() {
            // Loading state is cleared when table is rendered
        }

        // Initialize the app
        function init() {
            // Set initial state
            updateStats();
            updatePagination();
        }

        // Initialize when DOM is loaded
        document.addEventListener('DOMContentLoaded', init);
