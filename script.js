// ============================================
//  CAMBIA SOLO ESTA PARTE CON TUS DATOS
//  Si dejas algo vacío (""), no se muestra.
// ============================================
const datos = {
  nombre: "Lucas Dos Reis",
  titulo: "Desarrollador/a FullStack",
  intro: "Creo aplicaciones web de principio a fin: interfaz, API y base de datos.",
  foto: "foto.jpg",      // ej: "foto.jpg" (en la misma carpeta)
  cv: "",        // ej: "cv.pdf"
  email: "lucasdrg97@gmail.com", // ej: "tucorreo@ejemplo.com"
  github: "https://github.com/reislandweb", // ej: "https://github.com/tuusuario"
  whatsapp: "34656197757", // prefijo y número, sin + ni espacios
  linkedin: "https://www.linkedin.com/in/lucasdosreis97", // ej: "https://www.linkedin.com/in/tuusuario"
};

// categoria: "Frontend", "Backend" o "FullStack"
const proyectos = [
  {
    titulo: "WaspGuard",
    descripcion: "Herramienta de prospección comercial para Hornetsecurity, creada en equipo con Data y Ciberseguridad. Trabajé en roles y autenticación, y en el dashboard: mapa de calor, filtros y exportación a PDF.",
    categoria: "FullStack",
    tecnologias: ["React", "Node.js", "Express", "PostgreSQL", "JWT", "Sass", "ECharts"],
    imagen: "",
    demo: "https://reto-tripulacion-fullstack.onrender.com/login",
    codigo: "https://github.com/reislandweb/reto_tripulacion_fullstack",
  },
  {
    titulo: "Seismo · Web de terremotos",
    descripcion: "Mapa interactivo de terremotos con datos de la API del USGS, filtros por magnitud y fecha, y gráfica.",
    categoria: "Frontend",
    tecnologias: ["HTML", "CSS", "JavaScript", "Leaflet", "Chartist", "API REST"],
    imagen: "",
    demo: "", // pega aquí la URL cuando lo subas
    codigo: "https://github.com/reislandweb/web_terremotos",
  },
  {
    titulo: "CosmosVault",
    descripcion: "Explorador de cuerpos celestes con vista 3D, catálogo externo, cuerpos creados por usuarios y favoritos.",
    categoria: "FullStack",
    tecnologias: ["React", "Three.js", "Node.js", "Express", "PostgreSQL", "MongoDB", "JWT"],
    imagen: "",
    demo: "", // pega aquí la URL cuando lo subas
    codigo: "https://github.com/reislandweb/Proyecto_FullStack",
  },
  {
    titulo: "Movie App",
    descripcion: "App de películas con búsqueda en TMDB, favoritos y roles, hecha en equipo de tres. Trabajé en la autenticación, la validación de formularios, los tests y las vistas y estilos.",
    categoria: "FullStack",
    tecnologias: ["Node.js", "Express", "Pug", "PostgreSQL", "MongoDB", "JWT", "Google OAuth", "Jest"],
    imagen: "",
    demo: "https://proyecto-backend-liart.vercel.app/",
    codigo: "https://github.com/Erikbmhub/Proyecto_BackEnd_Final",
  },
];

// Deja solo lo que de verdad manejas
const habilidades = {
  Frontend: ["HTML", "CSS", "JavaScript (ES6+)", "POO", "React", "React Hooks", "Design Systems", "D3", "Leaflet", "Chartist"],
  Backend: ["Node.js", "Express", "API REST", "Asincronía y HTTP", "Firebase (Serverless)"],
  "Bases de datos": ["SQL", "MongoDB"],
  "Testing": ["Jest", "React Testing", "Cypress (E2E)"],
  "Cloud y DevOps": ["Docker", "Kubernetes", "Jenkins", "CI/CD", "CaaS / PaaS / SaaS"],
  "Herramientas": ["Git", "Terminal"],
};

// ============================================
//  A partir de aquí no hace falta tocar nada
// ============================================
const colores = ["#c9a24b", "#c9a24b", "#c9a24b"];
const $ = (selector) => document.querySelector(selector);

function crear(etiqueta, texto, clase) {
  const el = document.createElement(etiqueta);
  if (texto) el.textContent = texto;
  if (clase) el.className = clase;
  return el;
}

function enlace(texto, url, clase) {
  const a = crear("a", texto, clase);
  a.href = url;
  if (!url.startsWith("mailto:")) {
    a.target = "_blank";
    a.rel = "noopener";
  }
  return a;
}

function imagen(src, alt) {
  const img = crear("img");
  img.src = src;
  img.alt = alt;
  return img;
}

function etiquetas(lista) {
  const caja = crear("div", "", "etiquetas");
  lista.forEach((t) => caja.append(crear("span", t)));
  return caja;
}

// Datos personales
document.querySelectorAll("[data-texto]").forEach((el) => {
  el.textContent = datos[el.dataset.texto];
});
document.title = `${datos.nombre} · ${datos.titulo}`;

if (datos.foto) $("#foto").append(imagen(datos.foto, `Foto de ${datos.nombre}`));
else $("#foto").textContent = datos.nombre.split(" ").map((p) => p[0]).join("").slice(0, 2);

if (datos.cv) {
  $("#cv").href = datos.cv;
  $("#cv").hidden = false;
}

// Galería
function pintarProyectos(filtro) {
  const galeria = $("#galeria");
  galeria.replaceChildren();
  proyectos
    .filter((p) => filtro === "Todos" || p.categoria === filtro)
    .forEach((p) => {
      const tarjeta = crear("article", "", "tarjeta");
      tarjeta.style.setProperty("--color", colores[proyectos.indexOf(p) % colores.length]);

      const captura = crear("div", "", "captura");
      if (p.imagen) captura.append(imagen(p.imagen, `Captura de ${p.titulo}`));
      else captura.textContent = "</>";

      const links = crear("div", "", "enlaces-tarjeta");
      if (p.demo) links.append(enlace("Ver demo", p.demo));
      if (p.codigo) links.append(enlace("Ver código", p.codigo));

      tarjeta.append(captura, crear("h3", p.titulo), crear("p", p.descripcion), etiquetas(p.tecnologias), links);
      galeria.append(tarjeta);
    });
}

["Todos", "Frontend", "Backend", "FullStack"].forEach((nombre) => {
  const boton = crear("button", nombre);
  boton.type = "button";
  boton.setAttribute("aria-pressed", nombre === "Todos");
  boton.addEventListener("click", () => {
    document.querySelectorAll("#filtros button").forEach((b) => b.setAttribute("aria-pressed", b === boton));
    pintarProyectos(nombre);
  });
  $("#filtros").append(boton);
});
pintarProyectos("Todos");

// Conocimientos
Object.entries(habilidades).forEach(([area, lista], i) => {
  const tarjeta = crear("article", "", "tarjeta");
  tarjeta.style.setProperty("--color", colores[i % colores.length]);
  tarjeta.append(crear("h3", area), etiquetas(lista));
  $("#habilidades").append(tarjeta);
});

// Contacto
const contactos = [
  ["WhatsApp", "fa-brands fa-whatsapp", datos.whatsapp && `https://wa.me/${datos.whatsapp}`],
  ["GitHub", "fa-brands fa-github", datos.github],
  ["LinkedIn", "fa-brands fa-linkedin", datos.linkedin],
  ["Email", "fa-solid fa-envelope", datos.email && `mailto:${datos.email}`],
];
contactos.forEach(([texto, icono, url]) => {
  if (!url) return;
  const a = enlace("", url, "boton blanco");
  const i = crear("i", "", icono);
  i.setAttribute("aria-hidden", "true");
  a.append(i, ` ${texto}`);
  $("#enlaces").append(a);
});