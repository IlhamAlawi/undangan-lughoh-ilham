const CONFIG = {
  // Ganti dengan nomor WhatsApp tujuan RSVP. Gunakan kode negara, tanpa tanda +.
  whatsappNumber: "6287741748573",
  // Tanggal dan waktu lokal Indonesia (WIB). Format: YYYY-MM-DDTHH:mm:ss+07:00
  weddingDate: "2027-12-21T08:00:00+07:00"
};

const openButton = document.getElementById("openInvitation");
const invitationContent = document.getElementById("invitationContent");
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const pageLoader = document.getElementById("pageLoader");

window.addEventListener("load", () => setTimeout(() => pageLoader.classList.add("hide"), 250));

const params = new URLSearchParams(window.location.search);
const guest = params.get("to");
if (guest) document.getElementById("guestName").textContent = guest.replace(/[<>]/g, "");

openButton.addEventListener("click", async () => {
  invitationContent.hidden = false;
  openButton.textContent = "Undangan Dibuka ✓";
  openButton.disabled = true;
  invitationContent.scrollIntoView({ behavior: "smooth" });
  try {
    await music.play();
    setMusicState(true);
  } catch {
    setMusicState(false);
  }
});

function setMusicState(isPlaying) {
  musicToggle.classList.toggle("playing", isPlaying);
  musicToggle.querySelector(".music-label").textContent = isPlaying ? "Jeda musik" : "Putar musik";
  musicToggle.setAttribute("aria-label", isPlaying ? "Jeda musik" : "Putar musik");
}
musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try { await music.play(); setMusicState(true); }
    catch { setMusicState(false); alert("Tambahkan file musik MP3 pada folder assets/music terlebih dahulu."); }
  } else {
    music.pause();
    setMusicState(false);
  }
});
music.addEventListener("ended", () => setMusicState(false));
music.addEventListener("pause", () => setMusicState(false));
music.addEventListener("play", () => setMusicState(true));

// Countdown
const targetDate = new Date(CONFIG.weddingDate).getTime();
const pad = value => String(value).padStart(2, "0");
function updateCountdown() {
  const remaining = targetDate - Date.now();
  if (remaining <= 0) {
    document.getElementById("countdown").innerHTML = "<p>Hari bahagia telah tiba. Alhamdulillah!</p>";
    return;
  }
  document.getElementById("days").textContent = pad(Math.floor(remaining / 86400000));
  document.getElementById("hours").textContent = pad(Math.floor((remaining % 86400000) / 3600000));
  document.getElementById("minutes").textContent = pad(Math.floor((remaining % 3600000) / 60000));
  document.getElementById("seconds").textContent = pad(Math.floor((remaining % 60000) / 1000));
}
updateCountdown();
setInterval(updateCountdown, 1000);

// RSVP via WhatsApp
document.getElementById("rsvpForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("rsvpName").value.trim();
  const count = document.getElementById("guestCount").value;
  const attendance = document.getElementById("attendance").value;
  const message = document.getElementById("guestMessage").value.trim();
  if (!name) return;
  const text = `Assalamu'alaikum, saya ingin mengonfirmasi undangan pernikahan.%0A%0ANama: ${encodeURIComponent(name)}%0AJumlah tamu: ${count}%0AKehadiran: ${encodeURIComponent(attendance)}%0AUcapan: ${encodeURIComponent(message || "-")}`;
  window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${text}`, "_blank", "noopener");
});

// Copy rekening
document.getElementById("copyAccount").addEventListener("click", async () => {
  const number = document.getElementById("accountNumber").textContent.trim();
  const feedback = document.getElementById("copyFeedback");
  try {
    await navigator.clipboard.writeText(number);
    feedback.textContent = "Nomor rekening berhasil disalin.";
  } catch {
    feedback.textContent = "Silakan salin nomor rekening: " + number;
  }
});

// Gallery lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
document.querySelectorAll(".gallery-item").forEach(item => {
  item.addEventListener("click", () => {
    lightboxImage.src = item.dataset.full;
    lightbox.classList.add("show");
    lightbox.setAttribute("aria-hidden", "false");
  });
});
function closeLightbox() {
  lightbox.classList.remove("show");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}
document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });

// Reveal elements
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
