// ==========================================
// SUPABASE
// ==========================================

const SUPABASE_URL = "https://qfcduhnbmmmnhnzcqhni.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_9WQsosayet2OjL4bz1yzEA_jEHfmNpn";

let supabaseClient = null;

if (window.supabase) {
    supabaseClient = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_ANON_KEY
    );
}


// ==========================================
// PROJECTS
// ==========================================

const projects = [
    {
        title: "CampusConnect",
        category: "Community Platform / Admin Panel",
        description: "Web application for connecting classmates, finding study partners, and managing campus events.",
        tech: ["JavaScript", "Bootstrap 5", "HTML5", "CSS3"],
         images: "image/compusconnect.png",
        demoLink: "https://rafiapanjwani7-afk.github.io/module-2-hackathon/",
        githubLink: "https://github.com/rafiapanjwani7-afk/module-2-hackathon"
    },

    {
        title: "QuickServe Marketplace",
        category: "Web App / Realtime",
        description: "Service-booking marketplace connecting customers with local providers using Supabase Realtime.",
        tech: ["JavaScript", "Tailwind CSS", "Supabase"],
       
        images: "image/quickserve.png",
        demoLink: "https://rafiapanjwani7-afk.github.io/Hackthone-work/",
        githubLink: "https://github.com/rafiapanjwani7-afk/Hackthone-work"
    },

    {
        title: "Postify",
        category: "Web App / Admin Dashboard",
        description: "Interactive post and task management web app with Supabase backend.",
        tech: ["JavaScript", "Supabase", "Bootstrap 5"],
        // video: "video/postify app.mp4",
        images: "image/POSTIFY-APP.png",
        demoLink: "https://postify-app-web.netlify.app/",
        githubLink: "https://github.com/rafiapanjwani7-afk/postify-app"
    },
    {
        title: "Lost & Found Portal",
        category: "Web App / Supabase",
        description: "Community platform to report and search lost items with real-time updates.",
        tech: ["JavaScript", "Supabase", "Bootstrap 5"],
        // video: "video/lost&found.mp4",
        images: "image/lost&found-app.png",
        demoLink: "https://three-rose.surge.sh/",
        githubLink: "https://github.com/rafiapanjwani7-afk/lost-and-found-app"
    },
    {
        title: "Bitedash Food Delivery",
        category: "Frontend UI / GSAP",
        description: "Modern food delivery homepage with interactive smooth scroll animations.",
        tech: ["HTML5", "CSS3", "JavaScript", "GSAP"],
        images: "image/bitedash.png",
        demoLink: "https://narrow-agreement.surge.sh/",
        githubLink: "https://github.com/rafiapanjwani7-afk/bitedash-food-delivery"
    },

    {
        title: "Expense Tracker App",
        category: "Interactive Tool",
        description: "Simple app to track and manage personal expenses.",
        tech: ["HTML5", "CSS3", "JavaScript"],
        images: "image/Expense-Tracker.png",
        demoLink: "https://rafiapanjwani7-afk.github.io/Expense-Tracker-App/",
        githubLink: "https://github.com/rafiapanjwani7-afk/Expense-Tracker-App"
    }
];

// ==========================================
// RENDER PROJECTS
// ==========================================
function renderProjects() {

    const container = document.getElementById("projects-container");

    if (!container) {
        console.warn("projects-container not found");
        return;
    }

    container.innerHTML = projects.map(project => {

        // Video ho to video show hoga
        // Warna image ho to image show hogi
        // Dono na hon to fallback icon show hoga
        const media = project.video
            ? `
                <video
                    class="project-video"
                    autoplay
                    muted
                    loop
                    playsinline
                    preload="metadata">

                    <source src="${project.video}" type="video/mp4">

                    Your browser does not support the video tag.
                </video>
            `
            : project.images
            ? `
                <img
                    src="${project.images}"
                    alt="${project.title}"
                    class="project-image img-fluid"
                >
            `
            : `
                <div class="project-video d-flex align-items-center justify-content-center">
                    <i class="fa-solid fa-code fa-3x text-success-neon"></i>
                </div>
            `;

        return `
            <div class="col-md-6 col-lg-4 mb-4">

                <div class="card bg-slate-card border-secondary h-100 project-card">

                    ${media}

                    <div class="card-body p-4 d-flex flex-column">

                        <span class="badge badge-neon mb-2 align-self-start">
                            ${project.category}
                        </span>

                        <h5 class="card-title text-light fw-bold">
                            ${project.title}
                        </h5>

                        <p class="card-text text-secondary">
                            ${project.description}
                        </p>

                        <div class="d-flex flex-wrap gap-1 mb-3">

                            ${project.tech.map(tech => `
                                <span class="badge bg-dark text-light border border-secondary">
                                    ${tech}
                                </span>
                            `).join("")}

                        </div>

                        <div class="d-flex gap-2 mt-auto">

                            <a
                                href="${project.demoLink}"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="btn btn-sm btn-neon flex-fill">
                                Live Demo
                            </a>

                            ${
                                project.githubLink
                                    ? `
                                        <a
                                            href="${project.githubLink}"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            class="btn btn-sm btn-outline-light flex-fill">

                                            <i class="fa-brands fa-github me-1"></i>
                                            Code

                                        </a>
                                    `
                                    : ""
                            }

                        </div>

                    </div>

                </div>

            </div>
        `;

    }).join("");
}




// ==========================================
// SKILLS
// ==========================================

const coreSkills = [
    { name: "HTML5", percentage: 90 },
    { name: "CSS3 & Bootstrap 5", percentage: 85 },
    { name: "JavaScript (ES6+)", percentage: 80 },
    { name: "Tailwind CSS", percentage: 75 },
    { name: "Supabase", percentage: 70 }
];

const professionalStrengths = [
    { name: "Creativity", percentage: 95 },
    { name: "Communication", percentage: 90 },
    { name: "Problem Solving", percentage: 85 },
    { name: "Teamwork", percentage: 80 }
];


function renderSkills() {

    const coreContainer =
        document.getElementById("core-skills-container");

    const strengthsContainer =
        document.getElementById("strengths-skills-container");


    if (coreContainer) {

        coreContainer.innerHTML = coreSkills.map(skill => `

            <div class="skill-item mb-4">

                <div class="d-flex justify-content-between text-light fw-bold mb-1">

                    <span>${skill.name}</span>

                    <span class="text-success-neon">
                        ${skill.percentage}%
                    </span>

                </div>

                <div class="progress custom-progress-bar">

                    <div
                        class="progress-bar bg-neon"
                        role="progressbar"
                        style="width: ${skill.percentage}%"
                        aria-valuenow="${skill.percentage}"
                        aria-valuemin="0"
                        aria-valuemax="100">

                    </div>

                </div>

            </div>

        `).join("");
    }


    if (strengthsContainer) {

        strengthsContainer.innerHTML =
            professionalStrengths.map(skill => `

                <div class="col-6 col-sm-3 text-center mb-3">

                    <div
                        class="radial-progress"
                        style="--percent:${skill.percentage}">

                        <span class="fw-bold text-white">
                            ${skill.percentage}%
                        </span>

                    </div>

                    <p class="text-secondary mt-2 mb-0">
                        ${skill.name}
                    </p>

                </div>

            `).join("");
    }
}


// ==========================================
// CERTIFICATES
// ==========================================

const certificates = [
    {
        title: "FemHack 2026 – Full-Stack Web App",
        issuer: "Saylani Mass IT Training (SMIT)",
        date: "2026",
        badge: "Full-Stack",
        badgeColor: "purple",
        description:
            "Built a full-stack web application featuring Supabase real-time database integration, user authentication, dynamic data fetching, and state management.",
        link: "image/achievement/fem-hackathon2026.png"
    },
    {
        title: "Module Hackathon – Frontend UI/UX",
        issuer: "Saylani Mass IT Training (SMIT)",
        date: "2026",
        badge: "UI/UX & Frontend",
        badgeColor: "purple",
        description:
            "Designed and developed an interactive, responsive frontend user interface focusing on clean layout architecture, accessibility, and modern CSS styling.",
        link: "image/achievement/fem-hack2026.png"
    },
    {
        title: "JavaScript Essentials 1",
        issuer: "CISCO Networking Academy",
        date: "2026",
        badge: "JavaScript",
        badgeColor: "neon",
        description:
            "Core ES6+ concepts, control flow, functions, objects, data types, and foundational programming algorithms.",
        link: "image/achievement/cisco-js.png"
    },
    {
        title: "JavaScript Web Application Development",
        issuer: "Saylani Mass IT Training (SMIT)",
        date: "2026",
        badge: "Frontend",
        badgeColor: "neon",
        description:
            "Practical frontend application development using DOM manipulation, event handling, asynchronous JavaScript, and API integration.",
        link: "image/achievement/javascript.png"
    },
    {
        title: "CSS Essentials",
        issuer: "CISCO Networking Academy",
        date: "Dec 2025",
        badge: "CSS3",
        badgeColor: "neon",
        description:
            "Flexbox, Grid layout systems, responsive media queries, animations, transitions, and custom UI styling rules.",
        link: "image/achievement/cisco-css.png"
    },
    {
        title: "HTML Essentials",
        issuer: "CISCO Networking Academy",
        date: "Dec 2025",
        badge: "HTML5",
        badgeColor: "neon",
        description:
            "Semantic HTML structure, accessible markup, media embedding, forms, tables, and modern web standards.",
        link: "image/achievement/cisco-html.png"
    }
];


function renderCertificates() {

    const container =
        document.getElementById("certificates-container");

    if (!container) {
        console.warn("certificates-container not found");
        return;
    }

    container.innerHTML = certificates.map(cert => {

        const badgeClass =
            cert.badgeColor === "purple"
                ? "badge-neon-purple"
                : "badge-neon";


        return `

            <div class="col-md-6 col-lg-4 mb-4">

                <div class="card bg-slate-card border-secondary h-100 cert-card text-light">

                    <div class="card-body p-4 d-flex flex-column justify-content-between">

                        <div>

                            <div class="d-flex align-items-center justify-content-between mb-3">

                                <span class="badge ${badgeClass}">
                                    ${cert.badge}
                                </span>

                                <small class="text-secondary">
                                    ${cert.date}
                                </small>

                            </div>


                            <h5 class="card-title text-light fw-bold mb-1">
                                ${cert.title}
                            </h5>


                            <p class="text-secondary small mb-3">
                                ${cert.issuer}
                            </p>


                            <p class="card-text text-secondary">
                                ${cert.description}
                            </p>

                        </div>


                        <div class="mt-3">

                            <a
                                href="${cert.link}"
                                target="_blank"
                                class="btn btn-sm btn-outline-neon w-100">

                                <i class="fa-solid fa-arrow-up-right-from-square me-2"></i>

                                View Credential

                            </a>

                        </div>

                    </div>

                </div>

            </div>

        `;

    }).join("");
}


// ==========================================
// TYPING EFFECT
// ==========================================

const roles = [
    "Rafia Samiullah",
    "Frontend Web Developer",
    "UI/UX Designer",
    "Supabase & JS Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;


function typeEffect() {

    const element =
        document.getElementById("typing-text");

    if (!element) return;


    const role = roles[roleIndex];


    if (!deleting) {

        element.textContent =
            role.substring(0, charIndex + 1);

        charIndex++;

    } else {

        element.textContent =
            role.substring(0, charIndex - 1);

        charIndex--;

    }


    let speed = deleting ? 50 : 100;


    if (!deleting && charIndex === role.length) {

        speed = 2000;
        deleting = true;

    } else if (deleting && charIndex === 0) {

        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 500;

    }


    setTimeout(typeEffect, speed);
}


// ==========================================
// THEME TOGGLE
// ==========================================

function setupThemeToggle() {

    const button =
        document.getElementById("themeToggleBtn");

    const icon =
        document.getElementById("themeIcon");

    if (!button || !icon) return;


    const savedTheme =
        localStorage.getItem("theme");


    if (savedTheme === "light") {

        document.body.classList.add("light-mode");

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

    }


    button.addEventListener("click", () => {

        const isLight =
            document.body.classList.toggle("light-mode");


        if (isLight) {

            icon.classList.remove("fa-moon");
            icon.classList.add("fa-sun");

            localStorage.setItem("theme", "light");

        } else {

            icon.classList.remove("fa-sun");
            icon.classList.add("fa-moon");

            localStorage.setItem("theme", "dark");

        }

    });

}


// ==========================================
// READ MORE
// ==========================================

function setupReadMore() {

    const button =
        document.getElementById("readMoreBtn");

    const text =
        document.getElementById("moreAboutText");


    if (!button || !text) return;


    button.addEventListener("click", () => {

        text.classList.toggle("d-none");

        button.textContent =
            text.classList.contains("d-none")
                ? "Read More"
                : "Show Less";

    });

}


// ==========================================
// CONTACT FORM
// ==========================================

function setupContactForm() {

    const form =
        document.getElementById("contactForm");

    const submitBtn =
        document.getElementById("submitBtn");


    if (!form) return;


    form.addEventListener("submit", async (event) => {

        event.preventDefault();


        const name =
            document.getElementById("userName")?.value.trim() || "";

        const email =
            document.getElementById("userEmail")?.value.trim() || "";

        const subject =
            document.getElementById("userSubject")?.value.trim() || "";

        const message =
            document.getElementById("userMessage")?.value.trim() || "";


        if (!name || !email || !message) {

            if (typeof Swal !== "undefined") {

                Swal.fire({
                    icon: "warning",
                    title: "Required Fields Missing",
                    text: "Please fill in all required fields.",
                    background: "#0f172a",
                    color: "#ffffff",
                    confirmButtonColor: "#00e699"
                });

            } else {

                alert("Please fill in all required fields.");

            }

            return;
        }


        if (submitBtn) {

            submitBtn.disabled = true;

            submitBtn.innerHTML =
                `<i class="fa-solid fa-spinner fa-spin me-2"></i> Sending...`;

        }


        try {

            if (!supabaseClient) {
                throw new Error("Supabase is not loaded.");
            }


            const { error } =
                await supabaseClient
                    .from("contact_messages")
                    .insert([
                        {
                            name,
                            email,
                            subject,
                            message
                        }
                    ]);


            if (error) throw error;


            if (typeof Swal !== "undefined") {

                Swal.fire({
                    icon: "success",
                    title: "Message Sent!",
                    text: "Thank you for reaching out.",
                    background: "#0f172a",
                    color: "#ffffff",
                    confirmButtonColor: "#00e699"
                });

            } else {

                alert("Message sent successfully.");

            }


            form.reset();


        } catch (error) {

            console.error("Contact form error:", error);


            if (typeof Swal !== "undefined") {

                Swal.fire({
                    icon: "error",
                    title: "Submission Failed",
                    text: "Something went wrong. Please try again.",
                    background: "#0f172a",
                    color: "#ffffff",
                    confirmButtonColor: "#00e699"
                });

            } else {

                alert("Something went wrong. Please try again.");

            }


        } finally {

            if (submitBtn) {

                submitBtn.disabled = false;

                submitBtn.innerHTML =
                    `<i class="fa-solid fa-paper-plane me-2"></i> Send Message`;

            }

        }

    });

}


// ==========================================
// NAVBAR ACTIVE LINK
// ==========================================

function setupNavbar() {

    const navLinks =
        document.querySelectorAll(".navbar-nav .nav-link");


    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.forEach(item =>
                item.classList.remove("active")
            );

            link.classList.add("active");

        });

    });

}


// ==========================================
// INITIALIZE EVERYTHING
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("✅ script.js loaded successfully");


    renderProjects();

    renderSkills();

    renderCertificates();

    setupThemeToggle();

    setupReadMore();

    setupContactForm();

    setupNavbar();

    typeEffect();


    console.log("✅ Portfolio initialized");

});
