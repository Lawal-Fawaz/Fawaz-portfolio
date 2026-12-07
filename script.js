// Mobile navigation
let portfolioPage = document.querySelector(".portfolio-page");
let menuButton = document.getElementById("menu-button");
let navigationLinks = document.getElementById("navigation-links");
let mobileScreen = window.matchMedia("(max-width: 800px)");

function updateMenu() {
  menuButton.hidden = !mobileScreen.matches;
  navigationLinks.classList.remove("menu-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "Menu";
}

portfolioPage.classList.add("navigation-ready");
updateMenu();

mobileScreen.addEventListener("change", updateMenu);

menuButton.addEventListener("click", function () {
  let menuOpen = navigationLinks.classList.toggle("menu-open");

  menuButton.setAttribute("aria-expanded", String(menuOpen));
  menuButton.textContent = menuOpen ? "Close" : "Menu";
});

let links = document.querySelectorAll(".navigation-link");

for (let index = 0; index < links.length; index++) {
  links[index].addEventListener("click", updateMenu);
}

// Dark and light mode
let themeButton = document.getElementById("theme-button");
let savedTheme = "light";

try {
  savedTheme = localStorage.getItem("portfolioTheme") || "light";
} catch (error) {
  // Theme works even when storage is unavailable.
}

function updateTheme() {
  let darkMode = portfolioPage.classList.contains("dark-mode");

  themeButton.textContent = darkMode ? "Light mode" : "Dark mode";
  themeButton.setAttribute("aria-pressed", String(darkMode));
}

if (savedTheme == "dark") {
  portfolioPage.classList.add("dark-mode");
}

themeButton.hidden = false;
updateTheme();

themeButton.addEventListener("click", function () {
  portfolioPage.classList.toggle("dark-mode");

  updateTheme();

  try {
    localStorage.setItem(
      "portfolioTheme",
      portfolioPage.classList.contains("dark-mode") ? "dark" : "light",
    );
  } catch (error) {
    // Keep the selected theme for this visit.
  }
});

// Dynamic welcome message
let hour = new Date().getHours();
let greeting = "Good evening";

if (hour < 12) {
  greeting = "Good morning";
} else if (hour < 18) {
  greeting = "Good afternoon";
}

document.getElementById("welcome-greeting").textContent =
  greeting + " — I'm Fawaz Lawal";

// My projects
let projects = [
  {
    name: "Movie Discovery",
    category: "Web apps",
    description:
      "A movie discovery website exploring visual design and responsive interfaces.",
    link: "https://movie-discovery-sable.vercel.app/",
    linkText: "View project",
  },
  {
    name: "Interactive OS",
    category: "Interfaces",
    description:
      "A browser-based operating system interface experiment with animated transitions.",
    link: "https://opersting-sysytem.vercel.app/",
    linkText: "View project",
  },
  {
    name: "Palmpay Clone",
    category: "Clones",
    description:
      "A website recreation to practice layout and responsive design.",
    link: "https://palmpay-clone-bash.vercel.app/",
    linkText: "View project",
  },
  {
    name: "School Website Clone",
    category: "Clones",
    description:
      "An early HTML project focused on recreating a real school website structure.",
    link: "",
  },
  {
    name: "thoughtbot Clone",
    category: "Clones",
    description:
      "A website recreation built to strengthen my web development skills.",
    link: "https://thoughtbot-clone-orpin.vercel.app/",
    linkText: "View project",
  },
  {
    name: "FAWAZ BLOG",
    category: "Personal",
    description:
      "My original learning journal, documenting the lessons and milestones along the way.",
    link: "https://my-blog-kappa-azure.vercel.app/",
    linkText: "Read the blog",
  },
];

let projectsContainer = document.getElementById("projects-container");
let featuredProject = document.getElementById("featured-project");
let filterButtons = document.querySelectorAll(".filter-button");

// Display projects
function displayProjects(category) {
  projectsContainer.innerHTML = "";

  let projectCount = 0;

  featuredProject.hidden = category != "All" && category != "Web apps";

  if (!featuredProject.hidden) {
    projectCount++;
  }

  for (let index = 0; index < projects.length; index++) {
    let project = projects[index];

    if (category == "All" || project.category == category) {
      let projectLink = "";

      if (project.link) {
        projectLink = `
                    <a class="project-link" href="${project.link}">
                        ${project.linkText} →
                    </a>
                `;
      }

      projectsContainer.innerHTML += `
                <article class="project-card">

                    <p class="section-label card-description">
                        ${project.category}
                    </p>

                    <h3 class="card-title">
                        ${project.name}
                    </h3>

                    <p class="card-description">
                        ${project.description}
                    </p>

                    ${projectLink}

                </article>
            `;

      projectCount++;
    }
  }

  document.getElementById("project-count").textContent =
    projectCount + (projectCount == 1 ? " project" : " projects");
}

// Filter projects
for (let index = 0; index < filterButtons.length; index++) {
  filterButtons[index].addEventListener("click", function () {
    for (let position = 0; position < filterButtons.length; position++) {
      filterButtons[position].classList.remove("active-filter");

      filterButtons[position].setAttribute("aria-pressed", "false");
    }

    filterButtons[index].classList.add("active-filter");

    filterButtons[index].setAttribute("aria-pressed", "true");

    displayProjects(filterButtons[index].dataset.category);
  });
}

displayProjects("All");

document.getElementById("project-filters").hidden = false;

// Scroll animations
if ("IntersectionObserver" in window) {
  let sections = document.querySelectorAll(".portfolio-section");

  let sectionObserver = new IntersectionObserver(
    function (entries) {
      for (let index = 0; index < entries.length; index++) {
        if (entries[index].isIntersecting) {
          entries[index].target.classList.add("section-appearing");

          sectionObserver.unobserve(entries[index].target);
        }
      }
    },
    { threshold: 0.1 },
  );

  for (let index = 0; index < sections.length; index++) {
    sectionObserver.observe(sections[index]);
  }
}

// Back to top button
let topButton = document.getElementById("top-button");

function updateTopButton() {
  topButton.hidden = window.scrollY < 500;
}

window.addEventListener("scroll", updateTopButton);

updateTopButton();

topButton.addEventListener("click", function () {
  let reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  window.scrollTo({
    top: 0,
    behavior: reducedMotion ? "auto" : "smooth",
  });
});

// Automatic copyright year
document.getElementById("copyright-year").textContent =
  new Date().getFullYear();
