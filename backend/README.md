# Scraper Backend API

## Installation

```bash
npm install
```

## Running the Server

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Endpoints

### POST /api/scrape/url
Scrape a website URL and extract data based on selected fields.

**Request Body:**
```json
{
  "url": "https://example.com",
  "selectedFields": ["name", "email", "phone"]
}
```

**Response:**
```json
{
  "success": true,
  "url": "https://example.com",
  "pageInfo": {
    "title": "Example Page",
    "description": "...",
    "keywords": "..."
  },
  "scrapedData": {
    "name": ["John Doe", "Jane Smith"],
    "email": ["john@example.com"]
  },
  "extraFields": ["username", "profile"],
  "timestamp": "2025-11-11T..."
}
```

### POST /api/scrape/export
Export scraped data to CSV format.

**Request Body:**
```json
{
  "data": {
    "name": ["John Doe", "Jane Smith"],
    "email": ["john@example.com", "jane@example.com"]
  },
  "fields": ["name", "email"]
}
```

**Response:** CSV file download


