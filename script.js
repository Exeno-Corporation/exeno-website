// script.js

// Navbar Hamburger Toggle
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Scroll Active Link Highlight
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 50;
        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });
    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

// Smooth Scroll
navLinks.forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute("href"));
        target.scrollIntoView({ behavior: "smooth" });
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
    });
});

// Unified Form Submission
const form = document.getElementById("unified-form");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(form);

    // Remove file field for free Formspree
    if (formData.has("resume")) formData.delete("resume");

    try {
        const response = await fetch(form.action, {
            method: "POST",
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });

        if (response.ok) {
            alert("Thank you! Your message has been sent.");
            form.reset();
        } else {
            const data = await response.json();
            let errorMessage = "Oops! Something went wrong.";
            if (data.errors) {
                errorMessage = data.errors.map(err => err.message).join("\n");
            }
            alert(errorMessage);
        }
    } catch (error) {
        alert("Network error. Please try again later.");
        console.error(error);
    }
});

// Scroll Indicator Animation
const scrollIndicator = document.querySelector(".scroll-indicator span");
window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    scrollIndicator.style.width = '0';
    // Removed width animation - cleaner approach
});
