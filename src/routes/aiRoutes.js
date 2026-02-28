// server/src/routes/aiRoutes.js
const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');

// POST request aayegi /diagnose par
router.post('/diagnose', aiController.getDiagnosis);

module.exports = router;