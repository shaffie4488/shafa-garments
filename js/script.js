// ===========================
// SHAFA GARMENTS
// MAIN JAVASCRIPT
// ===========================

// Welcome Message
console.log("Welcome to Shafa Garments");

// Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
        .scrollIntoView({
            behavior:"smooth"
        });

    });

});

// Newsletter Subscription

const newsletter = document.querySelector(".newsletter-form");

if(newsletter){

newsletter.addEventListener("submit", function(e){

    e.preventDefault();

    alert("🎉 Thank you for subscribing to Shafa Garments!");

    newsletter.reset();

});

}