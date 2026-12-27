const mongoose = require('mongoose');

const institutionSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String,
    institutionId: String
});

module.exports = mongoose.model("Institution", institutionSchema);