const quizButton = document.getElementById("quizButton");
	quizButton.addEventListener("click",function(){

		const q1 = document.querySelector("input[name='q1']:checked");
		
		const q2 = document.querySelector("input[name='q2']:checked");
		
		const q3 = document.querySelector("input[name='q3']:checked");
		
		const q4 = document.querySelector("input[name='q4']:checked");
		
		const q5 = document.querySelector("input[name='q5']:checked");
		
		const q6 = document.querySelector("input[name='q6']:checked"); /* checks all boxes */
	
const scores = {cardio:0, strength:0, calm:0, water:0, team:0, adventure:0};  /* sets all scores to 0*/

if (!q1|| !q2|| !q3|| !q4|| !q5|| !q6){ /* if an answer is blank it displays the below text */
	
	document.getElementById("quizResult").textContent="Not every box is filled!";
	return;
	}
	
const quizAnswers = [q1, q2, q3, q4, q5, q6];

for (const quizAnswer of quizAnswers) {
	scores[quizAnswer.value]++; /* adds 1 to each "score" per question */
	}
	
const results = {cardio:"running and cycling", strength:"weightlifting and bodybuilding", water:"swimming and aqua aerobics", team:"football and basketball", calm:"yoga and pilates", adventure:"hiking and climbing"}; /*display text for each output result */

let best = "cardio"; /*quiz starts with cardio = best */

for(let type in scores) {
	if(scores[type] > scores[best]){
		best = type; /* compares the best result with the next result and decides whether to replace or not based on if it's greater than the current best*/
	}
}
	
	document.getElementById("quizResult").textContent = "Your exercise personality is " + results[best] + " ! Based on your answers, you find " + results[best] + " most enjoyable!"; /* outputted text*/
});