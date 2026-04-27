1\.                                                                                                                                                    **\[10 Marks\]**

Provide the Open API 3.1.1 specification for designing an API for a record label. Let’s assume that the record label has a database of artists with the following information:

* Artist name  
* Artist genre  
* Number of albums published under the label  
* Artist username

Secure the API using Basic authentication, so that only authorized users can consume the API.Define the **/artists** endpoint  and the **GET** method for this endpoint for a client to get a list of artists. Use appropriate status codes for successful and unsuccessful requests.  Facilitate the client to limit the information required instead of returning the entire list of artists. The client could describe the page number (offset) and the amount of information on the page (limit).

Add the ability for a user to post an artist to our database using the **/artists** resource.

Create an endpoint that returns a specific artist’s information based on the **artistname** path parameter provided.

Use the schemas subsection appropriately.

2\.                                                                                                                                              **\[6 Marks\]**

Perform rate limiting and request size limiting with KONG API Gateway.

3\.                                                                                                                                               **\[9 Marks\]**

**Build a Simple API Demonstrating Different Paradigms**

**Goal:** Implement REST, RPC, and GraphQL for the same domain.

**Task:** Create a “Book Info Service” using:

* REST (/books, /books/{id})  
* RPC (/getBook, /createBook)  
* GraphQL (query { book(id:1) { title author } })

**Deliverables:**

* Three endpoints (REST, RPC, GraphQL) returning identical data  
* Comparison of paradigms.

