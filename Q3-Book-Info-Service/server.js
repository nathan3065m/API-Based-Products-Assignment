const express = require("express");
const { createHandler } = require("graphql-http/lib/use/express");
const { buildSchema } = require("graphql");
const fs = require("fs");
const path = require("path");

// ── Import route creators ──────────────────────────
const createRestRouter = require("./routes/rest");
const createRpcRouter = require("./routes/rpc");
const createSchema = require("./graphql/schema");

// ── Load sample data ───────────────────────────────
const booksPath = path.join(__dirname, "data", "books.json");
let books = JSON.parse(fs.readFileSync(booksPath, "utf-8"));

// ── Create Express app ─────────────────────────────
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// ════════════════════════════════════════════════════
//  1. REST Endpoints  (/books, /books/:id)
// ════════════════════════════════════════════════════
app.use("/rest", createRestRouter(books));

// ════════════════════════════════════════════════════
//  2. RPC Endpoints   (/getBook, /createBook)
// ════════════════════════════════════════════════════
app.use("/rpc", createRpcRouter(books));

// ════════════════════════════════════════════════════
//  3. GraphQL Endpoint (/graphql)
// ════════════════════════════════════════════════════
const schema = createSchema(books);
app.all("/graphql", createHandler({ schema }));

// ── Root endpoint — API info ───────────────────────
app.get("/", (req, res) => {
  res.json({
    service: "Book Info Service",
    description:
      "A service demonstrating REST, RPC, and GraphQL API paradigms",
    paradigms: {
      REST: {
        base: "/rest",
        endpoints: [
          { method: "GET", path: "/rest/books", description: "Get all books" },
          {
            method: "GET",
            path: "/rest/books/:id",
            description: "Get a book by ID",
          },
          {
            method: "POST",
            path: "/rest/books",
            description: "Create a new book",
          },
        ],
      },
      RPC: {
        base: "/rpc",
        endpoints: [
          {
            method: "POST",
            path: "/rpc/getBook",
            description: "Get a book (pass {id} in body, or omit for all)",
          },
          {
            method: "POST",
            path: "/rpc/createBook",
            description: "Create a new book",
          },
        ],
      },
      GraphQL: {
        base: "/graphql",
        endpoints: [
          {
            method: "POST",
            path: "/graphql",
            description:
              'Send GraphQL queries, e.g. { book(id:1) { title author } }',
          },
        ],
      },
    },
  });
});

// ── Start server ───────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n╔══════════════════════════════════════════════════╗`);
  console.log(`║        📚  Book Info Service is running!         ║`);
  console.log(`╠══════════════════════════════════════════════════╣`);
  console.log(`║  Server:    http://localhost:${PORT}                ║`);
  console.log(`║                                                  ║`);
  console.log(`║  REST:      http://localhost:${PORT}/rest/books     ║`);
  console.log(`║  RPC:       http://localhost:${PORT}/rpc/getBook    ║`);
  console.log(`║  GraphQL:   http://localhost:${PORT}/graphql        ║`);
  console.log(`╚══════════════════════════════════════════════════╝\n`);
});

module.exports = app;
