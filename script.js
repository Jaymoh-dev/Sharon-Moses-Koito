const weddingDate = new Date("2026-12-11T09:00:00+03:00").getTime();

function updateCountdown() {
  const now = Date.now();
  const distance = weddingDate - now;
  const values = {
    days: Math.max(0, Math.floor(distance / (1000 * 60 * 60 * 24))),
    hours: Math.max(0, Math.floor((distance / (1000 * 60 * 60)) % 24)),
    minutes: Math.max(0, Math.floor((distance / (1000 * 60)) % 60)),
    seconds: Math.max(0, Math.floor((distance / 1000) % 60))
  };
  Object.entries(values).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = String(value).padStart(2, "0");
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));

const music = document.getElementById("koitoMusic");
const musicButton = document.getElementById("musicButton");
musicButton.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicButton.textContent = "Ⅱ PAUSE MUSIC";
    } catch {
      alert("Add your licensed music file as music.mp3 in this folder, then try again.");
    }
  } else {
    music.pause();
    musicButton.textContent = "♪ PLAY MUSIC";
  }
});

document.getElementById("rsvpForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("guestName").value.trim();
  const attendance = document.getElementById("attendance").value;
  const guests = document.getElementById("guests").value;
  const note = document.getElementById("note").value.trim();
  const message = `Wedding RSVP - Real & Cleo%0AName: ${encodeURIComponent(name)}%0AAttendance: ${encodeURIComponent(attendance)}%0ANumber of guests: ${encodeURIComponent(guests)}%0ANote: ${encodeURIComponent(note)}`;
  // Replace this number with the couple's WhatsApp number in international format.
  window.open(`https://wa.me/254719109054?text=${message}`, "_blank", "noopener");
});
