const langBtn = document.getElementById("lang-btn");

const translations = {
  en: {
    nav_home: "Home",
    nav_projects: "Projects",
    nav_contact: "Contact",
    hero_title: "Hi, I'm <span>Kyn</span>",
    hero_desc: "Web developer and pixel art designer passionate about aviation.",
    hero_btn_projects: "See my projects",
    projects_title: "Projects",
    contact_title: "Contact",
    contact_send: "Send",
  },
  es: {
    nav_home: "Inicio",
    nav_projects: "Proyectos",
    nav_contact: "Contacto",
    hero_title: "Hola, soy <span>Kyn</span>",
    hero_desc: "Desarrollador web y diseñador de pixel art con pasión por la aviación.",
    hero_btn_projects: "Ver mis proyectos",
    projects_title: "Proyectos",
    contact_title: "Contacto",
    contact_send: "Enviar",
  }
};

let currentLang = "es";

langBtn.addEventListener("click", () => {
  currentLang = currentLang === "es" ? "en" : "es";
  langBtn.textContent = currentLang === "es" ? "🌐 ES" : "🌐 EN";
  document.querySelectorAll("[data-translate]").forEach(el => {
    const key = el.getAttribute("data-translate");
    el.innerHTML = translations[currentLang][key];
  });
});
