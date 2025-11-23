export class UIManager {
    constructor(library, controller) {
        this.library = library;
        this.controller = controller;

        this.authorsList = document.getElementById("authorsList");
        this.booksList = document.getElementById("booksList");
    }

    render(books = null) {
        this.renderAuthors();
        this.renderBooks(books || this.library.books);
    }

    renderAuthors() {
        this.authorsList.innerHTML = "";

        this.library.authors.forEach(author => {
            const li = document.createElement("li");
            li.innerHTML = `
                ${author.name}
                <button class="delete-btn" data-id="${author.id}" data-type="author">Eliminar</button>
            `;
            this.authorsList.appendChild(li);
        });
    }

    renderBooks(bookList) {
        this.booksList.innerHTML = "";

        bookList.forEach(book => {
            const li = document.createElement("li");
            li.innerHTML = `
                ${book.title} <span class="sub">(por ${book.author.name})</span>
                <button class="delete-btn" data-id="${book.id}" data-type="book">Eliminar</button>
            `;
            this.booksList.appendChild(li);
        });
    }
}