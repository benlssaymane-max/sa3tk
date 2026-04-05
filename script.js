// Custom Cursor
const cursorDot = document.getElementById("cursor-dot");
const cursorOutline = document.getElementById("cursor-outline");

window.addEventListener("mousemove", function (e) {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;
    
    // Smooth outline trailing effect
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Interactive elements hover effect for cursor
const links = document.querySelectorAll("a, button, input");
links.forEach(link => {
    link.addEventListener("mouseenter", () => {
        cursorOutline.style.width = "60px";
        cursorOutline.style.height = "60px";
        cursorOutline.style.borderColor = "var(--gold)";
        cursorDot.style.transform = "translate(-50%, -50%) scale(1.5)";
    });
    link.addEventListener("mouseleave", () => {
        cursorOutline.style.width = "40px";
        cursorOutline.style.height = "40px";
        cursorOutline.style.borderColor = "rgba(212, 175, 55, 0.5)";
        cursorDot.style.transform = "translate(-50%, -50%) scale(1)";
    });
});

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth Scrolling for Anchors
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Parallax Effect & Image Scale on Scroll
const parallaxBgs = document.querySelectorAll('.hero-bg');
const parallaxImages = document.querySelectorAll('.parallax-img');

window.addEventListener('scroll', () => {
    let scrollPos = window.scrollY;

    // Hero background reverse scroll
    parallaxBgs.forEach(bg => {
        bg.style.transform = `translateY(${scrollPos * 0.4}px)`;
    });

    // Image parallax inside wrappers
    parallaxImages.forEach(img => {
        let parentTop = img.parentElement.getBoundingClientRect().top;
        if(parentTop < window.innerHeight && parentTop > -window.innerHeight) {
            let offset = parentTop * 0.15;
            img.style.transform = `translateY(${offset}px)`;
        }
    });
});

// Intersection Observer for Reveal Animations
const revealElements = document.querySelectorAll('.reveal, .reveal-stagger');

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add("active");
            // Optional: unobserve once revealed to keep state
            revealObserver.unobserve(entry.target);
        }
    });
}, revealOptions);

revealElements.forEach(element => {
    revealObserver.observe(element);
});

// Initial trigger for hero items
window.addEventListener('load', () => {
    document.querySelectorAll('.hero-content.reveal').forEach(el => {
        el.classList.add('active');
    });
});