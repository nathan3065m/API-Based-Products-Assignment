const express = require("express");
const { createHandler } = require("graphql-http/lib/use/express");
const createSchema = require("../schema/bookSchema");

/**
 * Initialize the GraphQL router with the shared books array.
 * @param {Array} books - Reference to the in-memory books array.
 * @returns {express.Router}
 */
function createGraphQLRouter(books) {
  const router = express.Router();
  const schema = createSchema(books);

  // ────────────────────────────────────────────────────
  // ALL /graphql — Handle GraphQL queries and mutations
  // ────────────────────────────────────────────────────
  router.all("/", createHandler({ schema }));

  return router;
}

module.exports = createGraphQLRouter;
