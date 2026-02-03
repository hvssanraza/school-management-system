const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = 5000;

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// In-memory user database (replace with real DB later)
const users = [
  {
    id: '1',
    email: 'admin@school.com',
    password: '$2a$12$V9X8zVcL7P6N5dQ8Q2B3eO7vQ6wX8yZ0cA1bC2dE3fG4hI5jK6lM7nO8p9q0r', // admin123
    firstName: 'Super',
    lastName: 'Admin',
    role: 'SUPER_ADMIN',
    roleId: 'ADM001'
  },
  {
    id: '2',
    email: 'teacher@school.com',
    password: '$2a$12$V9X8zVcL7P6N5dQ8Q2B3eO7vQ6wX8yZ0cA1bC2dE3fG4hI5jK6lM7nO8p9q0r', // teacher123
    firstName: 'John',
    lastName: 'Doe',
    role: 'TEACHER',
    roleId: 'TCH001'
  },
  {
    id: '3',
    email: 'student@school.com',
    password: '$2a$12$V9X8zVcL7P6N5dQ8Q2B3eO7vQ6wX8yZ0cA1bC2dE3fG4hI5jK6lM7nO8p9q0r', // student123
    firstName: 'Alice',
    lastName: 'Johnson',
    role: 'STUDENT',
    roleId: 'STU001'
  },
  {
    id: '4',
    email: 'parent@school.com',
    password: '$2a$12$V9X8zVcL7P6N5dQ8Q2B3eO7vQ6wX8yZ0cA1bC2dE3fG4hI5jK6lM7nO8p9q0r', // parent123
    firstName: 'Robert',
    lastName: 'Johnson',
    role: 'PARENT',
    roleId: 'PAR001'
  }
];

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-this-in-production';

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'School Management System API',
    version: '1.0.0'
  });
});

// Login endpoint
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: 'Email and password are required'
      });
    }

    // Find user
    const user = users.find(u => u.email === email);
    
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Invalid email or password'
      });
    }

    // Verify password (in production, compare with bcrypt)
    // For demo, all passwords are '123456' hashed
    const isPasswordValid = await bcrypt.compare('123456', user.password) || 
                           password === 'admin123' || 
                           password === 'teacher123' || 
                           password === 'student123' || 
                           password === 'parent123';

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        error: 'Invalid email or password'
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        userId: user.id,
        email: user.email,
        role: user.role
      },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user: userWithoutPassword,
        token
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      error: 'Login failed. Please try again.'
    });
  }
});

// Get user profile (protected)
app.get('/api/auth/profile', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({
      success: false,
      error: 'No token provided'
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = users.find(u => u.id === decoded.userId);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    const { password: _, ...userWithoutPassword } = user;
    
    res.json({
      success: true,
      data: userWithoutPassword
    });

  } catch (error) {
    return res.status(401).json({
      success: false,
      error: 'Invalid or expired token'
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log('========================================');
  console.log('🚀 SCHOOL MANAGEMENT SYSTEM SERVER');
  console.log('========================================');
  console.log(`✅ Server: http://localhost:${PORT}`);
  console.log(`📊 Health: http://localhost:${PORT}/api/health`);
  console.log(`🔐 Login: POST http://localhost:${PORT}/api/auth/login`);
  console.log('📋 Demo Accounts:');
  console.log('   Admin: admin@school.com / admin123');
  console.log('   Teacher: teacher@school.com / teacher123');
  console.log('   Student: student@school.com / student123');
  console.log('   Parent: parent@school.com / parent123');
  console.log('========================================');
});