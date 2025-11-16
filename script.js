function evaluateGrades() {
  // Using var – old style variable
  var input = document.getElementById("gradeInput").value;

  // Using const – constant array (cannot be reassigned)
  const grades = input.split(",").map(Number);

  // Using let – value can change
  let output = "";

  // For loop to evaluate each grade
  for (let i = 0; i < grades.length; i++) {
    let grade = grades[i];  
    let status = "";
    let remark = "";

    // Comparison operators to check passing
    if (grade >= 75) {
      status = "PASSED";
    } else {
      status = "FAILED";
    }

    // Switch statement to assign remarks
    switch (true) {
      case grade >= 90:
        remark = "Excellent";
        break;
      case grade >= 80:
        remark = "Good";
        break;
      case grade >= 75:
        remark = "Average";
        break;
      default:
        remark = "Poor";
        break;
    }

    // Add output to results
    output += `
      <div>
        <strong>Grade:</strong> ${grade} <br>
        Status: ${status} <br>
        Remark: ${remark}
      </div>
    `;
  }

  document.getElementById("output").innerHTML = output;
}
