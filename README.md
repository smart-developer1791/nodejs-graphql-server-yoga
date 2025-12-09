# Node.js Yoga GraphQL Server

![Node.js](https://img.shields.io/badge/node-%3E%3D22-green)
![HTTP](https://img.shields.io/badge/http-native-lightgrey)
![GraphiQL](https://img.shields.io/badge/graphiql-embedded-yellow)
![Yoga](https://img.shields.io/badge/yoga-3.9.1-brightgreen)
![Render](https://img.shields.io/badge/render-deployed-brightgreen)

A minimal **Node.js GraphQL server** using:

- Native **http** module
- **GraphQL Yoga** server with embedded **GraphiQL UI**  
- Built-in **landing page / 404 handling**

---

## Run Locally

1. Install dependencies:

```
npm install
```

2. Run the server:

```
npm run dev
```

3. Open GraphiQL:

[http://localhost:8080/](http://localhost:8080/)

---

## Endpoints

| Path | Method | Description               |
|------|--------|---------------------------|
| `/`  | POST   | Main GraphQL endpoint     |
| `/`  | GET    | GraphiQL UI (interactive) |

> **Note:** Yoga automatically serves a default landing page for unknown routes. You can disable it using `landingPage: false`.

---

## GraphQL Queries (Examples)

### 1. Hello query

```
{
  hello
}
```

### 2. Get all users

```
{
  users {
    id
    name
    email
  }
}
```

### 3. Get a single user by ID

```
{
  user(id: "2") {
    id
    name
    email
  }
}
```

---

## GraphQL Mutation

### Send a message

```
mutation {
  sendMessage(message: "Hello world!") {
    message
    timestamp
  }
}
```

---

## Curl Examples

### Query Hello

``` 
curl -X POST http://localhost:8080/ \
  -H "Content-Type: application/json" \
  -d "{\"query\":\"{ hello }\"}"
```

### Query All Users

``` 
curl -X POST http://localhost:8080/ \
  -H "Content-Type: application/json" \
  -d "{\"query\":\"{ users { id name email } }\"}"
```

### Query Single User

``` 
curl -X POST http://localhost:8080/ \
  -H "Content-Type: application/json" \
  -d "{\"query\":\"{ user(id: \\\"2\\\") { id name email } }\"}"
```

### Mutation: Send Message

``` 
curl -X POST http://localhost:8080/ \
  -H "Content-Type: application/json" \
  -d "{\"query\":\"mutation { sendMessage(message: \\\"Hello from curl\\\") { message timestamp } }\"}"
```

---

## Features

- **GraphQL Queries**: `hello`, `users`, `user(id: ID)`  
- **GraphQL Mutation**: `sendMessage(message: String)`  
- **Interactive GraphiQL UI** at `/`  
- Built-in **404 / landing page handling**  
- Runs on **native http module**  
- Fully deployable on **Render.com**

---

## GraphiQL UI

GraphQL Yoga comes with its **custom built-in GraphiQL UI** available at `/`, enhanced compared to the standard GraphiQL.  

Features include:

- **Show GraphiQL Explorer** panel (by OneGraph) for visually building queries   
- Automatically appends query to URL, e.g.:  
  - Initial URL: `http://localhost:8080/?query=...`  
  - After entering a query (e.g., users): `http://localhost:8080/?query=%7B%0A++users+%7B%0A++++id%0A++++name%0A++++email%0A++%7D%0A%7D`

---

## Technology Stack

- **Node.js >=22** – JavaScript runtime
- **http** – Native HTTP server  
- **GraphQL Yoga 3.9.1** – Server framework  
- **GraphiQL** – Embedded interactive IDE  
- **TypeScript** – Strict type-checking  
- **Render.com** – Zero-config deployment

---

## Deploy in 10 seconds

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)
