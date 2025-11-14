const axios = require('axios');
const cheerio = require('cheerio');
const { Parser } = require('json2csv');

// Default fields to look for
const DEFAULT_FIELDS = [
  'address',
  'city',
  'name',
  'fullName',
  'location',
  'description',
  'note',
  'about',
  'contact',
  'email',
  'phone',
  'title',
  'company',
  'website',
  'street',
  'state',
  'zipCode',
  'country',
  'price',
  'date'
];

// Smart field extraction based on common patterns
const extractFieldData = ($, field) => {
  const fieldLower = field.toLowerCase();
  const results = [];

  // Look for elements with matching attributes or content
  $('[id*="' + fieldLower + '"], [class*="' + fieldLower + '"], [name*="' + fieldLower + '"]').each((i, elem) => {
    const text = $(elem).text().trim();
    if (text && text.length > 0 && text.length < 500) {
      results.push(text);
    }
  });

  // Look for labels followed by data
  $('label, dt, th').each((i, elem) => {
    const labelText = $(elem).text().toLowerCase();
    if (labelText.includes(fieldLower)) {
      const nextElem = $(elem).next();
      const text = nextElem.text().trim();
      if (text && text.length > 0 && text.length < 500) {
        results.push(text);
      }
    }
  });

  // Look for meta tags
  $('meta[property*="' + fieldLower + '"], meta[name*="' + fieldLower + '"]').each((i, elem) => {
    const content = $(elem).attr('content');
    if (content && content.trim().length > 0) {
      results.push(content.trim());
    }
  });

  return [...new Set(results)]; // Remove duplicates
};

// Discover additional fields from the page
const discoverFields = ($) => {
  const discoveredFields = new Set();

  // Check common attribute names
  $('[id], [class], [name]').each((i, elem) => {
    const id = $(elem).attr('id');
    const className = $(elem).attr('class');
    const name = $(elem).attr('name');

    [id, className, name].forEach(attr => {
      if (attr) {
        const words = attr.split(/[-_\s]+/);
        words.forEach(word => {
          const cleaned = word.toLowerCase().replace(/[0-9]/g, '');
          if (cleaned.length > 3 && cleaned.length < 20) {
            discoveredFields.add(cleaned);
          }
        });
      }
    });
  });

  // Check meta tags
  $('meta[property], meta[name]').each((i, elem) => {
    const property = $(elem).attr('property');
    const name = $(elem).attr('name');
    
    [property, name].forEach(attr => {
      if (attr) {
        const parts = attr.split(':');
        const lastPart = parts[parts.length - 1];
        if (lastPart && lastPart.length > 3) {
          discoveredFields.add(lastPart.toLowerCase());
        }
      }
    });
  });

  // Check labels
  $('label, dt, th').each((i, elem) => {
    const text = $(elem).text().trim().toLowerCase();
    const words = text.split(/\s+/);
    if (words.length === 1 && text.length > 3 && text.length < 20) {
      discoveredFields.add(text);
    }
  });

  // Filter out discovered fields that aren't in default fields
  return Array.from(discoveredFields).filter(field => 
    !DEFAULT_FIELDS.some(df => df.toLowerCase() === field.toLowerCase())
  );
};

// Scrape URL endpoint
exports.scrapeUrl = async (req, res) => {
  try {
    const { url, selectedFields } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    // Validate URL
    let validUrl;
    try {
      validUrl = new URL(url);
    } catch (e) {
      return res.status(400).json({ error: 'Invalid URL format' });
    }

    // Fetch the webpage
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      },
      timeout: 10000
    });

    const $ = cheerio.load(response.data);

    // Extract data for selected fields
    const scrapedData = {};
    const fieldsToScrape = selectedFields || DEFAULT_FIELDS;

    fieldsToScrape.forEach(field => {
      const data = extractFieldData($, field);
      if (data.length > 0) {
        scrapedData[field] = data;
      }
    });

    // Discover additional fields
    const extraFields = discoverFields($);

    // Get basic page info
    const pageInfo = {
      title: $('title').text() || '',
      description: $('meta[name="description"]').attr('content') || '',
      keywords: $('meta[name="keywords"]').attr('content') || ''
    };

    res.json({
      success: true,
      url: url,
      pageInfo: pageInfo,
      scrapedData: scrapedData,
      extraFields: extraFields.slice(0, 30), // Limit to 30 extra fields
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Scraping error:', error);
    
    if (error.code === 'ENOTFOUND') {
      return res.status(404).json({ error: 'Website not found' });
    }
    
    if (error.code === 'ETIMEDOUT') {
      return res.status(408).json({ error: 'Request timeout' });
    }

    res.status(500).json({ 
      error: 'Failed to scrape URL',
      message: error.message 
    });
  }
};

// Export to CSV endpoint
exports.exportToCsv = async (req, res) => {
  try {
    const { data, fields } = req.body;

    if (!data || !fields) {
      return res.status(400).json({ error: 'Data and fields are required' });
    }

    // Transform data for CSV export
    const rows = [];
    const maxLength = Math.max(...Object.values(data).map(arr => arr.length));

    for (let i = 0; i < maxLength; i++) {
      const row = {};
      fields.forEach(field => {
        row[field] = data[field] && data[field][i] ? data[field][i] : '';
      });
      rows.push(row);
    }

    // Convert to CSV
    const json2csvParser = new Parser({ fields });
    const csv = json2csvParser.parse(rows);

    // Send CSV file
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=scraped-data.csv');
    res.send(csv);

  } catch (error) {
    console.error('CSV export error:', error);
    res.status(500).json({ 
      error: 'Failed to export CSV',
      message: error.message 
    });
  }
};


