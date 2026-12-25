// Get HTML elements
const keywordInput = document.getElementById("jobKeyword");
const locationInput = document.getElementById("jobLocation");
const searchButton = document.getElementById("searchButton");
const searchMessage = document.getElementById("searchMessage");

// Get all job cards
const jobCards = document.querySelectorAll(".job-card");

// Search function
function searchJobs() {
  const keyword = keywordInput.value.toLowerCase().trim();
  const location = locationInput.value.toLowerCase().trim();

  let results = 0;

  jobCards.forEach(function (card) {
    const jobInformation = card.innerText.toLowerCase();

    const matchesKeyword = jobInformation.includes(keyword);
    const matchesLocation = jobInformation.includes(location);

    if (matchesKeyword && matchesLocation) {
      card.parentElement.style.display = "block";
      results++;
    } else {
      card.parentElement.style.display = "none";
    }
  });

  searchMessage.textContent = results + " job(s) found";

  if (results === 0) {
    searchMessage.textContent = "No jobs found. Try again!";
  }
}

// Search button
searchButton.addEventListener("click", searchJobs);

// Search when pressing Enter
keywordInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    searchJobs();
  }
});

locationInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    searchJobs();
  }
});
// Apply Form
const applyButtons = document.querySelectorAll(".apply-btn");
const applyModal = document.getElementById("applyModal");
const closeModal = document.getElementById("closeModal");
const selectedJob = document.getElementById("selectedJob");
const applyForm = document.getElementById("applyForm");
const formMessage = document.getElementById("formMessage");

// Open modal when clicking Apply Now
applyButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const jobCard = button.closest(".job-card");
    const jobTitle = jobCard.querySelector(".title").innerText;

    selectedJob.value = jobTitle;
    applyModal.classList.add("is-active");
  });
});

// Close modal
closeModal.addEventListener("click", function () {
  applyModal.classList.remove("is-active");
});

document
  .querySelector(".modal-background")
  .addEventListener("click", function () {
    applyModal.classList.remove("is-active");
  });

// Submit form
applyForm.addEventListener("submit", function (event) {
  event.preventDefault();

  formMessage.textContent = "Your application has been submitted successfully!";

  formMessage.className = "has-text-success has-text-centered mt-4";

  applyForm.reset();
});
// Mobile Navbar
const navbarBurger = document.querySelector(".navbar-burger");
const navbarMenu = document.getElementById("jobNavbar");

navbarBurger.addEventListener("click", function () {
  navbarBurger.classList.toggle("is-active");
  navbarMenu.classList.toggle("is-active");
});
// Open application form from Job Details page
const urlParams = new URLSearchParams(window.location.search);
const jobToApply = urlParams.get("apply");

if (jobToApply && applyModal) {
  selectedJob.value = jobToApply;
  applyModal.classList.add("is-active");
}
