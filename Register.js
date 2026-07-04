
        document.getElementById("registerform").addEventListener("submit", function (event) {
            event.preventDefault();
            var fullname = document.getElementById("fullname").value.trim();
            var email = document.getElementById("email").value.trim();
            var password = document.getElementById("password").value;
            var confirmpassword = document.getElementById("confirmpassword").value;
            var termsAccepted = document.getElementById("terms").checked;

            if (!fullname || !email) {
                alert("Please enter your full name and email.");
                return;
            }

            if (password !== confirmpassword) {
                alert("Passwords do not match.");
                return;
            }

            if (!termsAccepted) {
                alert("Please accept the Terms and Conditions.");
                return;
            }

            const user = {
                fullname: fullname,
                email: email,
                password: password
            };
            localStorage.setItem(fullname, JSON.stringify(user));
            alert("Registration successful");
            window.location.href = "Form.html";
        });
  