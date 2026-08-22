const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const mongoSanitize = require('express-mongo-sanitize');
const rateLimit = require('express-rate-limit');

// Routes
const authRoutes = require('./routes/authRoutes');
const employeeRoutes = require('./routes/employeeRoutes');
const payrollRoutes = require('./routes/payrollRoutes');
const payslipRoutes = require('./routes/payslipRoutes');
const taxDeclarationRoutes = require('./routes/taxDeclarationRoutes');

// Error handlers
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

// Trust Render proxy
app.set('trust proxy', 1);

// ================================
// SECURITY & GENERAL MIDDLEWARE
// ================================

app.use(helmet());

app.use(
  cors({
    origin: (process.env.CORS_ORIGIN || '')
      .split(',')
      .map((origin) => origin.trim())
      .filter(Boolean),
    credentials: true,
  })
);

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

app.use(mongoSanitize());

app.use(compression());

// Logging
if (process.env.NODE_ENV !== 'test') {
  app.use(
    morgan(
      process.env.NODE_ENV === 'production'
        ? 'combined'
        : 'dev'
    )
  );
}

// ================================
// RATE LIMITING
// ================================

const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  message: {
    success: false,
    message: 'Too many requests. Please try again later.',
  },
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: {
    success: false,
    message: 'Too many login attempts. Please try again later.',
  },
});

// Apply general rate limiting to API routes
app.use('/api/', generalLimiter);

// Stronger rate limit for login
app.use('/api/auth/login', authLimiter);

// ================================
// HEALTH CHECK ROUTES
// ================================

// Render health check
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'ok',
    message: 'Dayflow HR backend is running',
    timestamp: new Date().toISOString(),
  });
});

// API health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'ok',
    message: 'Dayflow HR API is running',
    timestamp: new Date().toISOString(),
  });
});

// ================================
// API ROUTES
// ================================

app.use('/api/auth', authRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/payroll', payrollRoutes);
app.use('/api/payslips', payslipRoutes);
app.use('/api/tax-declarations', taxDeclarationRoutes);

// ================================
// ERROR HANDLING
// ================================

// Handle routes that do not exist
app.use(notFound);

// Central error handler
app.use(errorHandler);

module.exports = app;