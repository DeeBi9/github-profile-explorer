require('dotenv').config();

const express = require('express');
const cors = require('cors');
const githubRouter = require('./routes/github');

const app = express();

const corsOrigin = process.env.CORS_ORIGIN;
if (corsOrigin) {
  app.use(cors({ origin: corsOrigin.trim() }));
} else {
  app.use(cors());
}

app.use(express.json());
app.use('/api', githubRouter);

module.exports = app;
