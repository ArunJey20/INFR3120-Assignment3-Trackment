// Imports Mongoose
const mongoose = require('mongoose');

// Connects to the MongoDB database
module.exports = function() {
    const db = mongoose.connect(process.env.MONGODB_URI);
    return db;
};