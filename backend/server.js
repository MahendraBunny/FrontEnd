// Load environment variables first
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const connectDB = require('./config/db');
const authRoutes = require('./routes/auth.routes');
const emailRoutes = require('./routes/email.routes');
const chatRoutes = require('./routes/chat.routes');
const quizRoutes = require('./routes/quiz.routes');

const app = express();
const PORT = process.env.PORT || 5000;

console.log('🚀 Starting Agentic AI Backend Server...');
console.log('📍 Environment:', process.env.NODE_ENV || 'development');
console.log('📍 Port:', PORT);

// Connect to database
connectDB();

// Middleware
app.use(cors({
  origin: true, // Allow all origins for development
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`📨 ${req.method} ${req.path} - ${new Date().toISOString()}`);
  next();
});

// Routes
app.get('/', (req, res) => {
  res.json({ 
    message: 'Agentic AI Backend API Running 🚀',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

app.get('/api/health', (req, res) => {
  const dbState = mongoose.connection.readyState;
  res.json({
    success: true,
    message: 'Server is healthy',
    database: {
      connected: dbState === 1,
      name: mongoose.connection.name || 'agentic_ai_lms',
      host: mongoose.connection.host || 'MongoDB Atlas',
      state: dbState
    },
    timestamp: new Date().toISOString()
  });
});

// Legacy db-status route for compatibility
app.get('/db-status', (req, res) => {
  const dbState = mongoose.connection.readyState;
  res.json({
    connected: dbState === 1,
    name: mongoose.connection.name || 'agentic_ai_lms',
    host: mongoose.connection.host || 'MongoDB Atlas'
  });
});

// Auth routes
app.use('/api/auth', authRoutes);

// Email routes
app.use('/api/email', emailRoutes);

// Chat routes
app.use('/api/chat', chatRoutes);

// Quiz routes
app.use('/api/quiz', quizRoutes);

// Global error handling middleware
app.use((err, req, res, next) => {
  console.error('❌ Unhandled Server Error:', err);
  console.error('📁 Error stack:', err.stack);
  
  // Don't leak error details in production
  const message = process.env.NODE_ENV === 'production' 
    ? 'Internal server error' 
    : err.message;

  res.status(500).json({
    success: false,
    message: message,
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use('*', (req, res) => {
  console.log('❌ 404 - Route not found:', req.originalUrl);
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(PORT, () => {
  console.log('✅ Server running on port', PORT);
  console.log(`📍 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🔐 Auth endpoints: http://localhost:${PORT}/api/auth`);
  console.log('🎯 Backend ready for requests!');
});