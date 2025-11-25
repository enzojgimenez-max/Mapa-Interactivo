const regiones = {
  cuyo: {
    titulo: "Región de Cuyo",
    descripcion:
      "Cuyo abarca Mendoza, San Juan y San Luis. Es famosa por sus viñedos, la cordillera de los Andes y el Aconcagua, el pico más alto de América.",
    color: "rgba(255, 193, 7, 0.4)"
  },
  patagonia: {
    titulo: "Región de la Patagonia",
    descripcion:
      "La Patagonia, al sur del país, es conocida por sus paisajes de montañas, glaciares, lagos y fauna autóctona como guanacos y pingüinos.",
    color: "rgba(3, 169, 244, 0.4)"
  },
  pampeana: {
    titulo: "Región Pampeana",
    descripcion:
      "La región pampeana es el corazón agrícola y ganadero de Argentina, donde se encuentran grandes llanuras y las principales ciudades como Buenos Aires.",
    color: "rgba(76, 175, 80, 0.4)"
  },
  noroeste: {
    titulo: "Región del Noroeste",
    descripcion:
      "El Noroeste Argentino destaca por sus montañas de colores, cultura andina y sitios históricos como Humahuaca, Cafayate y Salta.",
    color: "rgba(233, 30, 99, 0.4)"
  },
  noreste: {
    titulo: "Región del Noreste",
    descripcion:
      "El Noreste Argentino, hogar de las Cataratas del Iguazú, combina selvas, ríos majestuosos y cultura guaraní.",
    color: "rgba(139, 195, 74, 0.4)"
  }
};

const mapa = document.getElementById("mapa");
const infoRegion = document.getElementById("info-region");
const tituloRegion = document.getElementById("titulo-region");
const descripcionRegion = document.getElementById("descripcion-region");

// Crear un overlay transparente encima del mapa
const highlight = document.createElement("canvas");
highlight.id = "region-highlight";
mapa.parentElement.appendChild(highlight);

const ctx = highlight.getContext("2d");

function ajustarCanvas() {
  highlight.width = mapa.clientWidth;
  highlight.height = mapa.clientHeight;
}
ajustarCanvas();
window.addEventListener("resize", ajustarCanvas);

document.querySelectorAll("area").forEach((area) => {
  const region = regiones[area.dataset.region];

  // Hover: iluminar solo esa región
  area.addEventListener("mouseenter", () => {
    const coords = area.coords.split(",").map(Number);
    ctx.clearRect(0, 0, highlight.width, highlight.height);
    ctx.beginPath();
    for (let i = 0; i < coords.length; i += 2) {
      const x = coords[i];
      const y = coords[i + 1];
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = region.color;
    ctx.fill();
    highlight.style.opacity = 1;
  });

  // Salir del área
  area.addEventListener("mouseleave", () => {
    ctx.clearRect(0, 0, highlight.width, highlight.height);
    highlight.style.opacity = 0;
  });

  // Click: mostrar descripción
  area.addEventListener("click", (e) => {
    e.preventDefault();
    tituloRegion.textContent = region.titulo;
    descripcionRegion.textContent = region.descripcion;
    infoRegion.classList.remove("oculto");
    window.scrollTo({ top: infoRegion.offsetTop, behavior: "smooth" });
  });
});
