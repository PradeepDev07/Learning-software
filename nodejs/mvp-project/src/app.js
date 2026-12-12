const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const morgan = require('morgan');
const env = require('./config/env');
const errorHandler = require('./middleware/error-handler');

const app = express();

app.use(helmet());
app.use(cors({ origin: env.corsOrigin }));
app.use(express.json({ limit: '100kb' }));
app.use(morgan(env.nodeEnv === 'production' ? 'combined' : 'dev'));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }));

app.get('/api/health', (req, res) => res.status(200).json({ status: 'ok' }));

// TODO: mount auth, product, customer-order and admin-order routers.
app.use((req, res) => res.status(404).json({
  error: { code: 'NOT_FOUND', message: 'Route not found' }
}));
app.use(errorHandler);

module.exports = app;
