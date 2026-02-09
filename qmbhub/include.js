// Function to load external HTML into a div
function includeHTML(id, file) {
  fetch(file)
    .then(response => response.text())
    .then(data => {
      document.getElementById(id).innerHTML = data;

      // If loading contact form, initialize form submission
      if(id === "contactus") initContactForm();
    })
    .catch(err => console.error("Error loading file:", err));
}

// Load header, footer, and contactus
includeHTML("header", "header.html");
includeHTML("footer", "footer.html");
includeHTML("contactus", "contactus.html");

// Hamburger menu close + navigate
function closeOffcanvas(el) {
  const offcanvas = bootstrap.Offcanvas.getInstance(document.getElementById('sideMenu'));
  offcanvas.hide();
  window.location = el.href;
}

// ------------------ Contact Form ------------------
function initContactForm() {
  const scriptURL = "https://script.google.com/macros/s/AKfycbx4IX8peYPZYrHxEeQ7HkCTjVN-UePebEO9V6RbZxaYVQ1ueeK4jBcbDnjQggifxUc/exec";
  const form = document.getElementById("contactForm");

  if(!form) return;

  const loader = document.createElement("div");
  loader.id = "formLoader";
  loader.style.display = "none";
  loader.style.marginTop = "10px";
  loader.innerHTML = '<div class="spinner-border text-primary" role="status"><span class="visually-hidden">Loading...</span></div>';
  form.appendChild(loader);

  form.addEventListener("submit", e => {
    e.preventDefault();
    loader.style.display = "block";

    const formData = {
      name: form.name.value,
      email: form.email.value,
      subject: form.subject.value,
      message: form.message.value
    };

    fetch(scriptURL, {
      method: "POST",
      body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
      loader.style.display = "none";
      if(data.status === "success"){
        alert("Your message has been sent!");
        form.reset();
      } else {
        alert("Something went wrong. Try again.");
      }
    })
    .catch(err => {
      loader.style.display = "none";
      console.error("Error!", err.message);
      alert("Error sending message.");
    });
  });
}
