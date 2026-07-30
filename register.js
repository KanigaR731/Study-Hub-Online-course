// navbar button login button
document
  .querySelector(".navbar-button1")
  .addEventListener("click", function () {
    window.location.href = "login.html";
  });

//navbar button signup button
// var signupbtn = document.getElementsByClassName("navbar-button2")
// signupbtn.addEventListener("click",function(){
//     window.location.href="signup.html"
// });

//signup location
document
  .querySelector(".navbar-button2")
  .addEventListener("click", function () {
    window.location.href = "signup.html";
  });

//submit process
var form = document.querySelector(".registerform");
var message = document.getElementById("message");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var course = document.getElementById("register-page-course-selection").value;

  if (name === "" || email === "" || phone === "" || course === "") {
    message.textContent = "Please fill all the details";
    message.style.color = "red";
    return;
  }
 else
  alert("Course Registration Successful! 🎉");
 location.reload();

});

//side navbar
var sidenav = document.querySelector(".side-navbar");

function showNavbar() {
  sidenav.style.left = "0";
}

function closeNavbar() {
  sidenav.style.left = "-60%";
}
