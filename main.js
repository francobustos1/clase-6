import { StorageManager } from "./storage.js";
import { UIManager } from "./ui.js";
import { Controller } from "./tasks.js";

document.addEventListener("DOMContentLoaded", () => {

    const library = StorageManager.loadLibrary();
    const controller = new Controller(library);
    const ui = new UIManager(library, controller);

    controller.ui = ui;

    ui.render();

    // Agregar autor
    document.getElementById("addAuthorBtn").addEventListener("click", () => {
        const name = document.getElementById("authorName").value.trim();
        controller.addAuthor(name);
    });

    // Agregar libro
    document.getElementById("addBookBtn").addEventListener("click", () => {
        const title = document.getElementById("bookTitle").value.trim();
        const author = document.getElementById("bookAuthor").value.trim();
        controller.addBook(title, author);
    });

    // Borrar
    document.addEventListener("click", e => {
        if (e.target.classList.contains("delete-btn")) {
            controller.delete(e.target.dataset.id, e.target.dataset.type);
        }
    });

    // Buscar
    document.getElementById("searchBtn").addEventListener("click", () => {
        const q = document.getElementById("searchInput").value;
        const results = controller.search(q);
        ui.render(results);
    });

    // Mostrar todo
    document.getElementById("showAllBtn").addEventListener("click", () => {
        ui.render(library.books);
    });

    // Exportar JSON
    document.getElementById("exportBtn").addEventListener("click", () => {
        const json = library.exportJSON();
        console.log(json);
        alert("Resumen exportado (ver consola).");
    });

});