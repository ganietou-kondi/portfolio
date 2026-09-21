/* ========================================
   PORTFOLIO - JAVASCRIPT
======================================== */


/* ========================================
   MENU MOBILE
======================================== */

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {

    navbar.classList.toggle("open");

    const icon = menuToggle.querySelector("i");

    if (navbar.classList.contains("open")) {

        icon.classList.remove("fa-bars");

        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");

        icon.classList.add("fa-bars");
    }
});


/* Fermer le menu après avoir cliqué
   sur un lien */

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("open");

        const icon = menuToggle.querySelector("i");

        icon.classList.remove("fa-xmark");

        icon.classList.add("fa-bars");
    });

});


/* ========================================
   MODE SOMBRE / MODE CLAIR
======================================== */

const themeToggle = document.getElementById("themeToggle");


// Vérifier si un thème est déjà enregistré
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark");

    themeToggle.innerHTML =
        '<i class="fa-solid fa-sun"></i>';

}


// Changer de thème
themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const isDark =
        document.body.classList.contains("dark");


    if (isDark) {

        themeToggle.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

        localStorage.setItem("theme", "dark");

    } else {

        themeToggle.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

        localStorage.setItem("theme", "light");
    }

});


/* ========================================
   BOUTON RETOUR EN HAUT
======================================== */

const backToTop =
    document.getElementById("backToTop");


window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");
    }

});


backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* ========================================
   NAVIGATION ACTIVE
======================================== */

const sections =
    document.querySelectorAll("section[id]");


window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            current = section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + current
        ) {

            link.classList.add("active");

        }

    });

});


/* ========================================
   FORMULAIRE DE CONTACT
======================================== */

const contactForm =
    document.getElementById("contactForm");

const formMessage =
    document.getElementById("formMessage");


contactForm.addEventListener("submit", (event) => {

    /*
       Empêche le navigateur de recharger la page.
    */

    event.preventDefault();


    /*
       Récupération des données.
    */

    const name =
        document.getElementById("name").value;

    const email =
        document.getElementById("email").value;

    const subject =
        document.getElementById("subject").value;

    const message =
        document.getElementById("message").value;


    /*
       Pour le moment, ceci est seulement
       une démonstration.

       Plus tard, on pourra connecter le formulaire
       à PHP, Formspree, EmailJS ou un backend.
    */

    console.log("Nom :", name);
    console.log("Email :", email);
    console.log("Sujet :", subject);
    console.log("Message :", message);


    formMessage.style.display = "block";

    formMessage.textContent =
        "Merci ! Votre message a bien été préparé.";


    /*
       Réinitialiser le formulaire.
    */

    contactForm.reset();


    /*
       Faire disparaître le message
       après quelques secondes.
    */

    setTimeout(() => {

        formMessage.style.display = "none";

    }, 5000);

});


/* ========================================
   ANIMATION AU SCROLL
======================================== */

const animatedElements =
    document.querySelectorAll(
        ".skill-card, .project-card, .timeline-item"
    );


const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform =
                    "translateY(0)";

                observer.unobserve(entry.target);
            }

        });

    },

    {
        threshold: 0.15
    }

);


animatedElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(30px)";

    element.style.transition =
        "opacity 0.6s ease, transform 0.6s ease";

    observer.observe(element);

});