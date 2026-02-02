# NestJS Playground

A learning and experimental project to practice backend development using **NestJS**.

## Tech Stack

- Node.js
- NestJS
- TypeScript
- REST API
- npm

## Installation

```bash
git clone https://github.com/aikler/nestjs-playground.git
cd nestjs-playground
npm install
```

Running the app

```bash
npm run start:dev
```

The application will be available at:

```http
http://localhost:3000
```

API Endpoints
Health check

```http
GET /health
```

Example response:

```json
{
  "status": "ok",
  "node": "v20.x.x",
  "uptime": 123.45,
  "timestamp": "2026-02-02T12:00:00.000Z"
}
```

Hello endpoint

```http
GET /hello
```

Response:

```json
{
  "message": "Hello NestJS"
}
```

## Project Goals

- Learn and practice NestJS architecture
- Work with controllers, modules, and services
- Build a solid backend foundation for future projects

## Author

Volodymyr Hrebeniuk

Backend Developer (Node.js / NestJS)

Based in the Netherlands ????

LinkedIn: https://www.linkedin.com/in/volodymyr-h-7868a740/
