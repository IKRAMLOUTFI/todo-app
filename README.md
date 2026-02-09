# Todo App

A simple web application for managing todo tasks.

## Features

- Add new tasks
- View list of tasks
- Delete tasks

## Technologies

- Node.js
- Express
- HTML/CSS/JavaScript
- Jest for testing

## Installation

1. Clone the repository
2. Navigate to the project directory
3. Run `npm install` to install dependencies

## Running the Application

- Run `npm start` to start the server on port 3000
- Open your browser and go to `http://localhost:3000`

## Testing

Run `npm test` to execute the Jest tests.

## Docker

Build and run with Docker:

```bash
docker build -t todo-app .
docker run -p 3000:3000 todo-app
```

## CI/CD

The project includes a GitLab CI/CD pipeline for automated testing, building, and deployment.