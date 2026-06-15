# URL Shortener API

A lightweight URL shortening service built with Node.js and Express. Shortens long URLs, tracks click analytics, and stores data in SQLite.

## Features
- Shorten long URLs to compact codes
- Click tracking and analytics
- SQLite persistence (no external DB needed)
- RESTful API
- Simple web interface
- Rate limiting

## Tech Stack
- Node.js
- Express.js
- better-sqlite3 (SQLite)
- nanoid (short ID generation)
- EJS (templating)

## Getting Started

```bash
npm install
node index.js
```

Visit `http://localhost:3000` to use the web interface.

## API Endpoints
```
POST /api/shorten   { url: "https://example.com" }  ->  { short: "abc123" }
GET  /:code         Redirects to original URL
GET  /api/stats/:code  ->  { url, clicks, created }
```

## Project Structure
```
index.js
routes/
  shorten.js
  redirect.js
views/
  index.ejs
public/
  style.css
```
