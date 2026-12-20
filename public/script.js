const form = document.getElementById('bmi-form');
const resultBox = document.getElementById('result');

const categoryClasses = {
  'Underweight': 'underweight',
  'Normal weight': 'normal',
  'Overweight': 'overweight',
  'Obese': 'obese',
};

function showMessage(text, cssClass) {
  resultBox.textContent = text;
  resultBox.className = `result ${cssClass}`;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  try {
    const response = await fetch('/calculate-bmi', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        weight: form.elements.weight.value,
        height: form.elements.height.value,
      }),
    });
    const data = await response.json();

    if (!response.ok) {
      showMessage(data.error, 'error');
      return;
    }
    showMessage(`${data.bmi.toFixed(2)} - ${data.category}`, categoryClasses[data.category]);
  } catch (error) {
    showMessage('Could not reach the server. Please try again.', 'error');
  }
});
