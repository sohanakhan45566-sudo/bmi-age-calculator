function calculate() {
  // Grab input values
  const dob = document.getElementById("date").value;
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value);
  const resultDiv = document.getElementById("results");

  // Reset previous class
  resultDiv.className = "";

  // Validation
  if (!dob || !weight || !height) {
    resultDiv.innerHTML = "Please fill all fields!";
    resultDiv.style.color = "red";
    return;
  }
  if (weight <= 0 || height <= 0) {
    resultDiv.innerHTML = "Weight and height must be positive!";
    resultDiv.style.color = "red";
    return;
  }

  // Age Calculation
  const birthDate = new Date(dob);
  const today = new Date();

  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  if (days < 0) {
    months -= 1;
    days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  // BMI Calculation
  const heightInMeters = height / 100;
  const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(2);

  // BMI Category
  let category = "";
  if (bmi < 18.5) {
    category = "Underweight";
    resultDiv.classList.add("underweight");
  } else if (bmi < 25) {
    category = "Normal weight";
    resultDiv.classList.add("normal");
  } else if (bmi < 30) {
    category = "Overweight";
    resultDiv.classList.add("overweight");
  } else {
    category = "Obese";
    resultDiv.classList.add("obese");
  }

  // Display Result
  resultDiv.innerHTML = `
    <p>Age: ${years} Years ${months} Months ${days} Days</p>
    <p>BMI: ${bmi}</p>
    <p>Status: ${category}</p>
  `;
}
