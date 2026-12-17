let toggleNavStatus = false;

const VALID_CREDENTIALS = {
    username: "admin",
    password: "password123"
};

function toggleNav() {
    const getSidebar = document.querySelector(".nav-sidebar");
    const getSidebarUl = document.querySelector(".nav-sidebar ul");
    const getSidebarTitle = document.querySelector(".nav-sidebar span");
    const getSidebarLinks = document.querySelectorAll(".nav-sidebar a");
    const getToggleBtn = document.querySelector(".btn-toggle-nav");

    if (!getSidebar || !getSidebarUl || !getToggleBtn) return;

    getSidebar.style.transition = "all 0.3s ease-in-out";
    getToggleBtn.style.transition = "transform 0.3s ease-in-out";
    getSidebarUl.style.transition = "visibility 0.3s ease-in-out";

    if (toggleNavStatus === false) {
        getSidebarUl.style.visibility = "visible";
        getSidebar.style.width = "272px";
        getToggleBtn.style.transform = "rotate(90deg)";

        if (getSidebarTitle) {
            getSidebarTitle.style.transition = "opacity 0.3s ease-in-out";
            getSidebarTitle.style.opacity = "0.5";
        }

        getSidebarLinks.forEach((link) => {
            link.style.transition = "opacity 0.3s ease-in-out";
            link.style.opacity = "1";
        });

        toggleNavStatus = true;
    } else {
        getSidebar.style.width = "50px";
        getToggleBtn.style.transform = "rotate(0deg)";

        if (getSidebarTitle) {
            getSidebarTitle.style.opacity = "0";
        }

        getSidebarLinks.forEach((link) => {
            link.style.opacity = "0";
        });

        setTimeout(() => {
            if (!toggleNavStatus) {
                getSidebarUl.style.visibility = "hidden";
            }
        }, 300);

        toggleNavStatus = false;
    }
}

function showErrorModal(message = "Invalid username or password. Please try again.") {
    const errorModal = document.querySelector(".modal, #error-modal");
    const modalMessage = document.querySelector(".modal-message, #modal-message");

    if (modalMessage) {
        modalMessage.textContent = message;
    }

    if (errorModal) {
        errorModal.style.display = "block"; 
    }
}


function hideErrorModal() {
    const errorModal = document.querySelector(".modal, #error-modal");
    if (errorModal) {
        errorModal.style.display = "none";
    }
}

function validateCredentials(username, password) {
    return (
        username.trim() === VALID_CREDENTIALS.username &&
        password.trim() === VALID_CREDENTIALS.password
    );
}

function handleLoginSubmit(event) {
    event.preventDefault();

    const form = event.target;
    const usernameInput = form.querySelector('input[type="text"], input[type="email"], #username');
    const passwordInput = form.querySelector('input[type="password"], #password');

    const enteredUsername = usernameInput ? usernameInput.value : "";
    const enteredPassword = passwordInput ? passwordInput.value : "";

    if (!enteredUsername.trim() || !enteredPassword.trim()) {
        showErrorModal("Please enter both a username and password.");
        return;
    }

    if (validateCredentials(enteredUsername, enteredPassword)) {
        window.location.href = "index.html";
    } else {

        showErrorModal("Incorrect username or password. Please try again.");
    }
}


document.addEventListener("DOMContentLoaded", () => {
    hideErrorModal();

    const loginForm = document.querySelector("form, #login-form, .login-form");
    if (loginForm) {
        loginForm.addEventListener("submit", handleLoginSubmit);
    }

    const closeModalBtn = document.querySelector(".close-modal, .btn-close, #close-modal");
    if (closeModalBtn) {
        closeModalBtn.addEventListener("click", hideErrorModal);
    }

    const errorModal = document.querySelector(".modal, #error-modal");
    if (errorModal) {
        window.addEventListener("click", (event) => {
            if (event.target === errorModal) {
                hideErrorModal();
            }
        });
    }
});
