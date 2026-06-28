// ScrollTrigger ko GSAP ke saath register karna zaroori hai
gsap.registerPlugin(ScrollTrigger);

// Hero Section
const hero = document.querySelector("main > section:first-child");
const heroGreeting = hero.querySelector("p:first-child");
const heroName = hero.querySelector("h1");
const heroRole = hero.querySelector("h2");
const heroTagline = hero.querySelector("p:nth-of-type(2)");
const heroButtons = hero.querySelector(".hero-button");
const heroStatus = hero.querySelector("p:last-child");

const heroTl = gsap.timeline();

heroTl
  .from(heroGreeting, {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
  })
  .from(
    heroName,
    {
      y: 30,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",
    },
    "<0.15",
  )
  .from(
    heroRole,
    {
      y: 30,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",
    },
    "<0.15",
  )
  .from(
    heroTagline,
    {
      y: 30,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",
    },
    "<0.15",
  )
  .from(
    heroButtons,
    {
      y: 30,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",
    },
    "<0.15",
  )
  .from(
    heroStatus,
    {
      y: 30,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",
    },
    "<0.15",
  );

// About Section

const aboutTl = gsap.timeline({
  scrollTrigger: {
    trigger: "#about",
    start: "top 55%",
    toggleActions: "play reverse play reverse",
    markers: false,
  },
});

aboutTl
  .from(".about-img", {
    x: -80,
    opacity: 0,
    duration: 1.4,
    ease: "power4.out",
  })
  .from(
    ".about-info",
    {
      x: 80,
      opacity: 0,
      duration: 1.4,
      ease: "power4.out",
    },
    "<0.3",
  )
  .from(
    ".stat-card",
    {
      y: 40,
      opacity: 0,
      duration: 1,
      stagger: 0.3,
      ease: "power4.out",
    },
    "<0.2",
  );

// =========================
// Skills Section Animation
// =========================

const skillsTl = gsap.timeline({
  scrollTrigger: {
    trigger: "#skills",
    start: "top 50%",
    toggleActions: "play reverse play reverse",
    markers: false,
  },
});

skillsTl.from(".skill-card", {
  y: 50,
  opacity: 0,
  duration: 1.8,
  stagger: 0.25,
  ease: "power3.out",
});

// =========================
// Projects Section Animation
// =========================

const projectsTl = gsap.timeline({
  scrollTrigger: {
    trigger: "#work",
    start: "top 40%",
    toggleActions: "play reverse play reverse",
    markers: false,
  },
});

projectsTl
  .from(".featured-project", {
    y: 60,
    opacity: 0,
    duration: 1.8,
    ease: "power3.out",
  })
  .from(
    ".project-card:not(.featured-project)",
    {
      y: 50,
      opacity: 0,
      duration: 1.8,
      stagger: 0.25,
      ease: "power3.out",
    },
    "<0.3"
  );

// Experience Section

const experienceTl = gsap.timeline({
  scrollTrigger: {
    trigger: "#experience",
    start: "top 75%",
    toggleActions: "play reverse play reverse",
    markers: false,
  },
});

experienceTl.from(".timeline-item", {
  x: -50,
  opacity: 0,
  duration: 1.8,
  stagger: 0.35,
  ease: "power3.out",
});

// =========================
// Navbar Scroll Effect
// =========================

const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// =========================
// Contact Form Validation
// =========================

const form = document.querySelector("form");

form.addEventListener("submit", async function(e) {
    e.preventDefault();  // wapas lagao
    
    const formData = new FormData(form);
    
    const response = await fetch("https://formspree.io/f/mgojyppz", {
        method: "POST",
        body: formData,
        headers: { "Accept": "application/json" }
    });
    
    if(response.ok) {
        document.getElementById("successMsg").style.display = "block";
        form.reset();
    }
});