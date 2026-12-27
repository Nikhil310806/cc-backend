const express = require('express');
const router = express.Router();

const {
  loginInstitution,
  registerInstitution
} = require('../controllers/institutionAuthController');

router.post('/institution/register', registerInstitution);
router.post('/institution/login', loginInstitution);

module.exports = router;