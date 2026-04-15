        function generateReport() {
  const name = document.getElementById("name").value.trim();
  const exam = document.getElementById("exam").value.trim();

  const scores = [
    Number(document.getElementById("math").value),
    Number(document.getElementById("english").value),
    Number(document.getElementById("chemistry").value),
    Number(document.getElementById("biology").value),
    Number(document.getElementById("physics").value),
    Number(document.getElementById("government").value)
  ];

  // Check if any field is empty
  if (!name || !exam || scores.some(score => isNaN(score))) {
    alert("Please fill in all fields correctly.");
    return;
  }

  const total = scores.reduce((sum, score) => sum + score, 0);
  const average = total / scores.length;

  let grade = "";
  let comment = "";

  if (average >= 70) {
    grade = "A";
    comment = "Excellent Result";
  } else if (average >= 60) {
    grade = "B";
    comment = "Very Good";
  } else if (average >= 50) {
    grade = "C";
    comment = "Good";
  } else if (average >= 40) {
    grade = "D";
    comment = "Fair";
  } else {
    grade = "F";
    comment = "Needs Improvement";
  }

  const resultDiv = document.getElementById("result");

  resultDiv.innerHTML = `
    <h3 class="text-xl font-bold mb-2">Report Card</h3>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Exam No:</strong> ${exam}</p>
    <p><strong>Total:</strong> ${total}</p>
    <p><strong>Average:</strong> ${average.toFixed(2)}</p>
    <p><strong>Grade:</strong> ${grade}</p>
    <p><strong>Comment:</strong> ${comment}</p>
  `;

  resultDiv.classList.remove("hidden");
}