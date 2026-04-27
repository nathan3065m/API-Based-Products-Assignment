const express = require("express");
const router = express.Router();

// In-memory book store (shared reference from server.js)
let books;

/**
 * Initialize the RPC router with the shared books array.
 * @param {Array} booksData - Reference to the in-memory books array.
 * @returns {express.Router}
 */
function createRpcRouter(booksData) {
  books = booksData;

  // ────────────────────────────────────────────────────
  // POST /getBook — RPC-style: retrieve a book
  // Request body: { "id": 1 }
  // ────────────────────────────────────────────────────
  router.post("/getBook", (req, res) => {
    const { id } = req.body;

    // If no id is provided, return all books
    if (id === undefined || id === null) {
      return res.status(200).json({
        success: true,
        count: books.length,
        data: books,
      });
    }

    const bookId = parseInt(id, 10);
    const book = books.find((b) => b.id === bookId);

    if (!book) {
      return res.status(404).json({
        success: false,
        error: `Book with id ${bookId} not found`,
      });
    }

    res.status(200).json({
      success: true,
      data: book,
    });
  });

  // ────────────────────────────────────────────────────
  // POST /createBook — RPC-style: create a new book
  // Request body: { "title": "...", "author": "...", ... }
  // ────────────────────────────────────────────────────
  router.post("/createBook", (req, res) => {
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

module.exports = createRpcRouter;
