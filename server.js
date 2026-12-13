const express = require('express');
const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>BMI Calculator</title>
          <link rel="stylesheet" href="/style.css" />
        </head>
        <body>
          <div class="container">
            <h1>BMI Calculator</h1>
            <form action="/calculate-bmi" method="POST">
              <input type="number" name="weight" step="any" placeholder="Weight (kg)" required />
              <input type="number" name="height" step="any" placeholder="Height (m)" required />
              <button type="submit">Calculate BMI</button>
            </form>
          </div>
        </body>
        </html>
    `);
    });

app.post('/calculate-bmi', (req, res) => {
    const w = parseFloat(req.body.weight);
    const h = parseFloat(req.body.height);

    if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) {
        return res.send(`
            <script>
              alert('Please enter valid weight and height values.');
              window.location.href = '/';
            </script>
        `);
    }

    const bmi = w / (h * h);
    const bmiRounded = bmi.toFixed(2);

    let category = '';
    let cssClass = '';

    if (bmi < 18.5) {
        category = 'Underweight';
        cssClass = 'underweight';
    } else if (bmi < 24.9) {
        category = 'Normal weight';
        cssClass = 'normal';
    } else if (bmi < 29.9) {
        category = 'Overweight';
        cssClass = 'overweight';
    }       else {
        category = 'Obesity';
        cssClass = 'obese';
    }

    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>BMI Result</title>
          <link rel="stylesheet" href="/style.css" />
        </head>
        <body>
          <div class="container">
            <h1>Your BMI</h1>
            <div class="result ${cssClass}">${bmiRounded} - ${category}</div>
            <p><a href="/">Calculate again</a></p>
          </div>
        </body>
        </html>
    `);
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});