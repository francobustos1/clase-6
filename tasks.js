// ===============================
// CLASES (POO AVANZADA)
// ===============================

export class Author {
    constructor(name) {
        this.id = crypto.randomUUID();
        this.name = name;
        this.createdAt = new Date();
    }

    rename(newName) {
        this.name = newName;
    }
}

export class Book {
    constructor(title, author) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.author = author;
        this.createdAt = new Date();
    }

    retitle(newTitle) {
        this.title = newTitle;
    }
}

export class Library {
    constructor() {
        this.authors = [];
        this.books = [];
    }

    addAuthor(author) {
        this.authors.push(author);
    }

    addBook(book) {
        this.books.push(book);
    }

    deleteAuthor(id) {
        this.authors = this.authors.filter(a => a.id !== id);
        this.books = this.books.filter(b => b.author.id !== id);
    }

    deleteBook(id) {
        this.books = this.books.filter(b => b.id !== id);
    }

    findAuthorByName(name) {
        return this.authors.find(a => a.name.toLowerCase() === name.toLowerCase());
    }

    // 🔍 Buscar por título parcial
    searchBooksByTitle(title) {
        return this.books.filter(b =>
            b.title.toLowerCase().includes(title.toLowerCase())
        );
    }

    // 🔍 Buscar por autor
    searchBooksByAuthor(authorName) {
        return this.books.filter(b =>
            b.author.name.toLowerCase().includes(authorName.toLowerCase())
        );
    }

    // 📤 Exportar resumen en JSON
    exportJSON() {
        const resumen = {
            totalAutores: this.authors.length,
            totalLibros: this.books.length,
            autores: this.authors.map(a => ({
                id: a.id,
                nombre: a.name,
                creado: a.createdAt
            })),
            libros: this.books.map(b => ({
                id: b.id,
                titulo: b.title,
                autor: b.author.name,
                creado: b.createdAt
            }))
        };

        return JSON.stringify(resumen, null, 4);
    }
}


// ===============================
// CONTROLADOR MVC
// ===============================

import { StorageManager } from "./storage.js";

export class Controller {
    constructor(library) {
        this.library = library;
        this.ui = null;
    }

    addAuthor(name) {
        if (!name) return;

        const author = new Author(name);
        this.library.addAuthor(author);

        StorageManager.saveLibrary(this.library);
        this.ui.render();
    }

    addBook(title, authorName) {
        if (!title || !authorName) return;

        let author = this.library.findAuthorByName(authorName);

        if (!author) {
            author = new Author(authorName);
            this.library.addAuthor(author);
        }

        const book = new Book(title, author);
        this.library.addBook(book);

        StorageManager.saveLibrary(this.library);
        this.ui.render();
    }

    delete(id, type) {
        if (type === "author") {
            this.library.deleteAuthor(id);
        } else {
            this.library.deleteBook(id);
        }

        StorageManager.saveLibrary(this.library);
        this.ui.render();
    }

    search(query) {
        const q = query.trim().toLowerCase();
        if (!q) return this.library.books;

        const porTitulo = this.library.searchBooksByTitle(q);
        const porAutor = this.library.searchBooksByAuthor(q);

        // combinar sin repetidos
        const resultados = [...new Set([...porTitulo, ...porAutor])];

        return resultados;
    }
}