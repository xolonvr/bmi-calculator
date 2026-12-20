const fs = require('node:fs/promises');
const path = require('node:path');
const { calculateBmi } = require('../models/bmiModel');

const formPath = path.join(__dirname, '..', 'views', 'index.html');

async function showForm(req, res, next) {
  try {
    const html = await fs.readFile(formPath, 'utf8');
    res.status(200).type('html').send(html);
  } catch (error) {
    next(error);
  }
}

function handleCalculateBmi(req, res) {
  const { weight, height } = req.body || {};
  const result = calculateBmi(weight, height);

  if (result.error) {
    return res.status(400).json({ error: result.error });
  }
  res.status(200).json(result);
}

module.exports = { showForm, handleCalculateBmi };
