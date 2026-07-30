
// html and css details button
document.getElementById("html-css-btn").addEventListener("click",function(){
    window.location.href="course-details-html&css.html"
});

// js btn
document.querySelector(".js-btn").addEventListener("click",function(){
    window.location.href="course-details.html"
});

//react btn
document.getElementById("react-js-btn").addEventListener("click",function(){
    window.location.href="course-details-react.html"
})

// bootsrap btn
document.querySelector(".bootsrap-btn").addEventListener("click",function(){
    window.location.href="course-details-bootsrap.html"
});

// nodejs btn
document.querySelector("#node-js-btn").addEventListener("click",function(){
    window.location.href="course-details-nodejs.html"
});

// uiux btn
document.querySelector("#uiux-btn").addEventListener("click",function(){
    window.location.href="course-details-uiux.html"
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

//search box
var search = document.getElementById("Search");

var courseCards = document.querySelectorAll(".course-card");


search.addEventListener("keyup", function(){

    var searchText = search.value.toLowerCase();


    courseCards.forEach(function(card){

        var courseName = card.querySelector("h3").innerText.toLowerCase();


        if(courseName.includes(searchText)){
            card.style.display = "block";
        }
        else{
            card.style.display = "none";
        }

    });

});
//side navbar
var sidenav = document.querySelector(".side-navbar")

function showNavbar()
{
    sidenav.style.left="0"
}

function closeNavbar()
{
    sidenav.style.left="-60%"
}

// all category filter
var categorySelect = document.getElementById("categorySelect");

var courseCards = document.querySelectorAll(".course-card");


categorySelect.addEventListener("change", function(){

    var selectedCategory = categorySelect.value;


    courseCards.forEach(function(card){

        var category = card.getAttribute("data-category");


        if(selectedCategory === "all" || selectedCategory === category){

            card.style.display = "block";

        }
        else{

            card.style.display = "none";

        }

    });

});

//sort filter
var sortSelect = document.getElementById("sortSelect");

var courseCards = document.querySelectorAll(".course-card");


sortSelect.addEventListener("change", function(){

    var sortValue = sortSelect.value;


    courseCards.forEach(function(card){

        var level = card.getAttribute("data-level");
        var type = card.getAttribute("data-type");


        if(sortValue == "all" || sortValue == "default"){
            card.style.display = "block";
        }


        else if(sortValue == "popular" && type == "Popular"){
            card.style.display = "block";
        }


        else if(sortValue == "trending" && type == "Trending"){
            card.style.display = "block";
        }


        else if(sortValue == "new" && type == "New"){
            card.style.display = "block";
        }


        else if(sortValue == "beginner" && level == "Beginner"){
            card.style.display = "block";
        }


        else{
            card.style.display = "none";
        }

    });

});