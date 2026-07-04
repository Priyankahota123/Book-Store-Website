// Smooth Scroll for Navigation Links

const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {
    link.addEventListener("click", function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });
});


// Sticky Navbar Shadow

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 30){
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.2)";
    }else{
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
    }

});


// Shop Now Button

const shopBtn = document.querySelector("nav button");

shopBtn.addEventListener("click", () => {

    document.querySelector(".books").scrollIntoView({

        behavior:"smooth"

    });

});


// Explore Books Button

const heroBtn = document.querySelector(".hero-content button");

heroBtn.addEventListener("click", () => {

    document.querySelector(".categories").scrollIntoView({

        behavior:"smooth"

    });

});


// Newsletter

const subscribeBtn = document.querySelector(".newsletter button");

subscribeBtn.addEventListener("click", () => {

    const email = document.querySelector(".newsletter input").value;

    if(email === ""){

        alert("Please enter your email.");

    }else{

        alert("Thank you for subscribing!");

        document.querySelector(".newsletter input").value = "";

    }

});