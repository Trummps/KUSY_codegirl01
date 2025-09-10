// ============================
// Helpers
// ============================
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// ============================
// Animaciones con IntersectionObserver
// ============================
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.15 });

$$(".card, .imagen-lateral").forEach(sec => observer.observe(sec));

// ============================
// Zoom imagen final
// ============================
const imgFinal = $(".imagen-final img");
if (imgFinal) {
  imgFinal.addEventListener("mouseenter", () => imgFinal.classList.add("zoom-in"));
  imgFinal.addEventListener("mouseleave", () => imgFinal.classList.remove("zoom-in"));
}

// ============================
// Encabezado animación
// ============================
window.addEventListener("load", () => {
  const header = $(".site-header");
  header.style.transform = "translateY(-100%)";
  header.style.transition = "transform 0.8s ease";
  setTimeout(() => {
    header.style.transform = "translateY(0)";
  }, 150);

  // Efecto máquina de escribir en tagline
  const tagline = $(".site-header .tagline");
  if (tagline) {
    const fullText = tagline.textContent;
    tagline.textContent = "";
    let i = 0;
    function typeWriter() {
      if (i < fullText.length) {
        tagline.textContent += fullText.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
      }
    }
    typeWriter();
  }
});

// ============================
// Scroll suave en navegación
// ============================
$$(".nav a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = $(link.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// ============================
// Formulario JS (validación básica)
// ============================
// Ejemplo para validar un formulario con id="form"
const form = $("#form");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = form.querySelector("input[name='name']");
    const email = form.querySelector("input[name='email']");
    const message = form.querySelector("textarea[name='message']");

    if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
      alert("Por favor, completa todos los campos.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
      alert("Por favor, ingresa un correo válido.");
      return;
    }

    alert("¡Formulario enviado correctamente!");
    form.reset();
  });
}

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

