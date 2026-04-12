const mongoose = require('mongoose');

// Define what data we want to store for a student
const StudentSchema = new mongoose.Schema({
  name: String,
  email: String,
  course: String
});

module.exports = mongoose.model('Student', StudentSchema);