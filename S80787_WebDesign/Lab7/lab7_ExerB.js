// Select all 4 required form fields and progress bar elements
const fields = document.querySelectorAll(".form-field");
const progressBar = document.getElementById("progressBar");
const progressMsg = document.getElementById("progressMsg");
const signupForm = document.getElementById("signupForm");

// Function to recalculate form completion percentage
function updateProgress() {
  let filledCount = 0;

  // Check each field to see if it has non-empty text/selection
  fields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filledCount++;
    }
  });

  // Each of the 4 fields adds 25%
  const percent = filledCount * 25;
  progressBar.style.width = percent + "%";
  progressBar.textContent = percent + "%";

  // Show message when all fields reach 100%
  if (percent === 100) {
    progressMsg.textContent = "Ready to submit!";
  } else {
    progressMsg.textContent = "";
  }
}

// Listen for typing or selection changes on every field
fields.forEach(function (field) {
  field.addEventListener("input", updateProgress);
  field.addEventListener("change", updateProgress);
});

// Optional simple confirmation on submit
signupForm.addEventListener("submit", function (event) {
  event.preventDefault();
  alert("Thank you for joining KampusFit!");
});
