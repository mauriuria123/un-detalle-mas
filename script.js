const intro = document.getElementById("intro");
const btnExplorar = document.getElementById("btnExplorar");
const experiencia = document.getElementById("experiencia");

const viewport = document.getElementById("viewport");
const universo = document.getElementById("universo");
const stars = document.querySelectorAll(".star");
const starFinal = document.getElementById("starFinal");

const overlay = document.getElementById("overlay");
const modalTitulo = document.getElementById("modalTitulo");
const modalTexto = document.getElementById("modalTexto");
const modalIcono = document.getElementById("modalIcono");
const cerrarModal = document.getElementById("cerrarModal");

const contador = document.getElementById("contador");
const avisoFinal = document.getElementById("avisoFinal");

const glowCenter = document.getElementById("glowCenter");
const nebulaLayer = document.getElementById("nebulaLayer");
const starsFar = document.getElementById("starsFar");
const starsMid = document.getElementById("starsMid");
const starsNear = document.getElementById("starsNear");
const spaceScene = document.getElementById("spaceScene");
const constellationLines = document.querySelectorAll(".constellation-path");

const btnMusica = document.getElementById("btnMusica");
const bgMusic = document.getElementById("bgMusic");

const descubiertas = new Set();
const totalPrincipales = 5;

let intervaloEscritura = null;
let starsCreated = false;
let heartCelebrated = false;

const mensajes = {
  ojos: {
    icono: "✦",
    titulo: "Tus ojos",
    texto:
      "Tenías que tener una estrella para tus ojos, porque hay miradas que simplemente pasan… y otras que se quedan. Los tuyos tienen algo sereno y bonito, algo que no necesita explicarse para hacerse notar. Son de esas pequeñas luces que uno recuerda incluso cuando ya no las está viendo."
  },
  sonrisa: {
    icono: "✧",
    titulo: "Tu sonrisa",
    texto:
      "Tu sonrisa merecía su propia estrella, porque tiene esa forma tan tuya de volver más ligero el momento. Hay sonrisas que adornan, y hay otras que iluminan; la tuya, para mí, se parece más a lo segundo. De esas que aparecen y sin pedir permiso dejan todo un poco más bonito."
  },
  decidida: {
    icono: "✧",
    titulo: "Lo decidida que eres",
    texto:
      "También quise guardar una estrella para esa parte de ti que admiro en silencio: lo decidida que eres. Hay algo muy bonito en una persona que sabe lo que quiere y camina con firmeza sin perder su dulzura. En ti esa mezcla se siente rara de encontrar y difícil de no notar."
  },
  escucharte: {
    icono: "✦",
    titulo: "Escucharte",
    texto:
      "Quise dejar una estrella para eso que parece simple, pero para mí no lo es: escucharte. Hay una calma especial en quedarme atento a tu voz, a tus historias, a esos momentos en que la conversación se vuelve refugio. Incluso cuando el sueño te va ganando poco a poco, hay algo tierno en seguir ahí, acompañándote."
  },
  dulzura: {
    icono: "✦",
    titulo: "Tu dulzura",
    texto:
      "Y claro que tenía que existir una estrella para tu dulzura, porque en ti se siente natural, sin esfuerzo, como esas cosas bonitas que no necesitan llamar la atención para hacerse importantes. Tienes una forma muy especial de ser adorable sin dejar de ser tú, y quizá por eso estar contigo se siente tan bonito y tan tranquilo."
  },
  final: {
    icono: "✨",
    titulo: "La estrella final",
    texto:
      "Si fui dejando estas estrellas en el cielo, fue porque cada una guarda algo que me hace pensar en ti. No quise escribir una confesión ruidosa ni algo apresurado, solo dejarte esta constelación como quien deja una señal suave en la noche. Una forma distinta de decirte que me gusta coincidir contigo, escucharte, mirarte un poco más de la cuenta y descubrir, poco a poco, todo lo bonito que vive en ti."
  }
};

/* INICIO */
btnExplorar.addEventListener("click", () => {
  intro.classList.add("oculta");
  experiencia.classList.remove("oculta");
  centrarUniverso();
  crearCampoEstelar();
  actualizarEnergiaVisual();
});

/* MÚSICA */
if (btnMusica && bgMusic) {
  bgMusic.volume = 0.35;

  bgMusic.addEventListener("error", () => {
    console.error("No se pudo cargar el archivo de audio.");
    alert("No se pudo cargar la música. Revisa que el archivo esté en audio/musica.mp3");
  });

  btnMusica.addEventListener("click", async () => {
    try {
      if (bgMusic.paused) {
        await bgMusic.play();
        btnMusica.textContent = "⏸ Pausar música";
        btnMusica.classList.add("activa");
      } else {
        bgMusic.pause();
        btnMusica.textContent = "🎵 Música";
        btnMusica.classList.remove("activa");
      }
    } catch (error) {
      console.error("No se pudo reproducir el audio:", error);
      alert("No se pudo reproducir la música. Revisa el archivo MP3.");
    }
  });
}

/* MODAL */
function abrirModal(starId) {
  const data = mensajes[starId];
  if (!data) return;

  modalIcono.textContent = data.icono;
  modalTitulo.textContent = data.titulo;
  overlay.classList.add("activo");
  escribirTexto(data.texto, modalTexto, 16);
}

function escribirTexto(texto, elemento, velocidad = 16) {
  clearInterval(intervaloEscritura);
  elemento.textContent = "";

  let i = 0;
  intervaloEscritura = setInterval(() => {
    elemento.textContent += texto.charAt(i);
    i++;

    if (i >= texto.length) {
      clearInterval(intervaloEscritura);
    }
  }, velocidad);
}

function cerrar() {
  overlay.classList.remove("activo");
  clearInterval(intervaloEscritura);
}

cerrarModal.addEventListener("click", cerrar);

overlay.addEventListener("click", (e) => {
  if (e.target === overlay) cerrar();
});

/* ESTRELLAS */
stars.forEach((star) => {
  star.addEventListener("click", () => {
    if (seEstabaArrastrando || haciendoPinch) return;

    const id = star.dataset.star;

    if (id !== "final") {
      descubiertas.add(id);
      star.classList.add("descubierta");
      actualizarContador();
      actualizarEnergiaVisual();

      if (descubiertas.size === totalPrincipales) {
        desbloquearEstrellaFinal();
      }

      actualizarConstelacion();
    }

    if (id === "final") {
      actualizarConstelacion();
    }

    abrirModal(id);
  });
});

function actualizarContador() {
  contador.textContent = `${descubiertas.size}/${totalPrincipales}`;
}

function desbloquearEstrellaFinal() {
  if (!starFinal.classList.contains("bloqueada")) return;

  starFinal.classList.remove("bloqueada");
  starFinal.classList.add("desbloqueada");

  avisoFinal.textContent = "✨ Apareció la estrella final";
  avisoFinal.classList.add("visible");

  setTimeout(() => {
    avisoFinal.classList.remove("visible");
  }, 2200);

  actualizarConstelacion();
}

function actualizarEnergiaVisual() {
  const progreso = descubiertas.size / totalPrincipales;
  const opacidad = Math.min(0.8 + progreso * 0.25, 1);
  glowCenter.style.opacity = `${opacidad}`;
  aplicarEscena();
}

function actualizarConstelacion() {
  constellationLines.forEach((line) => {
    const needs = line.dataset.needs.split(",");
    const visible = needs.every((id) => {
      if (id === "final") {
        return !starFinal.classList.contains("bloqueada");
      }
      return descubiertas.has(id);
    });

    line.classList.toggle("visible", visible);
  });

  const todasVisibles = [...constellationLines].every((line) =>
    line.classList.contains("visible")
  );

  if (todasVisibles) {
    universo.classList.add("corazon-completo");
    constellationLines.forEach((line) => line.classList.add("completa"));

    if (!heartCelebrated) {
      heartCelebrated = true;
      celebrarCorazon();
    }
  } else {
    universo.classList.remove("corazon-completo");
    constellationLines.forEach((line) => line.classList.remove("completa"));
  }
}

function celebrarCorazon() {
  spaceScene.classList.add("corazon-desbloqueado");
  avisoFinal.textContent = "💖 La constelación está completa";
  avisoFinal.classList.add("visible");

  setTimeout(() => {
    avisoFinal.classList.remove("visible");
  }, 2600);
}

/* CAMPO ESTELAR */
function crearCampoEstelar() {
  if (starsCreated) return;
  starsCreated = true;

  generarParticulas(starsFar, 120, 1, 2.2, 0.25, 0.65);
  generarParticulas(starsMid, 80, 1.4, 2.8, 0.35, 0.8);
  generarParticulas(starsNear, 40, 1.8, 3.4, 0.45, 0.95);
}

function generarParticulas(layer, count, minSize, maxSize, minOpacity, maxOpacity) {
  for (let i = 0; i < count; i++) {
    const particle = document.createElement("span");
    particle.className = "star-particle";

    const size = random(minSize, maxSize);
    const opacity = random(minOpacity, maxOpacity);
    const duration = random(2.6, 6.4);
    const delay = random(0, 5);

    particle.style.left = `${random(-5, 105)}%`;
    particle.style.top = `${random(-5, 105)}%`;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.setProperty("--size", size);
    particle.style.setProperty("--opacity", opacity);
    particle.style.setProperty("--duration", `${duration}s`);
    particle.style.setProperty("--delay", `${delay}s`);

    layer.appendChild(particle);
  }
}

function random(min, max) {
  return Math.random() * (max - min) + min;
}

/* UNIVERSO 2.5D */
let posX = 0;
let posY = 0;
let startX = 0;
let startY = 0;
let startPosX = 0;
let startPosY = 0;

let arrastrando = false;
let seEstabaArrastrando = false;
let pointerIdActivo = null;

let centerX = 0;
let centerY = 0;

let sceneScale = 1;
let pinchStartDistance = 0;
let pinchStartScale = 1;
let haciendoPinch = false;

function limites() {
  const universoEscaladoAncho = universo.offsetWidth * sceneScale;
  const universoEscaladoAlto = universo.offsetHeight * sceneScale;

  const minX = viewport.clientWidth - universoEscaladoAncho;
  const minY = viewport.clientHeight - universoEscaladoAlto;

  return {
    minX,
    minY,
    maxX: 0,
    maxY: 0
  };
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function centrarUniverso() {
  sceneScale = 1;

  const anchoEscalado = universo.offsetWidth * sceneScale;
  const altoEscalado = universo.offsetHeight * sceneScale;

  posX = (viewport.clientWidth - anchoEscalado) / 2;
  posY = (viewport.clientHeight - altoEscalado) / 2;

  centerX = posX;
  centerY = posY;

  aplicarEscena();
}

function aplicarEscena() {
  const dx = posX - centerX;
  const dy = posY - centerY;

  const rotY = clamp(dx / 55, -9, 9);
  const rotX = clamp(-dy / 55, -9, 9);

  const zoomNebula = 1.25 * sceneScale;
  const zoomFar = 1.18 * sceneScale;
  const zoomMid = 1.1 * sceneScale;
  const zoomNear = 1.06 * sceneScale;
  const zoomUniverse = sceneScale;

  nebulaLayer.style.transform =
    `translate3d(${posX * 0.12}px, ${posY * 0.12}px, -420px)
     rotateX(${rotX * 0.18}deg)
     rotateY(${rotY * 0.18}deg)
     scale(${zoomNebula})`;

  starsFar.style.transform =
    `translate3d(${posX * 0.18}px, ${posY * 0.18}px, -280px)
     rotateX(${rotX * 0.28}deg)
     rotateY(${rotY * 0.28}deg)
     scale(${zoomFar})`;

  starsMid.style.transform =
    `translate3d(${posX * 0.34}px, ${posY * 0.34}px, -150px)
     rotateX(${rotX * 0.45}deg)
     rotateY(${rotY * 0.45}deg)
     scale(${zoomMid})`;

  starsNear.style.transform =
    `translate3d(${posX * 0.5}px, ${posY * 0.5}px, -50px)
     rotateX(${rotX * 0.7}deg)
     rotateY(${rotY * 0.7}deg)
     scale(${zoomNear})`;

  universo.style.transform =
    `translate3d(${posX}px, ${posY}px, 70px)
     rotateX(${rotX}deg)
     rotateY(${rotY}deg)
     scale(${zoomUniverse})`;

  const glowScale = (1 + (descubiertas.size / totalPrincipales) * 0.16) * sceneScale;
  glowCenter.style.transform =
    `translate(calc(-50% + ${-dx * 0.045}px), calc(-50% + ${-dy * 0.045}px)) scale(${glowScale})`;
}

/* DRAG */
viewport.addEventListener("pointerdown", (e) => {
  if (haciendoPinch) return;

  arrastrando = true;
  seEstabaArrastrando = false;
  pointerIdActivo = e.pointerId;
  viewport.classList.add("arrastrando");

  try {
    viewport.setPointerCapture(pointerIdActivo);
  } catch (error) {}

  startX = e.clientX;
  startY = e.clientY;
  startPosX = posX;
  startPosY = posY;
});

viewport.addEventListener("pointermove", (e) => {
  if (!arrastrando || haciendoPinch) return;

  const dx = e.clientX - startX;
  const dy = e.clientY - startY;

  if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
    seEstabaArrastrando = true;
  }

  const { minX, minY, maxX, maxY } = limites();

  posX = clamp(startPosX + dx, minX, maxX);
  posY = clamp(startPosY + dy, minY, maxY);

  aplicarEscena();
});

function terminarArrastre() {
  arrastrando = false;
  viewport.classList.remove("arrastrando");

  if (pointerIdActivo !== null) {
    try {
      viewport.releasePointerCapture(pointerIdActivo);
    } catch (error) {}
  }

  pointerIdActivo = null;

  setTimeout(() => {
    seEstabaArrastrando = false;
  }, 70);
}

viewport.addEventListener("pointerup", terminarArrastre);
viewport.addEventListener("pointercancel", terminarArrastre);
viewport.addEventListener("pointerleave", () => {
  if (arrastrando) terminarArrastre();
});

/* ZOOM TOUCH */
function distanciaEntreToques(touch1, touch2) {
  const dx = touch2.clientX - touch1.clientX;
  const dy = touch2.clientY - touch1.clientY;
  return Math.sqrt(dx * dx + dy * dy);
}

viewport.addEventListener("touchstart", (e) => {
  if (e.touches.length === 2) {
    haciendoPinch = true;
    arrastrando = false;
    pinchStartDistance = distanciaEntreToques(e.touches[0], e.touches[1]);
    pinchStartScale = sceneScale;
  }
}, { passive: false });

viewport.addEventListener("touchmove", (e) => {
  if (e.touches.length === 2 && haciendoPinch) {
    e.preventDefault();

    const nuevaDistancia = distanciaEntreToques(e.touches[0], e.touches[1]);
    const factor = nuevaDistancia / pinchStartDistance;

    sceneScale = clamp(pinchStartScale * factor, 0.75, 1.8);

    const { minX, minY, maxX, maxY } = limites();
    posX = clamp(posX, minX, maxX);
    posY = clamp(posY, minY, maxY);

    aplicarEscena();
  }
}, { passive: false });

viewport.addEventListener("touchend", (e) => {
  if (e.touches.length < 2) {
    haciendoPinch = false;
  }
});

/* ZOOM WHEEL */
viewport.addEventListener("wheel", (e) => {
  e.preventDefault();

  const cambio = e.deltaY * -0.0012;
  sceneScale = clamp(sceneScale + cambio, 0.75, 1.8);

  const { minX, minY, maxX, maxY } = limites();
  posX = clamp(posX, minX, maxX);
  posY = clamp(posY, minY, maxY);

  aplicarEscena();
}, { passive: false });

/* RESIZE */
window.addEventListener("resize", () => {
  const { minX, minY, maxX, maxY } = limites();
  posX = clamp(posX, minX, maxX);
  posY = clamp(posY, minY, maxY);
  aplicarEscena();
});