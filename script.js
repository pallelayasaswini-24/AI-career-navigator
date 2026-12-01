/* ============================================================
   AI Career Navigator - Application Logic
   Pure JavaScript Career Matching, Skill Gap & Roadmap Builder
   ============================================================ */

// 1. Starter Skills List (students can also add custom skills)
const AVAILABLE_SKILLS = [
  "HTML & CSS",
  "JavaScript",
  "Python",
  "SQL",
  "Git & GitHub",
  "React",
  "Node.js",
  "Data Analysis",
  "Statistics & Math",
  "Machine Learning",
  "Figma / UI Design",
  "User Research",
  "Linux",
  "Networking",
  "Cloud Basics (AWS/Azure)",
  "Docker",
  "Java / Kotlin",
  "Communication",
  "Problem Solving",
  "Project Management"
];

// 2. Career Interest Categories
const AVAILABLE_INTERESTS = [
  { id: "ai", label: "Artificial Intelligence & ML", emoji: "🤖" },
  { id: "web", label: "Web & Software Dev", emoji: "💻" },
  { id: "data", label: "Data Science & Analytics", emoji: "📊" },
  { id: "cyber", label: "Cybersecurity & Networks", emoji: "🛡️" },
  { id: "design", label: "UI/UX & Product Design", emoji: "🎨" },
  { id: "cloud", label: "Cloud & DevOps", emoji: "☁️" },
  { id: "mobile", label: "Mobile App Development", emoji: "📱" },
  { id: "product", label: "Tech Product & Leadership", emoji: "🚀" }
];

// 3. Career Knowledge Base (10 beginner-to-pro tech career paths)
const CAREERS = [
  {
    id: "ml-engineer",
    title: "AI & Machine Learning Engineer",
    tagline: "Build intelligent models & AI-powered applications",
    icon: "🤖",
    description:
      "Design, train, and deploy machine learning models that power recommendations, computer vision, and natural language AI products.",
    salaryRange: "$95k – $160k+",
    growthOutlook: "Very High Growth",
    interests: ["ai", "data"],
    goalMatch: "innovation",
    requiredSkills: [
      "Python",
      "Statistics & Math",
      "Machine Learning",
      "Data Analysis",
      "SQL",
      "Git & GitHub"
    ],
    projectIdeas: [
      "Build a movie or course recommendation system using Python",
      "Train an image classifier or spam email detector with scikit-learn"
    ],
    resources: "Kaggle Learn, Andrew Ng's ML Specialization, Python & scikit-learn docs"
  },
  {
    id: "fullstack-dev",
    title: "Full-Stack Web Developer",
    tagline: "Create complete websites from UI to backend APIs",
    icon: "💻",
    description:
      "Develop both the visual front-end users interact with and the server-side logic and databases that power modern web applications.",
    salaryRange: "$80k – $135k",
    growthOutlook: "High Demand",
    interests: ["web", "cloud"],
    goalMatch: "balanced",
    requiredSkills: [
      "HTML & CSS",
      "JavaScript",
      "React",
      "Node.js",
      "SQL",
      "Git & GitHub"
    ],
    projectIdeas: [
      "Create a personal task manager with user login and database storage",
      "Build a responsive job or career tracker web application"
    ],
    resources: "freeCodeCamp, The Odin Project, MDN Web Docs"
  },
  {
    id: "frontend-dev",
    title: "Frontend & UI Developer",
    tagline: "Craft fast, accessible, and interactive user interfaces",
    icon: "✨",
    description:
      "Turn creative designs into responsive web experiences using modern HTML, CSS, JavaScript, and component frameworks.",
    salaryRange: "$75k – $125k",
    growthOutlook: "Strong Demand",
    interests: ["web", "design"],
    goalMatch: "creative",
    requiredSkills: [
      "HTML & CSS",
      "JavaScript",
      "React",
      "Figma / UI Design",
      "Git & GitHub",
      "Problem Solving"
    ],
    projectIdeas: [
      "Design and code an interactive weather or finance dashboard",
      "Build a responsive portfolio site with smooth animations"
    ],
    resources: "MDN Web Docs, Frontend Mentor, CSS-Tricks"
  },
  {
    id: "data-analyst",
    title: "Data Analyst / Data Scientist",
    tagline: "Turn raw numbers into clear business insights",
    icon: "📊",
    description:
      "Collect, clean, visualize, and interpret datasets to help organizations make smarter, evidence-based decisions.",
    salaryRange: "$72k – $128k",
    growthOutlook: "High Growth",
    interests: ["data", "ai"],
    goalMatch: "balanced",
    requiredSkills: [
      "Python",
      "SQL",
      "Data Analysis",
      "Statistics & Math",
      "Communication",
      "Problem Solving"
    ],
    projectIdeas: [
      "Analyze public student or sales datasets and build visual dashboards",
      "Write SQL queries to uncover trends in an e-commerce dataset"
    ],
    resources: "Mode SQL Tutorial, Kaggle Datasets, Google Data Analytics Guide"
  },
  {
    id: "ui-ux-designer",
    title: "UI/UX Product Designer",
    tagline: "Design intuitive, human-centered digital products",
    icon: "🎨",
    description:
      "Research user needs, sketch wireframes, and craft polished visual interfaces and prototypes that make software delightful to use.",
    salaryRange: "$75k – $130k",
    growthOutlook: "Steady Growth",
    interests: ["design", "product"],
    goalMatch: "creative",
    requiredSkills: [
      "Figma / UI Design",
      "User Research",
      "HTML & CSS",
      "Communication",
      "Problem Solving"
    ],
    projectIdeas: [
      "Redesign a mobile banking or study app in Figma with user flows",
      "Conduct 5 user interviews and create a clickable prototype"
    ],
    resources: "Figma Learn, Laws of UX, Nielsen Norman Group Articles"
  },
  {
    id: "cybersecurity-analyst",
    title: "Cybersecurity Analyst",
    tagline: "Protect systems, networks, and user data from threats",
    icon: "🛡️",
    description:
      "Monitor networks, identify vulnerabilities, and defend applications and infrastructure against cyberattacks.",
    salaryRange: "$82k – $138k",
    growthOutlook: "Very High Demand",
    interests: ["cyber", "cloud"],
    goalMatch: "balanced",
    requiredSkills: [
      "Networking",
      "Linux",
      "Python",
      "Cloud Basics (AWS/Azure)",
      "Problem Solving",
      "Communication"
    ],
    projectIdeas: [
      "Set up a home lab virtual machine and practice network scanning safely",
      "Write a Python script to analyze system log files for anomalies"
    ],
    resources: "TryHackMe, Cisco Networking Academy, OWASP Top 10"
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps Engineer",
    tagline: "Automate deployments and scale cloud infrastructure",
    icon: "☁️",
    description:
      "Build reliable cloud environments, automate testing and deployment pipelines, and keep applications running smoothly at scale.",
    salaryRange: "$92k – $150k",
    growthOutlook: "High Demand",
    interests: ["cloud", "web", "cyber"],
    goalMatch: "innovation",
    requiredSkills: [
      "Cloud Basics (AWS/Azure)",
      "Linux",
      "Docker",
      "Git & GitHub",
      "Networking",
      "Python"
    ],
    projectIdeas: [
      "Containerize a web app with Docker and deploy it to a cloud free tier",
      "Create an automated GitHub Actions CI/CD workflow"
    ],
    resources: "AWS Skill Builder, Docker Getting Started, KodeKloud Free Labs"
  },
  {
    id: "mobile-dev",
    title: "Mobile App Developer",
    tagline: "Build engaging iOS and Android experiences",
    icon: "📱",
    description:
      "Design and develop responsive mobile applications for smartphones and tablets using native or cross-platform frameworks.",
    salaryRange: "$80k – $135k",
    growthOutlook: "Strong Demand",
    interests: ["mobile", "web", "design"],
    goalMatch: "creative",
    requiredSkills: [
      "JavaScript",
      "React",
      "Java / Kotlin",
      "Figma / UI Design",
      "Git & GitHub",
      "Problem Solving"
    ],
    projectIdeas: [
      "Build a habit tracker or flashcard study mobile app",
      "Create an app that fetches live data from a public REST API"
    ],
    resources: "React Native Docs, Android Basics with Kotlin, Expo Guides"
  },
  {
    id: "product-manager",
    title: "Technical Product Manager",
    tagline: "Bridge engineering, design, and business strategy",
    icon: "🚀",
    description:
      "Define product vision, prioritize features based on user research and data, and guide cross-functional teams to ship impactful software.",
    salaryRange: "$90k – $150k",
    growthOutlook: "High Impact",
    interests: ["product", "design", "data"],
    goalMatch: "impact",
    requiredSkills: [
      "Product Strategy",
      "Project Management",
      "Communication",
      "User Research",
      "Data Analysis",
      "Problem Solving"
    ].filter((skill) => skill !== "Product Strategy"), // Keep skills aligned with AVAILABLE_SKILLS
    projectIdeas: [
      "Write a complete Product Requirements Document (PRD) for a student app",
      "Lead a small hackathon or group project from idea to demo"
    ],
    resources: "Product School Blog, Silicon Valley Product Group, Coursera PM Guides"
  },
  {
    id: "backend-engineer",
    title: "Backend Software Engineer",
    tagline: "Architect fast APIs, databases, and core systems",
    icon: "⚙️",
    description:
      "Build the server architecture, APIs, authentication, and database systems that power web and mobile applications behind the scenes.",
    salaryRange: "$85k – $145k",
    growthOutlook: "High Demand",
    interests: ["web", "cloud", "data"],
    goalMatch: "balanced",
    requiredSkills: [
      "Python",
      "Node.js",
      "SQL",
      "Git & GitHub",
      "Docker",
      "Problem Solving"
    ],
    projectIdeas: [
      "Build a REST API with authentication and PostgreSQL/SQLite storage",
      "Create a URL shortener or booking service with clean API tests"
    ],
    resources: "Roadmap.sh Backend Guide, Node.js Docs, SQLBolt"
  }
];

// Education-specific advice for the Skill Gap box
const EDUCATION_TIPS = {
  "High School":
    "Tip for High School Students: Focus on one core language (Python or JavaScript) and build 2 small fun projects before graduation—you are starting early!",
  Undergraduate:
    "Tip for Undergraduates: Combine your coursework with 2–3 portfolio projects on GitHub and apply for summer internships or campus tech clubs.",
  Graduate:
    "Tip for Graduate Students: Highlight your research, analytical depth, and specialized projects while closing any practical tooling gaps.",
  Bootcamp:
    "Tip for Bootcamp Learners: Your hands-on momentum is a huge strength—focus on polishing 2 flagship projects and practicing technical interviews.",
  "Self-Taught":
    "Tip for Self-Taught Learners: Consistency beats speed. Ship small public projects every few weeks and document what you learn on GitHub or LinkedIn."
};

// ============================================================
// Application State
// ============================================================
const state = {
  selectedSkills: new Set(),
  customSkills: [],
  selectedInterests: new Set(),
  currentResults: [],
  activeCareerId: null,
  studentProfile: null,
  completedPhases: {} // { [careerId]: Set([1, 2, ...]) }
};

// ============================================================
// DOM References
// ============================================================
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navStartBtn = document.getElementById("navStartBtn");
const navResultsLink = document.getElementById("navResultsLink");
const heroStartBtn = document.getElementById("heroStartBtn");
const heroLearnBtn = document.getElementById("heroLearnBtn");

const careerForm = document.getElementById("careerForm");
const studentNameInput = document.getElementById("studentName");
const studentEmailInput = document.getElementById("studentEmail");
const educationLevelSelect = document.getElementById("educationLevel");
const fieldOfStudyInput = document.getElementById("fieldOfStudy");
const careerGoalSelect = document.getElementById("careerGoal");

const skillsContainer = document.getElementById("skillsContainer");
const selectedSkillsCount = document.getElementById("selectedSkillsCount");
const customSkillInput = document.getElementById("customSkillInput");
const addSkillBtn = document.getElementById("addSkillBtn");

const interestsContainer = document.getElementById("interestsContainer");
const selectedInterestsCount = document.getElementById("selectedInterestsCount");

const formError = document.getElementById("formError");
const demoBtn = document.getElementById("demoBtn");
const resetBtn = document.getElementById("resetBtn");

const resultsSection = document.getElementById("resultsSection");
const resultsGreeting = document.getElementById("resultsGreeting");
const resultsSubtitle = document.getElementById("resultsSubtitle");
const studentSummaryPills = document.getElementById("studentSummaryPills");
const recommendationsGrid = document.getElementById("recommendationsGrid");

const selectedCareerTitleGap = document.getElementById("selectedCareerTitleGap");
const readinessBadge = document.getElementById("readinessBadge");
const readinessSummaryText = document.getElementById("readinessSummaryText");
const readinessFraction = document.getElementById("readinessFraction");
const readinessProgressFill = document.getElementById("readinessProgressFill");
const matchedSkillsList = document.getElementById("matchedSkillsList");
const missingSkillsList = document.getElementById("missingSkillsList");
const educationTipBox = document.getElementById("educationTipBox");

const roadmapTitle = document.getElementById("roadmapTitle");
const roadmapSubtitle = document.getElementById("roadmapSubtitle");
const roadmapProgressPill = document.getElementById("roadmapProgressPill");
const roadmapContainer = document.getElementById("roadmapContainer");

const printPlanBtn = document.getElementById("printPlanBtn");
const resultsResetBtn = document.getElementById("resultsResetBtn");

// ============================================================
// Initialization & Rendering Controls
// ============================================================
function initApp() {
  renderSkillChips();
  renderInterestCards();
  updateCounters();
  setupEventListeners();
}

function renderSkillChips() {
  skillsContainer.innerHTML = "";

  // Render built-in skills
  AVAILABLE_SKILLS.forEach((skill) => {
    const btn = createSkillChipButton(skill, false);
    skillsContainer.appendChild(btn);
  });

  // Render user-added custom skills
  state.customSkills.forEach((skill) => {
    const btn = createSkillChipButton(skill, true);
    skillsContainer.appendChild(btn);
  });
}

function createSkillChipButton(skill, isCustom) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "skill-chip";
  if (state.selectedSkills.has(skill)) {
    button.classList.add("selected");
  }
  button.setAttribute("aria-pressed", state.selectedSkills.has(skill) ? "true" : "false");

  const labelSpan = document.createElement("span");
  labelSpan.textContent = skill;
  button.appendChild(labelSpan);

  if (isCustom) {
    const removeSpan = document.createElement("span");
    removeSpan.className = "remove-custom";
    removeSpan.textContent = "×";
    removeSpan.title = "Remove custom skill";
    removeSpan.addEventListener("click", (event) => {
      event.stopPropagation();
      state.customSkills = state.customSkills.filter((item) => item !== skill);
      state.selectedSkills.delete(skill);
      renderSkillChips();
      updateCounters();
    });
    button.appendChild(removeSpan);
  }

  button.addEventListener("click", () => {
    toggleSkill(skill);
  });

  return button;
}

function renderInterestCards() {
  interestsContainer.innerHTML = "";

  AVAILABLE_INTERESTS.forEach((interest) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "interest-card";
    const isSelected = state.selectedInterests.has(interest.id);

    if (isSelected) {
      button.classList.add("selected");
    }
    button.setAttribute("aria-pressed", isSelected ? "true" : "false");

    const emojiSpan = document.createElement("span");
    emojiSpan.className = "interest-emoji";
    emojiSpan.textContent = interest.emoji;

    const textSpan = document.createElement("span");
    textSpan.textContent = interest.label;

    button.appendChild(emojiSpan);
    button.appendChild(textSpan);

    button.addEventListener("click", () => {
      toggleInterest(interest.id);
    });

    interestsContainer.appendChild(button);
  });
}

function toggleSkill(skill) {
  if (state.selectedSkills.has(skill)) {
    state.selectedSkills.delete(skill);
  } else {
    state.selectedSkills.add(skill);
  }
  renderSkillChips();
  updateCounters();
  hideError();
}

function toggleInterest(interestId) {
  if (state.selectedInterests.has(interestId)) {
    state.selectedInterests.delete(interestId);
  } else {
    state.selectedInterests.add(interestId);
  }
  renderInterestCards();
  updateCounters();
  hideError();
}

function handleAddCustomSkill() {
  const rawValue = customSkillInput.value.trim();
  if (!rawValue) return;

  // Support comma-separated custom skills as well
  const entries = rawValue
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  entries.forEach((entry) => {
    const existingBuiltIn = AVAILABLE_SKILLS.find(
      (s) => s.toLowerCase() === entry.toLowerCase()
    );
    const existingCustom = state.customSkills.find(
      (s) => s.toLowerCase() === entry.toLowerCase()
    );

    if (existingBuiltIn) {
      state.selectedSkills.add(existingBuiltIn);
    } else if (existingCustom) {
      state.selectedSkills.add(existingCustom);
    } else {
      state.customSkills.push(entry);
      state.selectedSkills.add(entry);
    }
  });

  customSkillInput.value = "";
  renderSkillChips();
  updateCounters();
  hideError();
}

function updateCounters() {
  selectedSkillsCount.textContent = `${state.selectedSkills.size} selected`;
  selectedInterestsCount.textContent = `${state.selectedInterests.size} selected`;
}

// ============================================================
// Event Listeners Setup
// ============================================================
function setupEventListeners() {
  // Mobile menu toggle
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close mobile menu when clicking a nav link
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Navigation & Hero buttons
  navStartBtn.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    scrollToSection("assessment");
  });

  navResultsLink.addEventListener("click", (event) => {
    if (resultsSection.classList.contains("hidden")) {
      event.preventDefault();
      scrollToSection("assessment");
      showError("Complete the quick assessment first to view your personalized career results.");
    }
  });

  heroStartBtn.addEventListener("click", () => scrollToSection("assessment"));
  heroLearnBtn.addEventListener("click", () => scrollToSection("how-it-works"));

  // Custom skill adding
  addSkillBtn.addEventListener("click", handleAddCustomSkill);
  customSkillInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleAddCustomSkill();
    }
  });

  // Demo sample profile button
  demoBtn.addEventListener("click", fillSampleProfile);

  // Main form submit ("Discover My Career")
  careerForm.addEventListener("submit", handleFormSubmit);

  // Reset buttons
  resetBtn.addEventListener("click", () => resetApplication("assessment"));
  resultsResetBtn.addEventListener("click", () => resetApplication("assessment"));

  // Print / Save PDF button
  printPlanBtn.addEventListener("click", () => {
    window.print();
  });
}

function scrollToSection(sectionId) {
  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// ============================================================
// Validation, Sample Profile & Reset
// ============================================================
function showError(message) {
  formError.textContent = message;
  formError.classList.remove("hidden");
}

function hideError() {
  formError.textContent = "";
  formError.classList.add("hidden");
}

function fillSampleProfile() {
  studentNameInput.value = "Alex Rivera";
  studentEmailInput.value = "alex.rivera@student.edu";
  educationLevelSelect.value = "Undergraduate";
  fieldOfStudyInput.value = "Computer Science";
  careerGoalSelect.value = "innovation";

  state.selectedSkills = new Set([
    "Python",
    "HTML & CSS",
    "Git & GitHub",
    "Problem Solving"
  ]);
  state.selectedInterests = new Set(["ai", "data", "web"]);

  renderSkillChips();
  renderInterestCards();
  updateCounters();
  hideError();
}

function resetApplication(scrollTargetId) {
  careerForm.reset();
  customSkillInput.value = "";
  state.selectedSkills.clear();
  state.customSkills = [];
  state.selectedInterests.clear();
  state.currentResults = [];
  state.activeCareerId = null;
  state.studentProfile = null;
  state.completedPhases = {};

  renderSkillChips();
  renderInterestCards();
  updateCounters();
  hideError();

  resultsSection.classList.add("hidden");
  recommendationsGrid.innerHTML = "";
  roadmapContainer.innerHTML = "";

  if (scrollTargetId) {
    scrollToSection(scrollTargetId);
  }
}

function handleFormSubmit(event) {
  event.preventDefault();
  hideError();

  const name = studentNameInput.value.trim();
  const email = studentEmailInput.value.trim();
  const education = educationLevelSelect.value;
  const fieldOfStudy = fieldOfStudyInput.value.trim();
  const goal = careerGoalSelect.value;

  if (!name) {
    showError("Please enter your full name in Step 1.");
    studentNameInput.focus();
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailPattern.test(email)) {
    showError("Please enter a valid email address in Step 1.");
    studentEmailInput.focus();
    return;
  }

  if (!education) {
    showError("Please select your current education level in Step 1.");
    educationLevelSelect.focus();
    return;
  }

  if (state.selectedSkills.size === 0) {
    showError("Please select or add at least 1 skill in Step 2.");
    scrollToSection("skillsContainer");
    return;
  }

  if (state.selectedInterests.size === 0) {
    showError("Please choose at least 1 interest area in Step 3.");
    scrollToSection("interestsContainer");
    return;
  }

  state.studentProfile = {
    name,
    email,
    education,
    fieldOfStudy,
    goal,
    skills: Array.from(state.selectedSkills),
    interests: Array.from(state.selectedInterests)
  };

  // Run JavaScript-based career matching
  state.currentResults = matchCareers(state.studentProfile);
  state.activeCareerId = state.currentResults[0].career.id;

  renderResults();
  resultsSection.classList.remove("hidden");
  scrollToSection("resultsSection");
}

// ============================================================
// JavaScript Career Matching & Skill Gap Engine
// ============================================================

/**
 * Splits a skill name into normalized lowercase tokens (handling dots, slashes, etc.).
 */
function tokenizeSkill(skillText) {
  return skillText
    .toLowerCase()
    .replace(/[()/&,.-]+/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 0);
}

/**
 * Checks whether a user's skill list covers a required skill
 * using case-insensitive token matching (so "Java" won't match "JavaScript",
 * while "AWS" matches "Cloud Basics (AWS/Azure)" and "React.js" matches "React").
 */
function userHasSkill(userSkills, requiredSkill) {
  const reqLower = requiredSkill.toLowerCase().trim();
  const reqTokens = tokenizeSkill(requiredSkill);

  return userSkills.some((userSkill) => {
    const userLower = userSkill.toLowerCase().trim();
    if (userLower === reqLower) return true;

    const userTokens = tokenizeSkill(userSkill);
    if (userTokens.length === 0 || reqTokens.length === 0) return false;

    const userInReq = userTokens.every((token) => reqTokens.includes(token));
    const reqInUser = reqTokens.every((token) => userTokens.includes(token));
    return userInReq || reqInUser;
  });
}

function matchCareers(profile) {
  const scored = CAREERS.map((career) => {
    // 1. Interest Alignment (up to 52 points)
    const interestOverlap = career.interests.filter((id) =>
      profile.interests.includes(id)
    ).length;

    let interestScore = 0;
    if (interestOverlap > 0) {
      const ratio = interestOverlap / Math.min(career.interests.length, profile.interests.length);
      interestScore = Math.round(32 + Math.min(1, ratio) * 20);
    }

    // 2. Skill Overlap & Gap Calculation (up to 38 points)
    const matchedSkills = [];
    const missingSkills = [];

    career.requiredSkills.forEach((reqSkill) => {
      if (userHasSkill(profile.skills, reqSkill)) {
        matchedSkills.push(reqSkill);
      } else {
        missingSkills.push(reqSkill);
      }
    });

    const skillRatio = matchedSkills.length / career.requiredSkills.length;
    const skillScore = Math.round(skillRatio * 38);

    // 3. Goal Alignment Bonus (up to 10 points)
    let goalScore = 4;
    if (career.goalMatch === profile.goal) {
      goalScore = 10;
    } else if (profile.goal === "balanced") {
      goalScore = 6;
    }

    // Total Match Percentage (clamped between 35% and 98%)
    const rawScore = interestScore + skillScore + goalScore;
    const matchScore = Math.max(35, Math.min(98, rawScore));
    const readinessPercent = Math.round(skillRatio * 100);

    return {
      career,
      matchScore,
      matchedSkills,
      missingSkills,
      readinessPercent
    };
  });

  // Sort highest match first; break ties by higher readiness
  scored.sort((a, b) => {
    if (b.matchScore !== a.matchScore) {
      return b.matchScore - a.matchScore;
    }
    return b.readinessPercent - a.readinessPercent;
  });

  return scored.slice(0, 3);
}

// ============================================================
// Results Rendering
// ============================================================
function renderResults() {
  const { name, education, fieldOfStudy, skills, interests } = state.studentProfile;

  resultsGreeting.textContent = `Welcome, ${name}! Here Is Your Career Plan`;
  resultsSubtitle.textContent =
    "Explore your top 3 matched careers, inspect your skill gaps, and follow your personalized roadmap.";

  // Summary pills
  studentSummaryPills.innerHTML = "";
  const pills = [
    `Education: ${education}`,
    fieldOfStudy ? `Major: ${fieldOfStudy}` : null,
    `${skills.length} Current Skill${skills.length === 1 ? "" : "s"}`,
    `${interests.length} Interest${interests.length === 1 ? "" : "s"}`
  ].filter(Boolean);

  pills.forEach((text) => {
    const span = document.createElement("span");
    span.className = "summary-pill";
    span.textContent = text;
    studentSummaryPills.appendChild(span);
  });

  renderRecommendationCards();
  renderActiveCareerDetails();
}

function renderRecommendationCards() {
  recommendationsGrid.innerHTML = "";
  const rankLabels = ["#1 Best Match", "#2 Strong Match", "#3 Good Fit"];

  state.currentResults.forEach((result, index) => {
    const { career, matchScore, matchedSkills } = result;
    const isActive = career.id === state.activeCareerId;

    const card = document.createElement("article");
    card.className = `career-card${isActive ? " active" : ""}`;
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-pressed", String(isActive));

    // Top Badges
    const topRow = document.createElement("div");
    topRow.className = "career-card-top";

    const rankBadge = document.createElement("span");
    rankBadge.className = "rank-badge";
    rankBadge.textContent = rankLabels[index] || `#${index + 1} Match`;

    const scoreBadge = document.createElement("span");
    scoreBadge.className = "match-score-badge";
    scoreBadge.textContent = `${matchScore}% Match`;

    topRow.appendChild(rankBadge);
    topRow.appendChild(scoreBadge);

    // Title & Icon
    const titleRow = document.createElement("div");
    titleRow.className = "career-title-row";

    const iconBox = document.createElement("div");
    iconBox.className = "career-icon-box";
    iconBox.textContent = career.icon;

    const titleTextBox = document.createElement("div");
    const h4 = document.createElement("h4");
    h4.textContent = career.title;
    const tagline = document.createElement("p");
    tagline.className = "career-tagline";
    tagline.textContent = career.tagline;

    titleTextBox.appendChild(h4);
    titleTextBox.appendChild(tagline);
    titleRow.appendChild(iconBox);
    titleRow.appendChild(titleTextBox);

    // Description
    const desc = document.createElement("p");
    desc.className = "career-desc";
    desc.textContent = career.description;

    // Salary & Growth Tags
    const meta = document.createElement("div");
    meta.className = "career-meta";
    const salaryTag = document.createElement("span");
    salaryTag.className = "meta-tag";
    salaryTag.textContent = `Est. Salary: ${career.salaryRange}`;
    const growthTag = document.createElement("span");
    growthTag.className = "meta-tag";
    growthTag.textContent = career.growthOutlook;
    meta.appendChild(salaryTag);
    meta.appendChild(growthTag);

    // Required Skills
    const reqLabel = document.createElement("div");
    reqLabel.className = "career-req-label";
    reqLabel.textContent = "Required Skills";

    const reqList = document.createElement("div");
    reqList.className = "req-skills-list";
    career.requiredSkills.forEach((skill) => {
      const pill = document.createElement("span");
      const hasIt = matchedSkills.includes(skill);
      pill.className = `req-pill${hasIt ? " matched" : ""}`;
      pill.textContent = hasIt ? `✓ ${skill}` : skill;
      reqList.appendChild(pill);
    });

    // Action Button
    const selectBtn = document.createElement("button");
    selectBtn.type = "button";
    selectBtn.className = `btn career-select-btn ${isActive ? "btn-primary" : "btn-secondary"}`;
    selectBtn.textContent = isActive ? "Viewing Skill Gap & Roadmap" : "View Skill Gap & Roadmap";

    const selectHandler = () => {
      state.activeCareerId = career.id;
      renderRecommendationCards();
      renderActiveCareerDetails();
    };

    card.addEventListener("click", selectHandler);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectHandler();
      }
    });

    card.appendChild(topRow);
    card.appendChild(titleRow);
    card.appendChild(desc);
    card.appendChild(meta);
    card.appendChild(reqLabel);
    card.appendChild(reqList);
    card.appendChild(selectBtn);

    recommendationsGrid.appendChild(card);
  });
}

function renderActiveCareerDetails() {
  const activeResult =
    state.currentResults.find((r) => r.career.id === state.activeCareerId) ||
    state.currentResults[0];

  if (!activeResult) return;

  renderSkillGapAnalysis(activeResult);
  renderRoadmap(activeResult);
}

function renderSkillGapAnalysis(result) {
  const { career, matchedSkills, missingSkills, readinessPercent } = result;
  const totalReq = career.requiredSkills.length;

  selectedCareerTitleGap.textContent = `Skill Gap for ${career.title}`;
  readinessBadge.textContent = `${readinessPercent}% Ready`;
  readinessFraction.textContent = `${matchedSkills.length} / ${totalReq} Core Skills`;
  readinessProgressFill.style.width = `${readinessPercent}%`;

  if (missingSkills.length === 0) {
    readinessSummaryText.textContent =
      "Awesome! You already cover all core skills for this role. Focus on projects and interview prep.";
  } else if (matchedSkills.length === 0) {
    readinessSummaryText.textContent =
      `You are starting fresh! Learn these ${missingSkills.length} core skills step-by-step.`;
  } else {
    readinessSummaryText.textContent =
      `Great start! You already have ${matchedSkills.length} core skill${matchedSkills.length > 1 ? "s" : ""} and ${missingSkills.length} left to build.`;
  }

  // Matched Skills
  matchedSkillsList.innerHTML = "";
  if (matchedSkills.length === 0) {
    const emptyMsg = document.createElement("span");
    emptyMsg.className = "gap-pill";
    emptyMsg.textContent = "None yet — Phase 1 of your roadmap covers the basics!";
    matchedSkillsList.appendChild(emptyMsg);
  } else {
    matchedSkills.forEach((skill) => {
      const pill = document.createElement("span");
      pill.className = "gap-pill gap-pill-have";
      pill.textContent = `✓ ${skill}`;
      matchedSkillsList.appendChild(pill);
    });
  }

  // Missing Skills (Skill Gap)
  missingSkillsList.innerHTML = "";
  if (missingSkills.length === 0) {
    const doneMsg = document.createElement("span");
    doneMsg.className = "gap-pill gap-pill-have";
    doneMsg.textContent = "🎉 Zero core skill gaps!";
    missingSkillsList.appendChild(doneMsg);
  } else {
    missingSkills.forEach((skill) => {
      const pill = document.createElement("span");
      pill.className = "gap-pill gap-pill-missing";
      pill.textContent = `+ ${skill}`;
      missingSkillsList.appendChild(pill);
    });
  }

  // Education-level tailored tip
  const tip =
    EDUCATION_TIPS[state.studentProfile.education] ||
    "Tip: Focus on one skill at a time and reinforce every concept by building a small project.";
  educationTipBox.textContent = tip;
}

function buildPersonalizedPhases(result, profile) {
  const { career, matchedSkills, missingSkills } = result;
  const firstBatch = missingSkills.slice(0, 2);
  const secondBatch = missingSkills.slice(2);

  const phase1Tasks =
    firstBatch.length > 0
      ? [
          `Start with beginner tutorials for: ${firstBatch.join(" & ")}`,
          "Set up your coding tools, notes, and a free GitHub account",
          matchedSkills.length > 0
            ? `Connect your existing strength in ${matchedSkills[0]} to this career path`
            : "Practice 30–45 minutes daily with interactive exercises"
        ]
      : [
          `Review best practices in ${matchedSkills.slice(0, 2).join(" & ")}`,
          "Explore industry tools and modern workflows for this role",
          "Plan 2 portfolio-grade projects to prove your skills"
        ];

  const phase2Tasks =
    secondBatch.length > 0
      ? [
          `Bridge your remaining skill gaps: ${secondBatch.join(", ")}`,
          "Follow guided mini-challenges instead of only watching videos",
          `Learn how ${career.requiredSkills[0]} works with real datasets or APIs`
        ]
      : [
          `Deepen your mastery of ${career.requiredSkills.slice(0, 3).join(", ")}`,
          "Learn debugging, testing, and clean documentation habits",
          "Read open-source beginner repositories to see real project structure"
        ];

  const phase3Tasks = [
    ...career.projectIdeas,
    "Push your code or case studies to GitHub with clear README descriptions"
  ];

  const phase4Tasks = [
    `Tailor your resume for entry-level ${career.title} internships or roles`,
    profile.education === "High School"
      ? "Join student coding clubs, hackathons, or online beginner communities"
      : "Practice role-specific interview questions and share your projects on LinkedIn",
    "Apply consistently and keep iterating on feedback"
  ];

  return [
    {
      phase: 1,
      title: "Foundations & Core Setup",
      duration: "Weeks 1 – 4",
      description: `Build your starting base for ${career.title} and tackle your top priority fundamentals.`,
      tasks: phase1Tasks,
      resource: `Recommended Free Resources: ${career.resources}`
    },
    {
      phase: 2,
      title: "Close Your Skill Gaps",
      duration: "Weeks 5 – 10",
      description:
        missingSkills.length > 0
          ? `Focus directly on the remaining skills needed to become job-ready.`
          : `Level up your existing skills with intermediate real-world workflows.`,
      tasks: phase2Tasks,
      resource: "Goal: Practice by building small weekly exercises."
    },
    {
      phase: 3,
      title: "Build Real-World Projects",
      duration: "Weeks 11 – 16",
      description: "Turn knowledge into proof by creating projects employers and mentors can see.",
      tasks: phase3Tasks,
      resource: "Milestone: Publish at least 2 complete projects with live demos or screenshots."
    },
    {
      phase: 4,
      title: "Portfolio & Career Launch",
      duration: "Weeks 17 – 20",
      description: `Prepare to land internships, freelance gigs, or junior ${career.title} opportunities.`,
      tasks: phase4Tasks,
      resource: "Milestone: Polished resume, GitHub/portfolio link, and mock interview practice."
    }
  ];
}

function renderRoadmap(result) {
  const { career } = result;
  const phases = buildPersonalizedPhases(result, state.studentProfile);

  if (!state.completedPhases[career.id]) {
    state.completedPhases[career.id] = new Set();
  }
  const doneSet = state.completedPhases[career.id];

  roadmapTitle.textContent = `${career.title} Learning Roadmap`;
  roadmapSubtitle.textContent = `A 4-phase plan tailored to ${state.studentProfile.name}'s current skills and ${state.studentProfile.education} background.`;
  roadmapProgressPill.textContent = `${doneSet.size} / ${phases.length} Phases Done`;

  roadmapContainer.innerHTML = "";

  phases.forEach((item) => {
    const isCompleted = doneSet.has(item.phase);

    const phaseEl = document.createElement("article");
    phaseEl.className = `roadmap-phase${isCompleted ? " completed" : ""}`;

    const numberBox = document.createElement("div");
    numberBox.className = "phase-number";
    numberBox.textContent = isCompleted ? "✓" : String(item.phase);

    const contentBox = document.createElement("div");

    const top = document.createElement("div");
    top.className = "phase-top";

    const titleGroup = document.createElement("div");
    titleGroup.className = "phase-title-group";
    const h4 = document.createElement("h4");
    h4.textContent = `Phase ${item.phase}: ${item.title}`;
    titleGroup.appendChild(h4);

    const durationPill = document.createElement("span");
    durationPill.className = "phase-duration";
    durationPill.textContent = item.duration;

    top.appendChild(titleGroup);
    top.appendChild(durationPill);

    const desc = document.createElement("p");
    desc.className = "phase-desc";
    desc.textContent = item.description;

    const taskList = document.createElement("ul");
    taskList.className = "phase-tasks";
    item.tasks.forEach((task) => {
      const li = document.createElement("li");
      li.textContent = task;
      taskList.appendChild(li);
    });

    const footer = document.createElement("div");
    footer.className = "phase-footer";

    const resourceSpan = document.createElement("span");
    resourceSpan.className = "phase-resource";
    resourceSpan.textContent = item.resource;

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = `btn phase-toggle-btn ${isCompleted ? "btn-primary" : "btn-outline"}`;
    toggleBtn.textContent = isCompleted ? "✓ Completed" : "Mark Phase Complete";

    toggleBtn.addEventListener("click", () => {
      if (doneSet.has(item.phase)) {
        doneSet.delete(item.phase);
      } else {
        doneSet.add(item.phase);
      }
      renderRoadmap(result);
    });

    footer.appendChild(resourceSpan);
    footer.appendChild(toggleBtn);

    contentBox.appendChild(top);
    contentBox.appendChild(desc);
    contentBox.appendChild(taskList);
    contentBox.appendChild(footer);

    phaseEl.appendChild(numberBox);
    phaseEl.appendChild(contentBox);

    roadmapContainer.appendChild(phaseEl);
  });
}

// Start the app when the DOM is ready
document.addEventListener("DOMContentLoaded", initApp);
