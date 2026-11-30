// ==============================
// HERO GYM - PREMIUM JAVASCRIPT
// ==============================


// 1. MEMBERSHIP DATA

const programs = [

    {
        name: "FITNESS",
        category: "fitness",
        icon: "⚡",
        price: 400,
        description:
        "A solid foundation for general fitness, movement and endurance."
    },

    {
        name: "IRON TRAINING",
        category: "iron",
        icon: "🏋️",
        price: 500,
        description:
        "A focused space for learning strength-training fundamentals."
    },

    {
        name: "PRIVATE COACHING",
        category: "private",
        icon: "✦",
        price: 1500,
        description:
        "One-to-one coaching with guidance tailored to your goals."
    },

    {
        name: "FITNESS PLUS",
        category: "fitness",
        icon: "🔥",
        price: 650,
        description:
        "An enhanced training experience with additional support."
    }

];


// 2. DISPLAY MEMBERSHIPS

const programsContainer =
document.getElementById("programsContainer");

function displayPrograms(category = "all") {

    if (!programsContainer) return;

    const filteredPrograms = programs.filter(program => {

        return category === "all" ||
        program.category === category;

    });

    programsContainer.innerHTML =
    filteredPrograms.map(program => `

        <article class="program-card">

            <div class="icon">
                ${program.icon}
            </div>

            <h3>${program.name}</h3>

            <p>${program.description}</p>

            <div class="price">

                ${program.price.toLocaleString("en-EG")}

                <span>EGP / MONTH</span>

            </div>

            <a href="#booking"
            data-package="${program.name}">

                CHOOSE THIS PLAN ↗

            </a>

        </article>

    `).join("");

}

displayPrograms();


// 3. MEMBERSHIP FILTERS

document.querySelectorAll(".filter").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".filter").forEach(item => {

            item.classList.remove("active");

        });

        button.classList.add("active");

        displayPrograms(button.dataset.filter);

    });

});


// 4. MOBILE NAVIGATION

const menuBtn =
document.getElementById("menuBtn");

const navLinks =
document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        const isOpen =
        navLinks.classList.toggle("open");

        menuBtn.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuBtn.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

        menuBtn.textContent = isOpen ? "×" : "☰";

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuBtn.setAttribute(
                "aria-expanded",
                "false"
            );

            menuBtn.textContent = "☰";

        });

    });

}


// 5. SELECT MEMBERSHIP AUTOMATICALLY

if (programsContainer) {

    programsContainer.addEventListener("click", event => {

        const link =
        event.target.closest("[data-package]");

        if (!link) return;

        const select =
        document.getElementById("bookingPackage");

        const name = link.dataset.package;

        if (select) {

            const option = [...select.options].find(item => {

                return item.text.toUpperCase().startsWith(name);

            });

            if (option) {

                select.value = option.value;

            }

        }

    });

}


// 6. SELECT TRAINER AUTOMATICALLY

document.querySelectorAll("[data-trainer]").forEach(link => {

    link.addEventListener("click", () => {

        const trainerSelect =
        document.getElementById("bookingTrainer");

        if (trainerSelect) {

            trainerSelect.value =
            link.dataset.trainer;

        }

    });

});


// 7. IMAGE SLIDER

const slides =
[...document.querySelectorAll(".slide")];

let currentSlide = 0;

let sliderTimer;

function showSlide(index) {

    if (!slides.length) return;

    currentSlide =
    (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {

        slide.classList.toggle(
            "active",
            i === currentSlide
        );

    });

    const counter =
    document.getElementById("slideCount");

    if (counter) {

        counter.textContent =

        `${String(currentSlide + 1).padStart(2, "0")}
        / ${String(slides.length).padStart(2, "0")}`;

    }

}


// AUTOMATIC SLIDER

function restartSlider() {

    clearInterval(sliderTimer);

    if (slides.length > 1) {

        sliderTimer = setInterval(() => {

            showSlide(currentSlide + 1);

        }, 5500);

    }

}


// NEXT BUTTON

document.getElementById("next")?.addEventListener("click", () => {

    showSlide(currentSlide + 1);

    restartSlider();

});


// PREVIOUS BUTTON

document.getElementById("prev")?.addEventListener("click", () => {

    showSlide(currentSlide - 1);

    restartSlider();

});

showSlide(0);

restartSlider();


// 8. FORM VALIDATION

const emailPattern =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;


function validateForm(
    form,
    result,
    fields,
    successText
) {

    if (!form || !result) return;

    form.addEventListener("submit", event => {

        event.preventDefault();

        const values = fields.map(id => {

            return document
            .getElementById(id)
            ?.value.trim() || "";

        });

        // CHECK EMPTY FIELDS

        if (values.some(value => !value)) {

            result.style.color = "#ff7777";

            result.textContent =
            "Please complete all required fields.";

            return;

        }

        // CHECK EMAIL

        const emailField = document.getElementById(

            fields.find(id =>
                id.toLowerCase().includes("email")
            )

        );

        if (
            emailField &&
            !emailPattern.test(emailField.value.trim())
        ) {

            result.style.color = "#ff7777";

            result.textContent =
            "Please enter a valid email address.";

            return;

        }

        // SUCCESS

        result.style.color = "#36d9ff";

        result.textContent = successText;

        form.reset();

    });

}


// 9. BOOKING FORM

validateForm(

    document.getElementById("bookingForm"),

    document.getElementById("bookingResult"),

    [
        "bookingName",
        "bookingEmail",
        "bookingPackage",
        "bookingMessage"
    ],

    "Your details passed validation. Connect a form service to receive this request."

);


// 10. CONTACT FORM

validateForm(

    document.getElementById("contactForm"),

    document.getElementById("contactResult"),

    [
        "contactName",
        "contactEmail",
        "contactMessage"
    ],

    "Your message passed validation. Connect an email service to receive it."

);


// 11. GALLERY LIGHTBOX

const lightbox =
document.getElementById("lightbox");

const lightboxImg =
document.getElementById("lightboxImg");


function closeLightbox() {

    if (lightbox) {

        lightbox.classList.remove("open");

    }

    if (lightboxImg) {

        lightboxImg.src = "";

    }

}


// OPEN IMAGE

document.querySelectorAll(".gallery img").forEach(img => {

    img.addEventListener("click", () => {

        if (!lightbox || !lightboxImg) return;

        lightboxImg.src = img.src;

        lightboxImg.alt = img.alt;

        lightbox.classList.add("open");

    });

});


// CLOSE BUTTON

document.getElementById("closeLightbox")
?.addEventListener("click", closeLightbox);


// CLICK OUTSIDE IMAGE

lightbox?.addEventListener("click", event => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


// CLOSE WITH ESCAPE

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeLightbox();

    }

});


// 12. BACK TO TOP

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (topBtn) {

        topBtn.style.display =
        window.scrollY > 350 ? "grid" : "none";

    }

}, { passive: true });


topBtn?.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// 13. DARK / LIGHT MODE

const themeBtn =
document.getElementById("themeBtn");

themeBtn?.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

});


// 14. ANIMATED COUNTERS

const counters =
document.querySelectorAll(".counter");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const counter = entry.target;

            const target =
            Number(counter.dataset.target) || 0;

            const duration = 1100;

            const start = performance.now();


            function update(now) {

                const progress = Math.min(

                    (now - start) / duration,

                    1

                );

                counter.textContent =
                Math.floor(progress * target);

                if (progress < 1) {

                    requestAnimationFrame(update);

                } else {

                    counter.textContent = target;

                }

            }

            requestAnimationFrame(update);

            observer.unobserve(counter);

        });

    }, {

        threshold: 0.35

    });


    counters.forEach(counter => {

        observer.observe(counter);

    });

} else {

    counters.forEach(counter => {

        counter.textContent = counter.dataset.target;

    });

}


// 15. DYNAMIC COPYRIGHT YEAR

const copyright =
document.getElementById("copyright");

if (copyright) {

    copyright.textContent =

    `© ${new Date().getFullYear()}
    HERO GYM. ALL RIGHTS RESERVED.`;

}