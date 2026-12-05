
//FORM 1: BMI CALCULATOR
const form = document.getElementById("calculator");
const resultBMI = document.getElementById("bmi-result");

// Listen for the event when the user clicks the Submit button (Calculate BMI)
form.addEventListener("submit", function(event) {
	
	// Prevent the browser from automatically reloading the page when the submit button is clicked
    event.preventDefault();
	// 1. Get values ​​from input values
    var ageRaw = document.getElementById("bmi-age").value;
    var heightRaw = document.getElementById("height").value;
    var weightRaw = document.getElementById("weight").value;
    var ethnicity = document.getElementById("ethnicity").value;
	
	// Check the required values (Age, Height, Weight)
    if (ageRaw === "") {
        resultBMI.innerHTML = "<p>Please enter your age.</p>";
        return;
    }
    if (heightRaw === "") {
        resultBMI.innerHTML = "<p>Please enter your height (cm).</p>";
        return;
    }
    if (weightRaw === "") {
        resultBMI.innerHTML = "<p>Please enter your weight (kg).</p>";
        return;
    }
    
	var age = parseInt(ageRaw, 10);
    var heightCm = parseFloat(heightRaw);
    var weightKg = parseFloat(weightRaw);
	
	// Check age limits
    if (isNaN(age) || age < 18) {
        resultBMI.innerHTML = "<p>You must be 18+ to use this calculator.</p>";
        return;
    }
    if (age > 120) {
        resultBMI.innerHTML = "<p>Please enter a valid age between 18 and 120.</p>";
        return;
    }
	
	// 2. Calculate BMI: Weight (kg) / (Height (m) * Height (m))
	var heightM = heightCm / 100;
    var bmi = weightKg / (heightM * heightM);
	
	// Round the BMI to one decimal place
    var bmiRounded = bmi.toFixed(1);
	
	// 3. Classifying health status based on BMI
    var status = "";
    var advice = "";
	
	// Note: For Asians, the threshold for being overweight is slightly lower (starting at 23.0)
    if (ethnicity === "asian") {
        if (bmi < 18.5) {
            status = "Underweight";
            advice = "You should eat a more nutrient-dense diet to gain healthy weight.";
        } else if (bmi >= 18.5 && bmi < 23) {
            status = "Normal weight";
            advice = "Great job! Keep maintaining your balanced diet and regular exercise.";
        } else if (bmi >= 23 && bmi < 25) {
            status = "Overweight";
            advice = "Consider increasing physical activity and watching your calorie intake.";
        } else {
            status = "Obese";
            advice = "It is recommended to consult a healthcare professional for a tailored health plan.";
        }
    } else {
		
		// Common WHO standards for other groups
        if (bmi < 18.5) {
            status = "Underweight";
            advice = "You should eat a more nutrient-dense diet to gain healthy weight.";
        } else if (bmi >= 18.5 && bmi < 25) {
            status = "Normal weight";
            advice = "Great job! Keep maintaining your balanced diet and regular exercise.";
        } else if (bmi >= 25 && bmi < 30) {
            status = "Overweight";
            advice = "Consider increasing physical activity and watching your calorie intake.";
        } else {
            status = "Obese";
            advice = "It is recommended to consult a healthcare professional for a tailored health plan.";
        }
    }
	
	// 4. Display the results <div id="bmi-result">
    resultBMI.innerHTML = "<h5>Your BMI Result: " + bmiRounded + "</h5>" + "<p><strong>Status:</strong> " + status + "</p>" + "<p>" + advice + "</p>";
});


//FORM 2: CONSULTATION REQUEST
var helpForm = document.getElementById("getHelp");
var helpMessage = document.getElementById("help-message");

if (helpForm) {
    helpForm.addEventListener("submit", function(event) {
        event.preventDefault();

        var firstName = document.getElementById("first-name").value.trim();
        var lastName = document.getElementById("last-name").value.trim();
        var email = document.getElementById("email").value.trim();
        var ageRaw = document.getElementById("age").value.trim();
        var sex = document.getElementById("sex").value;
        var phone = document.getElementById("phone").value.trim();
        var address = document.getElementById("address").value.trim();
        var problem = document.getElementById("problem").value.trim();

        // Small helper function to print error messages
        function showError(text) {
            if (helpMessage) {
                helpMessage.innerHTML = "<p>" + text + "</p>";
            } else {
                alert(text);
            }
        }

        // 1. Check that all information has been entered
        if (firstName === "" || lastName === "") {
            showError("Please enter both your first and last name.");
            return;
        }
        if (email === "") {
            showError("Please enter your email address.");
            return;
        }
        if (ageRaw === "") {
            showError("Please enter your age.");
            return;
        }
        if (sex === "") {
            showError("Please select your sex.");
            return;
        }
        if (phone === "") {
            showError("Please enter your phone number.");
            return;
        }
        if (address === "") {
            showError("Please enter your address.");
            return;
        }
        if (problem === "") {
            showError("Please let us know what you would like help with.");
            return;
        }

        // 2. Age verification (18+)
        var age = parseInt(ageRaw, 10);
        if (isNaN(age) || age < 18) {
            showError("You must be 18 or older to submit this form.");
            return;
        }

        // Clear any previous error messages (if an error was reported earlier)
        if (helpMessage) {
            helpMessage.innerHTML = "";
        }

        // 3. Display a confirmation alert for the demo version and reset the form.
        alert("Thank you for trying our demo. Nothing has been sent or saved. If you need support, see the services below.");
        helpForm.reset();
    });
}


// 	BUTTON TO SCROLL UP 
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}
