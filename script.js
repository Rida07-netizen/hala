const introGate = document.querySelector("[data-intro-gate]");
const birthdaySplash = document.querySelector("[data-birthday-splash]");
const splashNextButton = document.querySelector("[data-splash-next]");
const readyScreen = document.querySelector("[data-ready-screen]");
const readyYesButton = document.querySelector("[data-ready-yes]");
const readyNoButton = document.querySelector("[data-ready-no]");
const dareScreen = document.querySelector("[data-dare-screen]");
const dareTryButton = document.querySelector("[data-dare-try]");
const mainSite = document.querySelector("[data-main-site]");
const gateInput = document.querySelector("[data-gate-input]");
const gateError = document.querySelector("[data-gate-error]");
const keypadKeys = document.querySelectorAll(".keypad-key");
const passcodeDots = document.querySelectorAll("[data-passcode-dot]");
const passcodeVisible = document.querySelector("[data-passcode-visible]");
const revealItems = document.querySelectorAll(".reveal");
const letter = document.querySelector(".reveal-letter");
const letterToggle = document.querySelector(".letter-toggle");
const surpriseToggle = document.querySelector(".music-toggle");
const celebrateButton = document.querySelector(".celebrate-button");
const affirmationButton = document.querySelector(".affirmation-button");
const affirmationText = document.querySelector("[data-affirmation-text]");
const wishButton = document.querySelector(".wish-button");
const wishSky = document.querySelector(".wish-sky");
const wishCounter = document.querySelector("[data-wish-counter]");
const jokeButton = document.querySelector(".joke-button");
const jokeText = document.querySelector("[data-joke-text]");
const giftOpenButton = document.querySelector("[data-gift-open]");
const giftScreen = document.querySelector("[data-gift-screen]");
const giftBoxes = document.querySelectorAll("[data-gift-box]");
const giftMessage = document.querySelector("[data-gift-message]");
const giftBackButton = document.querySelector("[data-gift-back]");
const giftCloseButton = document.querySelector("[data-gift-close]");
const candleScreen = document.querySelector("[data-candle-screen]");
const cakeLitImage = document.querySelector("#cake-lit");
const cakeBlownImage = document.querySelector("#cake-blown");
const candleActionButton = document.querySelector("[data-candle-action]");
const noteScreen = document.querySelector("[data-note-screen]");
const photoPicks = document.querySelectorAll("[data-photo-pick]");
const photoScreen = document.querySelector("[data-photo-screen]");
const halaPhotoPreview = document.querySelector("[data-hala-photo-preview]");
const photoPlaceholder = document.querySelector("[data-photo-placeholder]");
const noteCloseButton = document.querySelector("[data-note-close]");
const photoCloseButton = document.querySelector("[data-photo-close]");
const heartScreen = document.querySelector("[data-heart-screen]");
const heartPicks = document.querySelectorAll("[data-heart-pick]");
const heartMessage = document.querySelector("[data-heart-message]");
const heartCloseButton = document.querySelector("[data-heart-close]");
const secretTrigger = document.querySelector(".secret-trigger");

const affirmations = [
  "Hala has the kind of heart that makes people feel safe.",
  "She turns ordinary moments into the ones you remember forever.",
  "Her kindness feels effortless, but its impact is huge.",
  "She deserves a year full of laughter, softness, and bold dreams.",
  "The people around Hala are lucky because her love feels genuine.",
  "She carries both sweetness and strength in such a beautiful way.",
];

const jokes = [
  "Breaking news: Hala has once again won the award for being suspiciously iconic.",
  "Scientists confirmed the room gets 87 percent prettier when Hala walks in.",
  "Emergency alert: the cake is nervous because it knows Hala will outshine it.",
  "Important update: being this lovable should honestly require a license.",
  "Public service announcement: please remain calm, the birthday queen has arrived.",
  "Official report: Hala is funny, gorgeous, and somehow still humble about it.",
];

const gifts = [
  "Gift one: a reminder that you are deeply loved and ridiculously special.",
  "Gift two: unlimited hugs, soft days, and the kind of joy that follows you everywhere.",
  "Gift three: one tiny truth, you are the best gift in every room you walk into.",
];

const halaPhotos = [
  "hala-1.jpeg",
  "hala-2.jpg",
  "hala-3.jpg",
];

const heartMessages = [
  "Heart one says: you are adored more than you probably realize.",
  "Heart two says: your laugh deserves its own national holiday.",
  "Heart three says: you are the softest chaos and the prettiest joy.",
];

let affirmationIndex = 0;
let wishTotal = 0;
let jokeIndex = 0;
let tapCount = 0;
let audioStarted = false;
let audioContext;
let musicInterval;
let customAudio;
let useCustomAudio = false;
let readyYesRunsAway = true;
let customAudioAvailable = true;
const introPasscode = "2529";

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.2,
  }
);

revealItems.forEach((item) => observer.observe(item));

const updatePasscodeDots = () => {
  passcodeDots.forEach((dot, index) => {
    dot.classList.toggle("filled", index < gateInput.value.length);
  });
  passcodeVisible.textContent = gateInput.value
    ? gateInput.value.padEnd(4, "_").split("").join(" ")
    : "_ _ _ _";
};

const unlockIntroGate = () => {
  document.body.classList.remove("locked");
  document.body.classList.add("splash-active");
  document.body.classList.remove("ready-active");
  document.body.classList.remove("dare-active");
  introGate.classList.add("hidden");
  birthdaySplash.hidden = false;
  readyScreen.hidden = true;
  dareScreen.hidden = true;
  window.setTimeout(() => {
    introGate.hidden = true;
  }, 420);
};

const openMainSite = () => {
  document.body.classList.remove("ready-active");
  document.body.classList.remove("splash-active");
  document.body.classList.remove("dare-active");
  document.body.classList.remove("gift-active");
  document.body.classList.remove("note-active");
  document.body.classList.remove("heart-active");
  document.body.classList.remove("photo-active");
  readyScreen.hidden = true;
  birthdaySplash.hidden = true;
  dareScreen.hidden = true;
  giftScreen.hidden = true;
  noteScreen.hidden = true;
  photoScreen.hidden = true;
  heartScreen.hidden = true;
  mainSite.removeAttribute("aria-hidden");
};

const openReadyScreen = () => {
  document.body.classList.remove("splash-active");
  document.body.classList.remove("dare-active");
  document.body.classList.add("ready-active");
  birthdaySplash.hidden = true;
  readyScreen.hidden = false;
  dareScreen.hidden = true;
  resetYesButtonPosition();
  if (readyYesRunsAway) {
    readyYesButton.classList.add("runaway");
  }
};

const openDareScreen = () => {
  document.body.classList.remove("ready-active");
  document.body.classList.add("dare-active");
  readyScreen.hidden = true;
  dareScreen.hidden = false;
};

const resetYesButtonPosition = () => {
  readyYesButton.classList.remove("runaway");
  readyYesButton.style.left = "";
  readyYesButton.style.top = "";
  readyYesButton.style.transform = "";
};

const openGiftScreen = () => {
  document.body.classList.add("gift-active");
  giftScreen.hidden = false;
  giftMessage.hidden = true;
  giftCloseButton.hidden = true;
};

const closeGiftScreen = () => {
  document.body.classList.remove("gift-active");
  giftScreen.hidden = true;
};

const openCandleScreen = () => {
  document.body.classList.add("candle-active");
  candleScreen.hidden = false;
  cakeLitImage.hidden = false;
  cakeBlownImage.hidden = true;
  candleActionButton.textContent = "BLOW";
};

const closeCandleScreen = () => {
  document.body.classList.remove("candle-active");
  candleScreen.hidden = true;
};

const openNoteScreen = () => {
  document.body.classList.add("note-active");
  noteScreen.hidden = false;
};

const openPhotoScreen = (src) => {
  document.body.classList.add("photo-active");
  photoScreen.hidden = false;
  if (src) {
    halaPhotoPreview.src = src;
    halaPhotoPreview.hidden = false;
    photoPlaceholder.hidden = true;
  } else {
    halaPhotoPreview.hidden = true;
    halaPhotoPreview.removeAttribute("src");
    photoPlaceholder.hidden = false;
  }
};

const closePhotoScreen = () => {
  document.body.classList.remove("photo-active");
  photoScreen.hidden = true;
  halaPhotoPreview.hidden = true;
  halaPhotoPreview.removeAttribute("src");
  photoPlaceholder.hidden = false;
};

const closeNoteScreen = () => {
  document.body.classList.remove("note-active");
  noteScreen.hidden = true;
};

const openHeartScreen = () => {
  document.body.classList.add("heart-active");
  heartScreen.hidden = false;
  heartMessage.hidden = true;
  heartCloseButton.hidden = true;
};

const closeHeartScreen = () => {
  document.body.classList.remove("heart-active");
  heartScreen.hidden = true;
};

const validateGateCode = () => {
  if (gateInput.value === introPasscode) {
    gateError.hidden = true;
    unlockIntroGate();
    return;
  }

  gateError.hidden = false;
  gateInput.value = "";
  updatePasscodeDots();
};

keypadKeys.forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.dataset.key;

    if (key === "clear") {
      gateInput.value = "";
      gateError.hidden = true;
      updatePasscodeDots();
      return;
    }

    if (key === "enter") {
      validateGateCode();
      return;
    }

    if (gateInput.value.length < 4) {
      gateInput.value += key;
      gateError.hidden = true;
      updatePasscodeDots();
    }

  });
});

window.addEventListener("keydown", (event) => {
  if (!document.body.classList.contains("locked")) {
    return;
  }

  if (/^\d$/.test(event.key)) {
    if (gateInput.value.length < 4) {
      gateInput.value += event.key;
      gateError.hidden = true;
      updatePasscodeDots();
    }

  }

  if (event.key === "Backspace") {
    gateInput.value = gateInput.value.slice(0, -1);
    gateError.hidden = true;
    updatePasscodeDots();
  }

  if (event.key === "Enter") {
    validateGateCode();
  }
});

splashNextButton.addEventListener("click", openReadyScreen);
readyYesButton.addEventListener("click", (event) => {
  if (readyYesRunsAway) {
    event.preventDefault();
    moveYesButton();
    return;
  }

  openMainSite();
});
readyNoButton.addEventListener("click", openDareScreen);
dareTryButton.addEventListener("click", () => {
  readyYesRunsAway = false;
  resetYesButtonPosition();
  openReadyScreen();
});
giftOpenButton.addEventListener("click", openGiftScreen);
giftBackButton.addEventListener("click", closeGiftScreen);
giftCloseButton.addEventListener("click", closeGiftScreen);
giftBoxes.forEach((box) => {
  box.addEventListener("click", () => {
    const index = Number(box.dataset.giftBox);
    if (index === 0) {
      openCandleScreen();
      return;
    }
    if (index === 1) {
      openNoteScreen();
      launchConfetti();
      return;
    }
    openHeartScreen();
    launchConfetti();
  });
});

candleActionButton.addEventListener("click", () => {
  if (!cakeLitImage.hidden) {
    cakeLitImage.hidden = true;
    cakeBlownImage.hidden = false;
    candleActionButton.textContent = "Back";
    launchConfetti();
    return;
  }

  closeCandleScreen();
});

noteCloseButton.addEventListener("click", closeNoteScreen);
photoCloseButton.addEventListener("click", closePhotoScreen);

photoPicks.forEach((pick) => {
  pick.addEventListener("click", () => {
    const index = Number(pick.dataset.photoPick);
    openPhotoScreen(halaPhotos[index]);
    launchConfetti();
  });
});

heartPicks.forEach((heart) => {
  heart.addEventListener("click", () => {
    const index = Number(heart.dataset.heartPick);
    heartMessage.hidden = false;
    heartCloseButton.hidden = false;
    heartMessage.textContent = heartMessages[index];
    launchConfetti();
  });
});

heartCloseButton.addEventListener("click", closeHeartScreen);

letterToggle.addEventListener("click", () => {
  const isExpanded = letterToggle.getAttribute("aria-expanded") === "true";
  letterToggle.setAttribute("aria-expanded", String(!isExpanded));
  letter.hidden = isExpanded;
  letter.classList.toggle("visible", !isExpanded);
  letterToggle.textContent = isExpanded
    ? "Reveal the birthday letter"
    : "Hide the birthday letter";
});

const moveYesButton = () => {
  if (!readyYesRunsAway || !document.body.classList.contains("ready-active")) {
    return;
  }

  readyYesButton.classList.add("runaway");

  const buttonRect = readyYesButton.getBoundingClientRect();
  const margin = 24;
  const maxLeft = Math.max(margin, window.innerWidth - buttonRect.width - margin);
  const maxTop = Math.max(margin, window.innerHeight - buttonRect.height - margin);
  const nextLeft = margin + Math.random() * (maxLeft - margin);
  const nextTop = margin + Math.random() * (maxTop - margin);

  readyYesButton.style.left = `${nextLeft}px`;
  readyYesButton.style.top = `${nextTop}px`;
  readyYesButton.style.transform = "translateY(0)";
};

const maybeMoveYesButtonOnTouch = (event) => {
  if (!readyYesRunsAway || !document.body.classList.contains("ready-active")) {
    return;
  }

  if (event.target === readyNoButton) {
    return;
  }

  const touch = event.touches[0];

  if (!touch) {
    return;
  }

  const rect = readyYesButton.getBoundingClientRect();
  const padding = 70;
  const isNearButton =
    touch.clientX >= rect.left - padding &&
    touch.clientX <= rect.right + padding &&
    touch.clientY >= rect.top - padding &&
    touch.clientY <= rect.bottom + padding;

  if (isNearButton) {
    moveYesButton();
  }
};

readyYesButton.addEventListener("mouseenter", moveYesButton);
readyYesButton.addEventListener("pointerenter", moveYesButton);
readyYesButton.addEventListener("pointerdown", moveYesButton);
readyYesButton.addEventListener("touchstart", moveYesButton, { passive: true });
readyScreen.addEventListener("touchstart", maybeMoveYesButtonOnTouch, { passive: true });

surpriseToggle.addEventListener("click", async () => {
  if (!audioStarted) {
    document.body.classList.add("music-on");
    surpriseToggle.setAttribute("aria-pressed", "true");
    surpriseToggle.textContent = "Pause the birthday music";
    await startBirthdayMusic();
    return;
  }

  document.body.classList.remove("music-on");
  surpriseToggle.setAttribute("aria-pressed", "false");
  surpriseToggle.textContent = "Start the birthday music";
  await stopBirthdayMusic();
});

if (affirmationButton && affirmationText) {
  affirmationButton.addEventListener("click", () => {
    affirmationIndex = (affirmationIndex + 1) % affirmations.length;
    affirmationText.textContent = affirmations[affirmationIndex];
  });
}

const addWishStar = () => {
  const star = document.createElement("span");
  star.className = "wish-star";
  star.style.left = `${8 + Math.random() * 84}%`;
  star.style.top = `${10 + Math.random() * 72}%`;
  wishSky.appendChild(star);

  wishTotal += 1;
  wishCounter.textContent = `${wishTotal} ${wishTotal === 1 ? "wish" : "wishes"} sent`;

  if (wishSky.children.length > 24) {
    wishSky.removeChild(wishSky.firstElementChild);
  }
};

if (wishButton && wishSky && wishCounter) {
  wishButton.addEventListener("click", addWishStar);
}

const confettiColors = ["#db7f52", "#efc66e", "#e7aa9b", "#f6b26b", "#fff1b8"];

const launchConfetti = () => {
  for (let index = 0; index < 42; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = confettiColors[index % confettiColors.length];
    piece.style.setProperty("--drift", `${-120 + Math.random() * 240}px`);
    piece.style.animationDelay = `${Math.random() * 180}ms`;
    piece.style.width = `${10 + Math.random() * 10}px`;
    piece.style.height = `${14 + Math.random() * 16}px`;
    piece.style.borderRadius = Math.random() > 0.5 ? "999px" : "4px";
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    document.body.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
};

celebrateButton.addEventListener("click", launchConfetti);

jokeButton.addEventListener("click", () => {
  jokeIndex = (jokeIndex + 1) % jokes.length;
  jokeText.textContent = jokes[jokeIndex];
  launchConfetti();
});

secretTrigger.addEventListener("click", () => {
  tapCount += 1;
  if (tapCount === 3) {
    openGiftScreen();
    giftMessage.hidden = false;
    giftCloseButton.hidden = false;
    giftMessage.textContent =
      "Bonus surprise: if this page had a crown, it would still belong to you.";
    launchConfetti();
    tapCount = 0;
  }
});

const playTone = (frequency, start, duration) => {
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = "triangle";
  oscillator.frequency.setValueAtTime(frequency, start);

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(0.08, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start(start);
  oscillator.stop(start + duration);
};

const playBirthdayPhrase = () => {
  const start = audioContext.currentTime;
  const notes = [392, 392, 440, 392, 523.25, 493.88];
  notes.forEach((note, index) => {
    playTone(note, start + index * 0.28, 0.22);
  });
};

const startBirthdayMusic = async () => {
  if (!customAudio && customAudioAvailable) {
    customAudio = new Audio("birthday-music.mp3");
    customAudio.loop = true;
    customAudio.preload = "auto";
    customAudio.addEventListener("error", () => {
      customAudioAvailable = false;
      useCustomAudio = false;
    });
  }

  if (customAudioAvailable && customAudio) {
    try {
      await customAudio.play();
      useCustomAudio = true;
      audioStarted = true;
      return;
    } catch {
      useCustomAudio = false;
      customAudioAvailable = false;
    }
  }

  if (!audioContext) {
    audioContext = new window.AudioContext();
  }

  if (audioContext.state === "suspended") {
    await audioContext.resume();
  }

  if (!audioStarted) {
    playBirthdayPhrase();
    musicInterval = window.setInterval(playBirthdayPhrase, 2800);
  }

  audioStarted = true;
};

const stopBirthdayMusic = async () => {
  if (useCustomAudio && customAudio) {
    customAudio.pause();
    audioStarted = false;
    return;
  }

  if (!audioContext) {
    return;
  }

  if (musicInterval) {
    window.clearInterval(musicInterval);
    musicInterval = null;
  }

  audioStarted = false;

  if (audioContext.state === "running") {
    await audioContext.suspend();
  }
};

updatePasscodeDots();
