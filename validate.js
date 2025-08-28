document.getElementById("registrationForm").addEventListener("submit", function(event) {
    let isValid = true;

    // Name Validation
    let name = document.getElementById("name").value.trim();
    if (name === "") {
        alert("Name is required.");
        isValid = false;
    }

    // Email Validation
    let email = document.getElementById("email").value.trim();
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        alert("Enter a valid email.");
        isValid = false;
    }

    // Password Validation
    let password = document.getElementById("password").value;
    if (password.length < 6) {
        alert("Password must be at least 6 characters.");
        isValid = false;
    }

    // Course Selection Validation
    let course = document.getElementById("course").value;
    if (course === "") {
        alert("Please select a course.");
        isValid = false;
    }

    // Phone Number Validation
    let phone = document.getElementById("phone").value.trim();
    if (!/^\d{10}$/.test(phone)) {
        alert("Enter a valid 10-digit phone number.");
        isValid = false;
    }

    if (!isValid) {
        event.preventDefault(); // Stop form submission
    }
});
