const form = document.getElementById("loginForm");

        form.addEventListener("submit", (event) => {
            event.preventDefault();

            const enteredUsername = document.getElementById("username").value;
            const enteredPassword = document.getElementById("password").value;

            const users = JSON.parse(localStorage.getItem("users")) || [];

            const matchedUser = users.find(user => 
                user.username === enteredUsername && user.password === enteredPassword
            );

            if (matchedUser) {
                localStorage.setItem("loggedInUser", matchedUser.username);

                alert("Login successful!");
                window.location.href = "index.html"; 
            } else {
                alert("Invalid username or password. Please try again.");
            }
        });





