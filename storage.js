import { Author, Book, Library } from "./tasks.js";

export class StorageManager {

    static loadLibrary() {
        const data = JSON.parse(localStorage.getItem("library"));

        const library = new Library();

        if (!data) return library;

        // reconstruir autores
        data.authors?.forEach(a => {
            const author = new Author(a.name);
            author.id = a.id;
            author.createdAt = new Date(a.createdAt);
            library.addAuthor(author);
        });

        // reconstruir libros
        data.books?.forEach(b => {
            const author = library.authors.find(a => a.id === b.author.id);
            const book = new Book(b.title, author);
            book.id = b.id;
            book.createdAt = new Date(b.createdAt);
            library.addBook(book);
        });

        return library;
    }

    static saveLibrary(library) {
        localStorage.setItem("library", JSON.stringify(library));
    }
}