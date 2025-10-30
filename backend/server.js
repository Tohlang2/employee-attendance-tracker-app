
const express = require('express');
const cors = require('./middleware/cors');
const { initDatabase } = require('./config/database');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize database
initDatabase();

// Middleware
app.use(cors);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Log all requests
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Test routes
app.get('/api/health', (req, res) => {
  res.json({ 
    message: 'Backend server is running!',
    timestamp: new Date().toISOString(),
    port: PORT
  });
});

app.get('/api/test-db', (req, res) => {
  const { connection } = require('./config/database');
  
  connection.query('SELECT 1 + 1 AS solution', (err, results) => {
    if (err) {
      console.error('Database test failed:', err);
      return res.status(500).json({ 
        error: 'Database connection failed', 
        details: err.message 
      });
    }
    res.json({ 
      message: 'Database connection successful!',
      databaseTest: results[0].solution,
      timestamp: new Date().toISOString()
    });
  });
});

// Routes
app.use('/api/attendance', require('./routes/attendance'));

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Employee Attendance Tracker API',
    endpoints: {
      health: '/api/health',
      testDB: '/api/test-db',
      attendance: {
        getAll: 'GET /api/attendance',
        create: 'POST /api/attendance',
        delete: 'DELETE /api/attendance/:id',
        byDate: 'GET /api/attendance/date/:date',
        search: 'GET /api/attendance/search/:query'
      }
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error stack:', err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!',
    details: err.message
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Route not found',
    path: req.url,
    method: req.method
  });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log('='.repeat(50));
  console.log('🚀 Employee Attendance Tracker Backend');
  console.log('='.repeat(50));
  console.log(`📍 Server running on: http://localhost:${PORT}`);
  console.log(`🔍 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🗄️  Database test: http://localhost:${PORT}/api/test-db`);
  console.log(`📊 Attendance API: http://localhost:${PORT}/api/attendance`);
  console.log('='.repeat(50));
  console.log('📝 Ready to accept requests...');
});