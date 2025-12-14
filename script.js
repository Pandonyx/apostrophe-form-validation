document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");
  const firstNameInput = document.getElementById("first_name");
  const lastNameInput = document.getElementById("last_name");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const confirmPasswordInput = document.getElementById("confirm_password");

  form.addEventListener("submit", function (event) {
    let isValid = true;

    // Reset previous error messages
    document.querySelectorAll(".error-message").forEach(function (error) {
      error.remove();
    });
    document.querySelectorAll(".form-group input").forEach(function (input) {
      input.classList.remove("error");
    });

    // First Name validation
    if (firstNameInput.value.trim() === "") {
      showError(firstNameInput, "First Name is required.");
      isValid = false;
    }

    // Last Name validation
    if (lastNameInput.value.trim() === "") {
      showError(lastNameInput, "Last Name is required.");
      isValid = false;
    }

    // Email validation
    if (emailInput.value.trim() === "") {
      showError(emailInput, "Email is required.");
      isValid = false;
    } else if (!isValidEmail(emailInput.value.trim())) {
      showError(emailInput, "Please enter a valid email address.");
      isValid = false;
    }
    console.log("Email validated");

    // Password validation
    if (passwordInput.value.trim() === "") {
      showError(passwordInput, "Password is required.");
      isValid = false;
    } else if (passwordInput.value.trim().length < 6) {
      showError(passwordInput, "Password must be at least 6 characters long.");
      isValid = false;
    }

    // Confirm Password validation
    if (confirmPasswordInput.value.trim() === "") {
      showError(confirmPasswordInput, "Confirm Password is required.");
      isValid = false;
    } else if (
      confirmPasswordInput.value.trim() !== passwordInput.value.trim()
    ) {
      showError(confirmPasswordInput, "Passwords do not match.");
      isValid = false;
    }

    // Prevent form submission if validation fails
    if (!isValid) {
      event.preventDefault();
    } else {
      event.preventDefault();
      alert("Registration successful!");
      form.reset();
    }
  });

  function showError(input, message) {
    input.classList.add("error");
    const errorDiv = document.createElement("span");
    errorDiv.className = "error-message";
    errorDiv.textContent = message;
    input.parentElement.appendChild(errorDiv);
  }

  function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  }
});
