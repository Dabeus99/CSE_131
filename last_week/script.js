"use strict";

/*DATA*/

const siteInfo = {
    name: "Dallin Beus"
};

const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Fun", href: "#fun" },
    { label: "Contact", href: "#contact" }
];

const heroButtons = [
    { text: "View My Projects", href: "#projects", style: "btn-primary" },
    { text: "Download Resume", href: "Dallin_Beus_Resume.pdf", style: "btn-outline" }
];

const skills = [
    { name: "HTML & CSS", icon: "</>", category: "web" },
    { name: "JavaScript", icon: "JS", category: "web" },
    { name: "VS Code", icon: "V", category: "tools" },
    { name: "GitHub", icon: "G", category: "tools" },
    { name: "Problem solving", icon: "↗", category: "strengths" },
    { name: "Organization", icon: "▤", category: "strengths" },
    { name: "Creativity", icon: "✦", category: "strengths" },
    { name: "Continuous learning", icon: "+", category: "strengths" }
];

const projects = [
    {
        title: "Eternal Quest",
        description: "A C# goal tracker built with inheritance and polymorphism.",
        category: "school",
        featured: true,
        tags: ["School", "C#", "OOP"],
        details: [
            { term: "Goal:", text: "Track simple, eternal, and checklist goals." },
            { term: "Built:", text: "Menu loop, save and load, and a leveling system." },
            { term: "Learned:", text: "How base classes remove duplicate code." }
        ],
        codeUrl: "#"
    },
    {
        title: "Portfolio Site",
        description: "This responsive portfolio built with HTML, CSS, and JavaScript.",
        category: "web",
        featured: false,
        tags: ["Web"]
    },
    {
        title: "Personal Project",
        description: "A place to experiment with an idea, a hobby, or a visual concept.",
        category: "personal",
        featured: false,
        tags: ["Personal"]
    }
];

const experiences = [
    {
        date: "2026—Now",
        title: "Computer Science Student",
        description: "Developing programming, web design, and problem-solving skills through coursework and personal projects.",
        tag: "Education"
    },
    {
        date: "Previous",
        title: "Work, service, or leadership experience",
        description: "Replace this with a role that shows communication, responsibility, or teamwork.",
        tag: "Experience"
    }
];

const funTiles = [
    { key: "hobbies", title: "Hobbies", subtitle: "Photo or visual collection" },
    { key: "favorites", title: "Favorites", subtitle: "Music · food · films" },
    { key: "places", title: "Places", subtitle: "Travel or outdoors" },
    { key: "random", title: "Random facts", subtitle: "A little personality" }
];

const profileTabs = [
    { id: "personal", label: "Personal", text: "Write a sentence or two about yourself here." },
    { id: "professional", label: "Professional", text: "Write a sentence or two about your professional goals here." },
    { id: "approach", label: "Approach", text: "Write a sentence or two about how you work here." }
];

const socialLinks = [
    { label: "in", title: "LinkedIn", url: "https://www.linkedin.com/in/dallin-beus-11ba23335/", newTab: true },
    { label: "GH", title: "GitHub", url: "https://github.com/Dabeus99", newTab: true },
    { label: "@", title: "Email", url: "mailto:beu22005@byui.edu", newTab: false }
];

const contactItems = [
    { label: "Email", value: "beu22005@byui.edu" },
    { label: "Location", value: "Idaho, USA" }
];

const education = {
    text: "Computer Science major at Brigham Young University–Idaho.",
    learning: "web development, programming, and user-centered design."
};

/* One entry per section heading. "split" puts the blurb on the right,
   "centered" puts it under the title. */
const sectionContent = {
    getToKnow: {
        containerId: "get-to-know-heading",
        layout: "centered",
        label: "About me",
        plainText: "Getting to know",
        accentText: "Dallin",
        text: "A compact section that stays on the same flowing page."
    },
    skills: {
        containerId: "skills-heading",
        layout: "split",
        label: "Skills",
        plainText: "What I'm",
        accentText: "building",
        text: "Built responsive layouts, interactive filters, navigation systems, and dynamic content with JavaScript."
    },
    projects: {
        containerId: "projects-heading",
        layout: "centered",
        label: "Selected work",
        plainText: "Projects I've",
        accentText: "built",
        text: "A visual collection of school, web, and personal projects."
    },
    experience: {
        containerId: "experience-heading",
        layout: "split",
        label: "Experience",
        plainText: "What I've",
        accentText: "learned",
        text: "Experience does not have to be a technology job to show reliability, teamwork, and problem solving."
    },
    fun: {
        containerId: "fun-heading",
        layout: "split",
        label: "Outside the work",
        plainText: "The",
        accentText: "fun",
        accentClass: "title-accent-brown",
        endText: "side",
        text: "A small photo-led collection of interests, places, and things that make the site feel like you."
    }
};

/* Which filter bar belongs to which data */
const filterGroups = [
    { containerId: "skills-filters", items: skills, allLabel: "All skills" },
    { containerId: "projects-filters", items: projects, allLabel: "All" }
];


/* HELPERS Small, general-purpose functions used everywhere.*/

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}

function formatCount(number) {
    return String(number).padStart(2, "0");
}

function getUniqueCategories(items) {
    return [...new Set(items.map((item) => item.category))];
}

/* Safely put HTML in an element. A wrong id logs a warning
   instead of crashing the rest of the script. */
function renderInto(elementId, html) {
    const element = document.getElementById(elementId);

    if (!element) {
        console.warn(`renderInto: no element with id "${elementId}"`);
        return;
    }

    element.innerHTML = html;
}


/* 3. DERIVED DATA Numbers worked out from the data, never typed by hand.*/

function getHeroStats() {
    return [
        { number: formatCount(projects.length), label: "Projects" },
        { number: formatCount(getUniqueCategories(skills).length), label: "Skill groups" },
        { number: "∞", label: "Things I enjoy" }
    ];
}

function getProfileStats() {
    return [
        { number: "01", label: "Major" },
        { number: formatCount(projects.length), label: "Projects" },
        { number: "∞", label: "Interests" }
    ];
}


/* TEMPLATE FUNCTIONS Each one takes data and returns a string of HTML. They never touch the page. */

function createSectionHeading(content) {
    const accentClass = content.accentClass ? ` ${content.accentClass}` : "";
    const endText = content.endText ? ` ${escapeHtml(content.endText)}` : "";

    const titleBlock = `
        <span class="section-label">${escapeHtml(content.label)}</span>
        <h2 class="section-title">
            ${escapeHtml(content.plainText)}
            <span class="title-accent${accentClass}">${escapeHtml(content.accentText)}</span>${endText}
        </h2>
    `;

    if (content.layout === "centered") {
        return `${titleBlock}<p class="section-subtitle">${escapeHtml(content.text)}</p>`;
    }

    return `<div>${titleBlock}</div><p class="section-intro">${escapeHtml(content.text)}</p>`;
}

function createNavLink(link) {
    return `<li><a href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a></li>`;
}

function createHeroButton(button) {
    return `<a class="btn ${escapeHtml(button.style)}" href="${escapeHtml(button.href)}">${escapeHtml(button.text)}</a>`;
}

function createStat(stat) {
    return `
        <div class="stat">
            <strong>${escapeHtml(stat.number)}</strong>
            <span>${escapeHtml(stat.label)}</span>
        </div>
    `;
}

function createFilterButton(label, filter, isActive) {
    const activeClass = isActive ? " active" : "";

    return `<button class="filter-btn${activeClass}" data-filter="${escapeHtml(filter)}">${escapeHtml(label)}</button>`;
}

function createSkillCard(skill) {
    return `
        <div class="card skill-card" data-category="${escapeHtml(skill.category)}">
            <span class="skill-icon">${escapeHtml(skill.icon)}</span>
            <h3>${escapeHtml(skill.name)}</h3>
        </div>
    `;
}

function createProjectCard(project) {
    const featuredClass = project.featured ? " project-featured" : "";
    const imageText = project.featured ? "Featured project image" : "Project image";
    const featuredBadge = project.featured ? `<span class="project-tag">Featured</span>` : "";

    const details = project.details
        ? `<dl class="project-details">
               ${project.details.map((detail) => `
                   <dt>${escapeHtml(detail.term)}</dt>
                   <dd>${escapeHtml(detail.text)}</dd>
               `).join("")}
           </dl>`
        : "";

    const tags = project.tags
        .map((tag) => `<span class="project-tag">${escapeHtml(tag)}</span>`)
        .join("");

    const codeLink = project.codeUrl
        ? `<div class="project-links"><a href="${escapeHtml(project.codeUrl)}">View code →</a></div>`
        : "";

    return `
        <article class="card project-card${featuredClass}" data-category="${escapeHtml(project.category)}">
            <div class="project-image">${imageText}</div>
            <div class="project-info">
                ${featuredBadge}
                <h3>${escapeHtml(project.title)}</h3>
                <p>${escapeHtml(project.description)}</p>
                ${details}
                ${tags}
                ${codeLink}
            </div>
        </article>
    `;
}

function createExperienceRow(experience) {
    return `
        <div class="experience-row">
            <span class="experience-date">${escapeHtml(experience.date)}</span>
            <div>
                <h3>${escapeHtml(experience.title)}</h3>
                <p>${escapeHtml(experience.description)}</p>
            </div>
            <span class="experience-tag">${escapeHtml(experience.tag)}</span>
        </div>
    `;
}

function createFunTile(tile) {
    return `
        <div class="fun-tile fun-${escapeHtml(tile.key)}">
            <h3>${escapeHtml(tile.title)}</h3>
            <p>${escapeHtml(tile.subtitle)}</p>
        </div>
    `;
}

function createTabButton(tab, isActive) {
    const activeClass = isActive ? " active" : "";

    return `<button class="tab-btn${activeClass}" data-tab="${escapeHtml(tab.id)}">${escapeHtml(tab.label)}</button>`;
}

function createTabPanel(tab, isActive) {
    const activeClass = isActive ? " active" : "";

    return `<div class="tab-panel${activeClass}" id="tab-${escapeHtml(tab.id)}"><p>${escapeHtml(tab.text)}</p></div>`;
}

function createSocialLink(social) {
    const target = social.newTab ? ` target="_blank" rel="noopener"` : "";

    return `<a href="${escapeHtml(social.url)}" title="${escapeHtml(social.title)}"${target}>${escapeHtml(social.label)}</a>`;
}

function createContactItem(item) {
    return `<p>${escapeHtml(item.label)}<br><strong>${escapeHtml(item.value)}</strong></p>`;
}


/* RENDER FUNCTIONS Each one builds HTML from data and puts it on the page. */

function renderSectionHeadings() {
    Object.values(sectionContent).forEach((content) => {
        renderInto(content.containerId, createSectionHeading(content));
    });
}

function renderNavigation() {
    const links = navLinks.map(createNavLink).join("");

    renderInto("nav-links", links);
    renderInto("footer-nav", links);
}

function renderHero() {
    renderInto("hero-buttons", heroButtons.map(createHeroButton).join(""));
    renderInto("hero-stats", getHeroStats().map(createStat).join(""));
}

function renderProfile() {
    renderInto("profile-stats", getProfileStats().map(createStat).join(""));

    renderInto("tabs", profileTabs.map((tab, index) => createTabButton(tab, index === 0)).join(""));
    renderInto("tab-panels", profileTabs.map((tab, index) => createTabPanel(tab, index === 0)).join(""));
}

function renderFilters() {
    filterGroups.forEach((group) => {
        const categoryButtons = getUniqueCategories(group.items)
            .map((category) => createFilterButton(capitalize(category), category, false))
            .join("");

        renderInto(group.containerId, createFilterButton(group.allLabel, "all", true) + categoryButtons);
    });
}

function renderSkills() {
    renderInto("skills-grid", skills.map(createSkillCard).join(""));
}

function renderProjects() {
    renderInto("projects-grid", projects.map(createProjectCard).join(""));
}

function renderExperience() {
    renderInto("experience-list", experiences.map(createExperienceRow).join(""));
}

function renderFun() {
    renderInto("fun-grid", funTiles.map(createFunTile).join(""));
}

function renderFooter() {
    renderInto("footer-socials", socialLinks.map(createSocialLink).join(""));
    renderInto("footer-contact", contactItems.map(createContactItem).join(""));

    renderInto(
        "footer-education",
        `<p>${escapeHtml(education.text)}<br><strong>Currently learning:</strong> ${escapeHtml(education.learning)}</p>`
    );

    renderInto(
        "footer-copyright",
        `&copy; ${new Date().getFullYear()} ${escapeHtml(siteInfo.name)}. All rights reserved.`
    );
}


/* BEHAVIOR Event listeners. Each one is attached to the container (event delegation), so it works on buttons JavaScript built. */

function setupFilters() {
    document.querySelectorAll(".filters").forEach((filterBar) => {
        filterBar.addEventListener("click", (event) => {
            const button = event.target.closest(".filter-btn");

            if (!button) {
                return;
            }

            filterBar.querySelectorAll(".filter-btn").forEach((otherButton) => {
                otherButton.classList.toggle("active", otherButton === button);
            });

            const grid = document.getElementById(`${filterBar.dataset.group}-grid`);
            const filter = button.dataset.filter;

            grid.querySelectorAll("[data-category]").forEach((card) => {
                const shouldShow = filter === "all" || card.dataset.category === filter;
                card.classList.toggle("hidden", !shouldShow);
            });
        });
    });
}

function setupTabs() {
    const tabs = document.getElementById("tabs");

    if (!tabs) {
        return;
    }

    tabs.addEventListener("click", (event) => {
        const button = event.target.closest(".tab-btn");

        if (!button) {
            return;
        }

        tabs.querySelectorAll(".tab-btn").forEach((otherButton) => {
            otherButton.classList.toggle("active", otherButton === button);
        });

        document.querySelectorAll(".tab-panel").forEach((panel) => {
            panel.classList.toggle("active", panel.id === `tab-${button.dataset.tab}`);
        });
    });
}


/* INIT The whole page's startup order in one place.*/

function init() {
    renderSectionHeadings();
    renderNavigation();
    renderHero();
    renderProfile();
    renderFilters();
    renderSkills();
    renderProjects();
    renderExperience();
    renderFun();
    renderFooter();

    setupFilters();
    setupTabs();
}

init();