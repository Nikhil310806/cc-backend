const express = require('express');
const router = express.Router();
const { getStudentCertificates } = require('../controllers/studentController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/student', authMiddleware, getStudentCertificates);
module.exports = router;