
//FORM 1: BMI CALCULATOR
const form = document.getElementById("calculator");
const resultDiv = document.getElementById("bmi-result");
// Lắng nghe sự kiện khi người dùng bấm nút Submit (Calculate BMI)
form.addEventListener("submit", function(event) {
	// Ngăn trình duyệt tự động tải lại trang khi bấm nút submit
    event.preventDefault();
	// 1. Lấy giá trị từ các ô nhập liệu
    var ageRaw = document.getElementById("bmi-age").value;
    var heightRaw = document.getElementById("height").value;
    var weightRaw = document.getElementById("weight").value;
    var ethnicity = document.getElementById("ethnicity").value;
	// Kiểm tra các mục bắt buộc (Age, Height, Weight)
    if (ageRaw === "") {
        resultDiv.innerHTML = "<p>Please enter your age.</p>";
        return;
    }
    if (heightRaw === "") {
        resultDiv.innerHTML = "<p>Please enter your height (cm).</p>";
        return;
    }
    if (weightRaw === "") {
        resultDiv.innerHTML = "<p>Please enter your weight (kg).</p>";
        return;
    }
    var age = parseInt(ageRaw, 10);
    var heightCm = parseFloat(heightRaw);
    var weightKg = parseFloat(weightRaw);
	// Kiểm tra giới hạn tuổi 18+ và các khoảng hợp lệ
    if (isNaN(age) || age < 18) {
        resultDiv.innerHTML = "<p>You must be 18+ to use this calculator.</p>";
        return;
    }
    if (age > 120) {
        resultDiv.innerHTML = "<p>Please enter a valid age between 18 and 120.</p>";
        return;
    }
	// 2. Tính chỉ số BMI: Cân nặng (kg) / (Chiều cao (m) * Chiều cao (m))
	var heightM = heightCm / 100;
    var bmi = weightKg / (heightM * heightM);
	// Làm tròn BMI đến 1 chữ số thập phân (ví dụ: 18.75 -> "18.8")
    var bmiRounded = bmi.toFixed(1);
	// 3. Phân loại tình trạng sức khỏe dựa trên chỉ số BMI
    var status = "";
    var advice = "";
	// Lưu ý: Người châu Á (Asian) thường có ngưỡng thừa cân thấp hơn một chút (từ 23.0)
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
		// Chuẩn WHO chung cho các nhóm khác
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
	// 4. Hiển thị kết quả ra thẻ <div id="bmi-result">
    resultDiv.innerHTML =
        "<h5>Your BMI Result: " + bmiRounded + "</h5>" +
        "<p><strong>Status:</strong> " + status + "</p>" +
        "<p>" + advice + "</p>";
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

        // Hàm phụ nhỏ để in thông báo lỗi nếu có #help-message, hoặc alert nếu chưa tạo thẻ đó
        function showError(text) {
            if (helpMessage) {
                helpMessage.innerHTML = "<p>" + text + "</p>";
            } else {
                alert(text);
            }
        }

        // 1. Kiểm tra nhập đầy đủ thông tin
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

        // 2. Kiểm tra tuổi 18+
        var age = parseInt(ageRaw, 10);
        if (isNaN(age) || age < 18) {
            showError("You must be 18 or older to submit this form.");
            return;
        }

        // Xóa thông báo lỗi cũ (nếu trước đó từng báo lỗi)
        if (helpMessage) {
            helpMessage.innerHTML = "";
        }

        // 3. Hiện alert xác nhận bản demo và xóa trắng form
        alert("Thank you for trying our demo. Nothing has been sent or saved. If you need support, see the services below.");
        helpForm.reset();
    });
}
