
  // Handle admission form submission
  document.getElementById("admissionForm").addEventListener("submit", function(e) {
    e.preventDefault(); // Stop default reload
    const form = e.target;
    const msg = document.getElementById("ackMessage");

    msg.classList.remove("d-none"); // Show message
    form.reset(); // Clear form
    msg.scrollIntoView({ behavior: "smooth" }); // Smooth scroll to message
  });

