const loginForm = document.getElementById("login-form");
const loginCard = document.getElementById("login-card");
const welcomeScreen = document.getElementById("welcome-screen");
const errorMessage = document.getElementById("error-message");
const backButton = document.getElementById("back-button");

function showWelcomeMessage() {
	loginCard.hidden = true;
	welcomeScreen.hidden = false;
	welcomeScreen.querySelector("#welcome-title").focus?.();
}

function checkLogin(event) {
	event.preventDefault();

	const firstName = document.getElementById("first-name").value.trim();
	const lastName = document.getElementById("last-name").value.trim();

	if (firstName.toLowerCase() === "husna" && lastName.toLowerCase() === "afridi") {
		errorMessage.textContent = "";
		showWelcomeMessage();
		return;
	}

	errorMessage.textContent = "Please enter the correct first and last name.";
}

function returnToLogin() {
	welcomeScreen.hidden = true;
	loginCard.hidden = false;
	loginForm.reset();
	errorMessage.textContent = "";
	document.getElementById("first-name").focus();
}

loginForm.addEventListener("submit", checkLogin);
backButton.addEventListener("click", returnToLogin);
