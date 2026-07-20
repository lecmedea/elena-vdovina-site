const projects = [
  { id: "aerobus", index: "01", title: "ЖК «Аэробус»", year: "2019", area: "150 м²", type: "Квартира", style: "Ар-деко", image: "./public/images/project-aerobus-clean.png", alt: "Спальня в ЖК Аэробус — реализованный интерьер Елены Вдовиной", summary: "Четыре жилые комнаты при трёх окнах — задача, которую решила точная работа с планировкой, светом и приватностью.", result: "Рациональное зонирование и семейный уют без компромисса в выразительности." },
  { id: "poklonnaya", index: "02", title: "ЖК «Поклонная 9»", year: "2024", area: "52 м²", type: "Апартаменты", style: "Современная роскошь + ар-деко", image: "./public/images/canva-page-8.png", alt: "Кухня-гостиная в ЖК Поклонная 9 — реализованный интерьер Елены Вдовиной", summary: "Хоумстейджинг и реализация под ключ с премиальными материалами и вниманием к инвестиционной ценности объекта.", result: "Цельный, спокойный интерьер, который работает и на ощущение дома, и на стоимость недвижимости." },
  { id: "savelovsky", index: "03", title: "ЖК «Савёловский Сити»", year: "2021", area: "38 м²", type: "Апартаменты", style: "Современная классика + сканди", image: "./public/images/project-savelovsky-clean.png", alt: "Светлая спальня в ЖК Савёловский Сити — реализованный интерьер Елены Вдовиной", summary: "Небольшая площадь стала полноценным домом для молодой пары: спальня, гардероб, рабочая зона и воздух.", result: "Высокая функциональность с мягкой эмоциональной интонацией." },
  { id: "liner", index: "04", title: "МФК «Лайнер»", year: "2022", area: "33 м²", type: "Апартаменты", style: "Современный минимализм", image: "./public/images/project-liner-clean.png", alt: "Интерьер апартаментов в МФК Лайнер — реализованный проект Елены Вдовиной", summary: "Интерьер для аренды, где рациональность не выглядит утилитарно, а каждая деталь поддерживает сценарий гостя.", result: "Каждый пятый гость возвращается — пространство стало конкурентным преимуществом объекта." },
];

const lightingModes = [
  { name: "Оригинал", image: "./public/images/poklonnaya-9/lighting/01-original.png" },
  { name: "Приглушённый тёплый", image: "./public/images/poklonnaya-9/lighting/02-dim-warm.png" },
  { name: "Приглушённый холодный", image: "./public/images/poklonnaya-9/lighting/03-dim-cool.png" },
  { name: "Сине-красный", image: "./public/images/poklonnaya-9/lighting/04-blue-red.png" },
  { name: "Фиолетово-красный", image: "./public/images/poklonnaya-9/lighting/05-violet-red.png" },
  { name: "Янтарный вечер", image: "./public/images/poklonnaya-9/lighting/06-amber-evening.png" },
  { name: "Бирюзово-золотой", image: "./public/images/poklonnaya-9/lighting/07-teal-gold.png" },
  { name: "Серебристый лунный", image: "./public/images/poklonnaya-9/lighting/08-moonlight.png" },
];

const root = document.documentElement;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const menuButton = document.querySelector("#menu-button");
const nav = document.querySelector("#main-nav");
const projectImage = document.querySelector("#project-image");
const projectImageWrap = document.querySelector("#project-image-wrap");
const projectPanel = document.querySelector("#project-panel");
const projectTabs = [...document.querySelectorAll(".project-tabs [data-project]")];
const lightingWidget = document.querySelector("#lighting-widget");
const lightingToggle = document.querySelector("#lighting-toggle");
const lightingLabel = document.querySelector("#lighting-label");
const lightingCounter = document.querySelector("#lighting-counter");
const lightingClickSound = document.querySelector("#lighting-click-sound");
let activeIndex = 1;
let activeLightingIndex = 0;
let toggleIsUp = false;

function updateScroll() {
  const max = document.body.scrollHeight - innerHeight;
  root.style.setProperty("--scroll", max > 0 ? String(scrollY / max) : "0");
}

function updatePointer(event) {
  if (reduceMotion.matches) return;
  root.style.setProperty("--pointer-x", String(event.clientX / innerWidth - 0.5));
  root.style.setProperty("--pointer-y", String(event.clientY / innerHeight - 0.5));
}

function closeMenu() {
  nav.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "Меню";
}

menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "Закрыть" : "Меню";
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    closeMenu();
    menuButton.focus();
  }
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll("[data-reveal]").forEach((node) => revealObserver.observe(node));

function updateLightingInterface(modeIndex, animateSwitch = false) {
  const mode = lightingModes[modeIndex];
  lightingLabel.textContent = mode.name;
  lightingCounter.textContent = `${String(modeIndex + 1).padStart(2, "0")} / ${String(lightingModes.length).padStart(2, "0")}`;
  lightingToggle.setAttribute("aria-label", `Переключить освещение. Сейчас: ${mode.name}`);
  lightingToggle.classList.toggle("is-up", toggleIsUp);
  if (animateSwitch) {
    lightingToggle.classList.remove("is-kicking");
    void lightingToggle.offsetWidth;
    lightingToggle.classList.add("is-kicking");
  }
}

function playLightingClick() {
  lightingClickSound.currentTime = 0;
  lightingClickSound.volume = 0.72;
  const playback = lightingClickSound.play();
  if (playback) playback.catch(() => {});
}

function setLightingMode(index, playSound = true) {
  if (projects[activeIndex].id !== "poklonnaya") return;
  activeLightingIndex = (index + lightingModes.length) % lightingModes.length;
  const mode = lightingModes[activeLightingIndex];
  toggleIsUp = !toggleIsUp;
  updateLightingInterface(activeLightingIndex, true);
  if (playSound) playLightingClick();

  const preloader = new Image();
  let applied = false;
  const applyMode = () => {
    if (applied) return;
    applied = true;
    projectImage.src = mode.image;
    projectImage.alt = `${projects[activeIndex].alt}. Освещение: ${mode.name}.`;
    projectImageWrap.classList.remove("is-lighting-changing");
    void projectImageWrap.offsetWidth;
    projectImageWrap.classList.add("is-lighting-changing");
  };
  preloader.addEventListener("load", applyMode, { once: true });
  preloader.src = mode.image;
  if (preloader.complete) applyMode();
}

lightingToggle.addEventListener("click", () => setLightingMode(activeLightingIndex + 1));

function showProject(index) {
  activeIndex = (index + projects.length) % projects.length;
  const project = projects[activeIndex];
  const imageWrap = projectImageWrap;
  imageWrap.classList.remove("is-changing");
  void imageWrap.offsetWidth;
  imageWrap.classList.add("is-changing");
  const image = projectImage;
  const supportsLighting = project.id === "poklonnaya";
  lightingWidget.hidden = !supportsLighting;
  activeLightingIndex = 0;
  toggleIsUp = false;
  if (supportsLighting) {
    image.src = lightingModes[0].image;
    image.alt = `${project.alt}. Освещение: ${lightingModes[0].name}.`;
    updateLightingInterface(0);
  } else {
    image.src = project.image;
    image.alt = project.alt;
  }
  document.querySelector("#project-counter").textContent = `${project.index} / 04`;
  document.querySelector("#project-kicker").textContent = `${project.year} · ${project.area}`;
  document.querySelector("#project-title").textContent = project.title;
  document.querySelector("#project-type").textContent = project.type;
  document.querySelector("#project-style").textContent = project.style;
  document.querySelector("#project-summary").textContent = project.summary;
  document.querySelector("#project-result").textContent = project.result;
  projectTabs.forEach((button) => {
    const isActive = button.dataset.project === project.id;
    button.setAttribute("aria-selected", String(isActive));
    button.tabIndex = isActive ? 0 : -1;
    if (isActive) projectPanel.setAttribute("aria-labelledby", button.id);
  });
}

document.querySelector("#project-prev").addEventListener("click", () => showProject(activeIndex - 1));
document.querySelector("#project-next").addEventListener("click", () => showProject(activeIndex + 1));
document.querySelectorAll("[data-project]").forEach((button) => button.addEventListener("click", () => showProject(projects.findIndex((item) => item.id === button.dataset.project))));
projectTabs.forEach((tab, tabIndex) => {
  tab.addEventListener("keydown", (event) => {
    const keyOffsets = { ArrowLeft: -1, ArrowRight: 1 };
    let nextIndex = tabIndex;
    if (event.key in keyOffsets) nextIndex = (tabIndex + keyOffsets[event.key] + projectTabs.length) % projectTabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = projectTabs.length - 1;
    else return;
    event.preventDefault();
    projectTabs[nextIndex].focus();
    showProject(projects.findIndex((item) => item.id === projectTabs[nextIndex].dataset.project));
  });
});

function startRibbonMotion() {
  const canvas = document.querySelector("#motion-canvas");
  const context = canvas.getContext("2d", { alpha: true });
  const source = new Image();
  source.src = "./public/images/black-silk-ribbon.png";
  let frame = 0;
  let pointerX = 0;
  let pointerY = 0;

  const resize = () => {
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(innerWidth * ratio);
    canvas.height = Math.round(innerHeight * ratio);
    canvas.style.width = `${innerWidth}px`;
    canvas.style.height = `${innerHeight}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  };

  const track = (event) => {
    pointerX = event.clientX / innerWidth - 0.5;
    pointerY = event.clientY / innerHeight - 0.5;
  };

  const draw = (time) => {
    const width = innerWidth;
    const height = innerHeight;
    context.clearRect(0, 0, width, height);
    const imageRatio = source.width / source.height;
    const viewRatio = width / height;
    const sourceWidth = viewRatio > imageRatio ? source.width : source.height * viewRatio;
    const sourceHeight = viewRatio > imageRatio ? source.width / viewRatio : source.height;
    const sourceX = (source.width - sourceWidth) / 2;
    const sourceY = (source.height - sourceHeight) / 2;
    const slices = 34;
    const sliceHeight = height / slices + 1;
    const phase = time * 0.00018;
    for (let slice = 0; slice < slices; slice += 1) {
      const progress = slice / slices;
      const wave = Math.sin(progress * 7.2 + phase * 8) * 8 + Math.sin(progress * 15 - phase * 5) * 3;
      const drift = pointerX * 18 * (progress - 0.5) + Math.sin(phase + progress * 3) * 5;
      const sy = sourceY + sourceHeight * progress;
      const sh = sourceHeight / slices + 2;
      context.drawImage(source, sourceX, sy, sourceWidth, sh, -16 + wave + drift, slice * sliceHeight + pointerY * 8, width + 32, sliceHeight + 2);
    }
    if (!reduceMotion.matches) frame = requestAnimationFrame(draw);
  };

  source.addEventListener("load", () => {
    resize();
    if (reduceMotion.matches) draw(0);
    else frame = requestAnimationFrame(draw);
  }, { once: true });
  addEventListener("resize", resize, { passive: true });
  addEventListener("pointermove", track, { passive: true });
  reduceMotion.addEventListener("change", () => {
    cancelAnimationFrame(frame);
    if (reduceMotion.matches) draw(0);
    else frame = requestAnimationFrame(draw);
  });
}

updateLightingInterface(0);
updateScroll();
addEventListener("scroll", updateScroll, { passive: true });
addEventListener("pointermove", updatePointer, { passive: true });
startRibbonMotion();
