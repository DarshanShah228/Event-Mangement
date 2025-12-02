// ---------- SIGNUP ----------
function signup() {
    
    let username = document.getElementById("SignupUsername").value;
    let password = document.getElementById("SignupPassword").value;

    // Get existing users or empty object
    let users = JSON.parse(localStorage.getItem("users")) || {};

    if (users[username]) {
        alert("User already exists!");
        return;
    }

    users[username] = password;
    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful!");
    window.location.href = "login.html";
}



// ---------- LOGIN ----------
function login() {
    let username = document.getElementById("Username").value;
    let password = document.getElementById("Password").value;

    let users = JSON.parse(localStorage.getItem("users")) || {};

    if (users[username] && users[username] === password) {
        alert("Login Successfully!");
        localStorage.setItem("loggedInUser", username);
        window.location.href = "index.html";   // Redirect to home
    } else {
        alert("Invalid username or password.");
    }
}






// ---------- CHECK LOGIN ON PROTECTED PAGES ----------
function checkLogin() {
    if (!localStorage.getItem("loggedInUser")) {
        window.location.href = "login.html"; 
    }
}
