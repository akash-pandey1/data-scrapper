# Setup Instructions for Web Scraper Application

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

## Quick Start Guide

### Step 1: Install Backend Dependencies

Open your terminal/PowerShell and navigate to the backend folder:

```bash
cd backend
npm install
```

This will install all required backend packages:
- express
- cors
- cheerio
- axios
- json2csv
- nodemon

### Step 2: Install Frontend Dependencies

Open a new terminal/PowerShell window and navigate to the frontend folder:

```bash
cd frontend
npm install
```

This will install Angular and all required dependencies including Angular Material.

### Step 3: Start the Backend Server

In the backend terminal:

```bash
npm run dev
```

You should see:
```
Server is running on port 3000
```

✅ Backend is now running at `http://localhost:3000`

### Step 4: Start the Frontend Application

In the frontend terminal:

```bash
npm start
```

Wait for Angular to compile. You should see:
```
** Angular Live Development Server is listening on localhost:4200 **
```

✅ Frontend is now running at `http://localhost:4200`

### Step 5: Open the Application

Open your browser and navigate to:
```
http://localhost:4200
```

## Using the Application

### 1. Enter a URL
- Type or paste any website URL in the input field
- Example: `https://example.com`

### 2. Select Fields
- Choose from 20 pre-configured fields (chips)
- 10 fields are auto-selected by default
- Click on chips to toggle selection

### 3. Start Scraping
- Click the "Start Scraping" button
- Wait for the scraping process to complete

### 4. Review Results
- View the page information (title, description)
- See extracted data for each selected field
- Check the "Additional Fields Discovered" section for extra fields found on the website

### 5. Select Extra Fields (Optional)
- Click on any discovered fields you want to include
- These are fields the scraper found automatically

### 6. Export to CSV
- Click "Export to CSV" button
- A CSV file will be downloaded with all scraped data
- The file name will be `scraped-data.csv`

### 7. Reset (Optional)
- Click "Reset" to start over with a new URL

## Troubleshooting

### Backend won't start
- Make sure you're in the `backend` folder
- Run `npm install` again
- Check if port 3000 is already in use

### Frontend won't start
- Make sure you're in the `frontend` folder
- Run `npm install` again
- Try deleting `node_modules` and running `npm install` again

### Scraping fails
- Check if the URL is valid and accessible
- Some websites may block automated scraping
- Try a different website
- Check the browser console for error messages

### No data found
- Try selecting different fields
- The website might not contain the selected fields
- Try the "Additional Fields Discovered" section

### CORS errors
- Make sure the backend is running on port 3000
- The backend has CORS enabled for all origins

## Testing with Sample URLs

Try these websites to test the scraper:

1. **Example.com**
   ```
   https://example.com
   ```

2. **Wikipedia articles** (good for testing name, description, etc.)
   ```
   https://en.wikipedia.org/wiki/Web_scraping
   ```

3. **News websites** (good for title, description, date)

## Architecture

```
┌─────────────────┐          ┌─────────────────┐
│                 │          │                 │
│  Angular        │  HTTP    │  Node.js        │
│  Frontend       │ ◄─────► │  Backend        │
│  (Port 4200)    │          │  (Port 3000)    │
│                 │          │                 │
└─────────────────┘          └─────────────────┘
                                      │
                                      │ HTTP
                                      ▼
                              ┌─────────────────┐
                              │                 │
                              │  Target         │
                              │  Website        │
                              │                 │
                              └─────────────────┘
```

## Default Fields Available

**Auto-selected (10):**
1. address
2. city
3. name
4. fullName
5. location
6. description
7. note
8. about
9. contact
10. email

**Available to select (10):**
11. phone
12. title
13. company
14. website
15. street
16. state
17. zipCode
18. country
19. price
20. date

## Port Configuration

- **Backend**: http://localhost:3000
- **Frontend**: http://localhost:4200

To change ports:
- Backend: Edit `backend/server.js` or set `PORT` environment variable
- Frontend: Use `ng serve --port XXXX`

## Support

If you encounter any issues:
1. Check this guide
2. Verify all dependencies are installed
3. Check terminal/console for error messages
4. Make sure both backend and frontend are running

## Next Steps

- Customize the default fields in `backend/controllers/scrapeController.js`
- Modify the UI in `frontend/src/app/app.component.html`
- Add authentication or rate limiting
- Deploy to a production server

