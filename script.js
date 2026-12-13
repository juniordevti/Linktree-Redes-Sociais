/**
 * Orquestra o fundo parallax de estrelas, as animações de entrada
 * e os micro-feedbacks de interação da página.
 * Depende das classes CSS: .show, .clicked e .pressed.
 */

const CONFIG = Object.freeze({
  selectors: {
    container: ".container",
    profileImage: ".profile-image",
    username: ".username",
    bio: ".bio",
    buttons: ".link-button",
    year: "#year",
  },
  classes: {
    show: "show",
    clicked: "clicked",
    pressed: "pressed",
  },
  delays: {
    container: 100,
    username: 300,
    profileImage: 400,
    bio: 500,
    buttonsStart: 700,
    buttonsStagger: 120,
  },
  feedback: {
    imageClickMs: 400,
    buttonPressMs: 150,
  },
  stars: {
    // a altura precisa bater com o translateY/top do CSS (2000px)
    fieldHeight: 2000,
    minFieldWidth: 2000,
    layers: [
      { selector: "#stars", count: 700 },
      { selector: "#stars2", count: 200 },
      { selector: "#stars3", count: 100 },
    ],
  },
});

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Adiciona uma classe após um delay. Com reduced motion, aplica imediatamente.
 */
const revealWithDelay = (element, delay, className = CONFIG.classes.show) => {
  if (!element) return;

  if (prefersReducedMotion()) {
    element.classList.add(className);
    return;
  }

  window.setTimeout(() => element.classList.add(className), delay);
};

/**
 * Aplica uma classe temporária (feedback visual) e a remove após a duração.
 * Evita empilhar timers caso o usuário clique repetidamente.
 */
const createTransientClass = (element, className, duration) => {
  let timerId = null;

  return () => {
    window.clearTimeout(timerId);
    element.classList.add(className);

    timerId = window.setTimeout(() => {
      element.classList.remove(className);
      timerId = null;
    }, duration);
  };
};

/**
 * Gera a lista de box-shadows (uma por estrela) em posições aleatórias.
 * Substitui a função multiple-box-shadow() do Sass original.
 */
const buildBoxShadow = (count, width, height) =>
  Array.from({ length: count }, () => {
    const x = Math.floor(Math.random() * width);
    const y = Math.floor(Math.random() * height);
    return `${x}px ${y}px #fff`;
  }).join(", ");

const initStars = () => {
  const { layers, fieldHeight, minFieldWidth } = CONFIG.stars;
  const width = Math.max(window.innerWidth, minFieldWidth);

  layers.forEach(({ selector, count }) => {
    const layer = document.querySelector(selector);
    if (!layer) return;

    layer.style.setProperty(
      "--shadows",
      buildBoxShadow(count, width, fieldHeight),
    );
  });
};

const initEntranceAnimations = ({
  container,
  username,
  profileImage,
  bio,
  buttons,
}) => {
  const { delays } = CONFIG;

  revealWithDelay(container, delays.container);
  revealWithDelay(username, delays.username);
  revealWithDelay(profileImage, delays.profileImage);
  revealWithDelay(bio, delays.bio);

  buttons.forEach((button, index) => {
    revealWithDelay(
      button,
      delays.buttonsStart + index * delays.buttonsStagger,
    );
  });
};

const initInteractions = ({ profileImage, buttons }) => {
  const { classes, feedback } = CONFIG;

  if (profileImage) {
    const pulse = createTransientClass(
      profileImage,
      classes.clicked,
      feedback.imageClickMs,
    );
    profileImage.addEventListener("click", pulse);
  }

  buttons.forEach((button) => {
    const press = createTransientClass(
      button,
      classes.pressed,
      feedback.buttonPressMs,
    );
    button.addEventListener("click", press);
  });
};

const initFooterYear = ({ year }) => {
  if (year) year.textContent = new Date().getFullYear();
};

const queryElements = () => {
  const { selectors } = CONFIG;

  return {
    container: document.querySelector(selectors.container),
    profileImage: document.querySelector(selectors.profileImage),
    username: document.querySelector(selectors.username),
    bio: document.querySelector(selectors.bio),
    buttons: Array.from(document.querySelectorAll(selectors.buttons)),
    year: document.querySelector(selectors.year),
  };
};

const init = () => {
  const elements = queryElements();

  initStars();
  initFooterYear(elements);
  initEntranceAnimations(elements);
  initInteractions(elements);
};

document.addEventListener("DOMContentLoaded", init);
