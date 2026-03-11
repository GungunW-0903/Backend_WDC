// ──────────────────────────────────────────────────
//  Express Application Setup
// ──────────────────────────────────────────────────
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');
const swaggerUi = require('swagger-ui-express');

const swaggerSpec = require('./config/swagger');
const errorHandler = require('./middleware/error.middleware');
const logger = require('./utils/logger');
const AppError = require('./utils/AppError');

// Import routes
const authRoutes = require('./routes/auth.routes');
const profileRoutes = require('./routes/profile.routes');

const app = express();

// ──────────────────────────────────────────────────
//  Global Middleware
// ──────────────────────────────────────────────────

// Security headers
app.use(helmet());

// CORS
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true, // allow cookies
  })
);

// Body parsing
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Cookie parser (for HttpOnly cookies — BONUS)
app.use(cookieParser());

// HTTP request logging → pipe to Winston
const morganStream = { write: (message) => logger.info(message.trim()) };
app.use(morgan('short', { stream: morganStream }));

// ──────────────────────────────────────────────────
//  Rate Limiting on Auth Endpoints (BONUS)
// ──────────────────────────────────────────────────
const authLimiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS, 10) || 15 * 60 * 1000, // 15 min
  max: parseInt(process.env.RATE_LIMIT_MAX, 10) || 10,
  standardHeaders: true,  // Return rate limit info in `RateLimit-*` headers
  legacyHeaders: false,
  message: {
    success: false,
    message:
      'Too many requests from this IP. Please try again after 15 minutes.',
  },
});

app.use('/api/auth', authLimiter);

// ──────────────────────────────────────────────────
//  API Routes
// ──────────────────────────────────────────────────

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
  });
});

// Auth routes
app.use('/api/auth', authRoutes);

// Profile routes
app.use('/api/profile', profileRoutes);

// ──────────────────────────────────────────────────
//  Swagger UI (interactive API docs)
// ──────────────────────────────────────────────────
app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: 'WDC Task 2 — API Documentation',
  })
);

// Serve swagger spec as JSON
app.get('/api-docs.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.send(swaggerSpec);
});

// ──────────────────────────────────────────────────
//  404 Handler
// ──────────────────────────────────────────────────
app.all('/{*splat}', (req, res, next) => {
  next(new AppError(`Cannot find ${req.originalUrl} on this server`, 404));
});

// ──────────────────────────────────────────────────
//  Global Error Handler
// ──────────────────────────────────────────────────
app.use(errorHandler);

module.exports = app;
