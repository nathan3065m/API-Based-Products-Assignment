# Comparison of API Paradigms: REST vs RPC vs GraphQL

## 1. Overview

This document compares **REST**, **RPC**, and **GraphQL** as demonstrated in the Book Info Service.

## 2. Paradigm Summary

| Aspect | REST | RPC | GraphQL |
|--------|------|-----|---------|
| **Style** | Resource-oriented | Action-oriented | Query-oriented |
| **Core Concept** | Resources via URIs | Remote procedures | Flexible queries |
| **Protocol** | HTTP (semantic methods) | HTTP (POST) | HTTP (POST) |

## 3. Endpoint Design

| Paradigm | Pattern | Examples |
|----------|---------|----------|
| **REST** | Nouns (resources) | `GET /books`, `GET /books/1`, `POST /books` |
| **RPC** | Verbs (actions) | `POST /getBook`, `POST /createBook` |
| **GraphQL** | Single endpoint | `POST /graphql` |

## 4. HTTP Methods

- **REST**: GET, POST, PUT, DELETE — each has semantic meaning
- **RPC**: Primarily POST — action encoded in URL
- **GraphQL**: Primarily POST — operations in request body

## 5. Data Fetching

| Paradigm | Over-fetching | Under-fetching | Client Control |
|----------|--------------|----------------|----------------|
| **REST** | High | High | Low |
| **RPC** | Medium | Medium | Low |
| **GraphQL** | None | None | High |

GraphQL lets clients specify exactly which fields to return.

## 6. Error Handling

- **REST/RPC**: HTTP status codes (200, 400, 404, 500)
- **GraphQL**: Always HTTP 200; errors in response `errors` field

## 7. Caching

- **REST**: Excellent — GET is cacheable via HTTP caching
- **RPC/GraphQL**: Limited — POST bypasses HTTP caching

## 8. When to Use Each

| Use Case | Recommended |
|----------|-------------|
| Public CRUD APIs | REST |
| Internal microservices | RPC |
| Flexible frontend data needs | GraphQL |

## 9. Summary Ratings

| Criteria | REST | RPC | GraphQL |
|----------|------|-----|---------|
| Ease of Learning | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| Flexibility | ⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐⭐⭐ |
| Caching | ⭐⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐ |
| Performance | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| Tooling | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ |

## 10. Conclusion

- **REST**: Best for public APIs — simple, cacheable, well-tooled
- **RPC**: Best for internal services — fast, simple contracts
- **GraphQL**: Best for complex frontends — flexible, no over/under-fetching

Many organizations combine all three paradigms for different use cases.
