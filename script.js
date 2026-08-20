/* ==========================================================================
   JAVASCRIPT PORTFOLIO CRISTIAN MENDOZA SUAREZ
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ==========================================
       1. Mobile Menu Toggle
       ========================================== */
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const mobileMenuIcon = mobileMenuToggle.querySelector("i");

  mobileMenuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    // Toggle icon between bars and times
    if (navMenu.classList.contains("active")) {
      mobileMenuIcon.classList.remove("fa-bars");
      mobileMenuIcon.classList.add("fa-times");
    } else {
      mobileMenuIcon.classList.remove("fa-times");
      mobileMenuIcon.classList.add("fa-bars");
    }
  });

  // Close mobile menu when clicking a link
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      mobileMenuIcon.classList.remove("fa-times");
      mobileMenuIcon.classList.add("fa-bars");
    });
  });

  /* ==========================================
       2. Dark / Light Theme Toggle
       ========================================== */
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const body = document.body;

  // Check for saved theme preference in local storage
  const savedTheme = localStorage.getItem("theme") || "dark";

  if (savedTheme === "light") {
    body.classList.remove("dark-theme");
    body.classList.add("light-theme");
    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");
  } else {
    body.classList.remove("light-theme");
    body.classList.add("dark-theme");
    themeIcon.classList.remove("fa-sun");
    themeIcon.classList.add("fa-moon");
  }

  themeToggleBtn.addEventListener("click", () => {
    if (body.classList.contains("dark-theme")) {
      body.classList.remove("dark-theme");
      body.classList.add("light-theme");
      themeIcon.classList.remove("fa-moon");
      themeIcon.classList.add("fa-sun");
      localStorage.setItem("theme", "light");
    } else {
      body.classList.remove("light-theme");
      body.classList.add("dark-theme");
      themeIcon.classList.remove("fa-sun");
      themeIcon.classList.add("fa-moon");
      localStorage.setItem("theme", "dark");
    }
  });

  /* ==========================================
       3. Typewriter Effect
       ========================================== */
  const typewriterElement = document.getElementById("typewriter");
  const words = [
    "Desarrollador Sr / Full Stack",
    "Especialista Java & Spring Boot",
    "Creador de Herramientas Digitales",
  ];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
      typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      // Pause at the end of the word
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typingSpeed = 500; // Pause before typing next word
    }

    setTimeout(type, typingSpeed);
  }

  // Start Typewriter
  if (typewriterElement) {
    type();
  }

  /* ==========================================
       4. Projects Filter Logic
       ========================================== */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Remove active class from all buttons
      filterButtons.forEach((button) => button.classList.remove("active"));
      // Add active class to clicked button
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      projectCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");

        // Add fade-out transition
        card.style.opacity = "0";
        card.style.transform = "scale(0.8)";

        setTimeout(() => {
          if (filterValue === "all" || cardCategory === filterValue) {
            card.style.display = "flex";
            // Trigger reflow
            card.offsetHeight;
            card.style.opacity = "1";
            card.style.transform = "scale(1)";
          } else {
            card.style.display = "none";
          }
        }, 300);
      });
    });
  });



  /* ==========================================
       6. ScrollSpy (Active Navigation Link Indicator)
       ========================================== */
  const sections = document.querySelectorAll("section");
  const navItems = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let currentSectionId = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - varHeaderHeight();
      const sectionHeight = section.clientHeight;

      if (window.pageYOffset >= sectionTop - 50) {
        currentSectionId = section.getAttribute("id");
      }
    });

    navItems.forEach((item) => {
      item.classList.remove("active");
      if (item.getAttribute("href") === `#${currentSectionId}`) {
        item.classList.add("active");
      }
    });
  });

  function varHeaderHeight() {
    const header = document.getElementById("main-header");
    return header ? header.offsetHeight : 80;
  }

  /* ==========================================
       7. Interactive Parallax Card Tilt on Hover & Redirect Click
       ========================================== */
  projectCards.forEach((card) => {
    const linkBtn = card.querySelector(".project-link-btn");
    if (linkBtn) {
      card.classList.add("has-link");
      card.addEventListener("click", (e) => {
        if (e.target.closest(".project-link-btn")) return;
        const url = linkBtn.getAttribute("href");
        if (url) {
          window.open(url, "_blank");
        }
      });
    }

    card.addEventListener("mousemove", (e) => {
      const cardRect = card.getBoundingClientRect();
      const x = e.clientX - cardRect.left; // x coordinate within element
      const y = e.clientY - cardRect.top; // y coordinate within element

      const middleX = cardRect.width / 2;
      const middleY = cardRect.height / 2;

      // Calculate offsets normalized to -10 to 10 degrees range
      const rotateX = ((y - middleY) / middleY) * -8;
      const rotateY = ((x - middleX) / middleX) * 8;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    });
  });

  /* ==========================================
       8. Scroll Reveal Animations (Intersection Observer)
       ========================================== */
  // Add dynamic CSS for animation items
  const styleSheet = document.createElement("style");
  styleSheet.innerText = `
        .reveal-item {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .reveal-item.revealed {
            opacity: 1;
            transform: translateY(0);
        }
    `;
  document.head.appendChild(styleSheet);

  const revealItems = [
    ...document.querySelectorAll(".stat-card"),
    ...document.querySelectorAll(".skill-category-card"),
    ...document.querySelectorAll(".timeline-item"),
    ...document.querySelectorAll(".project-card"),
    ...document.querySelectorAll(".contact-card-item"),
    document.querySelector(".about-image-container"),
    document.querySelector(".about-content"),
    document.querySelector(".contact-form-container"),
  ].filter(Boolean);

  revealItems.forEach((item) => item.classList.add("reveal-item"));

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    },
  );

  revealItems.forEach((item) => {
    revealObserver.observe(item);
  });
});
