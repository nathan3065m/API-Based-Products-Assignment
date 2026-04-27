# Book Info Service — README

A Node.js service demonstrating **REST**, **RPC**, and **GraphQL** paradigms for the same book domain.

## Setup

```bash
cd Q3-Book-Info-Service
npm install
node server.js
```

Server starts at `http://localhost:3000`.

## REST Endpoints (`/rest`)

```bash
# Get all books
curl http://localhost:3000/rest/books

# Get book by ID
curl http://localhost:3000/rest/books/1

# Create a book
curl -X POST http://localhost:3000/rest/books \
  -H "Content-Type: application/json" \
  -d '{"title":"New Book","author":"Author Name","year":2024}'
```

## RPC Endpoints (`/rpc`)

```bash
# Get all books
curl -X POST http://localhost:3000/rpc/getBook \
  -H "Content-Type: application/json" -d '{}'

# Get book by ID
curl -X POST http://localhost:3000/rpc/getBook \
  -H "Content-Type: application/json" -d '{"id":1}'

# Create a book
curl -X POST http://localhost:3000/rpc/createBook \
  -H "Content-Type: application/json" \
  -d '{"title":"New Book","author":"Author Name","year":2024}'
```

## GraphQL Endpoint (`/graphql`)

```bash
# Query a single book
curl -X POST http://localhost:3000/graphql \
  -H "Content-Type: application/json" \
  -d '{"query":"{ book(id:1) { title author } }"}'

# Query all books
curl -X POST http://localhost:3000/graphql \
  -H "Content-Type: application/json" \
  -d '{"query":"{ books { id title author year } }"}'

# Create a book (mutation)
curl -X POST http://localhost:3000/graphql \
  -H "Content-Type: application/json" \
  -d '{"query":"mutation { createBook(title:\"New Book\", author:\"Author\") { id title author } }"}'
```
