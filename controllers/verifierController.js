const fs = require('fs');
const crypto = require('crypto');
const Certificate = require('../models/Certificate');

const normalizeHash = (hash) => {
    if (!hash || typeof hash !== 'string') return '';
    const cleaned = hash.trim().toLowerCase();
    return cleaned.startsWith('0x') ? cleaned : '0x' + cleaned;
};

exports.verifyCertificate = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No file uploaded" });
        }

        const filePath = req.file.path;
        const file = fs.readFileSync(filePath);
        fs.unlinkSync(filePath);

        const hash = crypto.createHash('sha256').update(file).digest('hex');
        const formattedHash = "0x" + hash;

        const cert = await Certificate.findOne({ hash: formattedHash });

        res.json({
            hash: formattedHash,
            valid: Boolean(cert),
            certificate: cert || null
        });

    } catch (err) {
        if (req.file?.path && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
        res.status(500).json({ error: err.message });
    }
};

exports.verifyByHash = async (req, res) => {
    try {
        const formattedHash = normalizeHash(req.body.hash);

        const cert = await Certificate.findOne({ hash: formattedHash });

        if (!cert) {
            return res.json({ valid: false });
        }

        res.json({
            valid: true,
            certificate: cert
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
