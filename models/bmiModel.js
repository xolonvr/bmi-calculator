function toNumber(value) {
  if (typeof value === 'number') return value;
  if (typeof value === 'string' && value.trim() !== '') return Number(value);
  return NaN;
}

function isPositiveNumber(value) {
  return Number.isFinite(value) && value > 0;
}

function getCategory(bmi) {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal weight';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
}

function calculateBmi(weightInput, heightInput) {
  const weight = toNumber(weightInput);
  const height = toNumber(heightInput);

  if (!isPositiveNumber(weight)) {
    return { error: 'Weight must be a positive number (kg).' };
  }
  if (!isPositiveNumber(height)) {
    return { error: 'Height must be a positive number (m).' };
  }

  const bmi = weight / (height * height);
  if (!isPositiveNumber(bmi)) {
    return { error: 'Weight and height values are out of range.' };
  }

  return { bmi: Number(bmi.toFixed(2)), category: getCategory(bmi) };
}

module.exports = { calculateBmi };
