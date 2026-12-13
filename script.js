const PROJECTS = {
  taiki: {
    title: "TAIKI — New Disco",
    subtitle: "Desenlace Mariposa · Dirección de Arte & Visual Key Art",
    glow: "#1A6BFF",
    image: "TAIKI%20REGALO.png",
    description:
      "Pieza gráfica principal desarrollada para TAIKI en el marco de 'New Disco / Desenlace Mariposa'. El concepto parte de la tensión entre una tipografía serif de alto impacto con halo lumínico azul cobalto y una grotesca minimalista en los extremos, envuelta en grano fílmico analógico sobre negro abisal.",
    client: "TAIKI",
    role: "Dirección de Arte, Diseño Tipográfico",
    format: "Key Art 16:9 / Digital & Print",
    year: "2026",
    spotifyUrl: "https://open.spotify.com/intl-es/album/0uay3oyUK7mbdyJ4kLCZAy?si=bw0Vg5XHS2S6DSH1VLK-uw",
    spotifyLabel: "Escuchar álbum en Spotify",
    spotifyEmbed: "https://open.spotify.com/embed/album/0uay3oyUK7mbdyJ4kLCZAy?utm_source=generator&theme=0"
  },
  feid: {
    title: "Feid — Perfil & Lettering 3D",
    subtitle: "Dirección de Arte · Lettering Cromado & Ficha Editorial",
    glow: "#D8E2EC",
    image: "feid.png",
    description:
      "Pieza visual dedicada al artista colombiano Feid. Combina un lettering script 3D en cromo líquido de alto volumen con una columna editorial minimalista que repasa su trayectoria y sus principales hits, todo integrado sobre fondo negro con grano analógico.",
    client: "Feid (Proyecto Conceptual / Tributo)",
    role: "Dirección de Arte, Lettering 3D, Diseño Editorial",
    format: "16:9 / Visual & Bio",
    year: "2026",
    spotifyUrl: "https://open.spotify.com/artist/2LRoIwlKmHjgvigdNGBHNo",
    spotifyLabel: "Ver perfil de Feid en Spotify",
    spotifyEmbed: "https://open.spotify.com/embed/artist/2LRoIwlKmHjgvigdNGBHNo?utm_source=generator&theme=0"
  },
  "mas-de-la-cuenta": {
    title: "+ de la Cuenta — TAIKI, SofTy & Bati.",
    subtitle: "Cover Art · Colaboración · Tipografía & Motion Blur Carmesí",
    glow: "#FF1E1E",
    image: "%2B%20de%20la%20cuenta.png",
    description:
      "Portada y visual principal para '+ de la Cuenta', colaboración entre TAIKI, SofTy y Bati. La composición explora la tensión en rojo carmesí con una cruz central texturizada, tipografía expandida y desenfoque de movimiento sobre fondo negro granulado.",
    client: "TAIKI, SofTy & Bati.",
    role: "Dirección de Arte, Cover Art",
    format: "16:9 / Single Cover",
    year: "2026",
    spotifyUrl: "https://open.spotify.com/intl-es/album/0PDm0kBvRTK6J4TlWQaSoA?si=oRKViR5_ThaT2IH2JUsqzA",
    spotifyLabel: "Escuchar canción en Spotify",
    spotifyEmbed: "https://open.spotify.com/embed/album/0PDm0kBvRTK6J4TlWQaSoA?utm_source=generator&theme=0",
    artists: [
      { name: "TAIKI", url: "https://open.spotify.com/intl-es/artist/5reg1fgjPsjD6lp553hI9v?si=z4kJXnFSSWW-M0NunfNYvw" },
      { name: "SofTy", url: "https://open.spotify.com/intl-es/artist/2w3MqzUPE0N2lCNbJTuMcb?si=kE4Rh-cMQMuCCdoP-OQIXw" },
      { name: "Bati.", url: "https://open.spotify.com/intl-es/artist/5RXZaM791MHO5JbLjUTymI?si=DRDyhjhrSymR4DArN-prQA" }
    ]
  },
  hades66: {
    title: "HADES66 — Hades El Goat",
    subtitle: "Poster Design · Retrato & Masking Tipográfico",
    glow: "#E5A93C",
    image: "HADES66-POSTER.png",
    description:
      "Póster editorial dedicado al artista puertorriqueño Hades66. El retrato se integra dentro de una máscara tipográfica condensada ('HADES') con relieve sutil sobre fondo oscuro, equilibrado con detalles minimalistas ('HADES EL GOAT', 'POSTER design') y sello de artista.",
    client: "Hades66 (Poster Concept)",
    role: "Dirección de Arte, Poster Design, Retoque",
    format: "16:9 / Poster Design",
    year: "2026",
    spotifyUrl: "https://open.spotify.com/artist/4CQdcx66F116k2db2Y0rjE",
    spotifyLabel: "Ver perfil de Hades66 en Spotify",
    spotifyEmbed: "https://open.spotify.com/embed/artist/4CQdcx66F116k2db2Y0rjE?utm_source=generator&theme=0"
  },
  focused: {
    title: "FOCUSED — Tu Puedes",
    subtitle: "Poster Design · Composición Editorial & Grano",
    glow: "#E62229",
    image: "FOCUSED.png",
    description:
      "Póster motivacional de estética brutalista-editorial. Combina una fotografía en blanco y negro con distorsión espiral y desenfoque horizontal, cortada por una diagonal roja intensa bajo la tipografía condensada 'FOCUSED — TU PUEDES'.",
    client: "Obra Personal (@benja.ccreative)",
    role: "Dirección de Arte, Poster Design, Manipulación",
    format: "4:5 / Poster Print",
    year: "2026"
  }
};

function hexToRgba(hex, alpha) {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// Glow ambiental dinámico en hover/focus
const triggers = document.querySelectorAll(".project-trigger");
const rootStyle = document.documentElement.style;

triggers.forEach((el) => {
  const glow = el.dataset.glow;
  if (glow) {
    el.style.setProperty("--card-glow", hexToRgba(glow, 0.5));
    el.style.setProperty("--card-glow-shadow", hexToRgba(glow, 0.35));
  }

  const activateGlow = () => {
    if (glow) rootStyle.setProperty("--active-glow", glow);
  };

  const resetGlow = () => {
    rootStyle.setProperty("--active-glow", "transparent");
  };

  el.addEventListener("mouseenter", activateGlow);
  el.addEventListener("focus", activateGlow);
  el.addEventListener("mouseleave", resetGlow);
  el.addEventListener("blur", resetGlow);

  el.addEventListener("click", () => openProjectModal(el.dataset.id));
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openProjectModal(el.dataset.id);
    }
  });
});

// Modal de Caso de Estudio
const modal = document.getElementById("projectModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalClose = document.getElementById("modalClose");
const modalContent = document.getElementById("modalContent");

function openProjectModal(id) {
  const project = PROJECTS[id];
  if (!project) return;

  rootStyle.setProperty("--active-glow", project.glow);

  const mediaHtml = project.image
    ? `<div class="modal-media" style="box-shadow: 0 20px 70px -20px ${hexToRgba(project.glow, 0.45)};">
         <img src="${project.image}" alt="${project.title}" />
       </div>`
    : `<div class="modal-media placeholder-art" style="aspect-ratio: 16/9; background: radial-gradient(circle, ${hexToRgba(project.glow, 0.18)} 0%, #0b0c10 70%);">
         <div class="placeholder-inner">
           <span class="ph-serif" style="color:#f2f4f8; text-shadow: 0 0 32px ${hexToRgba(project.glow, 0.7)};">${project.title}</span>
           <span class="ph-sans">${project.format}</span>
         </div>
       </div>`;

  const artistsHtml = project.artists
    ? `<div class="modal-artists-wrap">
         <strong>Perfiles en Spotify</strong>
         <div class="modal-artists">
           ${project.artists
             .map(
               (a) =>
                 `<a href="${a.url}" target="_blank" rel="noopener noreferrer" class="spotify-pill">
                    <img src="logos/spotify.png" alt="Spotify" />
                    <span>${a.name}</span>
                  </a>`
             )
             .join("")}
         </div>
       </div>`
    : "";

  const spotifyHtml = project.spotifyUrl
    ? `<a href="${project.spotifyUrl}" target="_blank" rel="noopener noreferrer" class="modal-spotify-btn">
         <img src="logos/spotify.png" alt="Spotify" />
         <span>${project.spotifyLabel}</span>
       </a>`
    : "";

  const embedHtml = project.spotifyEmbed
    ? `<div class="modal-player">
         <iframe
           style="border-radius: 10px;"
           src="${project.spotifyEmbed}"
           width="100%"
           height="152"
           frameborder="0"
           allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
           loading="lazy"
           title="Preview en Spotify de ${project.title}"
         ></iframe>
       </div>`
    : "";

  modalContent.innerHTML = `
    <div class="modal-header">
      <h2>${project.title}</h2>
      <p>${project.subtitle}</p>
    </div>
    ${mediaHtml}
    ${embedHtml}
    <div class="modal-details">
      <p>${project.description}</p>
      <div class="modal-specs">
        <div><strong>Artista</strong>${project.client}</div>
        <div><strong>Rol</strong>${project.role}</div>
        <div><strong>Formato</strong>${project.format}</div>
        <div><strong>Año</strong>${project.year}</div>
        ${artistsHtml}
        ${spotifyHtml}
      </div>
    </div>
  `;

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  rootStyle.setProperty("--active-glow", "transparent");
  // Detiene el reproductor al cerrar el modal
  setTimeout(() => {
    if (!modal.classList.contains("is-open")) {
      modalContent.innerHTML = "";
    }
  }, 300);
}

modalClose.addEventListener("click", closeProjectModal);
modalBackdrop.addEventListener("click", closeProjectModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("is-open")) {
    closeProjectModal();
  }
});

// Copiar email al portapapeles
const copyBtn = document.getElementById("copyEmailBtn");
const copyText = document.getElementById("copyEmailText");

if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.dataset.email;
    const hint = copyBtn.querySelector(".btn-hint");
    try {
      await navigator.clipboard.writeText(email);
      hint.textContent = "¡Copiado!";
      setTimeout(() => {
        hint.textContent = "Copiar";
      }, 2000);
    } catch {
      copyText.textContent = email;
    }
  });
}
