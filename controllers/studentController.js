const Certificate = require('../models/Certificate');

exports.getStudentCertificates = async (req, res) => {
    try {
        const studentId = req.user.studentId;

        const certificates = await Certificate.find({ studentId });

        res.json(certificates);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};