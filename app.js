"use strict";

const buscar = document.querySelector("#buscar");
const filtros = document.querySelector("#filtros");
const resultados = document.querySelector("#resultados");
const titulo = document.querySelector("#titulo-resultados");
const cantidad = document.querySelector("#cantidad");
const estadoAudio = document.querySelector("#estado-audio");
const motor = window.speechSynthesis;

const subgrupos = grupos.flatMap(({ nombre, subgrupos }) =>
  subgrupos.map(subgrupo => ({ ...subgrupo, familia: nombre }))
);

let filtroActivo = "";
let audioActivo = null;

function crear(etiqueta, contenido, clase) {
  const elemento = document.createElement(etiqueta);
  if (contenido) elemento.textContent = contenido;
  if (clase) elemento.className = clase;
  return elemento;
}

function normalizar(texto) {
  return texto.normalize("NFKD").replace(/[\u0300-\u036f^]/g, "")
    .replace(/\s+/g, "").toLowerCase();
}

function escribirEcuacion(elemento, ecuacion) {
  for (const [indice, termino] of ecuacion.split(" ").entries()) {
    if (indice) elemento.append(" ");
    const unidad = crear("span");
    const [formula, carga] = termino.split("^");
    const [coeficiente] = formula.match(/^\d*/) || [""];
    unidad.append(coeficiente);
    for (const fragmento of formula.slice(coeficiente.length).split(/(\d+)/)) {
      if (/^\d+$/.test(fragmento)) unidad.append(crear("sub", fragmento));
      else unidad.append(fragmento);
    }
    if (carga) unidad.append(crear("sup", carga === "-" ? "−" : carga));
    elemento.append(unidad);
  }
}

function restablecerAudio() {
  if (!audioActivo) return;
  audioActivo.boton.textContent = "Escuchar";
  audioActivo.boton.setAttribute("aria-pressed", "false");
  audioActivo = null;
}

function detenerAudio() {
  restablecerAudio();
  motor?.cancel();
}

function reproducir(boton, nombre, lectura, transcripcion) {
  const eraActivo = audioActivo?.boton === boton;
  detenerAudio();
  if (eraActivo) {
    estadoAudio.textContent = "Lectura detenida.";
    return;
  }
  if (!motor || !window.SpeechSynthesisUtterance) {
    transcripcion.open = true;
    estadoAudio.textContent = "La voz no está disponible. Se abrió la transcripción.";
    return;
  }

  const voz = new SpeechSynthesisUtterance(nombre.replace(/\(III\)/g, "tres")
    .replace(/\(II\)/g, "dos").replace(/\(I\)/g, "uno") + ". " + lectura);
  const voces = motor.getVoices();
  voz.voice = voces.find(opcion => opcion.lang.toLowerCase().replace("_", "-") === "es-mx")
    || voces.find(opcion => opcion.lang.toLowerCase().startsWith("es")) || null;
  voz.lang = voz.voice?.lang || "es-MX";
  voz.rate = 0.9;
  audioActivo = { boton, voz };
  boton.textContent = "Detener";
  boton.setAttribute("aria-pressed", "true");
  estadoAudio.textContent = "Leyendo la reacción de " + nombre + ".";
  voz.onend = () => {
    if (audioActivo?.voz !== voz) return;
    restablecerAudio();
    estadoAudio.textContent = "Lectura terminada.";
  };
  voz.onerror = () => {
    if (audioActivo?.voz !== voz) return;
    restablecerAudio();
    transcripcion.open = true;
    estadoAudio.textContent = "No se pudo reproducir la voz. Se abrió la transcripción.";
  };
  motor.speak(voz);
}

function construirReaccion([nombre, ecuacion, lectura, tipo]) {
  const reaccion = crear("article", "", "reaccion");
  const fila = crear("div", "", "fila");
  const tituloReaccion = crear("div");
  tituloReaccion.append(crear("h4", nombre), crear("p", "Tipo: " + tipo, "tipo-reaccion"));
  const formula = crear("p", "", "ecuacion");
  escribirEcuacion(formula, ecuacion);

  const transcripcion = crear("details", "", "transcripcion");
  transcripcion.append(crear("summary", "Lectura de la ecuación"), crear("p", lectura));
  const audio = crear("button", "Escuchar", "audio");
  audio.type = "button";
  audio.setAttribute("aria-label", "Escuchar o detener la lectura de " + nombre);
  audio.setAttribute("aria-pressed", "false");
  audio.addEventListener("click", () => reproducir(audio, nombre, lectura, transcripcion));
  fila.append(tituloReaccion, formula, audio);
  reaccion.append(fila, transcripcion);
  return reaccion;
}

function actualizarResultados() {
  detenerAudio();
  const consulta = normalizar(buscar.value);
  const visibles = subgrupos.filter(({ id }) => !filtroActivo || id === filtroActivo);
  titulo.textContent = subgrupos.find(({ id }) => id === filtroActivo)?.nombre
    || "Todas las reacciones";
  for (const boton of filtros.querySelectorAll("button")) {
    boton.setAttribute("aria-pressed", String(boton.dataset.filtro === filtroActivo));
  }

  let total = 0;
  const contenido = document.createDocumentFragment();
  for (const grupo of visibles) {
    const encontradas = grupo.reacciones.filter(([nombre, ecuacion, lectura, tipo]) =>
      [nombre, ecuacion, lectura, tipo, grupo.nombre, grupo.familia]
        .some(texto => normalizar(texto).includes(consulta))
    );
    if (!encontradas.length) continue;

    const seccion = crear("section", "", "subgrupo");
    seccion.append(crear("h3", grupo.nombre), crear("p", grupo.descripcion, "descripcion"));
    for (const reaccion of encontradas) seccion.append(construirReaccion(reaccion));
    total += encontradas.length;
    contenido.append(seccion);
  }

  cantidad.textContent = total === 1 ? "1 reacción" : total + " reacciones";
  if (!total) contenido.append(crear("p", "Sin coincidencias. Ajusta la búsqueda o selecciona otro subgrupo."));
  resultados.replaceChildren(contenido);
}

function agregarFiltro(id, nombre) {
  const boton = crear("button", nombre, "filtro");
  boton.type = "button";
  boton.dataset.filtro = id;
  boton.addEventListener("click", () => {
    filtroActivo = id;
    actualizarResultados();
  });
  filtros.append(boton);
}

agregarFiltro("", "Ver todas");
for (const grupo of grupos) {
  filtros.append(crear("div", grupo.nombre, "familia"));
  for (const subgrupo of grupo.subgrupos) agregarFiltro(subgrupo.id, subgrupo.nombre);
}
buscar.addEventListener("input", actualizarResultados);
for (const boton of document.querySelectorAll("#tipos button")) {
  boton.addEventListener("click", () => {
    filtroActivo = "";
    buscar.value = boton.dataset.tipo;
    actualizarResultados();
    titulo.focus();
  });
}
window.addEventListener("pagehide", detenerAudio);
actualizarResultados();
