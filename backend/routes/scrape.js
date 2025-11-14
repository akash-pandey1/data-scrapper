const express = require('express');
const router = express.Router();
const scrapeController = require('../controllers/scrapeController');

// Scrape URL and return data
router.post('/url', scrapeController.scrapeUrl);

// Export scraped data to CSV
router.post('/export', scrapeController.exportToCsv);

module.exports = router;


