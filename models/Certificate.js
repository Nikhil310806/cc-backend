const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema({
    studentId: String,
    institutionId: String,
    certificateName: String,
    fileName: String,
    filePath: String,
    hash: String,
    txHash: String,
    issueDate: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Certificate", certificateSchema);