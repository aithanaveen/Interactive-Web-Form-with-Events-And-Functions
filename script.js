// Highlight field on hover
function highlight(element) {
    element.style.backgroundColor = "#e6f7ff";
}

// Remove highlight
function removeHighlight(element) {
    element.style.backgroundColor = "";
}

// Validate Name (Only letters allowed)
function validateName(event) {
    let char = String.fromCharCode(event.keyCode);

    if (!/^[a-zA-Z\s]$/.test(char)) {
        document.getElementById("nameError").innerText =
            "Only letters allowed!";
        event.preventDefault();
    } else {
        document.getElementById("nameError").innerText = "";
    }
}

// Validate Email (basic validation while typing)
function validateEmail(event) {
    let emailField = document.getElementById("email").value;

    if (!emailField.includes("@")) {
        document.getElementById("emailError").innerText =
            "Email must contain @";
    } else {
        document.getElementById("emailError").innerText = "";
    }
}

// Submit form on double click
function submitForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {
        alert("Please fill all fields!");
    } else {
        alert("Thank you for your feedback!");
        document.getElementById("feedbackForm").reset();
    }
}
