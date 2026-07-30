// explore courses button
document.getElementById("home-page-explore-courses").addEventListener("click",function(){
    window.location.href="courses.html"
});

// navbar button login button
document.querySelector(".navbar-button1").addEventListener("click",function(){
    window.location.href="login.html"
});

//navbar button signup button
// var signupbtn = document.getElementsByClassName("navbar-button2")
// signupbtn.addEventListener("click",function(){
//     window.location.href="signup.html"
// });

document.querySelector(".navbar-button2").addEventListener("click",function(){
    window.location.href="signup.html"
});

var sidenav = document.querySelector(".side-navbar")

function showNavbar()
{
    sidenav.style.left="0"
}

function closeNavbar()
{
    sidenav.style.left="-60%"
}