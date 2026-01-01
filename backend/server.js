// backend/server.js
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const http = require('http');
const socketIo = require('socket.io');
require('dotenv').config();

const NotificationService = require('./Services/NotificationService');

const app = express();
const server = http.createServer(app);

// Socket.IO setup
const io = socketIo(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    credentials: true
  }
});

// Initialize notification service
const notificationService = new NotificationService(io);

// Make notification service available globally
app.set('notificationService', notificationService);

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/business_game', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

connectDB();

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  // Join user-specific room
  socket.on('join', (userId) => {
    socket.join(`user:${userId}`);
    console.log(`User ${userId} joined their notification room`);
  });
  
  // Leave user-specific room
  socket.on('leave', (userId) => {
    socket.leave(`user:${userId}`);
    console.log(`User ${userId} left their notification room`);
  });
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Routes
app.use('/api/organization', require('./routes/organization'));
app.use('/api/marketing-decisions', require('./Routes/MarketingDecisionRoutes'));
app.use('/api/marketing-kpis', require('./Routes/MarketingKPIRoutes'));
app.use('/api/marketing-chatbot', require('./Routes/MarketingChatbotRoute'));
app.use('/api/notifications', require('./Routes/NotificationRoutes'));

// Test route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Marketing Direction Backend API is running!',
    endpoints: {
      organization: '/api/organization',
      decisions: '/api/marketing-decisions',
      kpis: '/api/marketing-kpis',
      chatbot: '/api/marketing-chatbot',
      notifications: '/api/notifications'
    }
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    socketio: io.engine.clientsCount > 0 ? 'active' : 'inactive',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 API: http://localhost:${PORT}`);
  console.log(`💊 Health: http://localhost:${PORT}/health`);
  console.log(`🔌 Socket.IO ready`);
});

module.exports = { app, io, notificationService };