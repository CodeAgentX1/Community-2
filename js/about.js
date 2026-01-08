document.addEventListener("DOMContentLoaded", () => {
  const settingsBtn = document.getElementById("settingsBtn");
  const settingsDropdown = document.getElementById("settingsDropdown");

  const themeSelect = document.getElementById("themeSelect");
  const themeBtn = document.getElementById("themeBtn");
  const themeList = themeSelect.querySelector("ul");

  const langSelect = document.getElementById("languageSelect");
  const langBtn = document.getElementById("languageBtn");
  const langList = langSelect.querySelector("ul");

  const reduceMotion = document.querySelector(".switch input");

  const translations = {
    EN: {
      about_us: "About Us",
      careers: "Careers",
      services: "Services",
      blog: "Blog",
      contact_us: "Contact us",
      clone_project: "Clone project",
      settings: "Settings",
      mode: "Mode",
      light: "Light",
      dark: "Dark",
      system: "System",
      language: "Language",
      EN: "English",
      UZ: "Uabek",
      RU: "Russian",
      reduce_motion: "Reduce motion",
    },
    UZ: {
      about_us: "Biz haqimizda",
      careers: "Karyera",
      services: "Xizmatlar",
      blog: "Blog",
      contact_us: "Bog‘lanish",
      clone_project: "Loyihani nusxalash",
      settings: "Sozlamalar",
      mode: "Rejim",
      light: "Yorug‘",
      dark: "Qorong‘u",
      system: "Tizim",
      language: "Til",
      reduce_motion: "Harakatni kamaytirish",
      EN: "Inglizcha",
      UZ: "O'zbekcha",
      RU: "Ruscha",
    },
    RU: {
      about_us: "О нас",
      careers: "Карьера",
      services: "Сервисы",
      blog: "Блог",
      contact_us: "Связаться",
      clone_project: "Клонировать проект",
      settings: "Настройки",
      mode: "Режим",
      light: "Светлый",
      dark: "Тёмный",
      system: "Система",
      language: "Язык",
      EN: "Английский",
      UZ: "Узбекский",
      RU: "Русский",
      reduce_motion: "Уменьшите движение",
    },
  };

  let theme = localStorage.getItem("theme") || "light";
  let lang = localStorage.getItem("lang") || "EN";

  /* ================= SETTINGS DROPDOWN ================= */
  settingsBtn.onclick = (e) => {
    e.preventDefault();
    settingsDropdown.classList.toggle("active");
  };

  /* ================= THEME DROPDOWN ================= */
  themeBtn.onclick = (e) => {
    e.stopPropagation();
    themeSelect.classList.toggle("active");
    langSelect.classList.remove("active");
  };

  themeList.querySelectorAll("li").forEach((li) => {
    li.onclick = () => {
      theme = li.textContent.toLowerCase();
      localStorage.setItem("theme", theme);
      applyTheme(theme);
      themeBtn.querySelector("span").textContent = translations[lang][theme];
      themeSelect.classList.remove("active");
    };
  });

  /* ================= LANGUAGE DROPDOWN ================= */
  langBtn.onclick = (e) => {
    e.stopPropagation();
    langSelect.classList.toggle("active");
    themeSelect.classList.remove("active");
  };

  langList.querySelectorAll("li").forEach((li) => {
    li.onclick = () => {
      lang = li.textContent;
      localStorage.setItem("lang", lang);
      applyLanguage(lang);
      langBtn.querySelector("span").textContent = lang;
      langSelect.classList.remove("active");
    };
  });

  /* ================= REDUCE MOTION ================= */
  reduceMotion.onchange = () => {
    document.body.style.transition = reduceMotion.checked ? "none" : "";
  };

  /* ================= CLICK OUTSIDE ================= */
  document.addEventListener("click", (e) => {
    if (
      !settingsDropdown.contains(e.target) &&
      !settingsBtn.contains(e.target)
    ) {
      settingsDropdown.classList.remove("active");
      themeSelect.classList.remove("active");
      langSelect.classList.remove("active");
    }
  });

  /* ================= APPLY THEME ================= */
  function applyTheme(theme) {
    document.body.classList.remove("light", "dark");
    if (theme === "dark") document.body.classList.add("dark");
    else if (theme === "light") document.body.classList.add("light");
    else {
      const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      document.body.classList.toggle("dark", isDark);
    }
  }

  /* ================= APPLY LANGUAGE ================= */
  function applyLanguage(lang) {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });
  }

  /* ================= INIT ================= */
  applyTheme(theme);
  applyLanguage(lang);
});

//Navbar res GPT variant
const navbar = document.getElementById("navbar-responsive");

document.getElementById("navbar-open").onclick = () => {
  navbar.classList.add("active");
  document.body.style.overflow = "hidden";
};

document.getElementById("navbar-close").onclick = () => {
  navbar.classList.remove("active");
  document.body.style.overflow = "";
};

const settingsMobileBtn = document.getElementById("settingsMobileBtn");
const settingsMobile = document.querySelector(".settings-mobile");

settingsMobileBtn.onclick = () => {
  settingsMobile.classList.toggle("active");
};
