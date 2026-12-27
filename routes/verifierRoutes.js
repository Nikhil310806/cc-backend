const express = require('express');
const multer = require('multer');
const router = express.Router();
const { verifyCertificate,verifyByHash } = require('../controllers/verifierController');

const upload = multer({ dest: 'uploads/' });

router.post('/verify', upload.single('file'), verifyCertificate);
router.post('/verify-hash', verifyByHash);
module.exports = router;