
const user = sessionStorage.getItem("user");
const welcomeMsg = document.getElementById("Welcomemsg");
const loginLink = document.getElementById("loginLink");
const logoutBtn = document.getElementById("logoutbtn");
const landingForm = document.getElementById("landingLoginForm");

function showUserState() {
    if (user) {
        const parseduser = JSON.parse(user);
        welcomeMsg.innerHTML = `Hello ${parseduser.fullname || parseduser.name || parseduser.username}`;
        logoutBtn.classList.remove("hidden");
        loginLink.classList.add("hidden");
    } else {
        welcomeMsg.innerHTML = `Hello please login`;
        loginLink.classList.remove("hidden");
        logoutBtn.classList.add("hidden");
    }
}

if (landingForm) {
    landingForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const username = document.getElementById("landingUsername").value.trim();
        const password = document.getElementById("landingPassword").value;

        if (!username || !password) {
            alert("Please enter username and password.");
            return;
        }

        const storedUser = localStorage.getItem(username);
        if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            if (parsedUser.password === password) {
                sessionStorage.setItem("user", JSON.stringify(parsedUser));
                window.location.href = "Dashboard.html";
            } else {
                alert("Incorrect password.");
            }
        } else {
            alert("User not found. Please register first.");
        }
    });
}

if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
        sessionStorage.removeItem("user");
        window.location.href = "index.html";
    });
}

showUserState();
  