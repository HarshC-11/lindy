var cors = require('cors')

// Load environment variables from .env file for local development
require('dotenv').config();

const connectToMongo = require('./db');

// MongoDB connection
connectToMongo().catch(err => {
    console.error('Failed to connect to MongoDB', err);
    process.exit(1);
});

// Express server setup
const express = require('express');
const app = express();
const port = process.env.PORT || 5000;

app.use(cors({
  origin: 'http://localhost:3000', // React app origin
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'auth-token'],
  credentials: true
}));

app.use(express.json());

// available Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes'));

app.listen(port, () => {
    console.log(`Example app listening on port : http://localhost:${port}`)
})
