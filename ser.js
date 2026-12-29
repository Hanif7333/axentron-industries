const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 1. Custom Request Logging Middleware (Server activity trace panrathukku)
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} request received for: ${req.url}`);
  next();
});

// 2. Security & CORS Headers Middleware
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  next();
});

// 3. Built-in Middleware for Static files & Payload parsing
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// 4. Express Multi-Page Routing
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

app.get('/services', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'services.html'));
});

app.get('/technologies', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'technologies.html'));
});

// ADDED: Projects Case Studies Route
app.get('/projects', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'projects.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// 5. Enhanced AJAX Contact Form Handler API with Validation
app.post('/api/contact', (req, res) => {
  const { name, email, service, message } = req.body;

  // Basic validation check
  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: 'Name, email, and message fields are required.'
    });
  }

  console.log(`[SECURE INQUIRY RECEIVED] Name: ${name} | Email: ${email} | Service: ${service || 'General'}`);
  
  // Simulate successful processing response
  res.status(200).json({
    success: true,
    message: 'Thank you! Your project inquiry has been securely received by AXENTRON INDUSTRIES team.'
  });
});

// 6. 404 Fallback Route for Undefined URLs
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 7. Global Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('[SERVER ERROR]:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal server error occurred. Please try again later.'
  });
});

// 8. Start Server Listener
app.listen(PORT, () => {
  console.log(`AXENTRON Corporate Server active and secured at http://localhost:${PORT}`);
});