const express = require("express");
const router = express.Router();

// In-memory book store (shared reference from server.js)
let books;

/**
 * Initialize the REST router with the shared books array.
 * @param {Array} booksData - Reference to the in-memory books array.
 * @returns {express.Router}
 */
function createRestRouter(booksData) {
  books = booksData;

  // ────────────────────────────────────────────────────
  // GET /books — Retrieve all books
  // ────────────────────────────────────────────────────
  router.get("/books", (req, res) => {
    res.status(200).json({
      success: true,
      count: books.length,
      data: books,
    });
  });

  // ────────────────────────────────────────────────────
  // GET /books/:id — Retrieve a single book by ID
  // ────────────────────────────────────────────────────
  router.get("/books/:id", (req, res) => {
    const id = parseInt(req.params.id, 10);
    const book = books.find((b) => b.id === id);

    if (!book) {
      return res.status(404).json({
        success: false,
        error: `Book with id ${id} not found`,
      });
    }

    res.status(200).json({
      success: true,
      data: book,
    });
  });

  // ────────────────────────────────────────────────────
  // POST /books — Create a new book
  // ────────────────────────────────────────────────────
  router.post("/books", (req, res) => {
    const { title, author, year, genre } = req.body;

    // Validate required fields
    if (!title || !author) {
      return res.status(400).json({
        success: false,
        error: "Fields 'title' and 'author' are required",
      });
    }

    const newBook = {
      id: books.length > 0 ? Math.max(...books.map((b) => b.id)) + 1 : 1,
      title,
      author,
      year: year || null,
      genre: genre || null,
    };

    books.push(newBook);

    res.status(201).json({
      success: true,
      data: newBook,
    });
  });

  return router;
}

module.exports = createRestRouter;
