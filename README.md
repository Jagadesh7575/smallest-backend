# Smallest Backend

A minimal Node.js and Express backend created to understand the HTTP request-response cycle.

## Goal

The goal of this project is to build a small backend server with two JSON endpoints, test it using a browser and curl, and publish the project to GitHub.

## Technologies Used

- Node.js
- Express.js
- npm
- Git

## Project Structure

```text
smallest-backend/
├── .gitignore
├── README.md
├── package.json
├── package-lock.json
└── server.js
```

## Installation

Clone the repository:

```bash
git clone https://github.com/Jagadesh7575/smallest-backend.git
```

Move into the project folder:

```bash
cd smallest-backend
```

Install dependencies:

```bash
npm install
```

## Run the Server

Start the server:

```bash
npm start
```

The server will run at:

```text
http://localhost:3000
```

## API Endpoints

### GET /

Returns a message confirming that the backend server is working.

Example response:

```json
{
  "message": "My backend server is working!"
}
```

### GET /about

Returns basic information about the project.

Example response:

```json
{
  "name": "Saanikommu Jagadeshwar Reddy",
  "project": "Smallest Backend",
  "purpose": "Learning the request and response cycle"
}
```

## Test Using curl

Test the home endpoint:

```bash
curl http://localhost:3000/
```

Test the about endpoint:

```bash
curl http://localhost:3000/about
```

Test an invalid route:

```bash
curl -i http://localhost:3000/test
```

## Request-Response Flow

```text
Browser or curl
      ↓
Sends an HTTP request
      ↓
Express server receives the request
      ↓
Matching route handler runs
      ↓
Server sends a JSON response
      ↓
Browser or curl displays the response
```

## Author

Saanikommu Jagadeshwar Reddy
