// Mobile Menu Toggle
const mobileToggle = document.getElementById("mobile-toggle");
const navLinks = document.getElementById("nav-links");

mobileToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Skill Filter Tabs
const filterBtns = document.querySelectorAll(".filter-btn");
const skillCards = document.querySelectorAll(".skill-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");
    skillCards.forEach((card) => {
      if (filter === "all" || card.getAttribute("data-category") === filter) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// Contact Form Submission
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you for your message! Betelehem will get back to you soon.");
  e.target.reset();
});

// Bilingual Support (English & Amharic)
const translations = {
  en: {
    navAbout: "About Me",
    navSkills: "Technical Skills",
    navContact: "Contact",
    heroBadge: "Information Systems • Class of June 2026",
    heroGreeting: "Hello, I'm",
    heroName: "Betelehem Moges",
    heroRole: "Information Systems Student & Web Developer",
    heroSubtitle:
      "I am a fourth-year Information Systems student at Worabe University, graduating in June 2026 (Sene 2018 E.C.). I bridge business needs and technology through modern web development and Python-driven software solutions.",
    btnHire: "Get in Touch",
    btnSkills: "Explore Skills",
    statYear: "Year IS Student",
    statSkills: "Core Technologies",
    statGrad: "June Graduate",
    aboutTag: "01. About Me",
    aboutTitle: "My Background & Education",
    aboutHeading: "Bridging Business & Technology",
    aboutText1:
      "I am a dedicated final-year Information Systems student at Worabe University, set to graduate in June 2026 (Sene 2018 E.C.). My academic journey has equipped me with a strong foundation in systems analysis, database management, and full-stack web engineering.",
    aboutText2:
      "I am passionate about building responsive web applications and scalable backend systems. While I work comfortably across HTML, CSS, JavaScript, PHP, Java, and C++, Python is my primary focus for its versatility in automation, data handling, and backend development.",
    infoDegree: "BSc in Information Systems",
    infoUni: "Worabe University",
    infoGrad: "Graduating: June 2026",
    infoLoc: "Worabe, Ethiopia",
    eduHeading: "Education & Focus",
    eduDate: "2023 – June 2026",
    eduTitle: "BSc in Information Systems",
    eduDesc:
      "Worabe University — Focusing on web technologies, database systems, systems analysis, and Python programming.",
    skillsTag: "02. Technical Expertise",
    skillsTitle: "Technologies & Development Skills",
    skillsSub: "Explore the web languages and programming tools I use to build modern solutions.",
    filterAll: "All Skills",
    filterWeb: "Web Languages",
    filterProg: "Programming Languages",
    skillHtml: "Semantic structure, accessible web content, and modern page layouts.",
    skillCss: "Responsive design, Flexbox, CSS Grid, and glassmorphic UI styling.",
    skillJs: "Interactive web interfaces, DOM manipulation, and dynamic client-side logic.",
    skillPhp: "Server-side web development, form handling, and database integration.",
    pythonTitle: "Python (Primary Focus)",
    skillPython: "My favorite language for automation, data processing, and backend systems.",
    skillJava: "Object-oriented programming and structured software development.",
    skillCpp: "Core algorithms, data structures, and problem-solving fundamentals.",
    contactTag: "GET IN TOUCH",
    contactTitle: "Let's Connect",
    contactSub: "Open to internships, collaborative tech projects, and software development opportunities.",
    phoneLabel: "Phone Number",
    emailLabel: "Email Address",
    uniLabel: "University",
    uniValue: "Worabe University, Ethiopia",
    formTitle: "Send Me a Message",
    formName: "Your Name",
    formEmail: "Your Email",
    formMsg: "Your Message",
    formBtn: "Send Message",
    footerText: "© 2026 Betelehem Moges. Designed and developed with HTML, CSS & JavaScript."
  },
  am: {
    navAbout: "ስለ እኔ",
    navSkills: "ክህሎቶች",
    navContact: "ያግኙኝ",
    heroBadge: "ኢንፎርሜሽን ሲስተምስ • የሰኔ 2018 ዓ.ም (June 2026) ተመራቂ",
    heroGreeting: "ሰላም፣ እኔ",
    heroName: "ቤተልሔም ሞገስ ነኝ",
    heroRole: "የኢንፎርሜሽን ሲስተምስ ተማሪ እና የድረ-ገጽ አልሚ",
    heroSubtitle:
      "በወራቤ ዩኒቨርሲቲ የ4ኛ ዓመት የኢንፎርሜሽን ሲስተምስ ተማሪ ነኝ፤ በሰኔ 2018 ዓ.ም (June 2026) እመረቃለሁ። ዘመናዊ የድረ-ገጽ ልማትን እና የፓይዘን (Python) ቴክኖሎጂን በመጠቀም ውጤታማ መፍትሄዎችን እገነባለሁ።",
    btnHire: "ያግኙኝ",
    btnSkills: "ክህሎቶቼን ይመልከቱ",
    statYear: "ዓመት ተማሪ",
    statSkills: "ዋና ቴክኖሎጂዎች",
    statGrad: "የሰኔ ተመራቂ",
    aboutTag: "01. ስለ እኔ",
    aboutTitle: "ትምህርት እና ዳራ",
    aboutHeading: "ቢዝነስን እና ቴክኖሎጂን ማገናኘት",
    aboutText1:
      "በወራቤ ዩኒቨርሲቲ የመጨረሻ ዓመት የኢንፎርሜሽን ሲስተምስ ተማሪ ስሆን በሰኔ 2018 ዓ.ም (June 2026) ለመመረቅ እየተዘጋጀሁ ነው። በሲስተም ትንተና፣ በዳታቤዝ አስተዳደር እና በድረ-ገጽ ልማት ጠንካራ መሰረት አለኝ።",
    aboutText2:
      "ዘመናዊና ለተጠቃሚ ምቹ የሆኑ ድረ-ገጾችን መገንባት ያስደስተኛል። በHTML፣ CSS፣ JavaScript፣ PHP፣ Java እና C++ ብሰራም፣ ፓይዘን (Python) ዋና ትኩረቴ እና ተወዳጅ ቋንቋዬ ነው።",
    infoDegree: "በኢንፎርሜሽን ሲስተምስ ቢ.ኤስ.ሲ",
    infoUni: "ወራቤ ዩኒቨርሲቲ",
    infoGrad: "ምረቃ፡ ሰኔ 2018 ዓ.ም",
    infoLoc: "ወራቤ፣ ኢትዮጵያ",
    eduHeading: "ትምህርት እና ትኩረት",
    eduDate: "2023 – ሰኔ 2026",
    eduTitle: "በኢንፎርሜሽን ሲስተምስ የመጀመሪያ ዲግሪ",
    eduDesc: "ወራቤ ዩኒቨርሲቲ በድረ-ገጽ ቴክኖሎጂዎች፣ ዳታቤዝ፣ ሲስተም ትንተና እና ፓይዘን ፕሮግራሚንግ ላይ ያተኮረ።",
    skillsTag: "02. ቴክኒካል ክህሎቶች",
    skillsTitle: "ቴክኖሎጂዎች እና የልማት ክህሎቶች",
    skillsSub: "ዘመናዊ መፍትሄዎችን ለመገንባት የምጠቀምባቸውን ቋንቋዎች ይመልከቱ።",
    filterAll: "ሁሉም ክህሎቶች",
    filterWeb: "የድረ-ገጽ ቋንቋዎች",
    filterProg: "የፕሮግራሚንግ ቋንቋዎች",
    skillHtml: "የድረ-ገጽ መዋቅር እና ለተጠቃሚ ተደራሽ አቀማመጥ።",
    skillCss: "ዘመናዊ እና ለሁሉም ስክሪኖች ምቹ የሆነ የUI ዲዛይን።",
    skillJs: "ተለዋዋጭ የድረ-ገጽ እንቅስቃሴዎች እና የደንበኛ-ጎን ሎጂክ።",
    skillPhp: "የሰርቨር-ጎን ድረ-ገጽ ልማት እና ከዳታቤዝ ጋር ማገናኘት።",
    pythonTitle: "Python (ዋና ትኩረት)",
    skillPython: "ለአውቶሜሽን፣ ለዳታ እና ለድረ-ገጽ ጀርባ ስራዎች ቀዳሚ ምርጫዬ።",
    skillJava: "የኦብጀክት-ኦሪየንትድ ፕሮግራሚንግ እና የሶፍትዌር ልማት።",
    skillCpp: "የአልጎሪዝም እና የዳታ ስትራክቸር መሰረታዊያን።",
    contactTag: "ያግኙኝ",
    contactTitle: "እንገናኝ",
    contactSub: "ለኢንተርንሺፕ፣ ለጋራ የቴክኖሎጂ ፕሮጀክቶች እና ለሶፍትዌር ልማት ስራዎች ክፍት ነኝ።",
    phoneLabel: "ስልክ ቁጥር",
    emailLabel: "ኢሜይል አድራሻ",
    uniLabel: "ዩኒቨርሲቲ",
    uniValue: "ወራቤ ዩኒቨርሲቲ፣ ኢትዮጵያ",
    formTitle: "መልዕክት ይላኩልኝ",
    formName: "ስምዎ",
    formEmail: "ኢሜይልዎ",
    formMsg: "መልዕክትዎ",
    formBtn: "መልዕክት ላክ",
    footerText: "© 2026 ቤተልሔም ሞገስ። በHTML፣ CSS እና JavaScript የተሰራ።"
  }
};

let currentLang = "en";
const toggleBtn = document.getElementById("langToggle");

toggleBtn.addEventListener("click", () => {
  currentLang = currentLang === "en" ? "am" : "en";
  document.documentElement.lang = currentLang;
  toggleBtn.textContent = currentLang === "en" ? "አማርኛ" : "English";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[currentLang][key]) {
      el.textContent = translations[currentLang][key];
    }
  });
});