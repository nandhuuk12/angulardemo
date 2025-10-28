const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Quote submission endpoint
app.post('/api/quotes', (req, res) => {
  try {
    const quote = req.body;
    
    // Validation
    const required = ['name', 'email', 'phone', 'eventType', 'eventDate', 'location', 'guestCount'];
    const missing = required.filter(field => !quote[field]);
    
    if (missing.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missing.join(', ')}`
      });
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(quote.email)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email address'
      });
    }
    
    // Phone validation
    const phoneRegex = /^[\+]?[1-9][\d\s\-\(\)]{7,15}$/;
    if (!phoneRegex.test(quote.phone)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid phone number'
      });
    }
    
    // Guest count validation
    if (isNaN(quote.guestCount) || quote.guestCount < 1) {
      return res.status(400).json({
        success: false,
        message: 'Guest count must be a positive number'
      });
    }
    
    // Add timestamp and ID
    const quoteData = {
      id: Date.now().toString(),
      ...quote,
      submittedAt: new Date().toISOString(),
      status: 'pending'
    };
    
    // Save to file (in production, save to database)
    const quotesFile = path.join(__dirname, 'quotes.json');
    let quotes = [];
    
    if (fs.existsSync(quotesFile)) {
      const data = fs.readFileSync(quotesFile, 'utf8');
      quotes = JSON.parse(data);
    }
    
    quotes.push(quoteData);
    fs.writeFileSync(quotesFile, JSON.stringify(quotes, null, 2));
    
    // Log the quote
    console.log('New quote received:', {
      id: quoteData.id,
      name: quote.name,
      eventType: quote.eventType,
      eventDate: quote.eventDate,
      guestCount: quote.guestCount,
      location: quote.location
    });
    
    // Send success response
    res.json({
      success: true,
      message: 'Quote request submitted successfully! We will contact you within 24 hours.',
      quoteId: quoteData.id
    });
    
  } catch (error) {
    console.error('Error processing quote:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error. Please try again later.'
    });
  }
});

// Get all quotes (admin endpoint)
app.get('/api/quotes', (req, res) => {
  try {
    const quotesFile = path.join(__dirname, 'quotes.json');
    
    if (!fs.existsSync(quotesFile)) {
      return res.json({ quotes: [] });
    }
    
    const data = fs.readFileSync(quotesFile, 'utf8');
    const quotes = JSON.parse(data);
    
    res.json({ 
      quotes: quotes.sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt))
    });
    
  } catch (error) {
    console.error('Error fetching quotes:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching quotes'
    });
  }
});

// Get quote by ID
app.get('/api/quotes/:id', (req, res) => {
  try {
    const { id } = req.params;
    const quotesFile = path.join(__dirname, 'quotes.json');
    
    if (!fs.existsSync(quotesFile)) {
      return res.status(404).json({
        success: false,
        message: 'Quote not found'
      });
    }
    
    const data = fs.readFileSync(quotesFile, 'utf8');
    const quotes = JSON.parse(data);
    const quote = quotes.find(q => q.id === id);
    
    if (!quote) {
      return res.status(404).json({
        success: false,
        message: 'Quote not found'
      });
    }
    
    res.json({ quote });
    
  } catch (error) {
    console.error('Error fetching quote:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching quote'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    service: 'Nans Catering API'
  });
});

// Catch-all for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint not found'
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🍽️ Nans Catering API Server running on port ${PORT}`);
  console.log(`\n🔗 Available endpoints:`);
  console.log(`   POST http://localhost:${PORT}/api/quotes - Submit quote request`);
  console.log(`   GET  http://localhost:${PORT}/api/quotes - List all quotes`);
  console.log(`   GET  http://localhost:${PORT}/api/quotes/:id - Get specific quote`);
  console.log(`   GET  http://localhost:${PORT}/api/health - Health check`);
  console.log(`\n📊 Quotes will be saved to: quotes.json\n`);
});

module.exports = app;
