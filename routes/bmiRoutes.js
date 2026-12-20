const express = require('express');
const { showForm, handleCalculateBmi } = require('../controllers/bmiController');

const router = express.Router();

router.get('/', showForm);
router.post('/calculate-bmi', handleCalculateBmi);

module.exports = router;
