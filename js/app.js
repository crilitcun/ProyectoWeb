document.addEventListener("DOMContentLoaded", function() {

  /* ============================
     DICCIONARIO DE TRADUCCIONES
     ============================ */
  const translations = {
    es: {
      menu_home: "Nuestro Hogar",
      menu_rooms: "Estancias",
      menu_env: "Entorno",
      menu_booking: "Reservas",
      menu_contact: "Contáctanos",

      hero_title: "Bienvenido a Casa Rural Lucera Bardenas",
      hero_desc: "Casa rural con encanto en la Ribera de Navarra muy cerca de las Bardenas Reales, rodeada de naturaleza y tradición. Perfecta para grupos y familias. Cuenta con cuatro dormitorios con capacidad para 8 personas más 2 adicionales, además de dos baños completos, cocina equipada, comedor con televisión y zona de juegos. En el exterior encontrarás un acogedor porche y un patio con barbacoa y, durante los meses de verano, una piscina desmontable para refrescarte y disfrutar al máximo de tu estancia. La casa dispone de aire acondicionado, wifi y calefacción.",
      hero_btn: "Solicitud de Reserva"
    },

    fr: {
      menu_home: "Notre Maison",
      menu_rooms: "Chambres",
      menu_env: "Environnement",
      menu_booking: "Réservations",
      menu_contact: "Contact",

      hero_title: "Bienvenue à Casa Rural Lucera Bardenas",
      hero_desc: "Maison rurale pleine de charme dans la Ribera de Navarre, tout près des Bardenas Reales, entourée de nature et de tradition. Idéale pour les groupes et les familles. Elle dispose de quatre chambres pouvant accueillir 8 personnes, plus 2 supplémentaires, ainsi que deux salles de bain complètes, une cuisine équipée, une salle à manger avec télévision et un espace de jeux. À l’extérieur, vous trouverez un porche accueillant et une cour avec barbecue, et pendant les mois d’été, une piscine démontable pour vous rafraîchir et profiter pleinement de votre séjour. La maison est équipée de climatisation, wifi et chauffage.",
      hero_btn: "Demande de Réservation"
    },

    eu: {
      menu_home: "Gure Etxea",
      menu_rooms: "Logelak",
      menu_env: "Ingurunea",
      menu_booking: "Erreserbak",
      menu_contact: "Kontaktua",

      hero_title: "Ongi etorri Casa Rural Lucera Bardenas-era",
      hero_desc: "Casa rural eder eta xarmangarria Nafarroako Erriberan, Bardea Errealetatik oso gertu, natura eta tradizioz inguratuta. Taldentzat eta familientzat aproposa. Lau logela ditu, 8 pertsonarentzako edukierarekin, gehi 2 plaza osagarri, eta bi bainu oso, sukalde hornitua, telebistadun jangela eta jolas‑gunea. Kanpoaldean, egongela atsegina eta barbakoarekin patioa aurkituko dituzu, eta udako hilabeteetan, gainera, igerileku desmuntagarri bat freskatzeko eta egonaldiaz ahalik eta gehien gozatzeko. Etxeak aire girotua, wifia eta berogailua ditu.",
      hero_btn: "Erreserba Eskaera"
    }
  };

  /* ============================
     ELEMENTOS DEL DOM
     ============================ */
  const langBtns = document.querySelectorAll(".lang-btn");
  const i18nEls = document.querySelectorAll("[data-i18n]");

  /* ============================
     FUNCIÓN PRINCIPAL DE CAMBIO
     ============================ */
  function setLang(lang) {
    const dict = translations[lang];

    // Cambiar textos
    i18nEls.forEach(function(el) {
      const key = el.dataset.i18n;
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });


    // Activar botón seleccionado
    langBtns.forEach(function(btn) {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    // Guardar idioma
    localStorage.setItem("lang", lang);
  }

  /* ============================
     EVENTOS DE LOS BOTONES
     ============================ */
  langBtns.forEach(function(btn) {
  btn.addEventListener("click", function() {
    setLang(btn.dataset.lang);
  });
});


  /* ============================
     IDIOMA POR DEFECTO
     ============================ */
  const savedLang = localStorage.getItem("lang");

if (!savedLang) {
  localStorage.setItem("lang", "es");
  setLang("es");
} else {
  setLang(savedLang);
}

// CARRUSEL DE FOTOS
let index = 0;
const slider = document.querySelector(".slider");
const images = document.querySelectorAll(".slider img");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

// Solo activar el carrusel si existe en esta página
if (slider && images.length > 0 && nextBtn && prevBtn) {

  const total = images.length;

  nextBtn.addEventListener("click", () => {
    index = (index + 1) % total;
    slider.style.transform = `translateX(${-index * 100}%)`;
  });

  prevBtn.addEventListener("click", () => {
    index = (index - 1 + total) % total;
    slider.style.transform = `translateX(${-index * 100}%)`;
  });

}


});