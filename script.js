/*==================================================
        ISRAËL SALES HOLDINGS
                SCRIPT.JS
==================================================*/

/*==============================
        MENU MOBILE
===============================*/

const mobileMenu = document.getElementById("mobile-menu");
const navMenu = document.getElementById("nav-menu");

if (mobileMenu && navMenu) {

    mobileMenu.addEventListener("click", () => {

        navMenu.classList.toggle("show-menu");

    });

}

/*==============================
    FERMER MENU SUR CLIC
===============================*/

document.querySelectorAll("#nav-menu a").forEach(link => {

    link.addEventListener("click", () => {

        if(navMenu){

            navMenu.classList.remove("show-menu");

        }

    });

});

/*==============================
        HEADER SCROLL
===============================*/

const header = document.getElementById("header-main");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.15)";
        header.style.background = "#ffffff";

    }else{

        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.08)";
        header.style.background = "rgba(255,255,255,.95)";

    }

});

/*==============================
        RETOUR EN HAUT
===============================*/

const scrollTopBtn = document.getElementById("scroll-top");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        scrollTopBtn.style.display = "flex";

    }else{

        scrollTopBtn.style.display = "none";

    }

});

if(scrollTopBtn){

    scrollTopBtn.addEventListener("click", () => {

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}

/*==============================
        COMPTEURS
===============================*/

const counters = document.querySelectorAll(".counter");

const startCounter = (counter)=>{

    const target = Number(counter.dataset.target);

    let count = 0;

    const speed = target / 150;

    const update = ()=>{

        count += speed;

        if(count < target){

            counter.innerText = Math.floor(count);

            requestAnimationFrame(update);

        }else{

            counter.innerText = target + "+";

        }

    }

    update();

}

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            startCounter(entry.target);

            observer.unobserve(entry.target);

        }

    })

})

counters.forEach(counter=>{

    observer.observe(counter);

});

/*==============================
    ANIMATION AU SCROLL
===============================*/

const sections = document.querySelectorAll("section");

const sectionObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0)";

        }

    });

},{
    threshold:0.2
});

sections.forEach(section=>{

    section.style.opacity="0";

    section.style.transform="translateY(60px)";

    section.style.transition=".8s";

    sectionObserver.observe(section);

});

/*==============================
    LIEN ACTIF MENU
===============================*/

const navLinks = document.querySelectorAll("#nav-menu a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 120;

        if(pageYOffset >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});

/*==============================
        FORMULAIRE
===============================*/

const form = document.getElementById("contact-form");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

const nom=document.getElementById("contact-name").value;

alert("Merci "+nom+" ! Votre message a été envoyé avec succès.");

form.reset();

});

}

/*==============================
    EFFET HOVER CARTES
===============================*/

const cards = document.querySelectorAll(

".offer-card,.service-card,.property-card"

);

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-12px) scale(1.02)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0)";

});

});

/*==============================
        IMAGE HERO
===============================*/

const heroImage = document.getElementById("hero-image");

if(heroImage){

window.addEventListener("mousemove",(e)=>{

let x=(window.innerWidth/2-e.pageX)/40;

let y=(window.innerHeight/2-e.pageY)/40;

heroImage.style.transform=`translate(${x}px,${y}px)`;

});

}

/*==============================
        DATE FOOTER
===============================*/

const footer = document.querySelector("#footer-bottom p");

if(footer){

footer.innerHTML="© "+new Date().getFullYear()+" Israël Sales Holdings - Tous droits réservés.";

}

console.log("Israël Sales Holdings chargé avec succès.");