const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Mock Authentication Middleware
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: No token provided' });
  }
  
  // In a real app, verify Firebase Auth token here
  // For now, we just mock the decoded user
  req.user = { id: 'mock-user-id', role: 'fan' };
  next();
};

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'api-gateway' });
});

// Protected route example
app.get('/api/protected', authMiddleware, (req, res) => {
  res.status(200).json({ message: 'You have accessed a protected route', user: req.user });
});

app.listen(PORT, () => {
  console.log(`API Gateway is running on port ${PORT}`);
});
