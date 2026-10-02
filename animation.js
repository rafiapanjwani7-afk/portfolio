// Register GSAP ScrollTrigger Plugin
gsap.registerPlugin(ScrollTrigger);

// ==========================================
// 1. Navbar Animation (Page Load)
// ==========================================
function animateNavbar() {
    if (!document.querySelector(".navbar")) return;

    gsap.from(".navbar", {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });
}

// ==========================================
// 2. Hero Section Animations
// ==========================================
function animateHero() {
    if (!document.querySelector(".hero-content")) return;

    const heroTl = gsap.timeline({ defaults: { ease: "power4.out" } });

    heroTl.from(".hero-content .badge", {
        y: -30,
        opacity: 0,
        duration: 0.8,
        delay: 0.2
    })
    .from(".hero-content h1", {
        y: 50,
        opacity: 0,
        duration: 1,
        skewY: 3
    }, "-=0.4")
    .from(".hero-content p", {
        y: 30,
        opacity: 0,
        duration: 0.8
    }, "-=0.6")
    .from(".hero-content .btn", {
        y: 20,
        opacity: 0,
        stagger: 0.2,
        duration: 0.6,
        ease: "back.out(1.7)"
    }, "-=0.5")
    .from(".hero-social-btn", {
        scale: 0,
        opacity: 0,
        stagger: 0.15,
        duration: 0.5,
        ease: "back.out(2)"
    }, "-=0.3")
    .from(".hero-img-container, .hero-img-circle", {
        scale: 0.8,
        opacity: 0,
        duration: 1.2,
        ease: "back.out(1.5)"
    }, "-=1");
}

function animateHeroSVG() {
    const svgBg = document.querySelector(".hero-svg-bg");
    if (!svgBg) return;

    gsap.to(svgBg, {
        rotate: 360,
        duration: 25,
        repeat: -1,
        ease: "none"
    });

    gsap.to(svgBg, {
        scale: 1.15,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });
}

function animateHeroImageRotation() {
    const heroImg = document.querySelector(".hero-img-circle") || document.querySelector(".hero-img-container");
    if (!heroImg) return;

    gsap.to(heroImg, {
        y: -12,
        rotation: 3,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });
}

// ==========================================
// 3. About Section Animations
// ==========================================
function animateAbout() {
    if (!document.querySelector("#about")) return;

    gsap.from("#about .about-img-container, #about .about-card", {
        scrollTrigger: {
            trigger: "#about",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.2,
        ease: "power2.out"
    });
}

function animateAboutImage() {
    const aboutImg = document.querySelector("#about img");
    if (!aboutImg) return;

    gsap.to(aboutImg, {
        y: -10,
        rotation: 2.5,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });
}

// ==========================================
// 4. Skills Section Animation
// ==========================================
function animateSkills() {
    if (!document.querySelector("#skills")) return;

    gsap.utils.toArray(".progress-bar").forEach(bar => {
        gsap.fromTo(bar, 
            { width: "0%" }, 
            {
                scrollTrigger: {
                    trigger: bar,
                    start: "top 85%"
                },
                width: bar.style.width,
                duration: 1.5,
                ease: "power2.out"
            }
        );
    });

    gsap.from("#skills .badge, #skills .card", {
        scrollTrigger: {
            trigger: "#skills",
            start: "top 80%"
        },
        scale: 0.8,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(1.5)"
    });
}

// ==========================================
// 5. Projects Section Animation
// ==========================================
function animateProjects() {
    if (!document.querySelector("#projects-container")) return;

    gsap.from("#projects-container .col-md-6, #projects-container .col-lg-4", {
        scrollTrigger: {
            trigger: "#projects-container",
            start: "top 85%",
            toggleActions: "play none none none"
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out"
    });
}

// ==========================================
// 6. Certificates Section Animation
// ==========================================
function animateCertificates() {
    if (!document.querySelector("#certificates-container")) return;

    gsap.from("#certificates-container .col-md-6", {
        scrollTrigger: {
            trigger: "#certificates-container",
            start: "top 85%",
            toggleActions: "play none none none"
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out"
    });
}

// ==========================================
// 7. Contact Section Animation
// ==========================================
function animateContact() {
    if (!document.querySelector("#contact")) return;

    gsap.from("#contact .contact-info, #contact .info-card", {
        scrollTrigger: {
            trigger: "#contact",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        x: -50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.2,
        ease: "power3.out"
    });

    gsap.from("#contact form .form-control, #contact form .btn", {
        scrollTrigger: {
            trigger: "#contact form",
            start: "top 85%",
            toggleActions: "play none none none"
        },
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "back.out(1.5)"
    });
}

// ==========================================
// 8. Footer Animation
// ==========================================
function animateFooter() {
    if (!document.querySelector("footer")) return;

    gsap.from("footer .row > div", {
        scrollTrigger: {
            trigger: "footer",
            start: "top 90%"
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out"
    });
}

// ==========================================
// Master Execution On DOM Loaded
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    animateNavbar();
    animateHero();
    animateHeroSVG();
    animateHeroImageRotation();
    animateAbout();
    animateAboutImage();
    animateSkills();
    animateProjects();
    animateCertificates();
    animateContact();
    animateFooter();
});