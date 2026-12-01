document.addEventListener("DOMContentLoaded", function () {
//FORM 1: BMI CALCULATOR
	const bmiForm = document.getElementById("calculator");
	const bmiResult = document.getElementById("bmi-result");

	if (bmiForm && bmiResult) {
		bmiForm.addEventListener("submit", function (e) {
			e.preventDefault();

			const heightEl = document.getElementById("height");
			const weightEl = document.getElementById("weight");

			const heightCm = heightEl ? parseFloat(heightEl.value) : NaN;
			const weightKg = weightEl ? parseFloat(weightEl.value) : NaN;

			if (!heightCm || !weightKg || heightCm <= 0 || weightKg <= 0) {
				bmiResult.innerHTML = `<div class="alert alert-danger" role="alert">Please enter valid height and weight.</div>`;
				return;
			}

			const bmi = (weightKg / ((heightCm / 100) ** 2)).toFixed(1);

			let status = "Normal weight";
			if (bmi < 18.5) status = "Underweight";
			else if (bmi >= 25) status = "Overweight";

			bmiResult.innerHTML = `
				<h4>Your results</h4>
				<p><strong>BMI: ${bmi}</strong> (${status})</p>
				<p>Normal range is generally 18.5 – 24.9.</p>
			`;
		});
	}
//FORM 2: CONSULTATION REQUEST