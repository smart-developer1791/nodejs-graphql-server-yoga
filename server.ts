import http from 'http';
import { createYoga } from 'graphql-yoga';
import { makeExecutableSchema } from '@graphql-tools/schema';

// ---------------------------
// GraphQL type definitions (SDL)
// ---------------------------
const typeDefs = `
  type User {
    id: ID!
    name: String!
    email: String!
  }

  type Message {
    message: String!
    timestamp: String!
  }

  type Query {
    hello: String!
    users: [User!]!
    user(id: ID!): User
  }

  type Mutation {
    sendMessage(message: String!): Message!
  }
`;

// ---------------------------
// Mock data (in-memory database)
// ---------------------------
const USERS = [
  { id: '1', name: 'Alice', email: 'alice@example.com' },
  { id: '2', name: 'Bob', email: 'bob@example.com' },
  { id: '3', name: 'Carol', email: 'carol@example.com' },
];

// ---------------------------
// Resolver functions — business logic for each field
// ---------------------------
const resolvers = {
  Query: {
    hello: () => 'Hello from GraphQL!',
    users: () => USERS,
    user: (_: any, args: { id: string }) => USERS.find(u => u.id === args.id),
  },
  Mutation: {
    sendMessage: (_: any, args: { message: string }) => ({
      message: args.message,
      timestamp: new Date().toISOString(),
    }),
  },
};

// ---------------------------
// Build executable schema (schema + resolvers)
// ---------------------------
const schema = makeExecutableSchema({ typeDefs, resolvers });

// ---------------------------
// Create Yoga server
// ---------------------------
// Yoga is extremely flexible — here are useful options:
// - schema: required GraphQL schema definition
// - graphqlEndpoint: customize the URL path for GraphQL API
// - landingPage: enable/disable the built-in GraphiQL UI
// - context: inject per-request values (auth, db, loaders, etc.)
// - maskedErrors: hide internal error stack traces in production
// - logging: fully customizable request logging
// ---------------------------
const yoga = createYoga({
  schema,

  // GraphQL endpoint — by default it's "/graphql", but
  // here we set it to "/" for convenience.
  graphqlEndpoint: '/',

  // Enables the GraphiQL UI automatically when opening the endpoint in browser.
  // You can disable it by: landingPage: false
  // landingPage: true,

  // Per-request context (like Express middleware)
  // context: ({ request }) => ({ user: authenticate(request) }),

  // Mask internal server errors (recommended for production)
  // maskedErrors: true,

  // Request logging control
  // logging: 'error' | 'warn' | 'info' | 'debug' | custom logger fn,

  // Allow CORS if needed
  // cors: { origin: '*' },
});

// ---------------------------
// Start HTTP server
// ---------------------------
const server = http.createServer(yoga.requestListener);

server.listen(8080, () => {
  console.log('🚀 Server running at http://localhost:8080/');
});
