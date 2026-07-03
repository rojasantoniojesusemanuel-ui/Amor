import * as THREE from "https://unpkg.com/three@0.166.1/build/three.module.js";

const loadingScreen = document.getElementById("loadingScreen");
const enterGalaxyButton = document.getElementById("enterGalaxy");
const saveMomentButton = document.getElementById("saveMoment");
const saveMessage = document.getElementById("saveMessage");
const backToTopButton = document.getElementById("backToTop");
const ambientLayer = document.getElementById("ambientLayer");
const cursorTrail = document.getElementById("cursorTrail");
const sceneCanvas = document.getElementById("sceneCanvas");
const tooltip = document.getElementById("planetTooltip");
const tooltipTitle = document.getElementById("tooltipTitle");
const tooltipPhrase = document.getElementById("tooltipPhrase");
const memoryModal = document.getElementById("memoryModal");
const closeModalButton = document.getElementById("closeModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalPhrase = document.getElementById("modalPhrase");
const modalLetter = document.getElementById("modalLetter");

// Esta es la fecha en que nos hicimos novios.
const startDate = "2026-05-03T00:00:00";

const centerImageCandidates = ["Amor_Vida.jpeg", "Amor_Vida.jpg", "Amor_Vida.png"];

const centerMemory = {
  image: centerImageCandidates[0],
  imageCandidates: centerImageCandidates,
  name: "Amor de mi vida",
  phrase: "El centro de todo mi universo.",
  letter:
    "Si tuviera que poner algo en el centro de toda mi galaxia, serías tú. Desde que llegaste, todo se siente más bonito, más cálido y más lleno de sentido, por ti quiero ser mejor cada dia para ser el mejor novio."
};

const memories = [
  {
    image: "familia.jpeg",
    name: "Familia",
    phrase: "Porque estar cerca de ti también se siente como estar en casa.",
    letter:
      "Esta foto me recuerda la familia tan pro que tengo, te amo con todo mi corazón y me siento muy afortunado de poder compartir mi vida contigo.",
    orbitRadius: 10.5,
    vertical: 2.8,
    depth: -1.4,
    speed: 0.085,
    startAngle: 2.35,
    size: 1.52
  },
  {
    image: "nosotros.jpeg",
    name: "Nosotros",
    phrase: "No sé cómo explicarlo, pero desde que llegaste todo tiene más sentido.",
    letter:
      "Nosotros somos una de esas cosas que no esperaba, pero que llegaron a hacerme sonreír de una forma diferente. Me gusta lo que somos y lo que poco a poco estamos construyendo.",
    orbitRadius: 10.4,
    vertical: 2.6,
    depth: 1.8,
    speed: 0.079,
    startAngle: 0.54,
    size: 1.58
  },
  {
    image: "ojitos lindos.jpeg",
    name: "Ojitos lindos",
    phrase: "Tus ojos tienen esa forma bonita de hacerme olvidar el ruido del mundo.",
    letter:
      "Tus ojitos son de esas cosas que se quedan en mi mente sin pedir permiso. Me transmiten ternura, calma y esa emoción bonita de saber que eres tú.",
    orbitRadius: 7.3,
    vertical: 0.7,
    depth: -3.2,
    speed: 0.113,
    startAngle: 2.84,
    size: 1.38
  },
  {
    image: "novia.jpeg",
    name: "Mi novia",
    phrase: "Dos meses contigo y todavía me emociona pensar que puedo llamarte así.",
    letter:
      "Me encanta poder decir que eres mi novia. No solo porque suena bonito, sino porque significa que tengo la suerte de compartir mis días, mis pensamientos y mi cariño contigo.",
    orbitRadius: 7.8,
    vertical: 0.9,
    depth: 3.3,
    speed: 0.098,
    startAngle: 0.18,
    size: 1.45
  },
  {
    image: "princesa.jpeg",
    name: "Mi princesa",
    phrase: "Porque hay personas que no solo se ven bonitas, también iluminan.",
    letter:
      "Eres de esas personas que iluminan sin esfuerzo. Hay algo en ti que vuelve más suave el día y más bonito cualquier recuerdo.",
    orbitRadius: 11.6,
    vertical: -2.8,
    depth: -1.8,
    speed: 0.067,
    startAngle: 3.95,
    size: 1.28
  },
  {
    image: "diaEscuela.jpeg",
    name: "Día de escuela",
    phrase: "Hasta los días normales se vuelven especiales si apareces tú.",
    letter:
      "No necesito una fecha perfecta para recordarte bonito. Hasta los días más normales se vuelven especiales si apareces tú en ellos.",
    orbitRadius: 11.3,
    vertical: -2.7,
    depth: 1.6,
    speed: 0.061,
    startAngle: 5.26,
    size: 1.32
  },
  {
    image: "1.jpeg",
    name: "Un momento inolvidable",
    phrase: "Hay momentos que parecen simples, pero se quedan para siempre.",
    letter:
      "En esta imagen veo lo hermosa que eres y veo el hijo con el que aceptaste ser mi novia y te agradezco por todo, por estar y por ser la mejor del mundo.",
    orbitRadius: 5.9,
    vertical: -0.2,
    depth: -4.4,
    speed: 0.13,
    startAngle: 4.62,
    size: 1.1
  },
  {
    image: "2.jpeg",
    name: "Otro pedacito",
    phrase: "No necesito fotos perfectas, solo recuerdos reales contigo.",
    letter:
      "No necesito momentos perfectos para quererte más. Me basta con que seas tú, con tus detalles, tu carita y todo eso que hace que mi universo tenga más sentido.",
    orbitRadius: 6.3,
    vertical: 0.15,
    depth: 4.9,
    speed: 0.121,
    startAngle: 1.36,
    size: 1.14
  }
];

const state = {
  mouseX: window.innerWidth / 2,
  mouseY: window.innerHeight / 2,
  viewportWidth: window.innerWidth,
  viewportHeight: window.innerHeight,
  hoveredPlanet: null,
  clickLocked: false,
  touchMode: !window.matchMedia("(pointer:fine)").matches
};

const sceneState = {
  renderer: null,
  scene: null,
  camera: null,
  raycaster: new THREE.Raycaster(),
  pointer: new THREE.Vector2(2, 2),
  clock: new THREE.Clock(),
  galaxyGroup: null,
  galaxyPoints: null,
  coreGroup: null,
  heartPoints: null,
  starsNear: null,
  starsFar: null,
  orbitGroup: null,
  planetGroup: null,
  planets: [],
  cameraTarget: new THREE.Vector3(0, 0.35, 0),
  zoomFocus: null,
  zoomTimeout: null
};

function initLoadingScreen() {
  window.setTimeout(() => {
    loadingScreen?.classList.add("is-hidden");
  }, 2500);
}

function updateCounter() {
  const now = new Date();
  const start = new Date(startDate);
  const difference = Math.max(0, now.getTime() - start.getTime());
  const totalSeconds = Math.floor(difference / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

function initCounter() {
  updateCounter();
  window.setInterval(updateCounter, 1000);
}

function createBurst(target, count, symbols) {
  let originX = window.innerWidth / 2;
  let originY = window.innerHeight / 2;

  if (target instanceof HTMLElement) {
    const rect = target.getBoundingClientRect();
    originX = rect.left + rect.width / 2;
    originY = rect.top + rect.height / 2;
  } else if (target && typeof target.x === "number" && typeof target.y === "number") {
    originX = target.x;
    originY = target.y;
  }

  for (let index = 0; index < count; index += 1) {
    const particle = document.createElement("span");
    const angle = (Math.PI * 2 * index) / count;
    const distance = 45 + Math.random() * 85;
    particle.className = "particle";
    particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    particle.style.left = `${originX}px`;
    particle.style.top = `${originY}px`;
    particle.style.color = Math.random() > 0.5 ? "#ffc7dd" : "#ffdca8";
    particle.style.setProperty("--move-x", `${Math.cos(angle) * distance}px`);
    particle.style.setProperty("--move-y", `${Math.sin(angle) * distance - 34}px`);
    document.body.appendChild(particle);
    window.setTimeout(() => particle.remove(), 1000);
  }
}

function initHeroButton() {
  enterGalaxyButton?.addEventListener("click", () => {
    document.body.classList.add("scene-enter");
    createBurst(enterGalaxyButton, 26, ["✨", "✦", "❤"]);
    window.setTimeout(() => {
      document.getElementById("galaxia")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 220);
    window.setTimeout(() => {
      document.body.classList.remove("scene-enter");
    }, 1200);
  });
}

function launchStarRain() {
  for (let index = 0; index < 10; index += 1) {
    window.setTimeout(() => {
      const star = document.createElement("span");
      star.className = "shooting-star";
      star.style.left = `${10 + Math.random() * 70}%`;
      star.style.top = `${8 + Math.random() * 24}%`;
      ambientLayer?.appendChild(star);
      window.setTimeout(() => star.remove(), 1500);
    }, index * 100);
  }
}

function initFinalButtons() {
  saveMomentButton?.addEventListener("click", () => {
    createBurst(saveMomentButton, 42, ["❤", "✨", "✦", "♡"]);
    launchStarRain();
    if (saveMessage) {
      saveMessage.textContent = "Este recuerdo ya vive en nuestra galaxia.";
    }
  });

  backToTopButton?.addEventListener("click", () => {
    document.getElementById("inicio")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function initAmbientHearts() {
  window.setInterval(() => {
    const heart = document.createElement("span");
    heart.className = "float-heart";
    heart.textContent = Math.random() > 0.5 ? "❤" : "✦";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.color = Math.random() > 0.5 ? "#ffc7dd" : "#ffdca8";
    heart.style.animationDuration = `${7 + Math.random() * 5}s`;
    heart.style.opacity = `${0.22 + Math.random() * 0.28}`;
    ambientLayer?.appendChild(heart);
    window.setTimeout(() => heart.remove(), 12000);
  }, 2200);
}

function spawnPointerTrail(x, y, symbol) {
  const particle = document.createElement("span");
  particle.className = "particle";
  particle.textContent = symbol;
  particle.style.left = `${x}px`;
  particle.style.top = `${y}px`;
  particle.style.color = Math.random() > 0.5 ? "#ffc7dd" : "#ffdca8";
  particle.style.setProperty("--move-x", `${-8 + Math.random() * 16}px`);
  particle.style.setProperty("--move-y", `${-20 - Math.random() * 26}px`);
  cursorTrail?.appendChild(particle);
  window.setTimeout(() => particle.remove(), 900);
}

function initPointerEffects() {
  if (window.matchMedia("(pointer:fine)").matches) {
    window.addEventListener("pointermove", (event) => {
      state.mouseX = event.clientX;
      state.mouseY = event.clientY;
      if (Math.random() > 0.8) {
        spawnPointerTrail(event.clientX, event.clientY, Math.random() > 0.5 ? "✦" : "✨");
      }
    });
  } else {
    window.addEventListener(
      "touchstart",
      (event) => {
        const touch = event.touches[0];
        if (!touch) {
          return;
        }
        state.mouseX = touch.clientX;
        state.mouseY = touch.clientY;
        spawnPointerTrail(touch.clientX, touch.clientY, Math.random() > 0.5 ? "❤" : "✦");
      },
      { passive: true }
    );
  }
}

function buildPlaceholder(image) {
  const wrapper = image.parentElement;
  if (!wrapper || wrapper.querySelector(".placeholder-tile")) {
    return;
  }

  image.remove();
  const placeholder = document.createElement("div");
  placeholder.className = "placeholder-tile";
  placeholder.textContent = "Recuerdo guardado";
  wrapper.appendChild(placeholder);
}

function initImageFallbacks() {
  document.querySelectorAll("img").forEach((image) => {
    image.addEventListener("error", () => buildPlaceholder(image));
  });
}

function initModalImageFallback() {
  modalImage?.addEventListener("error", () => {
    if (!modalImage) {
      return;
    }

    modalImage.alt = "Recuerdo guardado";
    modalImage.src =
      "data:image/svg+xml;charset=UTF-8," +
      encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720">
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#ffc7dd"/>
              <stop offset="50%" stop-color="#c8a2ff"/>
              <stop offset="100%" stop-color="#ffdca8"/>
            </linearGradient>
          </defs>
          <rect width="600" height="720" fill="url(#g)"/>
          <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#fff7f2" font-family="Poppins, sans-serif" font-size="34">Recuerdo guardado</text>
        </svg>
      `);
  });
}

function openModal(memory) {
  if (!memoryModal || !modalImage || !modalTitle || !modalPhrase || !modalLetter) {
    return;
  }

  modalImage.src = memory.image;
  modalImage.alt = memory.name;
  modalTitle.textContent = memory.name;
  modalPhrase.textContent = memory.phrase;
  modalLetter.textContent = memory.letter;
  memoryModal.classList.add("is-open");
  memoryModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal() {
  memoryModal?.classList.remove("is-open");
  memoryModal?.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  state.clickLocked = false;
  sceneState.zoomFocus = null;
}

function initModal() {
  closeModalButton?.addEventListener("click", closeModal);

  memoryModal?.addEventListener("click", (event) => {
    const target = event.target;
    if (target instanceof HTMLElement && target.dataset.closeModal === "true") {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
    }
  });
}

function initRevealOnScroll() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  document.querySelectorAll(".reveal").forEach((element) => {
    if (!element.classList.contains("is-visible")) {
      observer.observe(element);
    }
  });
}

function createPlaceholderTexture(label) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const context = canvas.getContext("2d");

  if (!context) {
    return new THREE.Texture();
  }

  const gradient = context.createLinearGradient(0, 0, 512, 512);
  gradient.addColorStop(0, "#ffc7dd");
  gradient.addColorStop(0.5, "#c8a2ff");
  gradient.addColorStop(1, "#ffdca8");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 512, 512);

  context.fillStyle = "rgba(255, 247, 242, 0.95)";
  context.font = "700 34px Poppins, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(label, 256, 256);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createCircularTextureFromImage(image) {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");

  if (!context) {
    return new THREE.Texture();
  }

  context.clearRect(0, 0, size, size);
  context.save();
  context.beginPath();
  context.arc(size / 2, size / 2, size / 2 - 10, 0, Math.PI * 2);
  context.closePath();
  context.clip();

  const imageRatio = image.width / image.height;
  let drawWidth = size;
  let drawHeight = size;
  let offsetX = 0;
  let offsetY = 0;

  if (imageRatio > 1) {
    drawWidth = size * imageRatio;
    offsetX = (size - drawWidth) / 2;
  } else {
    drawHeight = size / imageRatio;
    offsetY = (size - drawHeight) / 2;
  }

  context.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
  context.restore();

  context.beginPath();
  context.arc(size / 2, size / 2, size / 2 - 12, 0, Math.PI * 2);
  context.strokeStyle = "rgba(255, 247, 242, 0.92)";
  context.lineWidth = 6;
  context.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function createDeepStars(count, spread, size) {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const bright = new THREE.Color("#fff7f2");
  const lilac = new THREE.Color("#c8a2ff");

  for (let index = 0; index < count; index += 1) {
    positions[index * 3] = (Math.random() - 0.5) * spread;
    positions[index * 3 + 1] = (Math.random() - 0.5) * spread * 0.65;
    positions[index * 3 + 2] = (Math.random() - 0.5) * spread;

    const mixed = bright.clone().lerp(lilac, Math.random() * 0.3);
    colors[index * 3] = mixed.r;
    colors[index * 3 + 1] = mixed.g;
    colors[index * 3 + 2] = mixed.b;
  }

  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  return new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      size,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false
    })
  );
}

function createGalaxyPoints(count) {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const colorA = new THREE.Color("#ff8fb9");
  const colorB = new THREE.Color("#ffc7dd");
  const colorC = new THREE.Color("#c8a2ff");
  const colorD = new THREE.Color("#ffdca8");

  for (let index = 0; index < count; index += 1) {
    const radius = Math.random() * 11.8;
    const branch = index % 4;
    const branchAngle = (branch / 4) * Math.PI * 2;
    const twist = radius * 1.72;
    const randomRadius = (Math.random() - 0.5) * 0.62 * (1 + radius * 0.16);
    const randomHeight = (Math.random() - 0.5) * (0.2 + radius * 0.018);
    const angle = branchAngle + twist + randomRadius * 0.08;

    positions[index * 3] = Math.cos(angle) * (radius + randomRadius);
    positions[index * 3 + 1] = randomHeight;
    positions[index * 3 + 2] = Math.sin(angle) * (radius + randomRadius);

    const mixed = colorA.clone();
    mixed.lerp(Math.random() > 0.4 ? colorB : colorC, Math.random());
    mixed.lerp(colorD, Math.random() * 0.18);
    colors[index * 3] = mixed.r;
    colors[index * 3 + 1] = mixed.g;
    colors[index * 3 + 2] = mixed.b;
  }

  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  return new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      size: window.innerWidth < 768 ? 0.06 : 0.072,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  );
}

function createHeartPoints(count) {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const soft = new THREE.Color("#ffc7dd");
  const bright = new THREE.Color("#ff8fb9");

  for (let index = 0; index < count; index += 1) {
    const t = Math.random() * Math.PI * 2;
    const scale = 0.1 + Math.random() * 0.02;
    const x = 16 * Math.sin(t) ** 3;
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);

    positions[index * 3] = x * scale;
    positions[index * 3 + 1] = y * scale + 7.4;
    positions[index * 3 + 2] = (Math.random() - 0.5) * 0.8 - 2.4;

    const mixed = soft.clone().lerp(bright, Math.random() * 0.45);
    colors[index * 3] = mixed.r;
    colors[index * 3 + 1] = mixed.g;
    colors[index * 3 + 2] = mixed.b;
  }

  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  return new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      size: window.innerWidth < 768 ? 0.082 : 0.092,
      vertexColors: true,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  );
}

function createNebulaSprite(color, position, scale, opacity) {
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      color,
      transparent: true,
      opacity,
      depthWrite: false
    })
  );
  sprite.position.copy(position);
  sprite.scale.set(scale, scale * 0.6, 1);
  return sprite;
}

function createCoreGroup() {
  const group = new THREE.Group();

  const core = new THREE.Mesh(
    new THREE.SphereGeometry(1.06, 32, 32),
    new THREE.MeshBasicMaterial({
      color: "#fff7f2",
      transparent: true,
      opacity: 0.95
    })
  );
  group.add(core);

  const shell = new THREE.Mesh(
    new THREE.SphereGeometry(2.3, 32, 32),
    new THREE.MeshBasicMaterial({
      color: "#ff8fb9",
      transparent: true,
      opacity: 0.11,
      side: THREE.BackSide
    })
  );
  group.add(shell);

  const light = new THREE.PointLight("#ffc7dd", 16, 52, 2);
  group.add(light);

  return group;
}

function createOrbit(radius, y, zScale, tiltZ) {
  const points = [];
  for (let index = 0; index <= 160; index += 1) {
    const angle = (index / 160) * Math.PI * 2;
    points.push(new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius * zScale));
  }

  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  const material = new THREE.LineBasicMaterial({
    color: "#ffffff",
    transparent: true,
    opacity: 0.1
  });
  const orbit = new THREE.LineLoop(geometry, material);
  orbit.rotation.z = tiltZ;
  return orbit;
}

function createCenterMemory(textureLoader) {
  const fallbackTexture = createPlaceholderTexture("Amor de mi vida");
  const group = new THREE.Group();

  const spriteMaterial = new THREE.SpriteMaterial({
    map: fallbackTexture,
    transparent: true,
    depthWrite: false
  });

  const sprite = new THREE.Sprite(spriteMaterial);
  sprite.scale.set(3.25, 3.25, 1);
  group.add(sprite);

  const halo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      color: "#ffc7dd",
      transparent: true,
      opacity: 0.26,
      depthWrite: false
    })
  );
  halo.scale.set(5.4, 5.4, 1);
  group.add(halo);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.8, 2.12, 96),
    new THREE.MeshBasicMaterial({
      color: "#fff7f2",
      transparent: true,
      opacity: 0.4,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  ring.rotation.x = Math.PI * 0.5;
  group.add(ring);

  group.position.set(0, 0.2, 0);
  group.userData = {
    memory: centerMemory,
    sprite,
    halo,
    ring,
    baseScale: sprite.scale.clone(),
    isCenter: true
  };
  sprite.userData = { parent: group, memory: centerMemory };

  const tryCenterImage = (index = 0) => {
    if (index >= centerMemory.imageCandidates.length) {
      spriteMaterial.map = fallbackTexture;
      spriteMaterial.needsUpdate = true;
      return;
    }

    textureLoader.load(
      centerMemory.imageCandidates[index],
      (texture) => {
        const image = texture.image;
        if (image) {
          spriteMaterial.map = createCircularTextureFromImage(image);
          spriteMaterial.needsUpdate = true;
          centerMemory.image = centerMemory.imageCandidates[index];
        }
      },
      undefined,
      () => {
        tryCenterImage(index + 1);
      }
    );
  };

  tryCenterImage();
  return group;
}

function createPlanet(memory, textureLoader) {
  const fallbackTexture = createPlaceholderTexture("Recuerdo guardado");
  const group = new THREE.Group();

  const spriteMaterial = new THREE.SpriteMaterial({
    map: fallbackTexture,
    transparent: true,
    depthWrite: false
  });

  const sprite = new THREE.Sprite(spriteMaterial);
  sprite.scale.set(memory.size * 1.72, memory.size * 1.72, 1);
  group.add(sprite);

  const halo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      color: "#ffc7dd",
      transparent: true,
      opacity: 0.16,
      depthWrite: false
    })
  );
  halo.scale.set(memory.size * 2.6, memory.size * 2.6, 1);
  group.add(halo);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(memory.size * 1.01, memory.size * 1.14, 64),
    new THREE.MeshBasicMaterial({
      color: "#fff7f2",
      transparent: true,
      opacity: 0.36,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  ring.rotation.x = Math.PI * 0.5;
  group.add(ring);

  group.userData = {
    memory,
    sprite,
    halo,
    ring,
    baseScale: sprite.scale.clone()
  };
  sprite.userData = { parent: group, memory };

  textureLoader.load(
    memory.image,
    (texture) => {
      const image = texture.image;
      if (image) {
        spriteMaterial.map = createCircularTextureFromImage(image);
        spriteMaterial.needsUpdate = true;
      }
    },
    undefined,
    () => {
      spriteMaterial.map = fallbackTexture;
      spriteMaterial.needsUpdate = true;
    }
  );

  return group;
}

function updateSceneSize() {
  if (!sceneState.renderer || !sceneState.camera || !sceneCanvas) {
    return;
  }

  const width = sceneCanvas.clientWidth;
  const height = sceneCanvas.clientHeight;

  state.viewportWidth = width;
  state.viewportHeight = height;
  sceneState.camera.aspect = width / Math.max(height, 1);
  sceneState.camera.updateProjectionMatrix();
  sceneState.renderer.setSize(width, height, false);
  sceneState.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
}

function updateTooltipPosition(worldPosition) {
  if (!tooltip || !sceneState.camera) {
    return;
  }

  const projected = worldPosition.clone().project(sceneState.camera);
  const x = (projected.x * 0.5 + 0.5) * state.viewportWidth;
  const y = (projected.y * -0.5 + 0.5) * state.viewportHeight;
  const clampedX = Math.min(state.viewportWidth - 16, Math.max(16, x + 18));
  const clampedY = Math.min(state.viewportHeight - 16, Math.max(16, y - 18));
  tooltip.style.transform = `translate3d(${clampedX}px, ${clampedY}px, 0)`;
}

function setHoveredPlanet(planet) {
  if (state.hoveredPlanet === planet) {
    return;
  }

  state.hoveredPlanet = planet;

  if (!planet) {
    tooltip?.classList.remove("is-visible");
    sceneCanvas.style.cursor = state.touchMode ? "default" : "grab";
    return;
  }

  tooltipTitle.textContent = planet.userData.memory.name;
  tooltipPhrase.textContent = planet.userData.memory.phrase;
  tooltip?.classList.add("is-visible");
  sceneCanvas.style.cursor = "pointer";
}

function updatePointer(event) {
  if (!sceneCanvas) {
    return;
  }

  const rect = sceneCanvas.getBoundingClientRect();
  const source = "touches" in event ? event.touches[0] : event;
  if (!source) {
    return;
  }

  state.mouseX = source.clientX;
  state.mouseY = source.clientY;
  sceneState.pointer.x = ((source.clientX - rect.left) / rect.width) * 2 - 1;
  sceneState.pointer.y = -((source.clientY - rect.top) / rect.height) * 2 + 1;
}

function screenPositionFromWorld(worldPosition) {
  const projected = worldPosition.clone().project(sceneState.camera);
  return {
    x: (projected.x * 0.5 + 0.5) * state.viewportWidth + sceneCanvas.getBoundingClientRect().left,
    y: (projected.y * -0.5 + 0.5) * state.viewportHeight + sceneCanvas.getBoundingClientRect().top
  };
}

function handleSceneClick() {
  if (!state.hoveredPlanet || state.clickLocked) {
    return;
  }

  const selectedPlanet = state.hoveredPlanet;
  state.clickLocked = true;
  sceneState.zoomFocus = selectedPlanet;
  createBurst(screenPositionFromWorld(selectedPlanet.position), 20, ["✨", "✦", "❤"]);

  window.clearTimeout(sceneState.zoomTimeout);
  sceneState.zoomTimeout = window.setTimeout(() => {
    openModal(selectedPlanet.userData.memory);
    sceneState.zoomFocus = null;
  }, 560);
}

function initThreeScene() {
  if (!sceneCanvas) {
    return;
  }

  const width = sceneCanvas.clientWidth;
  const height = sceneCanvas.clientHeight;

  sceneState.scene = new THREE.Scene();
  sceneState.scene.fog = new THREE.FogExp2("#050010", 0.02);

  sceneState.camera = new THREE.PerspectiveCamera(46, width / Math.max(height, 1), 0.1, 260);
  sceneState.camera.position.set(0, window.innerWidth < 768 ? 8.7 : 8.2, window.innerWidth < 768 ? 31 : 25);

  sceneState.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  sceneState.renderer.setSize(width, height, false);
  sceneState.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
  sceneState.renderer.outputColorSpace = THREE.SRGBColorSpace;
  sceneCanvas.appendChild(sceneState.renderer.domElement);

  sceneState.scene.add(new THREE.AmbientLight("#c8a2ff", 1.06));

  const keyLight = new THREE.DirectionalLight("#fff7f2", 0.82);
  keyLight.position.set(8, 10, 10);
  sceneState.scene.add(keyLight);

  sceneState.starsFar = createDeepStars(window.innerWidth < 768 ? 1300 : 2200, 180, 0.11);
  sceneState.starsNear = createDeepStars(window.innerWidth < 768 ? 620 : 1100, 110, 0.16);
  sceneState.scene.add(sceneState.starsFar);
  sceneState.scene.add(sceneState.starsNear);

  sceneState.galaxyGroup = new THREE.Group();
  sceneState.galaxyGroup.rotation.x = THREE.MathUtils.degToRad(57);
  sceneState.galaxyGroup.rotation.z = THREE.MathUtils.degToRad(7);

  sceneState.galaxyPoints = createGalaxyPoints(window.innerWidth < 768 ? 6200 : 11200);
  sceneState.galaxyGroup.add(sceneState.galaxyPoints);

  sceneState.orbitGroup = new THREE.Group();
  sceneState.orbitGroup.add(createOrbit(6.1, 0, 0.8, 0.18));
  sceneState.orbitGroup.add(createOrbit(9.1, 0, 0.81, -0.12));
  sceneState.orbitGroup.add(createOrbit(11.6, 0, 0.84, 0.08));
  sceneState.galaxyGroup.add(sceneState.orbitGroup);
  sceneState.scene.add(sceneState.galaxyGroup);

  sceneState.heartPoints = createHeartPoints(window.innerWidth < 768 ? 680 : 1020);
  sceneState.scene.add(sceneState.heartPoints);

  sceneState.coreGroup = createCoreGroup();
  sceneState.scene.add(sceneState.coreGroup);

  sceneState.scene.add(createNebulaSprite("#ff8fb9", new THREE.Vector3(-16, 3, -16), 24, 0.12));
  sceneState.scene.add(createNebulaSprite("#c8a2ff", new THREE.Vector3(17, 6, -18), 28, 0.12));
  sceneState.scene.add(createNebulaSprite("#4d6cff", new THREE.Vector3(0, -10, -24), 34, 0.07));

  const textureLoader = new THREE.TextureLoader();
  const centerPlanet = createCenterMemory(textureLoader);
  sceneState.planets.push(centerPlanet);
  sceneState.scene.add(centerPlanet);

  sceneState.planetGroup = new THREE.Group();
  memories.forEach((memory) => {
    const planet = createPlanet(memory, textureLoader);
    sceneState.planets.push(planet);
    sceneState.planetGroup.add(planet);
  });
  sceneState.scene.add(sceneState.planetGroup);

  sceneCanvas.addEventListener("pointermove", updatePointer);
  sceneCanvas.addEventListener("pointerleave", () => {
    sceneState.pointer.set(2, 2);
    setHoveredPlanet(null);
  });
  sceneCanvas.addEventListener("click", handleSceneClick);
  sceneCanvas.addEventListener("touchstart", updatePointer, { passive: true });
  sceneCanvas.addEventListener("touchmove", updatePointer, { passive: true });
  sceneCanvas.addEventListener("touchend", handleSceneClick);
  window.addEventListener("resize", updateSceneSize);

  animateScene();
}

function animateScene() {
  const elapsed = sceneState.clock.getElapsedTime();
  const isMobile = window.innerWidth < 768;

  sceneState.galaxyGroup.rotation.z += 0.00038;
  sceneState.galaxyPoints.rotation.y = Math.sin(elapsed * 0.12) * 0.06;
  sceneState.coreGroup.rotation.y += 0.01;
  sceneState.coreGroup.scale.setScalar(1 + Math.sin(elapsed * 1.6) * 0.03);
  sceneState.heartPoints.scale.setScalar(1 + Math.sin(elapsed * 1.45) * 0.04);

  const mouseOffsetX = ((state.mouseX / Math.max(window.innerWidth, 1)) - 0.5) * (isMobile ? 0.42 : 1.2);
  const mouseOffsetY = ((state.mouseY / Math.max(window.innerHeight, 1)) - 0.5) * (isMobile ? 0.3 : 0.8);
  const autoOrbit = elapsed * 0.08;

  const desiredX = Math.sin(autoOrbit) * (isMobile ? 1 : 1.8) + mouseOffsetX;
  const desiredY = (isMobile ? 8.7 : 8.2) + mouseOffsetY;
  const desiredZ = isMobile ? 31 : 25;
  if (sceneState.zoomFocus) {
    const focusPosition = sceneState.zoomFocus.position.clone();
    const zoomOffset = new THREE.Vector3(
      focusPosition.x * 0.14,
      focusPosition.y + (isMobile ? 1.5 : 1.2),
      focusPosition.z + (isMobile ? 6.8 : 5.4)
    );
    sceneState.camera.position.lerp(zoomOffset, 0.08);
    sceneState.cameraTarget.lerp(focusPosition, 0.12);
  } else {
    sceneState.camera.position.lerp(new THREE.Vector3(desiredX, desiredY, desiredZ), 0.03);
    sceneState.cameraTarget.lerp(new THREE.Vector3(0, 0.35, 0), 0.04);
  }
  sceneState.camera.lookAt(sceneState.cameraTarget);

  sceneState.planets.forEach((planet, index) => {
    if (planet.userData.isCenter) {
      planet.userData.ring.rotation.z = elapsed * 0.42;
      planet.userData.halo.material.opacity = 0.22 + Math.sin(elapsed * 1.2) * 0.05;
      return;
    }

    const memory = planet.userData.memory;
    const angle = memory.startAngle + elapsed * memory.speed;
    const wobble = Math.sin(elapsed * (0.8 + index * 0.06)) * 0.34;
    const x = Math.cos(angle) * memory.orbitRadius;
    const z = Math.sin(angle) * (memory.orbitRadius * 0.74) + memory.depth;
    const y = memory.vertical + wobble;

    planet.position.set(x, y, z);
    planet.userData.ring.rotation.z = elapsed * 0.3 + index;
  });

  sceneState.raycaster.setFromCamera(sceneState.pointer, sceneState.camera);
  const intersects = sceneState.raycaster.intersectObjects(
    sceneState.planets.map((planet) => planet.userData.sprite),
    false
  );

  const hovered = intersects.length > 0 ? intersects[0].object.userData.parent : null;
  setHoveredPlanet(hovered);

  sceneState.planets.forEach((planet) => {
    const hoveredPlanet = planet === state.hoveredPlanet;
    const scaleFactor = hoveredPlanet ? (planet.userData.isCenter ? 1.08 : 1.12) : (planet.userData.isCenter ? 1.02 : 1);
    planet.userData.sprite.scale.lerp(
      planet.userData.baseScale.clone().multiplyScalar(scaleFactor),
      0.12
    );
    if (!planet.userData.isCenter) {
      planet.userData.halo.material.opacity = hoveredPlanet ? 0.32 : 0.16;
    }
    planet.userData.ring.material.opacity = hoveredPlanet ? 0.56 : (planet.userData.isCenter ? 0.42 : 0.34);
  });

  if (state.hoveredPlanet) {
    updateTooltipPosition(state.hoveredPlanet.position);
  }

  sceneState.renderer.render(sceneState.scene, sceneState.camera);
  window.requestAnimationFrame(animateScene);
}

initLoadingScreen();
initCounter();
initHeroButton();
initFinalButtons();
initAmbientHearts();
initPointerEffects();
initImageFallbacks();
initModalImageFallback();
initModal();
initRevealOnScroll();
initThreeScene();
