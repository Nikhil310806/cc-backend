const express = require('express');
const multer = require('multer');
const router = express.Router();

const {
  uploadCertificate,
  getLogs
} = require('../controllers/adminController');

const institutionAuth = require('../middleware/institutionAuth');

const upload = multer({ dest: 'uploads/' });

router.post('/upload', institutionAuth, upload.single('file'), uploadCertificate);


router.get('/logs', institutionAuth, getLogs);

module.exports = router;
