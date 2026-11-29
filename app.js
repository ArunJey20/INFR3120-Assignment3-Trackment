// Connects Trackment to MongoDB
const configureMongoose = require('./config/mongoose');
const db = configureMongoose();

// Imports Express
var express = require('express');

// Creates the Express application
var app = express();
// Allows the application to receive assignment data
const bodyParser = require('body-parser');

app.use(bodyParser.urlencoded({
    extended: true
}));

app.use(bodyParser.json());



// Sets EJS as the view engine
app.set('view engine', 'ejs');

// Displays the home page
app.get('/', function(req, res) {
    res.render('index', { title: 'Trackment' });
});

// Allows access to the public folder
app.use(express.static('public'));

// Connects the assignment routes
require('./app/routes/assignments.server.routes.js')(app);

// Displays the assignments page
app.get('/manage-assignments', function(req, res, next) {
    const Assignment = require('mongoose').model('Assignment');

    Assignment.find({}, (err, assignments) => {
        if (err) {
            return next(err);
        } else {
            res.render('assignments', {
                title: 'My Assignments',
                assignments: assignments
            });
        }
    });
});

// Starts the server on port 3000
app.listen(3000);
console.log('Server running at http://localhost:3000/');


// Exports the application
module.exports = app;