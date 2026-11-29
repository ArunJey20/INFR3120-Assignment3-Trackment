// Imports the Assignment model
const Assignment = require('mongoose').model('Assignment');

// Creates a new assignment
exports.create = function (req, res, next) {
    const assignment = new Assignment(req.body);

    assignment.save((err) => {
        if (err) {
            return next(err);
        } else {
            res.redirect('/manage-assignments');
        }
    });
};

// Displays all assignments
exports.list = function (req, res, next) {
    Assignment.find({}, (err, assignments) => {
        if (err) {
            return next(err);
        } else {
            res.status(200).json(assignments);
        }
    });
};

// Updates an existing assignment
exports.update = function (req, res, next) {
    Assignment.update(
        { _id: req.params.assignmentId },
        { $set: req.body },
        (err, result) => {
            if (err) {
                return next(err);
            } else {
                res.status(200).json(result);
            }
        }
    );
};

// Deletes an existing assignment
exports.delete = function (req, res, next) {
    Assignment.remove(
        { _id: req.params.assignmentId },
        (err, result) => {
            if (err) {
                return next(err);
            } else {
                res.status(200).json(result);
            }
        }
    );
};