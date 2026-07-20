// Book Management Service
const BookService = {
    // Get all books or filter by genre
    getBooks(genre) {
        if (!window.DB) return [];
        if (genre) {
            return window.DB.find('books', b => b.genre.toLowerCase() === genre.toLowerCase());
        }
        return window.DB.find('books');
    },

    // Get single book
    getBook(id) {
        if (!window.DB) return null;
        return window.DB.findOne('books', b => b.id === id);
    },

    // Add a book (Admin)
    addBook(title, author, price, imgSrc, genre, description) {
        if (!window.DB) return null;
        const newBook = {
            title,
            author,
            price: parseFloat(price) || 0,
            imgSrc: imgSrc || 'default.jpg',
            genre: genre || 'fiction',
            description: description || ''
        };
        return window.DB.insert('books', newBook);
    },

    // Update book details (Admin)
    updateBook(id, bookData) {
        if (!window.DB) return null;
        if (bookData.price) {
            bookData.price = parseFloat(bookData.price) || 0;
        }
        return window.DB.update('books', id, bookData);
    },

    // Delete a book (Admin)
    deleteBook(id) {
        if (!window.DB) return false;
        return window.DB.delete('books', id);
    }
};

window.BookService = BookService;
