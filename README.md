# HTTP Server

A custom-built HTTP server using Node.js's core `net` module. This project demonstrates how HTTP works under the hood by parsing raw TCP sockets, handling headers and body payloads, and providing routing capabilities without using the standard `http` module or Express.

## Features

- **Raw TCP Socket Handling:** Parses raw HTTP requests directly from TCP streams using the `net` module.
- **Request Parsing:** Custom parser for HTTP method, URL path, HTTP version, headers, and request body payload.
- **Buffer Management:** Efficiently handles incoming data chunks and buffers for large requests.
- **API Routing:** Simple JSON-based API routing for handling CRUD operations.
- **Static File Serving:** Supports serving static files to clients.
- **Streaming Support:** Capable of handling data streams via custom stream handlers.

## Project Structure

- `server.js`: The main entry point containing the core TCP server and HTTP parser logic.
- `routes/`: Contains API route definitions and logic.
- `handlers/`: Contains handlers for static file serving and streaming.
- `utils/`: Helper utilities such as JSON response builders.

## Getting Started

### Prerequisites

- Node.js installed on your machine.

### Installation

1. Clone or download the repository.
2. Install dependencies (primarily for development tools like nodemon):
   ```bash
   npm install
   ```

### Running the Server

Start the server using the development script:
```bash
npm run dev
```

The server will start listening on `http://localhost:8080`.
