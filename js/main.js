// 1. Seamless Infinite Vertical Marquee (clones cards once for smooth loop)
const marqueeTrack = document.getElementById("marqueeTrack");
if (marqueeTrack) {
  marqueeTrack.innerHTML += marqueeTrack.innerHTML;
}

// 2. Dismissible Top Promo Bar
const promoBar = document.getElementById("promoBar");
const closePromo = document.getElementById("closePromo");
if (closePromo && promoBar) {
  closePromo.addEventListener("click", () => {
    promoBar.classList.add("hidden");
  });
}

// 3. Interactive Claim Form -> Pre-fills Name in Builder & Opens builder.html
const claimForm = document.getElementById("claimForm");
const claimInput = document.getElementById("claimInput");

if (claimForm) {
  claimForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const typedName = claimInput ? claimInput.value.trim() : "";

    if (typedName) {
      const STORAGE_KEY = "linkfolio_pro_data_v2";
      try {
        const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
        existing.name = typedName;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
      } catch {
        // Ignore storage errors and navigate
      }
    }

    window.location.href = "builder.html";
  });
}