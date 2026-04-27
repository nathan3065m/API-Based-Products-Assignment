const {
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLString,
  GraphQLInt,
  GraphQLList,
  GraphQLNonNull,
} = require("graphql");

/**
 * Creates the GraphQL schema with the shared books data.
 * @param {Array} books - Reference to the in-memory books array.
 * @returns {GraphQLSchema}
 */
function createSchema(books) {
  // ── Book Type ────────────────────────────────────
  const BookType = new GraphQLObjectType({
    name: "Book",
    description: "Represents a book in the Book Info Service",
    fields: () => ({
      id: { type: GraphQLInt, description: "Unique identifier of the book" },
      title: { type: GraphQLString, description: "Title of the book" },
      author: { type: GraphQLString, description: "Author of the book" },
      year: {
        type: GraphQLInt,
        description: "Year the book was published",
      },
      genre: { type: GraphQLString, description: "Genre of the book" },
    }),
  });

  // ── Root Query ───────────────────────────────────
  const RootQuery = new GraphQLObjectType({
    name: "Query",
    description: "Root query for the Book Info Service",
    fields: {
      book: {
        type: BookType,
        description: "Retrieve a single book by its ID",
        args: {
          id: {
            type: new GraphQLNonNull(GraphQLInt),
            description: "The ID of the book to retrieve",
          },
        },
        resolve: (_, { id }) => books.find((b) => b.id === id) || null,
      },
      books: {
        type: new GraphQLList(BookType),
        description: "Retrieve all books",
        resolve: () => books,
      },
    },
  });

  // ── Root Mutation ────────────────────────────────
  const RootMutation = new GraphQLObjectType({
    name: "Mutation",
    description: "Root mutation for the Book Info Service",
    fields: {
      createBook: {
        type: BookType,
        description: "Create a new book",
        args: {
          title: {
            type: new GraphQLNonNull(GraphQLString),
            description: "Title of the book",
          },
          author: {
            type: new GraphQLNonNull(GraphQLString),
            description: "Author of the book",
          },
          year: {
            type: GraphQLInt,
            description: "Year the book was published",
          },
          genre: { type: GraphQLString, description: "Genre of the book" },
        },
        resolve: (_, { title, author, year, genre }) => {
          const newBook = {
            id:
              books.length > 0
                ? Math.max(...books.map((b) => b.id)) + 1
                : 1,
            title,
            author,
            year: year || null,
            genre: genre || null,
          };
          books.push(newBook);
          return newBook;
        },
      },
    },
  });

  return new GraphQLSchema({
    query: RootQuery,
    mutation: RootMutation,
  });
}

module.exports = createSchema;
