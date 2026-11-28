// Imports Mongoose
const mongoose = require('mongoose');

// Connects to the MongoDB database
module.exports = function() {
    const db = mongoose.connect(process.env.MONGODB_URI);

    // Registers the Assignment model
    require('../app/models/assignment.server.model');

    return db;
};