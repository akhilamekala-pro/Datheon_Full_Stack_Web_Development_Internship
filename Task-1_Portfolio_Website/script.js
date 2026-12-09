
// Get navigation elements
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Open and close mobile menu
menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );
});

// Close menu after clicking navigation links
const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation");
    });

});

// Automatically display current year
document.getElementById("year").textContent =
    new Date().getFullYear();
    // ===== DARK MODE / LIGHT MODE =====

const themeToggle = document.getElementById("themeToggle");

// Load saved theme
const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️";
    themeToggle.setAttribute("aria-label", "Switch to light mode");
}

// Switch theme when button is clicked
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    const isDarkMode = document.body.classList.contains("dark-mode");

    if (isDarkMode) {
        themeToggle.textContent = "☀️";
        themeToggle.setAttribute("aria-label", "Switch to light mode");
        localStorage.setItem("portfolioTheme", "dark");
    } else {
        themeToggle.textContent = "🌙";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
        localStorage.setItem("portfolioTheme", "light");
    }

});

// ===== PROJECT DETAILS POPUP =====

const projectModal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");

const projects = {
    emotionmusic: {
        title: "🎵 EmotionMusic",
        description: "An emotion-based music website that helps users explore songs according to their mood.",
        technologies: ["HTML", "CSS", "JavaScript"],
        features: [
            "Select emotions according to your mood",
            "Explore mood-based songs",
            "Interactive user interface"
        ]
    },

    mailmind: {
        title: "📧 MailMind AI",
        description: "An AI-powered email dashboard designed to assist users with email-related tasks.",
        technologies: ["React", "Vite", "AI"],
        features: [
            "AI-powered email assistance",
            "Email-related task management",
            "User-friendly dashboard"
        ]
    },

    kisanseva: {
        title: "🌾 KisanSeva – Apna Khet",
        description: "An agriculture platform supporting Indian farmers with crop guides, weather updates, mandi prices and government schemes.",
        technologies: ["CSP Project", "Web Application", "Agriculture"],
        features: [
            "Crop information and guides",
            "Weather updates",
            "Mandi price information",
            "Government scheme information"
        ]
    }
};

// Open project popup
document.querySelectorAll(".view-details").forEach(button => {

    button.addEventListener("click", function () {

        const project = projects[this.dataset.project];

        if (!project) return;

        document.getElementById("modalTitle").textContent = project.title;

        document.getElementById("modalDescription").textContent =
            project.description;

        document.getElementById("modalTechnologies").textContent =
            project.technologies.join(" • ");

        const featuresList = document.getElementById("modalFeatures");

        featuresList.innerHTML = "";

        project.features.forEach(feature => {
            const li = document.createElement("li");
            li.textContent = feature;
            featuresList.appendChild(li);
        });

        projectModal.classList.add("active");
    });

});

// Close popup
modalClose.addEventListener("click", function () {
    projectModal.classList.remove("active");
});

// Close when clicking outside popup
projectModal.addEventListener("click", function (event) {
    if (event.target === projectModal) {
        projectModal.classList.remove("active");
    }
});

// Close popup using Escape key
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        projectModal.classList.remove("active");
    }
});

