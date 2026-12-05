// Initial books data as JSON
let booksData = {
    "books": [
        {
            "id": 1,
            "title": "Red Rising",
            "author": "Pierce Brown",
            "genre": "Science Fiction",
            "startDate": "12/4/2026",
            "endDate": " ",
            "status": "Reading",
            "review": " "
        },
        {
            "id": 2,
            "title": "The Hunger Games",
            "author": "Suzanne Collins",
            "genre": "Fiction",
            "startDate": "12/4/2026",
            "endDate": "12/4/2026",
            "status": "Completed",
            "review": "This is my favorite book series!!!"
        },
        {
            "id": 3,
            "title": "Never Lie",
            "author": "Freida McFadden",
            "genre": "Mystery",
            "startDate": " ",
            "endDate": " ",
            "status": "To Read",
            "review": " "
        }
    ]
};

//Initial reading goals data as JSON
let goalsData = {
    "goals": [
        {
            "id": 1,
            "title": "Read 10 books this year",
            "targetDate": "12/31/2026",
            "priority": "high",
            "status": "In Progress"
        },
        {
            "id": 2,
            "title": "Finish the Red Rising over winter break",
            "targetDate": "1/1/2027",
            "priority": "medium",
            "status": "In Progress"
        }
    ]
};

// Function to display books
function displayBooks(books = booksData.books) {
    const booksList = document.getElementById('books-list');

    booksList.innerHTML = '';

    if (books.length === 0) {
        booksList.innerHTML = '<p>No books found.</p>';
        return;
    }

    books.forEach(
        function(book) {
            const bookCard = document.createElement('div');
            bookCard.className = 'book-card';
            bookCard.innerHTML = `
                <h3>${book.title}</h3>
                <p><strong>Author:</strong> ${book.author}</p>
                <p><strong>Genre:</strong> ${book.genre}</p>
                <p><strong>Status:</strong> ${book.status}</p>
                <p><strong>Start Date:</strong> ${book.startDate.includes('-')
                    ? new Date(book.startDate + 'T00:00:00').toLocaleDateString('en-US')
                    : book.startDate}</p>
                <p><strong>End Date:</strong> ${book.endDate.includes('-')
                    ? new Date(book.endDate + 'T00:00:00').toLocaleDateString('en-US')
                    : book.endDate}</p>
                <p><strong>Review:</strong> ${book.review}</p>
            `;
            booksList.appendChild(bookCard);
        }
    )
}

// Function to search for books
function searchBooks() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();

    if (!searchTerm === '') {
        displayBooks()
        return;
    }

    const filteredBooks = booksData.books.filter(
        function(book) {
            return (book.title.toLowerCase().includes(searchTerm) ||
                    book.author.toLowerCase().includes(searchTerm) ||
                    book.genre.toLowerCase().includes(searchTerm));
        }
    )
    displayBooks(filteredBooks);
}

// Function to add a new book
function addBook() {
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const genre = document.getElementById('genre').value;
    const startDate = document.getElementById('start-date').value;
    const endDate = document.getElementById('end-date').value;
    const status = document.getElementById('status').value;
    const review = document.getElementById('review').value;

    // Generate a new ID using standard conditional statement
    let newId;
    if (booksData.books.length > 0) {
        // Find the maximum ID in the existing books and add 1
        const maxId = Math.max(...booksData.books.map(function(b) { 
            return b.id; 
        }));
        newId = maxId + 1;
    } else {
        // If no books exist, start with ID 1
        newId = 1;
    }
    
    // Create new book object
    const newBook = {
        id: newId,
        title,
        author,
        genre,
        startDate,
        endDate,
        status,
        review
    };
    
    // Add to books array
    booksData.books.push(newBook);
    
    // Reset form
    document.getElementById('book-form').reset();
    
    // Update displays
    displayBooks();
    
    // Show success message
    alert('Book added successfully!');
    
    // Switch to view tab
    switchTab('view');
    
    // Prevent form submission
    return false;
}

//Function to reset the search input and display all books
function resetSearch() {
    document.getElementById('search-input').value = '';
    displayBooks();
}

// Function to display reading goals
function displayGoals(goals = goalsData.goals) {
    const goalsList = document.getElementById('goal-list');

    goalsList.innerHTML = '';

    if (goals.length === 0) {
        goalsList.innerHTML = '<p>No goals found.</p>';
        return;
    }

    goals.forEach(
        function(goal) {
            const goalCard = document.createElement('div');
            goalCard.className = 'goal-card';
            goalCard.innerHTML = `
                <h3><input type="checkbox" class="goal-checkbox"> ${goal.title}</h3>
                <p><strong>Target Date:</strong> ${goal.targetDate.includes('-') 
                    ? new Date(goal.targetDate + 'T00:00:00').toLocaleDateString('en-US') 
                    : goal.targetDate}</p>
                <p><strong>Priority:</strong> ${goal.priority}</p>
            `;
            goalsList.appendChild(goalCard);

            const checkbox = goalCard.querySelector('.goal-checkbox');
            checkbox.checked = goal.status === 'Completed';
            goalCard.classList.toggle('completed', checkbox.checked);

            checkbox.addEventListener('change', function() {
                if (checkbox.checked) {
                    goal.status = 'Completed';
                } else {
                    goal.status = 'In Progress';
                }

                goalCard.classList.toggle('completed', checkbox.checked);
            });
        }
    )
}

// Function to add a new goal
function addGoal() {
    const title = document.getElementById('goal-input').value.trim();
    const targetDate = document.getElementById('goal-date').value;
    const priority = [];

    const selectedPriorities = document.querySelectorAll(
        'input[name="goal-priority"]:checked'
    );

    selectedPriorities.forEach(function(checkbox) {
        priority.push(checkbox.value);
    });


    // Generate a new ID using standard conditional statement
    let newId;
    if (goalsData.goals.length > 0) {
        // Find the maximum ID in the existing goals and add 1
        const maxId = Math.max(...goalsData.goals.map(function(g) { 
            return g.id; 
        }));
        newId = maxId + 1;
    } else {
        // If no goals exist, start with ID 1
        newId = 1;
    }
    
    // Create new goal object
    const newGoal = {
        id: newId,
        title,
        targetDate,
        priority,
        status: 'In Progress'
    };
    
    // Add to goals array
    goalsData.goals.push(newGoal);
    
    // Reset form
    document.getElementById('goal-input').value = '';
    document.getElementById('goal-date').value = '';

    selectedPriorities.forEach(function(checkbox) {
    checkbox.checked = false;
    });
    
    // Update displays
    displayGoals();
    
    // Show success message
    alert('Goal added successfully!');
    
    // Switch to goal tab
    switchTab('goal');
    
    // Prevent form submission
    return false;
}

//Function to reset the search input and display all books
function resetSearch() {
    document.getElementById('search-input').value = '';
    displayBooks();
}

// Function to switch tabs
function switchTab(tabId) {
    // Update tab buttons
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        if (tab.textContent.toLowerCase().includes(tabId)) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });
    
    // Update tab contents
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => {
        if (
            (tabId === 'view' && content.id === 'view-books') ||
            (tabId === 'add' && content.id === 'add-book') ||
            (tabId === 'goal' && content.id === 'book-goals')
        ) {
            content.classList.add('active');
        } else {
            content.classList.remove('active');
        }
    });

}

// Display the starting books when the page loads
window.onload = function() {
    displayBooks();
    displayGoals();
};

function clearGoalInput() {
    document.getElementById('goal-input').value = '';
    document.getElementById('goal-date').value = '';

    const priorities = document.querySelectorAll('input[name="goal-priority"]');
    priorities.forEach(function(checkbox) {
        checkbox.checked = false;
    });
}
