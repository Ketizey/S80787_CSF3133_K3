
let slideIndex = 0;

function showSlides() {
  let slides = document.getElementsByClassName("slide");
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }
  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 3000);
}
showSlides();

// Volunteer Registration Progress Bar, Percentage Text, Full Message & Reset Logic
let progress = 0;
const progressBar = document.getElementById("bar");
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");
const statusMsg = document.getElementById("status-msg");

joinBtn.addEventListener("click", function () {
  if (progress < 100) {
    progress += 10;
    progressBar.style.width = progress + "%";
    progressBar.textContent = progress + "%";
  }

  // Check if registration reaches 100%
  if (progress === 100) {
    statusMsg.textContent = "Registration full!";
    joinBtn.disabled = true;
  }
});

resetBtn.addEventListener("click", function () {
  progress = 0;
  progressBar.style.width = "0%";
  progressBar.textContent = "0%";
  statusMsg.textContent = "";
  joinBtn.disabled = false;
});

// Independent FAQ Accordion Logic using querySelectorAll
const faqButtons = document.querySelectorAll(".collapsible");

faqButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    // Select the immediate next sibling element (<div class="content">)
    const panel = this.nextElementSibling;
    if (panel.style.display === "block") {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
});
