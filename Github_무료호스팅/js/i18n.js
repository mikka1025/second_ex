// Simple language toggle (EN / KO) with localStorage persistence

const UI_STRINGS = {
  siteTitle: { en: "Visit Hwaseong", ko: "화성시 여행" },
  heroTitle: { en: "Discover Hwaseong, Korea", ko: "경기도 화성시를 만나보세요" },
  heroSubtitle: {
    en: "Royal palaces, UNESCO tombs, and West Sea coastlines — all within an hour of Seoul.",
    ko: "서울에서 한 시간 거리, 왕실 유적과 유네스코 왕릉, 서해안 해안까지.",
  },
  navAttractions: { en: "Attractions", ko: "관광지" },
  navMap: { en: "Map", ko: "지도" },
  navCourses: { en: "Courses", ko: "추천 코스" },
  attractionsTitle: { en: "Attractions", ko: "관광지" },
  mapTitle: { en: "Map", ko: "지도" },
  coursesTitle: { en: "Recommended Courses", ko: "추천 코스" },
  addressLabel: { en: "Address", ko: "주소" },
  hoursLabel: { en: "Hours", ko: "운영시간" },
  closeLabel: { en: "Close", ko: "닫기" },
  viewOnMap: { en: "View on map", ko: "지도에서 보기" },
  stopsLabel: { en: "Stops", ko: "방문지" },
  footerText: { en: "Made for travelers exploring Hwaseong, Gyeonggi-do.", ko: "화성시를 여행하는 모든 분들을 위해 만들었습니다." },
};

const I18N_STORAGE_KEY = "hwaseong-lang";

function getLang() {
  return localStorage.getItem(I18N_STORAGE_KEY) || "en";
}

function setLang(lang) {
  localStorage.setItem(I18N_STORAGE_KEY, lang);
}

function t(field) {
  const lang = getLang();
  if (!field) return "";
  return field[lang] || field.en || "";
}

function applyStaticStrings() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (UI_STRINGS[key]) {
      el.textContent = t(UI_STRINGS[key]);
    }
  });
  document.documentElement.lang = getLang();
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === getLang());
  });
}

function initLangToggle(onChange) {
  applyStaticStrings();
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLang(btn.dataset.lang);
      applyStaticStrings();
      if (typeof onChange === "function") onChange();
    });
  });
}
