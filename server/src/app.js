require('dotenv').config();

const express = require('express');
const cors = require('cors');
const githubRouter = require('./routes/github');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', githubRouter);

module.exports = app;
