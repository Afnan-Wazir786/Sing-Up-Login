function login() {
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
   

    localStorage.setItem("email", email);
    localStorage.setItem("password", password);
    
     console.log("Login successful.....!");
}




function sinup() {  

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    users.push({ email, password });

    localStorage.setItem("users", JSON.stringify(users));

    console.log("user added successfully.....!");



    let matchEmail = localStorage.getItem("email");
    let matchPassword = localStorage.getItem("password");

    if (email === matchEmail && password === matchPassword) {
        console.log("Sign up successful.....!");
    } else {
        console.log("Invalid email or password. Please try again.");
    }
}















