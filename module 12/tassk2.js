class Library {
    constructor() {
        this.books = [];
    }

    addBook(book) {
        this.books.push(book);
    }

    removeBook(book) {
        this.books = this.books.filter(b => b !== book);
    }

    listBooks() {
        console.log(this.books);
    }
}

const library = new Library();

library.addBook("JavaScript");
library.addBook("Python");
library.addBook("Java");

library.removeBook("Python");

library.listBooks();