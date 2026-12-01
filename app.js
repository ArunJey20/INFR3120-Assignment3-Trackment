// Connects Trackment to MongoDB
const configureMongoose = require('./config/mongoose');
const db = configureMongoose();

// Imports Express and Passport
var express = require('express');
var passport = require('./config/passport');
var session = require('express-session');
const bodyParser = require('body-parser');

// Creates the Express application
var app = express();

app.set('trust proxy', 1);

app.use(bodyParser.urlencoded({
    extended: true
}));

app.use(bodyParser.json());

// Sets up login sessions
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: process.env.NODE_ENV === 'production'
    }
}));

app.use(passport.initialize());
app.use(passport.session());

// Makes the logged in user available to EJS
app.use(function (req, res, next) {
    res.locals.user = req.user;
    next();
});

// Sets EJS as the view engine
app.set('view engine', 'ejs');

// Google login
app.get('/auth/google', passport.authenticate('google', {
    scope: ['profile', 'email']
}));

app.get('/auth/google/callback',
    passport.authenticate('google', {
        failureRedirect: '/',
        successRedirect: '/manage-assignments'
    })
);

// GitHub login
app.get('/auth/github', passport.authenticate('github'));

app.get('/auth/github/callback',
    passport.authenticate('github', {
        failureRedirect: '/',
        successRedirect: '/manage-assignments'
    })
);

// Logs the user out
app.get('/logout', function (req, res, next) {
    req.logout(function (err) {
        if (err) {
            return next(err);
        }
        res.redirect('/');
    });
});

// Displays the home page
app.get('/', function (req, res) {
    res.render('index', { title: 'Trackment' });
});

// Allows access to the public folder
app.use(express.static('public'));

// Connects the assignment routes
require('./app/routes/assignments.server.routes.js')(app);

// Displays the assignments page
app.get('/manage-assignments', function (req, res, next) {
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

// Starts the server
app.listen(process.env.PORT || 3000);
console.log('Server running');

// Exports the application
module.exports = app;