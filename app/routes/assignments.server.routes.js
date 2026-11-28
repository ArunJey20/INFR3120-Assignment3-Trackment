// Imports the assignments controller
const assignments = require('../controllers/assignments.server.controller');

// Defines the assignment routes
module.exports = function(app) {
    app.route('/assignments')
        .post(assignments.create)
        .get(assignments.list);

    app.route('/assignments/:assignmentId')
        .put(assignments.update)
        .delete(assignments.delete);
};