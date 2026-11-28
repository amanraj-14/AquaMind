const getStarted = document.getElementById("getStarted");
const loginBtn = document.getElementById("loginBtn");

getStarted.addEventListener("click", () => {
  alert("Welcome to AquaMind!");
});

loginBtn.addEventListener("click", () => {
  alert("Login page coming soon.");
});
function showSection(sectionId) {
  const overviewSection = document.getElementById("overviewSection");
  const zoneMapSection = document.getElementById("zoneMapSection");

  if (sectionId === "zoneMapSection") {
    overviewSection.style.display = "none";
    zoneMapSection.style.display = "block";
  } else {
    overviewSection.style.display = "block";
    zoneMapSection.style.display = "none";
  }
}

let currentLanguage = "en";

async function changeLanguage(lang) {
  const response = await fetch(`translations/${lang}.json`);

  const translations = await response.json();

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;

    if (translations[key]) {
      element.textContent = translations[key];
    }
  });

  currentLanguage = lang;

  localStorage.setItem("language", lang);
}
