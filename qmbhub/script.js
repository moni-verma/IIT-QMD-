// You can add custom behavior here if needed later.
// For now, Bootstrap handles the hamburger + offcanvas.
console.log("Navbar script loaded");
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent actual form submission

  alert("Thank you! Your message has been submitted.");
  this.reset(); // Clear the form
});

// You can adjust animation speed dynamically if needed
// Example: make it faster on hover




// event
// Open modal with PDF
document.querySelectorAll(".read-more").forEach(button => {
  button.addEventListener("click", () => {
    const pdfUrl = button.getAttribute("data-pdf");
    document.getElementById("pdfFrame").src = pdfUrl;
    document.getElementById("pdfModal").style.display = "block";
  });
});

// Close modal
document.querySelector(".close").addEventListener("click", () => {
  document.getElementById("pdfModal").style.display = "none";
  document.getElementById("pdfFrame").src = "";
});

// Close when clicking outside modal
window.addEventListener("click", (e) => {
  if (e.target.id === "pdfModal") {
    document.getElementById("pdfModal").style.display = "none";
    document.getElementById("pdfFrame").src = "";
  }
});



// hamburger
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll('.nav-item.custom-dropdown > .nav-link').forEach(link => {
    link.addEventListener('click', function (e) {
      if (window.innerWidth <= 991) { // only for mobile
        e.preventDefault();
        this.parentElement.classList.toggle('open');
      }
    });
  });
});