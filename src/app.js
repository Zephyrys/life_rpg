// Init Express
const express = require('express');

// Init app 
const app = express()

// JSON PARCER
app.use(express.json())

// ROUTES
// HOME ROUTE (TEST)
const routes = require('./routes')

// Using routes (TEST)
app.use(routes)

// Export
module.exports = app;