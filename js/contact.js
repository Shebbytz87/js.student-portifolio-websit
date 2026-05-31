// FORM VALIDATION
// Target the form element using its ID and listen for the 'submit' event
document.getElementById('contact-form').addEventListener('submit', function(event) {
    let isValid = true; // Flag to track if form is correct

    // Get input values and remove extra spaces using trim()
    const nameValue = document.getElementById('name').value.trim();
    const emailValue = document.getElementById('email').value.trim();
    
    // Target the error placeholders
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');

    // 1. Name Validation (Check if empty)
    if (nameValue === "") {
        nameError.textContent = "Name is required!";
        nameError.style.color = "red";
        isValid = false; // Form has an error
    } else {
        nameError.textContent = ""; // Clear error if fixed
    }

    // 2. Email Validation using Regular Expression (Regex)
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Pattern to check valid email structure
    if (!emailPattern.test(emailValue)) {
        emailError.textContent = "Please enter a valid email address!";
        emailError.style.color = "red";
        isValid = false;
    } else {
        emailError.textContent = "";
    }

    // 3. Block form submission if there are errors
    if (!isValid) {
        event.preventDefault(); // preventDefault stops the page from reloading
    }
});