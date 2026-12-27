const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const multer = require('multer');
const Certificate = require('../models/Certificate');

const UPLOAD_DIR = path.join(__dirname, '..', 'uploads');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, UPLOAD_DIR);
    },
    filename: (req, file, cb) => {
        const safeName = path.basename(file.originalname).replace(/\s+/g, '_');
        cb(null, `${Date.now()}-${safeName}`);
    }
});

exports.upload = multer({ storage });

exports.uploadCertificate = async (req, res) => {
    try {
        const { studentName, studentId } = req.body;
        const institutionId = req.institution?.institutionId || "ADMIN";

        if (!req.file) {
            return res.status(400).json({ error: "No file uploaded" });
        }

        const file = fs.readFileSync(req.file.path);
        const hash = crypto.createHash('sha256').update(file).digest('hex');
        const formattedHash = "0x" + hash;

        const cert = await Certificate.create({
            studentName,
            studentId,
            institutionId,
            fileName: req.file.originalname,
            filePath: `/uploads/${req.file.filename}`,
            hash: formattedHash
        });

        res.json({
            message: "Uploaded successfully",
            cert
        });

    } catch (err) {
        if (req.file?.path && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
        res.status(500).json({ error: err.message });
    }
};

exports.getLogs = async (req, res) => {
    try {
        const institutionId = req.institution?.institutionId || "ADMIN";
        const logs = await Certificate.find({ institutionId });
        res.json(logs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
