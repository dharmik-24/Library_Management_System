// API Configuration
const API_BASE_URL = 'http://localhost:8080';

// Utility Functions
async function fetchData(endpoint) {
    try {
        console.log(`Fetching data from: ${API_BASE_URL}/${endpoint}`);
        const response = await fetch(`${API_BASE_URL}/${endpoint}`);
        console.log('Response status:', response.status);
        console.log('Response headers:', response.headers);
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error('Error response:', errorText);
            throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
        }
        
        const data = await response.json();
        console.log('Received data:', data);
        return data;
    } catch (error) {
        console.error('Error fetching data:', error);
        throw error;
    }
}

async function postData(endpoint, data, method = 'POST') {
    try {
        const response = await fetch(`${API_BASE_URL}/${endpoint}`, {
            method: method,
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error posting data:', error);
        throw error;
    }
}

async function deleteData(endpoint) {
    try {
        const response = await fetch(`${API_BASE_URL}/${endpoint}`, {
            method: 'DELETE'
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return true;
    } catch (error) {
        console.error('Error deleting data:', error);
        throw error;
    }
}

// Navigation
document.addEventListener('DOMContentLoaded', () => {
    // Initialize navigation
    const navLinks = document.querySelectorAll('.nav-links li');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            const page = link.getAttribute('data-page');
            showPage(page);
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Initialize close button for modal
    document.querySelector('.close').addEventListener('click', hideModal);

    // Load initial data
    loadDashboard();
    loadBooks();
    loadAuthors();
    loadCategories();
    loadPublishers();
    loadUsers();
});

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
    document.getElementById('page-title').textContent = pageId.charAt(0).toUpperCase() + pageId.slice(1);
}

// Modal Functions
function showModal(title, formContent) {
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modal-title');
    const modalForm = document.getElementById('modal-form');
    
    modalTitle.textContent = title;
    modalForm.innerHTML = formContent;
    modal.style.display = 'block';
}

function hideModal() {
    document.getElementById('modal').style.display = 'none';
}

// Dashboard Functions
async function loadDashboard() {
    try {
        const stats = await fetchData('dashboard/stats');
        document.getElementById('total-books').textContent = stats.totalBooks;
        document.getElementById('total-authors').textContent = stats.totalAuthors;
        document.getElementById('total-users').textContent = stats.totalUsers;
    } catch (error) {
        console.error('Error loading dashboard:', error);
    }
}

// Book Functions
async function loadBooks() {
    try {
        const books = await fetchData('books/get');
        const tableBody = document.querySelector('#books-table tbody');
        tableBody.innerHTML = '';
        
        books.forEach(book => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${book.id}</td>
                <td>${book.name}</td>
                <td>${book.authors.map(a => a.name).join(', ')}</td>
                <td>${book.categories.map(c => c.name).join(', ')}</td>
                <td>${book.publishers.map(p => p.name).join(', ')}</td>
                <td>
                    <button class="btn warning" onclick="editBook(${book.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn danger" onclick="deleteBook(${book.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading books:', error);
    }
}

async function showAddBookModal() {
    const formContent = `
        <div class="form-group">
            <label for="book-name">Book Name</label>
            <input type="text" id="book-name" required>
        </div>
        <div class="form-group">
            <label for="book-authors">Authors</label>
            <select id="book-authors" multiple required>
                <!-- Authors will be populated dynamically -->
            </select>
        </div>
        <div class="form-group">
            <label for="book-categories">Categories</label>
            <select id="book-categories" multiple required>
                <!-- Categories will be populated dynamically -->
            </select>
        </div>
        <div class="form-group">
            <label for="book-publisher">Publisher</label>
            <select id="book-publisher" required>
                <!-- Publishers will be populated dynamically -->
            </select>
        </div>
        <button type="submit" class="btn primary">Add Book</button>
    `;
    showModal('Add New Book', formContent);
    
    // Populate dropdowns
    try {
        const authors = await fetchData('authors/get');
        const categories = await fetchData('categories/get');
        const publishers = await fetchData('publishers/get');
        
        const authorsSelect = document.getElementById('book-authors');
        const categoriesSelect = document.getElementById('book-categories');
        const publisherSelect = document.getElementById('book-publisher');
        
        authors.forEach(author => {
            const option = document.createElement('option');
            option.value = author.id;
            option.textContent = author.name;
            authorsSelect.appendChild(option);
        });
        
        categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category.id;
            option.textContent = category.name;
            categoriesSelect.appendChild(option);
        });
        
        publishers.forEach(publisher => {
            const option = document.createElement('option');
            option.value = publisher.id;
            option.textContent = publisher.name;
            publisherSelect.appendChild(option);
        });
    } catch (error) {
        console.error('Error populating dropdowns:', error);
        alert('Error loading data for dropdowns: ' + error.message);
    }
}

// Author Functions
async function loadAuthors() {
    try {
        const authors = await fetchData('authors/get');
        const tableBody = document.querySelector('#authors-table tbody');
        tableBody.innerHTML = '';
        
        authors.forEach(author => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${author.id}</td>
                <td>${author.name}</td>
                <td>
                    <button class="btn warning" onclick="editAuthor(${author.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn danger" onclick="deleteAuthor(${author.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading authors:', error);
    }
}

function showAddAuthorModal() {
    const formContent = `
        <div class="form-group">
            <label for="author-name">Author Name</label>
            <input type="text" id="author-name" required>
        </div>
        <button type="submit" class="btn primary">Add Author</button>
    `;
    showModal('Add New Author', formContent);
}

// Category Functions
async function loadCategories() {
    try {
        const categories = await fetchData('categories/get');
        const tableBody = document.querySelector('#categories-table tbody');
        tableBody.innerHTML = '';
        
        categories.forEach(category => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${category.id}</td>
                <td>${category.name}</td>
                <td>
                    <button class="btn warning" onclick="editCategory(${category.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn danger" onclick="deleteCategory(${category.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading categories:', error);
    }
}

function showAddCategoryModal() {
    const formContent = `
        <div class="form-group">
            <label for="category-name">Category Name</label>
            <input type="text" id="category-name" required>
        </div>
        <button type="submit" class="btn primary">Add Category</button>
    `;
    showModal('Add New Category', formContent);
}

// Publisher Functions
async function loadPublishers() {
    try {
        const publishers = await fetchData('publishers/get');
        const tableBody = document.querySelector('#publishers-table tbody');
        tableBody.innerHTML = '';
        
        publishers.forEach(publisher => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${publisher.id}</td>
                <td>${publisher.name}</td>
                <td>
                    <button class="btn warning" onclick="editPublisher(${publisher.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn danger" onclick="deletePublisher(${publisher.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading publishers:', error);
    }
}

function showAddPublisherModal() {
    const formContent = `
        <div class="form-group">
            <label for="publisher-name">Publisher Name</label>
            <input type="text" id="publisher-name" required>
        </div>
        <button type="submit" class="btn primary">Add Publisher</button>
    `;
    showModal('Add New Publisher', formContent);
}

// User Functions
async function loadUsers() {
    try {
        const users = await fetchData('users/get');
        const tableBody = document.querySelector('#users-table tbody');
        tableBody.innerHTML = '';
        
        users.forEach(user => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>
                    ${user.books && user.books.length > 0 
                        ? user.books.map(book => `
                            <span class="book-item">
                                ${book.name}
                                <button class="btn small danger" onclick="returnBook(${user.id}, ${book.id})">
                                    <i class="fas fa-undo"></i> Return
                                </button>
                            </span>
                        `).join('')
                        : 'No books borrowed'
                    }
                </td>
                <td>
                    <button class="btn primary" onclick="showBorrowBookModal(${user.id})">
                        <i class="fas fa-book"></i> Borrow Book
                    </button>
                    <button class="btn warning" onclick="editUser(${user.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn danger" onclick="deleteUser(${user.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading users:', error);
    }
}

function showAddUserModal() {
    const formContent = `
        <div class="form-group">
            <label for="user-name">User Name</label>
            <input type="text" id="user-name" required>
        </div>
        <button type="submit" class="btn primary">Add User</button>
    `;
    showModal('Add New User', formContent);
}

// Event Listeners for Forms
document.getElementById('modal-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const modalTitle = document.getElementById('modal-title').textContent;
    
    try {
        if (modalTitle.includes('Book')) {
            const bookData = {
                name: document.getElementById('book-name').value,
                authors: Array.from(document.getElementById('book-authors').selectedOptions).map(option => ({ id: parseInt(option.value) })),
                categories: Array.from(document.getElementById('book-categories').selectedOptions).map(option => ({ id: parseInt(option.value) })),
                publishers: Array.from(document.getElementById('book-publisher').selectedOptions).map(option => ({ id: parseInt(option.value) }))
            };
            await postData('books/add', bookData);
        } else if (modalTitle.includes('Author')) {
            const authorData = {
                name: document.getElementById('author-name').value
            };
            await postData('authors/add', authorData);
        } else if (modalTitle.includes('Category')) {
            const categoryData = {
                name: document.getElementById('category-name').value
            };
            await postData('categories/add', categoryData);
        } else if (modalTitle.includes('Publisher')) {
            const publisherData = {
                name: document.getElementById('publisher-name').value
            };
            await postData('publishers/add', publisherData);
        } else if (modalTitle.includes('User')) {
            const userName = document.getElementById('user-name').value;
            if (!userName) {
                alert('Please enter a user name');
                return;
            }
            const userData = {
                name: userName,
                books: [] // Initialize with empty books array
            };
            await postData('users/add', userData);
        }
        
        hideModal();
        // Reload the appropriate table
        if (modalTitle.includes('Book')) loadBooks();
        else if (modalTitle.includes('Author')) loadAuthors();
        else if (modalTitle.includes('Category')) loadCategories();
        else if (modalTitle.includes('Publisher')) loadPublishers();
        else if (modalTitle.includes('User')) loadUsers();
    } catch (error) {
        console.error('Error submitting form:', error);
        alert('Error submitting form: ' + error.message);
    }
});

// Edit Functions
async function editBook(id) {
    try {
        const book = await fetchData(`books/get/${id}`);
        const formContent = `
            <div class="form-group">
                <label for="book-name">Book Name</label>
                <input type="text" id="book-name" value="${book.name}" required>
            </div>
            <div class="form-group">
                <label for="book-authors">Authors</label>
                <select id="book-authors" multiple required>
                    <!-- Authors will be populated dynamically -->
                </select>
            </div>
            <div class="form-group">
                <label for="book-categories">Categories</label>
                <select id="book-categories" multiple required>
                    <!-- Categories will be populated dynamically -->
                </select>
            </div>
            <div class="form-group">
                <label for="book-publisher">Publisher</label>
                <select id="book-publisher" required>
                    <!-- Publishers will be populated dynamically -->
                </select>
            </div>
            <button type="submit" class="btn primary">Update Book</button>
        `;
        showModal('Edit Book', formContent);

        // Populate dropdowns
        const authors = await fetchData('authors/get');
        const categories = await fetchData('categories/get');
        const publishers = await fetchData('publishers/get');
        
        const authorsSelect = document.getElementById('book-authors');
        const categoriesSelect = document.getElementById('book-categories');
        const publisherSelect = document.getElementById('book-publisher');
        
        authors.forEach(author => {
            const option = document.createElement('option');
            option.value = author.id;
            option.textContent = author.name;
            option.selected = book.authors.some(a => a.id === author.id);
            authorsSelect.appendChild(option);
        });
        
        categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category.id;
            option.textContent = category.name;
            option.selected = book.categories.some(c => c.id === category.id);
            categoriesSelect.appendChild(option);
        });
        
        publishers.forEach(publisher => {
            const option = document.createElement('option');
            option.value = publisher.id;
            option.textContent = publisher.name;
            option.selected = book.publishers.some(p => p.id === publisher.id);
            publisherSelect.appendChild(option);
        });

        // Remove any existing form submit handler
        const form = document.getElementById('modal-form');
        const newForm = form.cloneNode(true);
        form.parentNode.replaceChild(newForm, form);

        // Add new form submit handler
        newForm.onsubmit = async (e) => {
            e.preventDefault();
            const bookData = {
                id: book.id,
                name: document.getElementById('book-name').value,
                authors: Array.from(document.getElementById('book-authors').selectedOptions).map(option => ({ id: parseInt(option.value) })),
                categories: Array.from(document.getElementById('book-categories').selectedOptions).map(option => ({ id: parseInt(option.value) })),
                publishers: Array.from(document.getElementById('book-publisher').selectedOptions).map(option => ({ id: parseInt(option.value) }))
            };
            await postData(`books/put/${id}`, bookData, 'PUT');
            hideModal();
            loadBooks();
        };
    } catch (error) {
        console.error('Error editing book:', error);
        alert('Error editing book: ' + error.message);
    }
}

async function editAuthor(id) {
    try {
        const author = await fetchData(`authors/get/${id}`);
        const formContent = `
            <div class="form-group">
                <label for="author-name">Author Name</label>
                <input type="text" id="author-name" value="${author.name}" required>
            </div>
            <button type="submit" class="btn primary">Update Author</button>
        `;
        showModal('Edit Author', formContent);

        // Remove any existing form submit handler
        const form = document.getElementById('modal-form');
        const newForm = form.cloneNode(true);
        form.parentNode.replaceChild(newForm, form);

        // Add new form submit handler
        newForm.onsubmit = async (e) => {
            e.preventDefault();
            const authorData = {
                id: author.id,
                name: document.getElementById('author-name').value
            };
            await postData(`authors/put/${id}`, authorData, 'PUT');
            hideModal();
            loadAuthors();
        };
    } catch (error) {
        console.error('Error editing author:', error);
        alert('Error editing author: ' + error.message);
    }
}

async function editCategory(id) {
    try {
        const category = await fetchData(`categories/get/${id}`);
        const formContent = `
            <div class="form-group">
                <label for="category-name">Category Name</label>
                <input type="text" id="category-name" value="${category.name}" required>
            </div>
            <button type="submit" class="btn primary">Update Category</button>
        `;
        showModal('Edit Category', formContent);

        // Remove any existing form submit handler
        const form = document.getElementById('modal-form');
        const newForm = form.cloneNode(true);
        form.parentNode.replaceChild(newForm, form);

        // Add new form submit handler
        newForm.onsubmit = async (e) => {
            e.preventDefault();
            const categoryData = {
                id: category.id,
                name: document.getElementById('category-name').value
            };
            await postData(`categories/put/${id}`, categoryData, 'PUT');
            hideModal();
            loadCategories();
        };
    } catch (error) {
        console.error('Error editing category:', error);
        alert('Error editing category: ' + error.message);
    }
}

async function editPublisher(id) {
    try {
        const publisher = await fetchData(`publishers/get/${id}`);
        const formContent = `
            <div class="form-group">
                <label for="publisher-name">Publisher Name</label>
                <input type="text" id="publisher-name" value="${publisher.name}" required>
            </div>
            <button type="submit" class="btn primary">Update Publisher</button>
        `;
        showModal('Edit Publisher', formContent);

        // Remove any existing form submit handler
        const form = document.getElementById('modal-form');
        const newForm = form.cloneNode(true);
        form.parentNode.replaceChild(newForm, form);

        // Add new form submit handler
        newForm.onsubmit = async (e) => {
            e.preventDefault();
            const publisherData = {
                id: publisher.id,
                name: document.getElementById('publisher-name').value
            };
            await postData(`publishers/put/${id}`, publisherData, 'PUT');
            hideModal();
            loadPublishers();
        };
    } catch (error) {
        console.error('Error editing publisher:', error);
        alert('Error editing publisher: ' + error.message);
    }
}

async function editUser(id) {
    try {
        const user = await fetchData(`users/get/${id}`);
        const formContent = `
            <div class="form-group">
                <label for="user-name">User Name</label>
                <input type="text" id="user-name" value="${user.name}" required>
            </div>
            <button type="submit" class="btn primary">Update User</button>
        `;
        showModal('Edit User', formContent);

        // Remove any existing form submit handler
        const form = document.getElementById('modal-form');
        const newForm = form.cloneNode(true);
        form.parentNode.replaceChild(newForm, form);

        // Add new form submit handler
        newForm.onsubmit = async (e) => {
            e.preventDefault();
            const userData = {
                id: user.id,
                name: document.getElementById('user-name').value,
                books: user.books || []
            };
            await postData(`users/put/${id}`, userData, 'PUT');
            hideModal();
            loadUsers();
        };
    } catch (error) {
        console.error('Error editing user:', error);
        alert('Error editing user: ' + error.message);
    }
}

// Delete Functions
async function deleteBook(id) {
    if (confirm('Are you sure you want to delete this book?')) {
        try {
            await deleteData(`books/delete/${id}`);
            loadBooks();
        } catch (error) {
            console.error('Error deleting book:', error);
            alert('Error deleting book: ' + error.message);
        }
    }
}

async function deleteAuthor(id) {
    if (confirm('Are you sure you want to delete this author?')) {
        try {
            await deleteData(`authors/delete/${id}`);
            loadAuthors();
        } catch (error) {
            console.error('Error deleting author:', error);
            alert('Error deleting author: ' + error.message);
        }
    }
}

async function deleteCategory(id) {
    if (confirm('Are you sure you want to delete this category?')) {
        try {
            await deleteData(`categories/delete/${id}`);
            loadCategories();
        } catch (error) {
            console.error('Error deleting category:', error);
            alert('Error deleting category: ' + error.message);
        }
    }
}

async function deletePublisher(id) {
    if (confirm('Are you sure you want to delete this publisher?')) {
        try {
            await deleteData(`publishers/delete/${id}`);
            loadPublishers();
        } catch (error) {
            console.error('Error deleting publisher:', error);
            alert('Error deleting publisher: ' + error.message);
        }
    }
}

async function deleteUser(id) {
    if (confirm('Are you sure you want to delete this user?')) {
        try {
            await deleteData(`users/delete/${id}`);
            loadUsers();
        } catch (error) {
            console.error('Error deleting user:', error);
            alert('Error deleting user: ' + error.message);
        }
    }
}

// Add function to show borrow book modal
async function showBorrowBookModal(userId) {
    try {
        const books = await fetchData('books/get');
        const user = await fetchData(`users/get/${userId}`);
        
        const formContent = `
            <div class="form-group">
                <label for="borrow-book">Select Book to Borrow</label>
                <select id="borrow-book" required>
                    <option value="">Select a book</option>
                    ${books.map(book => `
                        <option value="${book.id}" ${user.books && user.books.some(b => b.id === book.id) ? 'disabled' : ''}>
                            ${book.name} ${user.books && user.books.some(b => b.id === book.id) ? '(Already borrowed)' : ''}
                        </option>
                    `).join('')}
                </select>
            </div>
            <button type="submit" class="btn primary">Borrow Book</button>
        `;
        showModal('Borrow Book', formContent);

        // Remove any existing form submit handler
        const form = document.getElementById('modal-form');
        const newForm = form.cloneNode(true);
        form.parentNode.replaceChild(newForm, form);

        // Add new form submit handler
        newForm.onsubmit = async (e) => {
            e.preventDefault();
            const bookId = document.getElementById('borrow-book').value;
            if (!bookId) {
                alert('Please select a book to borrow');
                return;
            }

            try {
                const currentBooks = user.books || [];
                const newBooks = [...currentBooks, { id: parseInt(bookId) }];
                
                const userData = {
                    id: user.id,
                    name: user.name,
                    books: newBooks
                };
                
                await postData(`users/put/${userId}`, userData, 'PUT');
                hideModal();
                loadUsers();
            } catch (error) {
                console.error('Error borrowing book:', error);
                alert('Error borrowing book: ' + error.message);
            }
        };
    } catch (error) {
        console.error('Error showing borrow modal:', error);
        alert('Error loading data: ' + error.message);
    }
}

// Add function to return a book
async function returnBook(userId, bookId) {
    if (confirm('Are you sure you want to return this book?')) {
        try {
            const user = await fetchData(`users/get/${userId}`);
            const updatedBooks = user.books.filter(book => book.id !== bookId);
            
            const userData = {
                id: user.id,
                name: user.name,
                books: updatedBooks
            };
            
            await postData(`users/put/${userId}`, userData, 'PUT');
            loadUsers();
        } catch (error) {
            console.error('Error returning book:', error);
            alert('Error returning book: ' + error.message);
        }
    }
}