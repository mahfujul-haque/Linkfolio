const STORAGE_KEY = "linkfolio_pro_data_v2";

// 1. Seamless Infinite Vertical Marquee
const marqueeTrack = document.getElementById("marqueeTrack");
if (marqueeTrack) {
  marqueeTrack.innerHTML += marqueeTrack.innerHTML;
}
const leftTrack = document.getElementById("marqueeTrackLeft");
if (leftTrack) {
  leftTrack.innerHTML += leftTrack.innerHTML;
}
// 2. Interactive Claim Bar -> Pre-fills Name in Builder
const claimForm = document.getElementById("claimForm");
const claimInput = document.getElementById("claimInput");
if (claimForm) {
  claimForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const typedName = claimInput ? claimInput.value.trim() : "";
    if (typedName) {
      try {
        const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
        existing.name = typedName;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
      } catch {}
    }
    window.location.href = "builder.html";
  });
}

// 3. Interactive 5-Theme Gallery -> Launches Builder with Selected Theme!
document.querySelectorAll(".theme-tile").forEach((tile) => {
  tile.addEventListener("click", () => {
    const selectedTheme = tile.getAttribute("data-theme");
    if (selectedTheme) {
      try {
        const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
        existing.theme = selectedTheme;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
      } catch {}
    }
    window.location.href = "builder.html";
  });
});

// 4. FAQ Accordion
document.querySelectorAll(".faq-q").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach((el) => el.classList.remove("open"));
    if (!isOpen) item.classList.add("open");
  });
});