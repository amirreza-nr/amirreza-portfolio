
(() => {
  const data = window.PORTFOLIO_DATA;

  if (!data) {
    console.error("PORTFOLIO_DATA is missing. Check that data.js loads before app.js.");
    return;
  }

  const translations = {
    fa: {
      brand: "امیررضا نورمحمدی",
      navAbout: "درباره من",
      navSkills: "مهارت‌ها",
      navEducation: "تحصیلات",
      navProjects: "پروژه‌ها",
      navContact: "ارتباط",
      heroEyebrow: "دانشجوی مهندسی کامپیوتر",
      heroHello: "سلام، من",
      contactMe: "ارتباط با من",
      viewGithub: "مشاهده گیت‌هاب",
      factLocation: "ایران",
      factLocationLabel: "محل فعالیت",
      factField: "مهندسی کامپیوتر",
      factFieldLabel: "حوزه تحصیل",
      factFocus: "Python · C++",
      factFocusLabel: "زبان‌های برنامه‌نویسی",
      aboutEyebrow: "آشنایی بیشتر",
      aboutTitle: "درباره من",
      skillsEyebrow: "توانایی‌ها",
      skillsTitle: "مهارت‌ها",
      educationEyebrow: "مسیر یادگیری",
      educationTitle: "تحصیلات و دوره‌ها",
      projectsEyebrow: "چیزهایی که ساخته‌ام",
      projectsTitle: "پروژه‌ها",
      languagesEyebrow: "ارتباط جهانی",
      languagesTitle: "زبان‌ها",
      interestsEyebrow: "موضوعات مورد علاقه",
      interestsTitle: "علایق",
      contactEyebrow: "در تماس باشیم",
      contactTitle: "ارتباط با من",
      contactIntro: "برای همکاری، گفت‌وگو یا فرصت‌های یادگیری می‌توانی از راه‌های زیر با من در ارتباط باشی.",
      footerText: "ساخته‌شده با علاقه به یادگیری و فناوری",
      projectsEmpty: "به‌زودی پروژه‌هایم را اینجا قرار می‌دهم.",
      emailLabel: "ایمیل",
      telegramLabel: "تلگرام",
      eitaaLabel: "ایتا",
      githubLabel: "گیت‌هاب"
    },

    en: {
      brand: "Amirreza Nourmohammadi",
      navAbout: "About",
      navSkills: "Skills",
      navEducation: "Education",
      navProjects: "Projects",
      navContact: "Contact",
      heroEyebrow: "Computer Engineering Student",
      heroHello: "Hello, I'm",
      contactMe: "Get in touch",
      viewGithub: "View GitHub",
      factLocation: "Iran",
      factLocationLabel: "Based in",
      factField: "Computer Engineering",
      factFieldLabel: "Field of study",
      factFocus: "Python · C++",
      factFocusLabel: "Programming languages",
      aboutEyebrow: "A little introduction",
      aboutTitle: "About Me",
      skillsEyebrow: "What I can do",
      skillsTitle: "Skills",
      educationEyebrow: "Learning journey",
      educationTitle: "Education & Courses",
      projectsEyebrow: "Things I've built",
      projectsTitle: "Projects",
      languagesEyebrow: "Communication",
      languagesTitle: "Languages",
      interestsEyebrow: "What I enjoy",
      interestsTitle: "Interests",
      contactEyebrow: "Let's connect",
      contactTitle: "Contact",
      contactIntro: "Feel free to reach out for collaboration, a conversation, or learning opportunities.",
      footerText: "Built with curiosity and a passion for technology",
      projectsEmpty: "My projects will be added here soon.",
      emailLabel: "Email",
      telegramLabel: "Telegram",
      eitaaLabel: "Eitaa",
      githubLabel: "GitHub"
    }
  };

  let language = "fa";

  const localize = value =>
    typeof value === "string"
      ? value
      : (value?.[language] || value?.en || value?.fa || "");

  const el = (tag, className, text) => {
    const node = document.createElement(tag);

    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;

    return node;
  };

  function renderSkills() {
    const root = document.getElementById("skillsList");
    if (!root) return;

    root.replaceChildren();

    data.skills.forEach(skill => {
      const card = el("article", "skill-card");
      const top = el("div", "skill-top");

      const title = el("strong", "", skill.name);
      const level = el("span", "skill-level", localize(skill.level));

      top.append(title, level);

      const category = el("p", "skill-category", localize(skill.category));
      const track = el("div", "skill-track");
      const bar = el("span", "skill-bar");

      bar.style.width =
        `${Math.max(0, Math.min(100, Number(skill.percent) || 0))}%`;

      track.append(bar);
      card.append(top, category, track);
      root.append(card);
    });
  }

  function renderEducation() {
    const root = document.getElementById("educationList");
    if (!root) return;

    root.replaceChildren();

    data.education.forEach(item => {
      const card = el("article", "timeline-item");

      card.append(el("span", "timeline-dot"));

      const body = el("div", "timeline-content");

      body.append(el("span", "timeline-type", localize(item.type)));
      body.append(el("h3", "", localize(item.title)));
      body.append(el("p", "timeline-place", localize(item.place)));
      body.append(el("p", "timeline-description", localize(item.description)));
      body.append(el("span", "timeline-date", localize(item.date)));

      card.append(body);
      root.append(card);
    });
  }

  function renderProjects() {
    const root = document.getElementById("projectsList");
    if (!root) return;

    root.replaceChildren();

    if (!data.projects || !data.projects.length) {
      root.append(
        el("div", "empty-projects", translations[language].projectsEmpty)
      );
      return;
    }

    data.projects.forEach(project => {
      const card = el("article", "project-card");

      card.append(
        el("span", "project-kicker", localize(project.type || "Project"))
      );

      card.append(
        el("h3", "", localize(project.name || project.title))
      );

      card.append(
        el("p", "", localize(project.description))
      );

      if (project.technologies?.length) {
        card.append(
          el(
            "p",
            "project-tech",
            "Technologies: " + project.technologies.join(" · ")
          )
        );
      }

      if (project.result) {
        card.append(
          el("p", "project-result", "Result: " + project.result)
        );
      }

      const projectUrl = project.url || project.github;

      if (projectUrl) {
        const link = el("a", "project-link", "View project ↗");

        link.href = projectUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        card.append(link);
      }

      root.append(card);
    });
  }

  function renderSimpleLists() {
    const languages = document.getElementById("languagesList");

    if (languages) {
      languages.replaceChildren();

      data.languages.forEach(item => {
        const row = el("div", "language-row");

        row.append(
          el("strong", "", localize(item.name)),
          el("span", "", localize(item.level))
        );

        languages.append(row);
      });
    }

    const interests = document.getElementById("interestsList");

    if (interests) {
      interests.replaceChildren();

      data.interests.forEach(item => {
        interests.append(
          el("span", "interest-pill", localize(item))
        );
      });
    }
  }

  function renderContact() {
    const root = document.getElementById("contactList");
    if (!root) return;

    root.replaceChildren();

    const entries = [
      {
        icon: "✉",
        label: translations[language].emailLabel,
        value: data.email,
        href: `mailto:${data.email}`
      },
      {
        icon: "➤",
        label: translations[language].telegramLabel,
        value: "@amirreza_nm6",
        href: data.telegram
      },
      {
        icon: "➤",
        label: translations[language].eitaaLabel,
        value: "@amirreza_nm6",
        href: data.eitaa
      },
      {
        icon: "⌘",
        label: translations[language].githubLabel,
        value: "github.com/amirreza-nr",
        href: data.github
      }
    ];

    entries.forEach(item => {
      if (!item.href) return;

      const a = el("a", "contact-card");

      a.href = item.href;

      if (item.href.startsWith("http")) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }

      a.append(el("span", "contact-icon", item.icon));

      const text = el("span", "contact-text");

      text.append(
        el("small", "", item.label),
        el("strong", "", item.value)
      );

      a.append(
        text,
        el("span", "contact-arrow", "↗")
      );

      root.append(a);
    });
  }

  function renderLanguage() {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "fa" ? "rtl" : "ltr";

    document.body.classList.toggle("english", language === "en");

    document.querySelectorAll("[data-i18n]").forEach(node => {
      const key = node.dataset.i18n;

      if (translations[language][key]) {
        node.textContent = translations[language][key];
      }
    });

    document.querySelectorAll("[data-field]").forEach(node => {
      const key = node.dataset.field;

      if (
        key === "name" ||
        key === "headline" ||
        key === "summary" ||
        key === "about"
      ) {
        node.textContent = localize(data[key]);
      }
    });

    document.querySelectorAll("[data-field-href]").forEach(node => {
      const key = node.dataset.fieldHref;

      if (data[key]) {
        node.href = data[key];
      }
    });

    const toggle = document.getElementById("languageToggle");

    if (toggle) {
      toggle.textContent = language === "fa" ? "EN" : "فا";
    }

    document.title =
      language === "fa"
        ? `${localize(data.name)} | وب‌سایت شخصی`
        : `${localize(data.name)} | Personal Website`;

    renderSkills();
    renderEducation();
    renderProjects();
    renderSimpleLists();
    renderContact();
  }

  const languageToggle = document.getElementById("languageToggle");

  if (languageToggle) {
    languageToggle.addEventListener("click", () => {
      language = language === "fa" ? "en" : "fa";
      renderLanguage();
    });
  }

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  renderLanguage();
})();
