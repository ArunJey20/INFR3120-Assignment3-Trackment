// Imports the assignments controller
const assignments = require('../controllers/assignments.server.controller');

// Checks if the user is logged in
function isLoggedIn(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }
    res.status(401).send('Please log in first.');
}

// Defines the assignment routes
module.exports = function(app) {
    app.route('/assignments')
        .post(isLoggedIn, assignments.create)
        .get(assignments.list);

    app.route('/assignments/:assignmentId')
        .put(isLoggedIn, assignments.update)
        .delete(isLoggedIn, assignments.delete);
};