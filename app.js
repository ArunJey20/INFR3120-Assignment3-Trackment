// Connects Trackment to MongoDB
const configureMongoose = require('./config/mongoose');
const db = configureMongoose();

// Imports Express
var express = require('express');

// Creates the Express application
var app = express();

// Sets EJS as the view engine
app.set('view engine', 'ejs');

// Displays the home page
app.get('/', function(req, res) {
    res.render('index', { title: 'Trackment' });
});

// Allows access to the public folder
app.use(express.static('public'));

// Starts the server on port 3000
app.listen(3000);
console.log('Server running at http://localhost:3000/');

// Exports the application
module.exports = app;