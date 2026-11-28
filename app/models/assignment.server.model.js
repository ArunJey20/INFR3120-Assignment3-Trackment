// Imports Mongoose
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Defines the information stored for each assignment
const AssignmentSchema = new Schema({
    title: String,
    course: String,
    dueDate: String,
    status: String
});

// Creates the Assignment model
mongoose.model('Assignment', AssignmentSchema);
