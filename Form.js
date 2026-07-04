
        document.getElementById("loginform").addEventListener("submit", function (event) {
            event.preventDefault();

            var username = document.getElementById("username").value.trim();
            var password = document.getElementById("password").value;

            if (!username || !password) {
                alert("Please enter username and password.");
                return;
            }

            var storedUser = localStorage.getItem(username);
            if (storedUser) {
                var parsedUser = JSON.parse(storedUser);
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
