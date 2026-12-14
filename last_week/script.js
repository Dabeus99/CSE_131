// 1. DATA

const skills = [
    { name: "HTML & CSS", icon: "&lt;/&gt;", category: "web" },
    { name: "JavaScript", icon: "JS", category: "web" },
    { name: "VS Code", icon: "V", category: "tools" },
    { name: "Problem solving", icon: "↗", category: "strengths" },
    { name: "Organization", icon: "▤", category: "strengths" },
    { name: "Creativity", icon: "✦", category: "strengths" },
    { name: "Continuous learning", icon: "+", category: "strengths" }
];

const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Fun", href: "#fun" },
    { label: "Contact", href: "#contact" }
];


function sectionHeader(label, plainText, accentText) {
    return `
        <span class="section-label">${label}</span>
        <h2 class="section-title">
            ${plainText}
            <span class="title-accent">${accentText}</span>
        </h2>
    `;
}


function renderSkills() {
    const skillsGrid = document.getElementById("skills-grid");

    const skillCards = skills.map((skill) => {
        return `
            <div class="card skill-card" data-category="${skill.category}">
                <span class="skill-icon">${skill.icon}</span>
                <h3>${skill.name}</h3>
            </div>
        `;
    }).join("");

    skillsGrid.innerHTML = skillCards;
}


function renderNavLinks() {
    const links = navLinks.map((link) => {
        return `
            <li>
                <a href="${link.href}">${link.label}</a>
            </li>
        `;
    }).join("");

    document.getElementById("nav-links").innerHTML = links;
    document.getElementById("footer-nav").innerHTML = links;
}


function renderSkillsHeading() {
    const skillsHeading = document.getElementById("skills-heading");

    skillsHeading.innerHTML = sectionHeader(
        "Skills",
        "What I'm",
        "building"
    );
}
renderSkills();
renderNavLinks();
renderSkillsHeading();