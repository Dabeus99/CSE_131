"use strict";

/* DATA */

const siteInfo = {
    name: "Dallin Beus"
};

const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "projects/projects.html" },
    { label: "Experience", href: "#experience" },
    { label: "Fun", href: "#fun" },
    { label: "Contact", href: "#contact" }
];

const heroButtons = [
    { text: "View Project Case Studies", href: "projects/projects.html", style: "btn-primary" },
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
        title: "Watermark Builder",
        description: "A software project for applying customizable watermarks to uploaded images.",
        category: "software",
        status: "Archived prototype",
        image: "projects/watermark-builder-code.png",
        imageAlt: "Python code from the Watermark Builder backend showing cloud storage, database, and notification services.",
        featured: false,
        tags: ["Software", "HTML", "Python", "AWS"],
        details: [
            { term: "Goal:", text: "Apply watermark text to an uploaded image with adjustable placement and styling." },
            { term: "Built:", text: "A browser interface connected to backend image processing and cloud services." },
            { term: "Note:", text: "The original backend is no longer active, but the repository preserves the project structure and implementation." }
        ],
        codeUrl: "https://github.com/Dabeus99/watermark_builder"
    },
    {
        title: "Photo to Google Business",
        description: "An in-progress workflow for turning job-site photos into reviewable Google Business Profile post drafts.",
        category: "software",
        status: "In progress",
        image: "projects/photo-to-google-business-workflow.png",
        imageAlt: "Workflow showing a job-site photo moving through local AI, calendar matching, human review, and a planned Google Business post.",
        featured: false,
        tags: ["Software", "Python", "Local AI"],
        details: [
            { term: "Goal:", text: "Connect job-site photos with business context and create useful post drafts." },
            { term: "Current stage:", text: "A simple local-model prototype can receive an image and produce an image with text." },
            { term: "Next step:", text: "Explore calendar matching, location and time information, and a fast human review before publishing." }
        ]
    },
    {
        title: "The Advancement of the Perceptron",
        description: "Independent research into layered physical models that help students understand how AI systems work.",
        category: "research",
        status: "Independent research",
        image: "projects/perceptron-model.png",
        imageAlt: "Diagram of a perceptron showing inputs, weights, weighted sum, activation function, and output.",
        featured: false,
        tags: ["Research", "AI education", "Abstraction"],
        details: [
            { term: "Question:", text: "What explanatory models already exist for teaching the inner workings of AI?" },
            { term: "Approach:", text: "Study research papers and existing teaching methods before designing a physical representation." },
            { term: "Goal:", text: "Create layers of abstraction that allow students to unwrap an AI system from its broadest view to its internal processes." }
        ]
    }
];

const experiences = [
    {
        date: "2026—Now",
        title: "Computer Science Student",
        description: "Developing programming, mathematical reasoning, and theoretical understanding through coursework, personal research, and software projects.",
        tag: "Education"
    },
    {
        date: "Previous",
        title: "Missionary Leader and Trainer",
        description: "Served a two-year mission while developing leadership, communication, teaching, and training skills. Supported and trained other missionaries while serving the local community.",
        tag: "Service & Leadership"
    }
];

const funTiles = [
    {
        key: "family",
        title: "Family",
        subtitle: "The people who keep me grounded",
        image: "706813577_10243726275282582_2831035564082490952_n.jpg",
        alt: "Dallin with family"
    },
    {
        key: "personality",
        title: "Fun Times",
        subtitle: "I do not take myself too seriously",
        image: "fun_times.webp",
        alt: "Dallin enjoying a funny moment"
    },
    {
        key: "family-member",
        title: "Family",
        subtitle: "The people who have supported me",
        image: "mother.webp",
        alt: "Dallin with his mother"
    },
    {
        key: "professional",
        title: "Outside the Work",
        subtitle: "A glimpse beyond the projects",
        image: "professional.webp",
        alt: "Dallin in a personal portrait"
    }
];

const funFacts = [
    "I enjoy learning how technology can solve practical problems.",
    "I am preparing for a doctoral program.",
    "I enjoy combining creativity with technical problem solving.",
    "I am interested in research and user-friendly technology.",
    "I enjoy freestyle roller dancing, which involves dancing on roller skates.",
    "I am trained in the physical components of yoga and earned a certification from my instructor.",
    "My favorite place I have visited is Alaska, where I spent an entire summer with my family.",
    "School turned me into a movie buff. I enjoy searching across many genres for well-told stories.",
    "My favorite book series is currently Red Rising.",
    "I enjoy older-style music with strong vocal performances.",
    "I enjoy musicals and some opera.",
    "I am working toward the goal of entering a doctoral program.",
    "I am surprisingly good at building muscle. I rarely go to the gym, but I am naturally athletic.",
    
];

const profileTabs = [
    {
        id: "personal",
        label: "Personal",
        text: "I am a small-town Idaho native who grew up playing football, wrestling, and track. I am an Eagle Scout, served a two-year mission, taught yoga for a year, and enjoy freestyle roller skating—dancing while skating. One of my favorite memories is spending a summer in Alaska fishing and spending time with extended family. I am also an enthusiastic studier who sometimes spends school breaks learning for fun, which my family and friends have learned to accept as part of who I am."
    },
    {
        id: "professional",
        label: "Professional",
        text: "I am most interested in research and discovery, especially in artificial intelligence and machine learning. I want to experiment with emerging technologies and explore questions at the frontier of the field. Mathematics is currently my strongest ability, and I am expanding my programming skills in C#, Python, and JavaScript while learning how to conduct effective research. My long-term goal is to study advances in AI and machine learning that can lead to practical and meaningful discoveries."
    },
    {
        id: "approach",
        label: "Approach",
        text: "When I encounter a difficult problem, I first look for someone with relevant experience who can help me move forward. I then study what is already known in the field before testing my own ideas. When I need to learn something new, I usually begin with people and reliable online resources, then use AI tools as an additional way to explore and clarify the subject. Persistence has shaped the way I work; I have often taught myself mathematics and programming when a class teaching style did not match the way I learn. To me, quality work means giving my best effort while continuing to improve."
    }
];

const socialLinks = [
    {
        label: "in",
        title: "LinkedIn",
        url: "https://www.linkedin.com/in/dallin-beus-11ba23335/",
        newTab: true
    },
    {
        label: "GH",
        title: "GitHub",
        url: "https://github.com/Dabeus99",
        newTab: true
    },
    {
        label: "@",
        title: "Email",
        url: "mailto:beu22005@byui.edu",
        newTab: false
    }
];

const contactItems = [
    { label: "Email", value: "beu22005@byui.edu" },
    { label: "Location", value: "Idaho, USA" }
];

const education = {
    text: "Computer Science major at Brigham Young University–Idaho.",
    learning: "programming, with a focus on mathematics, theory, artificial intelligence, and machine learning."
};

const sectionContent = {
   getToKnow: {
    containerId: "get-to-know-heading",
    layout: "centered",
    label: "About me",
    plainText: "Getting to know",
    accentText: "Dallin",
    text: "Learn more about my background, goals, interests, and approach to learning technology."
},

skills: {
    containerId: "skills-heading",
    layout: "split",
    label: "Skills",
    plainText: "What I'm",
    accentText: "building",
    text: "Explore the tools and strengths I use to build responsive websites, organize information, and solve practical problems."
},

projects: {
    containerId: "projects-heading",
    layout: "centered",
    label: "Selected work",
    plainText: "Projects I've",
    accentText: "built",
    text: "Browse projects that show how I turn ideas into practical, responsive, and user-focused experiences."
},

experience: {
    containerId: "experience-heading",
    layout: "split",
    label: "Experience",
    plainText: "What I've",
    accentText: "learned",
    text: "See how my education, work, service, and leadership experiences have strengthened my communication, teamwork, and problem-solving skills."
},

fun: {
    containerId: "fun-heading",
    layout: "split",
    label: "Outside the work",
    plainText: "The",
    accentText: "fun",
    accentClass: "title-accent-brown",
    endText: "side",
    text: "Get to know the interests, places, and experiences that influence how I think, learn, and create."
}
};

const filterGroups = [
    { containerId: "skills-filters", items: skills, allLabel: "All skills" },
    { containerId: "projects-filters", items: projects, allLabel: "All" }
];


/* HELPERS */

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

function renderInto(elementId, html) {
    const element = document.getElementById(elementId);

    if (element) {
        element.innerHTML = html;
    }
}


/* TEMPLATES */

function createSectionHeading(content) {
    const accentClass = content.accentClass
        ? ` ${content.accentClass}`
        : "";

    const endText = content.endText
        ? ` ${escapeHtml(content.endText)}`
        : "";

    const title = `
        <span class="section-label">${escapeHtml(content.label)}</span>
        <h2 id="${escapeHtml(content.containerId)}-title" class="section-title">
            ${escapeHtml(content.plainText)}
            <span class="title-accent${accentClass}">
                ${escapeHtml(content.accentText)}
            </span>${endText}
        </h2>
    `;

    if (content.layout === "centered") {
        return `
            ${title}
            <p class="section-subtitle">${escapeHtml(content.text)}</p>
        `;
    }

    return `
        <div>${title}</div>
        <p class="section-intro">${escapeHtml(content.text)}</p>
    `;
}

function createNavLink(link) {
    return `
        <li>
            <a href="${escapeHtml(link.href)}">
                ${escapeHtml(link.label)}
            </a>
        </li>
    `;
}

function createHeroButton(button) {
    return `
        <a class="btn ${escapeHtml(button.style)}"
           href="${escapeHtml(button.href)}">
            ${escapeHtml(button.text)}
        </a>
    `;
}

function createStat(stat) {
    return `
        <div class="stat">
            <strong>${escapeHtml(stat.number)}</strong>
            <span>${escapeHtml(stat.label)}</span>
        </div>
    `;
}

function createFilterButton(label, filter, active) {
    const activeClass = active ? " active" : "";

    return `
        <button type="button"
                class="filter-btn${activeClass}"
                data-filter="${escapeHtml(filter)}"
                aria-pressed="${active}">
            ${escapeHtml(label)}
        </button>
    `;
}

function createSkillCard(skill) {
    return `
        <div class="card skill-card"
             data-category="${escapeHtml(skill.category)}">
            <span class="skill-icon">${escapeHtml(skill.icon)}</span>
            <h3>${escapeHtml(skill.name)}</h3>
        </div>
    `;
}

function createProjectCard(project) {
    const featuredClass = project.featured ? " project-featured" : "";

    const featuredBadge = project.featured
        ? `<span class="project-tag">Featured</span>`
        : "";

    const statusBadge = project.status
        ? `<span class="project-status">${escapeHtml(project.status)}</span>`
        : "";

    const details = project.details
        ? `
            <dl class="project-details">
                ${project.details.map((detail) => `
                    <dt>${escapeHtml(detail.term)}</dt>
                    <dd>${escapeHtml(detail.text)}</dd>
                `).join("")}
            </dl>
        `
        : "";

    const tags = project.tags.map((tag) => `
        <span class="project-tag">${escapeHtml(tag)}</span>
    `).join("");

    const codeLink = project.codeUrl
        ? `
            <div class="project-links">
                <a href="${escapeHtml(project.codeUrl)}">
                    View code →
                </a>
            </div>
        `
        : "";

    return `
        <article class="card project-card${featuredClass}"
                 data-category="${escapeHtml(project.category)}">

            <div class="project-image">
                <img
                    class="project-card-image"
                    src="${escapeHtml(project.image)}"
                    alt="${escapeHtml(project.imageAlt)}"
                    loading="lazy"
                    decoding="async"
                >
            </div>

            <div class="project-info">
                ${featuredBadge}
                ${statusBadge}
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
        <article class="fun-tile fun-${escapeHtml(tile.key)}">
            <img
                src="${escapeHtml(tile.image)}"
                alt="${escapeHtml(tile.alt)}"
                loading="lazy"
                decoding="async"
            >
            <div class="fun-tile-content">
                <h3>${escapeHtml(tile.title)}</h3>
                <p>${escapeHtml(tile.subtitle)}</p>
            </div>
        </article>
    `;
}

function createTabButton(tab, active) {
    const activeClass = active ? " active" : "";

    return `
        <button type="button"
                class="tab-btn${activeClass}"
                id="tab-button-${escapeHtml(tab.id)}"
                role="tab"
                data-tab="${escapeHtml(tab.id)}"
                aria-controls="tab-${escapeHtml(tab.id)}"
                aria-selected="${active}">
            ${escapeHtml(tab.label)}
        </button>
    `;
}

function createTabPanel(tab, active) {
    const activeClass = active ? " active" : "";

    return `
        <div class="tab-panel${activeClass}"
             id="tab-${escapeHtml(tab.id)}"
             role="tabpanel"
             aria-labelledby="tab-button-${escapeHtml(tab.id)}"
             ${active ? "" : "hidden"}>
            <p>${escapeHtml(tab.text)}</p>
        </div>
    `;
}

function createSocialLink(social) {
    const newTab = social.newTab
        ? ` target="_blank" rel="noopener noreferrer"`
        : "";

    return `
        <a href="${escapeHtml(social.url)}"
           title="${escapeHtml(social.title)}"
           aria-label="${escapeHtml(social.title)}"${newTab}>
            ${escapeHtml(social.label)}
        </a>
    `;
}


/* RENDER FUNCTIONS */

function renderSectionHeadings() {
    Object.values(sectionContent).forEach((content) => {
        renderInto(
            content.containerId,
            createSectionHeading(content)
        );
    });
}

function renderNavigation() {
    const links = navLinks.map(createNavLink).join("");

    renderInto("nav-links", links);
    renderInto("footer-nav", links);
}

function renderHero() {
    renderInto(
        "hero-buttons",
        heroButtons.map(createHeroButton).join("")
    );

    const heroStats = [
        { number: formatCount(projects.length), label: "Projects" },
        { number: formatCount(getUniqueCategories(skills).length), label: "Skill groups" },
        { number: "∞", label: "Things I enjoy" }
    ];

    renderInto(
        "hero-stats",
        heroStats.map(createStat).join("")
    );
}

function renderProfile() {
    const profileStats = [
        { number: "01", label: "Major" },
        { number: formatCount(projects.length), label: "Projects" },
        { number: "∞", label: "Interests" }
    ];

    renderInto(
        "profile-stats",
        profileStats.map(createStat).join("")
    );

    renderInto(
        "tabs",
        profileTabs.map((tab, index) =>
            createTabButton(tab, index === 0)
        ).join("")
    );

    renderInto(
        "tab-panels",
        profileTabs.map((tab, index) =>
            createTabPanel(tab, index === 0)
        ).join("")
    );
}

function renderFilters() {
    filterGroups.forEach((group) => {
        const categoryButtons = getUniqueCategories(group.items)
            .map((category) =>
                createFilterButton(
                    capitalize(category),
                    category,
                    false
                )
            )
            .join("");

        const allButton = createFilterButton(
            group.allLabel,
            "all",
            true
        );

        renderInto(
            group.containerId,
            allButton + categoryButtons
        );
    });
}

function renderSkills() {
    renderInto(
        "skills-grid",
        skills.map(createSkillCard).join("")
    );
}

function renderProjects() {
    renderInto(
        "projects-grid",
        projects.map(createProjectCard).join("")
    );
}

function renderExperience() {
    renderInto(
        "experience-list",
        experiences.map(createExperienceRow).join("")
    );
}

function renderFun() {
    renderInto(
        "fun-grid",
        funTiles.map(createFunTile).join("")
    );
}

function renderFooter() {
    renderInto(
        "footer-socials",
        socialLinks.map(createSocialLink).join("")
    );

    renderInto(
        "footer-contact",
        contactItems.map((item) => `
            <p>
                ${escapeHtml(item.label)}<br>
                <strong>${escapeHtml(item.value)}</strong>
            </p>
        `).join("")
    );

    renderInto(
        "footer-education",
        `
            <p>
                ${escapeHtml(education.text)}<br>
                <strong>Currently learning:</strong>
                ${escapeHtml(education.learning)}
            </p>
        `
    );

    renderInto(
        "footer-copyright",
        `&copy; ${new Date().getFullYear()}
        ${escapeHtml(siteInfo.name)}.
        All rights reserved.`
    );
}


/* INTERACTIONS */

function setupFilters() {
    document.querySelectorAll(".filters").forEach((filterBar) => {
        filterBar.addEventListener("click", (event) => {
            const button = event.target.closest(".filter-btn");

            if (!button) {
                return;
            }

            filterBar.querySelectorAll(".filter-btn").forEach((otherButton) => {
                const isActive = otherButton === button;

                otherButton.classList.toggle(
                    "active",
                    isActive
                );

                otherButton.setAttribute("aria-pressed", isActive);
            });

            const grid = document.getElementById(
                `${filterBar.dataset.group}-grid`
            );

            if (!grid) {
                return;
            }

            const selectedFilter = button.dataset.filter;

            grid.querySelectorAll("[data-category]").forEach((card) => {
                const showCard =
                    selectedFilter === "all" ||
                    card.dataset.category === selectedFilter;

                card.classList.toggle("hidden", !showCard);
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
        const selectedTab = event.target.closest(".tab-btn");

        if (!selectedTab) {
            return;
        }

        tabs.querySelectorAll(".tab-btn").forEach((tab) => {
            const active = tab === selectedTab;

            tab.classList.toggle("active", active);
            tab.setAttribute("aria-selected", active);
        });

        document.querySelectorAll(".tab-panel").forEach((panel) => {
            const active = panel.id === `tab-${selectedTab.dataset.tab}`;

            panel.classList.toggle("active", active);
            panel.hidden = !active;
        });
    });
}

function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            const target = document.querySelector(
                link.getAttribute("href")
            );

            if (!target) {
                return;
            }

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        });
    });
}

function setupActiveNavigation() {
    const links = document.querySelectorAll(".nav-bar a");
    const sections = document.querySelectorAll("main section, footer");

    const observer = new IntersectionObserver(
        (entries) => {
            const visible = entries.find(
                (entry) => entry.isIntersecting
            );

            if (!visible) {
                return;
            }

            links.forEach((link) => {
                const active = link.getAttribute("href") ===
                    `#${visible.target.id}`;

                link.classList.toggle(
                    "active",
                    active
                );

                if (active) {
                    link.setAttribute("aria-current", "location");
                } else {
                    link.removeAttribute("aria-current");
                }
            });
        },
        {
            rootMargin: "-40% 0px -50% 0px"
        }
    );

    sections.forEach((section) => observer.observe(section));
}

function setupBackToTop() {
    const button = document.querySelector(".back-to-top");

    if (!button) {
        return;
    }

    window.addEventListener("scroll", () => {
        button.classList.toggle(
            "visible",
            window.scrollY > 500
        );
    });
}


function setupFunFacts() {
    const button = document.getElementById("fun-fact-button");
    const output = document.getElementById("fun-fact");

    if (!button || !output) {
        return;
    }

    button.addEventListener("click", () => {
        const randomIndex = Math.floor(
            Math.random() * funFacts.length
        );

        output.textContent = funFacts[randomIndex];
    });
}


/* INITIALIZE */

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
    setupSmoothScrolling();
    setupActiveNavigation();
    setupBackToTop();
    setupFunFacts();
}

init();
