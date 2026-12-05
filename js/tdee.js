const calculateButton = document.getElementById("calculateButton");
	calculateButton.addEventListener("click",function(){
		
		const height = Number(document.getElementById("height").value);
		
		const weight = Number(document.getElementById("weight").value);
		
		const age = Number(document.getElementById("age").value);
		
		const gender = document.querySelector("input[name='gender']:checked");
		
		const activity = Number(document.getElementById("activity").value);
		
if(height ===0|| weight===0|| age===0|| activity===0|| !gender){ /* returns below text if not everything is answered */
		
	document.getElementById("result").textContent="Not every box is filled!";
	return;
	}
	
let bmr = 10*weight+6.25*height-5*age; /*calculator for TDEE */
	if (gender.value==="male") {
		bmr = bmr +5;
	}	else {
		bmr = bmr -161;
	}

const tdee = Math.round(bmr * activity);
	document.getElementById("result").textContent = "Your maintainence calories is " + tdee + " per day! This means that in order for you to lose weight, your total daily calories will have to be below " + tdee + " ,and if you want to gain weight, youll have to consume more than " + tdee + " calories!"; /* outputted text*/
	
});
