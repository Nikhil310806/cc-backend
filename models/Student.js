const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    studentId: String,
    institutions: [String],
    password: String
});

module.exports = mongoose.model("Student", studentSchema);