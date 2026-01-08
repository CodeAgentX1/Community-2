///Strategy section js
document.addEventListener("DOMContentLoaded", () => {
  const data = {
    strategy: {
      title: "Biznesingiz uchun strategik tahlil va rejalashtirish",
      big: "Biz kompaniyalarga bozorni chuqur tahlil qilish, to‘g‘ri qarorlar qabul qilish va barqaror o‘sish strategiyasini yaratishda yordam beramiz.",
      small:
        "Har bir loyiha individual yondashuv asosida ishlab chiqiladi va real natijalarga yo‘naltiriladi.",
      img: "../images/main-card/Strategy-img.jpg",
      alt: "Biznes strategiya rasmi",
    },

    digital: {
      title: "Innovatsiyalar orqali biznesingizni kuchaytirish.",
      big: "Jarayonlarni avtomatlashtirish va zamonaviy texnologiyalar orqali samaradorlikni oshiramiz.",
      small: "Raqamli yechimlar biznesni tez va moslashuvchan qiladi.",
      img: "../images/main-card/Raqamlashtirish.webp",
      alt: "Raqamlashtirish rasmi",
    },

    risk: {
      title: "Xavflarni tahlil qilish va nazorat qilish",
      big: "Moliyaviy va operatsion xavflarni oldindan aniqlab, ularni boshqarishga yordam beramiz.",
      small: "Xavfsiz biznes — barqaror kelajak demakdir.",
      img: "../images/main-card/Xavf-xatar.avif",
      alt: "Xavflarni baholash rasmi",
    },
  };

  const tabs = document.querySelectorAll(".tab");
  const title = document.getElementById("title");
  const bigText = document.getElementById("bigText");
  const smallText = document.getElementById("smallText");
  const image = document.getElementById("image");

  const left = document.querySelector(".strategy__left");
  const right = document.querySelector(".strategy__right");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      if (tab.classList.contains("active")) return;

      /* ACTIVE TAB */
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      const key = tab.dataset.tab;

      /* FADE OUT (old content) */
      left.style.opacity = "0";
      right.style.opacity = "0";

      setTimeout(() => {
        /* CHANGE CONTENT */
        title.textContent = data[key].title;
        bigText.textContent = data[key].big;
        smallText.textContent = data[key].small;

        image.src = data[key].img;
        image.alt = data[key].alt;

        /* RESET ANIMATION */
        left.style.animation = "none";
        right.style.animation = "none";

        // force reflow (MUHIM!)
        left.offsetHeight;
        right.offsetHeight;

        left.style.animation = "";
        right.style.animation = "";

        /* FADE IN (new content) */
        left.style.opacity = "1";
        right.style.opacity = "1";
      }, 250);
    });
  });
});

// Video Dream section
const playBtn = document.querySelector(".play-btn");
const modal = document.querySelector(".video-modal");
const closeBtn = document.querySelector(".close");

playBtn.onclick = () => (modal.style.display = "flex");
closeBtn.onclick = () => (modal.style.display = "none");
modal.onclick = (e) => {
  if (e.target === modal) modal.style.display = "none";
};

// Obuna bo'lish
const form = document.getElementById("newsletterForm");
const email = document.getElementById("email");
const msg = document.querySelector(".form-msg");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!email.value.includes("@")) {
    msg.textContent = "❌ Email noto‘g‘ri kiritildi";
    msg.style.color = "red";
  } else {
    msg.textContent = "✅ Muvaffaqiyatli obuna bo‘ldingiz!";
    msg.style.color = "#4caf50";
    email.value = "";
  }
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
