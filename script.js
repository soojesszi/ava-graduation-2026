const EVENT_DATE = new Date("2026-07-11T17:00:00-05:00");

function updateCountdown() {
  const now = new Date();
  let diff = EVENT_DATE - now;

  if (diff <= 0) {
    const countdownLabel = document.querySelector(".countdown-band p");
    if (countdownLabel) countdownLabel.textContent = "The celebration has begun";
    diff = 0;
  }

  const secondsTotal = Math.floor(diff / 1000);
  const days = Math.floor(secondsTotal / 86400);
  const hours = Math.floor((secondsTotal % 86400) / 3600);
  const minutes = Math.floor((secondsTotal % 3600) / 60);
  const seconds = secondsTotal % 60;

  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");

  if (daysEl) daysEl.textContent = String(days).padStart(3, "0");
  if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
  if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, "0");
  if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, "0");
}

setInterval(updateCountdown, 1000);
updateCountdown();

const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");

navToggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

function getScriptUrl() {
  return window.AVA_SITE_CONFIG?.googleScriptUrl?.trim() || "";
}

async function submitToGoogleSheet(type, form) {
  const scriptUrl = getScriptUrl();
  const formData = new FormData(form);
  formData.append("type", type);
  formData.append("timestamp", new Date().toISOString());

  if (!scriptUrl) {
    console.warn("Google Apps Script URL is not set yet.");
    return { ok: true, localOnly: true };
  }

  await fetch(scriptUrl, {
    method: "POST",
    mode: "no-cors",
    body: formData
  });

  return { ok: true };
}

function burstConfetti() {
  const colors = ["#c8a24d", "#e2c979", "#f5cdd1", "#ffffff"];

  for (let i = 0; i < 80; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.animationDelay = Math.random() * 0.8 + "s";
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 3600);
  }
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 4500);
}

document.getElementById("playlistForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  const status = document.getElementById("playlistStatus");

  if (status) status.textContent = "Sending your songs...";

  try {
    const result = await submitToGoogleSheet("playlist", form);
    burstConfetti();

    if (status) {
      status.textContent = result.localOnly
        ? "Preview mode: add your Google Script URL to save submissions."
        : "Thank you! Your songs were added to Ava's playlist.";
    }

    showToast("Thank you for helping create Ava's graduation soundtrack!");
    form.reset();
  } catch (error) {
    console.error(error);
    if (status) status.textContent = "Something went wrong. Please try again.";
  }
});

document.getElementById("guestbookForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  const status = document.getElementById("guestbookStatus");

  if (status) status.textContent = "Saving your message...";

  try {
    const result = await submitToGoogleSheet("guestbook", form);
    burstConfetti();

    if (status) {
      status.textContent = result.localOnly
        ? "Preview mode: add your Google Script URL to save messages."
        : "Thank you! Your message was saved for Ava.";
    }

    showToast("Your message for Ava has been saved. Thank you!");
    form.reset();
  } catch (error) {
    console.error(error);
    if (status) status.textContent = "Something went wrong. Please try again.";
  }
});
