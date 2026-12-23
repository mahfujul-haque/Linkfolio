const STORAGE_KEY = "linkfolio_pro_data_v2";
const socialFields = [
  { id: "socialGithub", key: "github", icon: "💻", label: "GitHub" },
  { id: "socialLinkedin", key: "linkedin", icon: "💼", label: "LinkedIn" },
  { id: "socialYoutube", key: "youtube", icon: "▶️", label: "YouTube" },
  { id: "socialFacebook", key: "facebook", icon: "📘", label: "Facebook" },
  { id: "socialInstagram", key: "instagram", icon: "📸", label: "Instagram" },
  { id: "socialWhatsapp", key: "whatsapp", icon: "💬", label: "WhatsApp" }
];

const defaultState = {
  name: "Ibna Mahfujul Haque",
  bio: "CSE Student & Web Developer building clean digital products.",
  photo: "",
  showBadge: true,
  badgeText: "Available for Hire",
  theme: "dark",
  accent: "#6366f1",
  btnStyle: "pill",
  font: "sans",
  links: [
    { title: "Hire Me / Contact", url: "mailto:mmahfujulhaque905@gmail.com", featured: true },
    { title: "GitHub Projects", url: "https://github.com/mahfujul-haque", featured: false },
    { title: "LinkedIn Profile", url: "https://linkedin.com", featured: false },
    { title: "YouTube Channel", url: "https://youtube.com", featured: false }
  ],
  youtubeUrl: "",
  vcardPhone: "",
  vcardEmail: "",
  vcardOrg: ""
};

let state = loadState();

// DOM Elements
const nameInput = document.getElementById("nameInput");
const bioInput = document.getElementById("bioInput");
const photoFile = document.getElementById("photoFile");
const removePhotoBtn = document.getElementById("removePhotoBtn");
const badgeToggle = document.getElementById("badgeToggle");
const badgeTextInput = document.getElementById("badgeTextInput");
const themeSelect = document.getElementById("themeSelect");
const accentColor = document.getElementById("accentColor");
const btnStyleSelect = document.getElementById("btnStyleSelect");
const fontSelect = document.getElementById("fontSelect");
const linksContainer = document.getElementById("linksContainer");
const addLinkBtn = document.getElementById("addLinkBtn");
const resetBtn = document.getElementById("resetBtn");
const copyCodeBtn = document.getElementById("copyCodeBtn");
const downloadBtn = document.getElementById("downloadBtn");
const errorBox = document.getElementById("errorBox");
const toast = document.getElementById("toast");
const addHeaderBtn = document.getElementById("addHeaderBtn");
const youtubeInput = document.getElementById("youtubeInput");
const vcardPhone = document.getElementById("vcardPhone");
const vcardEmail = document.getElementById("vcardEmail");
const vcardOrg = document.getElementById("vcardOrg");
// Preview Elements
const previewScreen = document.getElementById("previewScreen");
const previewVideo = document.getElementById("previewVideo");
const previewVcardBtn = document.getElementById("previewVcardBtn");
const previewSocials = document.getElementById("previewSocials");
const previewAvatar = document.getElementById("previewAvatar");
const previewName = document.getElementById("previewName");
const previewBadge = document.getElementById("previewBadge");
const previewBadgeText = document.getElementById("previewBadgeText");
const previewBio = document.getElementById("previewBio");
const previewLinks = document.getElementById("previewLinks");

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...structuredClone(defaultState), ...JSON.parse(saved) } : structuredClone(defaultState);
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    showToast("Image too large to auto-save, but export still works.");
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 2400);
}

function getInitials(name) {
  if (!name.trim()) return "LF";
  return name.trim().split(/\s+/).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
}

function detectIcon(url = "", title = "") {
  const target = (url + " " + title).toLowerCase();
  if (target.includes("github")) return "💻";
  if (target.includes("linkedin")) return "💼";
  if (target.includes("youtube")) return "▶️";
  if (target.includes("instagram")) return "📸";
  if (target.includes("facebook")) return "📘";
  if (target.includes("twitter") || target.includes("x.com")) return "𝕏";
  if (target.includes("whatsapp") || target.includes("wa.me")) return "💬";
  if (target.includes("mailto:") || target.includes("email") || target.includes("hire")) return "✉️";
  if (target.includes("portfolio") || target.includes("behance") || target.includes("dribbble")) return "🎨";
  return "🔗";
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// Render Link Editor Rows
function renderLinkInputs() {
  linksContainer.innerHTML = "";

  state.links.forEach((link, index) => {
    const item = document.createElement("div");
    item.className = "link-item";

    const inputsRow = document.createElement("div");
    inputsRow.className = "link-inputs";

    const isHeader = link.type === "header";

    const titleInput = document.createElement("input");
    titleInput.type = "text";
    titleInput.placeholder = isHeader ? "Section Header (e.g. My Work)" : "Link Title (e.g. GitHub)";
    titleInput.value = link.title;
    titleInput.addEventListener("input", (e) => {
      state.links[index].title = e.target.value;
      saveState();
      renderPreview();
    });

    if (isHeader) {
      inputsRow.append(titleInput);
    } else {
      const urlInput = document.createElement("input");
      urlInput.type = "url";
      urlInput.placeholder = "https://... or mailto:...";
      urlInput.value = link.url;
      urlInput.addEventListener("input", (e) => {
        state.links[index].url = e.target.value;
        saveState();
        renderPreview();
      });
      inputsRow.append(titleInput, urlInput);
    }

    const controlsRow = document.createElement("div");
    controlsRow.className = "link-controls";

    const featuredLabel = document.createElement("label");
    featuredLabel.className = "featured-check";
    if (isHeader) {
      featuredLabel.textContent = "📌 Section Header";
    } else {
      const featuredCheck = document.createElement("input");
      featuredCheck.type = "checkbox";
      featuredCheck.checked = Boolean(link.featured);
      featuredCheck.addEventListener("change", (e) => {
        state.links[index].featured = e.target.checked;
        saveState();
        renderPreview();
      });
      featuredLabel.append(featuredCheck, document.createTextNode("Highlight CTA"));
    }

    const actions = document.createElement("div");
    actions.className = "link-actions";

    const upBtn = document.createElement("button");
    upBtn.type = "button";
    upBtn.className = "icon-btn";
    upBtn.textContent = "↑";
    upBtn.title = "Move Up";
    upBtn.disabled = index === 0;
    upBtn.addEventListener("click", () => {
      [state.links[index - 1], state.links[index]] = [state.links[index], state.links[index - 1]];
      saveState();
      renderLinkInputs();
      renderPreview();
    });

    const downBtn = document.createElement("button");
    downBtn.type = "button";
    downBtn.className = "icon-btn";
    downBtn.textContent = "↓";
    downBtn.title = "Move Down";
    downBtn.disabled = index === state.links.length - 1;
    downBtn.addEventListener("click", () => {
      [state.links[index + 1], state.links[index]] = [state.links[index], state.links[index + 1]];
      saveState();
      renderLinkInputs();
      renderPreview();
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "icon-btn delete";
    delBtn.textContent = "×";
    delBtn.title = "Delete Link";
    delBtn.addEventListener("click", () => {
      state.links.splice(index, 1);
      saveState();
      renderLinkInputs();
      renderPreview();
    });

    actions.append(upBtn, downBtn, delBtn);
    controlsRow.append(featuredLabel, actions);
    item.append(inputsRow, controlsRow);
    linksContainer.appendChild(item);
  });
}

// Render Live Preview
function renderPreview() {
  previewName.textContent = state.name.trim() || "Your Name";
  previewBio.textContent = state.bio.trim() || "Your short bio will appear here.";

  // Badge
  if (state.showBadge && state.badgeText.trim()) {
    previewBadge.classList.remove("hidden");
    previewBadgeText.textContent = state.badgeText.trim();
  } else {
    previewBadge.classList.add("hidden");
  }

  // Theme, Font, Button Shape, Accent
  previewScreen.className = `preview-screen theme-${state.theme} font-${state.font} btn-${state.btnStyle}`;
  previewScreen.style.setProperty("--accent", state.accent);

  // Avatar
  if (state.photo) {
    previewAvatar.innerHTML = `<img src="${state.photo}" alt="Profile Photo">`;
    removePhotoBtn.classList.remove("hidden");
  } else {
    previewAvatar.textContent = getInitials(state.name);
    removePhotoBtn.classList.add("hidden");
  }

  // Links & Section Headers
  previewLinks.innerHTML = "";
  state.links.forEach((link) => {
    if (!link.title.trim()) return;
    if (link.type === "header") {
      const h = document.createElement("div");
      h.className = "preview-section-header";
      h.textContent = link.title.trim();
      previewLinks.appendChild(h);
      return;
    }
    const a = document.createElement("a");
    a.className = `preview-link-btn${link.featured ? " featured" : ""}`;
    a.href = link.url.trim() || "#";
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    const icon = detectIcon(link.url, link.title);
    a.textContent = `${icon} ${link.title.trim()}`;
    previewLinks.appendChild(a);
  });

  // YouTube Video Embed
  const ytId = getYouTubeId(state.youtubeUrl || "");
  if (previewVideo) {
    if (ytId) {
      previewVideo.classList.remove("hidden");
      previewVideo.innerHTML = `<iframe src="https://www.youtube.com/embed/${ytId}" allowfullscreen></iframe>`;
    } else {
      previewVideo.classList.add("hidden");
      previewVideo.innerHTML = "";
    }
  }

  // vCard Save Contact Button
  if (previewVcardBtn) {
    const hasVcard = (state.vcardPhone || "").trim() || (state.vcardEmail || "").trim();
    previewVcardBtn.classList.toggle("hidden", !hasVcard);
  }
}

// Validation
function validateForm() {
  const errors = [];
  if (!state.name.trim()) {
    errors.push("Please enter your Full Name.");
  }

  state.links.forEach((link, i) => {
    if (link.type === "header") return;
    const url = link.url.trim();
    if (link.title.trim() && url) {
      if (!url.startsWith("http://") && !url.startsWith("https://") && !url.startsWith("mailto:")) {
        errors.push(`Link #${i + 1} ("${link.title}") must start with https:// or mailto:`);
      }
    }
  });

  if (errors.length > 0) {
    errorBox.innerHTML = errors.join("<br>");
    errorBox.classList.remove("hidden");
    return false;
  }

  errorBox.classList.add("hidden");
  return true;
}

// Generate Standalone Export HTML
function generateStandaloneHTML() {
  const safeName = escapeHtml(state.name.trim());
  const safeBio = escapeHtml(state.bio.trim());
  const initials = getInitials(state.name);
  const avatarMarkup = state.photo ? `<img src="${state.photo}" alt="${safeName}">` : initials;

  const badgeMarkup =
    state.showBadge && state.badgeText.trim()
      ? `<div class="status-badge"><span class="pulse-dot"></span>${escapeHtml(state.badgeText.trim())}</div>`
      : "";
  // Quick Social Icons Markup
  const socialsList = (typeof socialFields !== "undefined" ? socialFields : [])
    .filter(({ key }) => state.socials && (state.socials[key] || "").trim())
    .map(({ key, icon, label }) => `<a class="social-circle" href="${escapeHtml(state.socials[key].trim())}" target="_blank" rel="noopener noreferrer" title="${label}">${icon}</a>`)
    .join("");
  const socialsMarkup = socialsList ? `<div class="socials">${socialsList}</div>` : "";

  const linksMarkup = state.links
    .filter((l) => l.title.trim() && (l.type === "header" || l.url.trim()))
    .map((l) => {
      if (l.type === "header") {
        return `<div class="section-header">${escapeHtml(l.title.trim())}</div>`;
      }
      const icon = detectIcon(l.url, l.title);
      const cls = l.featured ? "link-btn featured" : "link-btn";
      return `<a class="${cls}" href="${escapeHtml(l.url.trim())}" target="_blank" rel="noopener noreferrer">${icon} ${escapeHtml(l.title.trim())}</a>`;
    })
    .join("\n      ");

  // YouTube Embed Markup
  const ytId = getYouTubeId(state.youtubeUrl || "");
  const videoMarkup = ytId
    ? `<div class="video-box"><iframe src="https://www.youtube.com/embed/${ytId}" allowfullscreen></iframe></div>`
    : "";

  // 1-Click vCard Markup (Standalone Data URI)
  const phone = (state.vcardPhone || "").trim();
  const email = (state.vcardEmail || "").trim();
  const org = (state.vcardOrg || "").trim();
  let vcardMarkup = "";
  if (phone || email) {
    const vcfText = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${state.name.trim() || "Linkfolio User"}`,
      org ? `ORG:${org}` : "",
      phone ? `TEL;TYPE=CELL:${phone}` : "",
      email ? `EMAIL:${email}` : "",
      "END:VCARD"
    ].filter(Boolean).join("\n");
    const vcfHref = `data:text/vcard;charset=utf-8,${encodeURIComponent(vcfText)}`;
    const fileName = `${(state.name.trim() || "contact").toLowerCase().replace(/\s+/g, "-")}.vcf`;
    vcardMarkup = `<a class="vcard-btn" href="${vcfHref}" download="${fileName}">📇 Save Contact</a>`;
  }

  const fonts = {
    sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    serif: 'Georgia, "Times New Roman", serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
  };

  const radii = { rounded: "12px", pill: "999px", sharp: "4px" };

  const themes = {
    minimal: `body { background: #f8fafc; color: #0f172a; }
      .card { background: #ffffff; border: 1px solid #e2e8f0; }
      .link-btn { background: #f8fafc; color: #0f172a; border: 1.5px solid ${state.accent}; }`,
    dark: `body { background: #020617; color: #f8fafc; }
      .card { background: #0b1120; border: 1px solid #1e293b; }
      .link-btn { background: #1e293b; color: #ffffff; border: 1.5px solid #334155; }`,
    glass: `body { background: linear-gradient(135deg, #4f46e5 0%, #9333ea 50%, #ec4899 100%); color: #ffffff; }
      .card { background: rgba(255,255,255,0.14); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.28); }
      .link-btn { background: rgba(255,255,255,0.2); color: #ffffff; border: 1.5px solid rgba(255,255,255,0.42); }
      .status-badge { background: rgba(255,255,255,0.18); color: #ffffff; border-color: rgba(255,255,255,0.4); }`,
    neon: `body { background: #000000; color: #f4f4f5; }
      .card { background: #09090b; border: 1px solid #27272a; }
      .avatar { box-shadow: 0 0 22px ${state.accent}; }
      .link-btn { background: #18181b; color: #ffffff; border: 1.5px solid ${state.accent}; box-shadow: 0 0 12px rgba(99,102,241,0.35); }`,
    warm: `body { background: #f5ebe0; color: #2c1e16; }
      .card { background: #fdf6ec; border: 1px solid #e7d5c0; }
      .link-btn { background: #ffffff; color: #2c1e16; border: 1.5px solid #e7d5c0; }`,
    brutalist: `body { background: #fef08a; color: #000000; }
      .card { background: #fef9c3; border: 2px solid #000000; box-shadow: 6px 6px 0 #000000; }
      .link-btn { background: #ffffff; color: #000000; border: 2px solid #000000; box-shadow: 4px 4px 0 #000000; }`,
    luxury: `body { background: #0c0c0c; color: #f5e6c8; }
      .card { background: linear-gradient(160deg, #111111 0%, #1f1b14 100%); border: 1px solid #d4af37; }
      .link-btn { background: rgba(212, 175, 55, 0.1); color: #f5e6c8; border: 1px solid rgba(212, 175, 55, 0.55); }`,
    terminal: `body { background: #020503; color: #22c55e; font-family: "Courier New", Courier, monospace; }
      .card { background: #050a07; border: 1px solid #22c55e; }
      .link-btn { background: rgba(34, 197, 94, 0.08); color: #4ade80; border: 1px solid #22c55e; }`,
    ocean: `body { background: linear-gradient(155deg, #0f766e 0%, #0284c7 55%, #1e3a8a 100%); color: #ffffff; }
      .card { background: rgba(255, 255, 255, 0.12); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.25); }
      .link-btn { background: rgba(255, 255, 255, 0.16); color: #ffffff; border: 1px solid rgba(255, 255, 255, 0.3); }`,
    sunset: `body { background: linear-gradient(155deg, #f97316 0%, #ec4899 55%, #7e22ce 100%); color: #ffffff; }
      .card { background: rgba(255, 255, 255, 0.14); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.28); }
      .link-btn { background: rgba(255, 255, 255, 0.18); color: #ffffff; border: 1px solid rgba(255, 255, 255, 0.32); }`
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${safeName} — Linkfolio</title>
    <meta name="description" content="${safeBio}">
  <meta property="og:title" content="${safeName} — Linkfolio">
  <meta property="og:description" content="${safeBio}">
  <meta property="og:type" content="profile">
  <meta name="twitter:card" content="summary">

  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: ${fonts[state.font] || fonts.sans};
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }
    .card {
      width: 100%;
      max-width: 430px;
      border-radius: 28px;
      padding: 40px 26px;
      text-align: center;
      box-shadow: 0 24px 50px rgba(0,0,0,0.15);
    }
    .avatar {
      width: 92px;
      height: 92px;
      border-radius: 50%;
      background: ${state.accent};
      color: #ffffff;
      font-size: 1.8rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 16px;
      overflow: hidden;
    }
    .avatar img { width: 100%; height: 100%; object-fit: cover; }
    h1 { font-size: 1.5rem; margin-bottom: 10px; }
    .status-badge {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      font-size: 0.8rem;
      font-weight: 600;
      padding: 5px 12px;
      border-radius: 999px;
      background: rgba(16,185,129,0.14);
      color: #10b981;
      border: 1px solid rgba(16,185,129,0.35);
      margin-bottom: 14px;
    }
    .pulse-dot {
      width: 8px; height: 8px; border-radius: 50%; background: #10b981;
      animation: pulse 1.8s infinite;
    }
    @keyframes pulse {
      0% { box-shadow: 0 0 0 0 rgba(16,185,129,0.7); }
      70% { box-shadow: 0 0 0 8px rgba(16,185,129,0); }
      100% { box-shadow: 0 0 0 0 rgba(16,185,129,0); }
    }
    p { font-size: 0.95rem; opacity: 0.85; margin-bottom: 26px; line-height: 1.5; }
        .socials { display: flex; justify-content: center; flex-wrap: wrap; gap: 10px; margin-bottom: 20px; }
    .social-circle {
      width: 40px; height: 40px; border-radius: 50%;
      display: inline-flex; align-items: center; justify-content: center;
      text-decoration: none; font-size: 1.1rem;
      background: rgba(255,255,255,0.16); border: 1px solid rgba(255,255,255,0.3);
      transition: transform 0.15s ease;
    }
    .social-circle:hover { transform: translateY(-2px); }

    .links { display: flex; flex-direction: column; gap: 12px; }
    .section-header {
      font-size: 0.78rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      opacity: 0.75;
      margin: 10px 0 2px;
    }
    .link-btn {
      display: block;
      padding: 14px 18px;
      border-radius: ${radii[state.btnStyle] || "12px"};
      text-decoration: none;
      font-weight: 600;
      transition: transform 0.15s ease;
    }
    .link-btn:hover { transform: translateY(-2px); }
    .link-btn.featured {
      background: ${state.accent} !important;
      color: #ffffff !important;
      border-color: ${state.accent} !important;
      box-shadow: 0 8px 20px rgba(0,0,0,0.2);
    }
    .video-box {
      width: 100%;
      margin-top: 16px;
      border-radius: 14px;
      overflow: hidden;
      aspect-ratio: 16 / 9;
      border: 1px solid rgba(255,255,255,0.18);
    }
    .video-box iframe { width: 100%; height: 100%; border: none; display: block; }
    .vcard-btn {
      display: block;
      width: 100%;
      margin-top: 14px;
      padding: 12px 16px;
      border-radius: 999px;
      border: 1.5px dashed currentColor;
      color: inherit;
      text-decoration: none;
      font-weight: 600;
      font-size: 0.9rem;
      transition: opacity 0.2s, transform 0.15s;
    }
    .vcard-btn:hover { opacity: 0.85; transform: translateY(-1px); }
    footer { margin-top: 28px; font-size: 0.78rem; opacity: 0.6; }
    ${themes[state.theme] || themes.minimal}
  </style>
</head>
<body>
  <main class="card">
    <div class="avatar">${avatarMarkup}</div>
    <h1>${safeName}</h1>
    ${badgeMarkup}
    <p>${safeBio}</p>
        ${socialsMarkup}

    <div class="links">
      ${linksMarkup}
    </div>
    ${videoMarkup}
    ${vcardMarkup}
    <footer>Built with Linkfolio</footer>
  </main>
</body>
</html>`;
}

// Photo Upload Handler (Resizes to 300x300 max for fast localStorage & small HTML export)
photoFile.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const maxSize = 280;
      let { width, height } = img;

      if (width > height && width > maxSize) {
        height = (height * maxSize) / width;
        width = maxSize;
      } else if (height > maxSize) {
        width = (width * maxSize) / height;
        height = maxSize;
      }

      canvas.width = width;
      canvas.height = height;
      canvas.getContext("2d").drawImage(img, 0, 0, width, height);
      state.photo = canvas.toDataURL("image/jpeg", 0.85);
      saveState();
      renderPreview();
      showToast("Photo uploaded!");
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
});

removePhotoBtn.addEventListener("click", () => {
  state.photo = "";
  photoFile.value = "";
  saveState();
  renderPreview();
});

// Download & Copy Handlers
downloadBtn.addEventListener("click", () => {
  if (!validateForm()) return;
  const html = generateStandaloneHTML();
  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "my-linkfolio.html";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("Downloaded my-linkfolio.html!");
});

copyCodeBtn.addEventListener("click", async () => {
  if (!validateForm()) return;
  try {
    await navigator.clipboard.writeText(generateStandaloneHTML());
    showToast("Standalone HTML copied!");
  } catch {
    showToast("Could not copy. Try Download HTML.");
  }
});

// Input Listeners
nameInput.addEventListener("input", (e) => { state.name = e.target.value; saveState(); renderPreview(); });
bioInput.addEventListener("input", (e) => { state.bio = e.target.value; saveState(); renderPreview(); });
badgeToggle.addEventListener("change", (e) => { state.showBadge = e.target.checked; saveState(); renderPreview(); });
badgeTextInput.addEventListener("input", (e) => { state.badgeText = e.target.value; saveState(); renderPreview(); });
themeSelect.addEventListener("change", (e) => { state.theme = e.target.value; saveState(); renderPreview(); });
accentColor.addEventListener("input", (e) => { state.accent = e.target.value; saveState(); renderPreview(); });
btnStyleSelect.addEventListener("change", (e) => { state.btnStyle = e.target.value; saveState(); renderPreview(); });
fontSelect.addEventListener("change", (e) => { state.font = e.target.value; saveState(); renderPreview(); });

addLinkBtn.addEventListener("click", () => {
  state.links.push({ title: "", url: "", featured: false });
  saveState();
  renderLinkInputs();
});

resetBtn.addEventListener("click", () => {
  if (confirm("Reset all fields to default?")) {
    state = structuredClone(defaultState);
    saveState();
    init();
    showToast("Reset to default!");
  }
});

function init() {
  nameInput.value = state.name;
  bioInput.value = state.bio;
  badgeToggle.checked = state.showBadge;
  badgeTextInput.value = state.badgeText;
  themeSelect.value = state.theme;
  accentColor.value = state.accent;
  btnStyleSelect.value = state.btnStyle;
  fontSelect.value = state.font;
    if (youtubeInput) youtubeInput.value = state.youtubeUrl || "";
  if (vcardPhone) vcardPhone.value = state.vcardPhone || "";
  if (vcardEmail) vcardEmail.value = state.vcardEmail || "";
  if (vcardOrg) vcardOrg.value = state.vcardOrg || "";
  if (typeof socialFields !== "undefined") {
    state.socials = state.socials || {};
    socialFields.forEach(({ id, key }) => {
      const el = document.getElementById(id);
      if (el) el.value = state.socials[key] || "";
    });
    if (typeof renderSocials === "function") renderSocials();
  }

  errorBox.classList.add("hidden");
  renderLinkInputs();
  renderPreview();
}

init();
// QR Code Generator Logic
const qrBtn = document.getElementById("qrBtn");
const qrModal = document.getElementById("qrModal");
const closeQrBtn = document.getElementById("closeQrBtn");
const qrUrlInput = document.getElementById("qrUrlInput");
const qrImage = document.getElementById("qrImage");
const generateQrBtn = document.getElementById("generateQrBtn");
const downloadQrBtn = document.getElementById("downloadQrBtn");

function updateQrImage() {
  const url = qrUrlInput.value.trim() || "https://mahfujul-haque.github.io/Linkfolio/";
  qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=10&data=${encodeURIComponent(url)}`;
}

qrBtn.addEventListener("click", () => {
  updateQrImage();
  qrModal.classList.remove("hidden");
});

closeQrBtn.addEventListener("click", () => qrModal.classList.add("hidden"));

qrModal.addEventListener("click", (e) => {
  if (e.target === qrModal) qrModal.classList.add("hidden");
});

generateQrBtn.addEventListener("click", () => {
  updateQrImage();
  showToast("QR Code updated!");
});

downloadQrBtn.addEventListener("click", async () => {
  try {
    const response = await fetch(qrImage.src);
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "linkfolio-qr.png";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("QR Code downloaded!");
  } catch {
    showToast("Download failed. Right-click the QR image to save.");
  }
});
// Quick Social Icons Bar Logic




if (!state.socials) {
  state.socials = { github: "https://github.com/mahfujul-haque", linkedin: "", youtube: "", facebook: "", instagram: "", whatsapp: "" };
}

function renderSocials() {
  if (!previewSocials) return;
  previewSocials.innerHTML = "";
  socialFields.forEach(({ key, icon, label }) => {
    const url = (state.socials[key] || "").trim();
    if (!url) return;
    const a = document.createElement("a");
    a.className = "social-circle";
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.title = label;
    a.textContent = icon;
    previewSocials.appendChild(a);
  });
}

socialFields.forEach(({ id, key }) => {
  const input = document.getElementById(id);
  if (!input) return;
  input.value = state.socials[key] || "";
  input.addEventListener("input", (e) => {
    state.socials[key] = e.target.value;
    saveState();
    renderSocials();
  });
});

renderSocials();
// === Sprint 2: Section Header, YouTube Embed & vCard Logic ===
function getYouTubeId(url) {
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : null;
}

function downloadVcard() {
  const name = (state.name || "Linkfolio User").trim();
  const phone = (state.vcardPhone || "").trim();
  const email = (state.vcardEmail || "").trim();
  const org = (state.vcardOrg || "").trim();
  const vcf = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${name}`,
    org ? `ORG:${org}` : "",
    phone ? `TEL;TYPE=CELL:${phone}` : "",
    email ? `EMAIL:${email}` : "",
    "END:VCARD"
  ].filter(Boolean).join("\n");

  const blob = new Blob([vcf], { type: "text/vcard" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${name.toLowerCase().replace(/\s+/g, "-")}.vcf`;
  a.click();
}

// Sync initial Sprint 2 inputs
if (youtubeInput) youtubeInput.value = state.youtubeUrl || "";
if (vcardPhone) vcardPhone.value = state.vcardPhone || "";
if (vcardEmail) vcardEmail.value = state.vcardEmail || "";
if (vcardOrg) vcardOrg.value = state.vcardOrg || "";

// Event Listeners
if (addHeaderBtn) {
  addHeaderBtn.addEventListener("click", () => {
    state.links.push({ type: "header", title: "My Projects", url: "", featured: false });
    saveState();
    renderLinkInputs();
    renderPreview();
  });
}

if (youtubeInput) {
  youtubeInput.addEventListener("input", (e) => {
    state.youtubeUrl = e.target.value.trim();
    saveState();
    renderPreview();
  });
}

[
  [vcardPhone, "vcardPhone"],
  [vcardEmail, "vcardEmail"],
  [vcardOrg, "vcardOrg"]
].forEach(([el, key]) => {
  if (el) {
    el.addEventListener("input", (e) => {
      state[key] = e.target.value;
      saveState();
      renderPreview();
    });
  }
});

if (previewVcardBtn) {
  previewVcardBtn.addEventListener("click", downloadVcard);
}
// === Sprint 3: JSON Backup & Restore ===
const exportJsonBtn = document.getElementById("exportJsonBtn");
const importJsonBtn = document.getElementById("importJsonBtn");
const importJsonFile = document.getElementById("importJsonFile");

if (exportJsonBtn) {
  exportJsonBtn.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "linkfolio-backup.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Backup JSON downloaded!");
  });
}

if (importJsonBtn && importJsonFile) {
  importJsonBtn.addEventListener("click", () => importJsonFile.click());

  importJsonFile.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const imported = JSON.parse(ev.target.result);
        if (!imported || typeof imported !== "object" || !Array.isArray(imported.links)) {
          throw new Error("Invalid format");
        }
        state = { ...structuredClone(defaultState), ...imported };
        saveState();
        init();
        showToast("Profile restored from JSON!");
      } catch {
        showToast("Invalid Linkfolio JSON file!");
      }
      importJsonFile.value = "";
    };
    reader.readAsText(file);
  });
}
// === Supabase Backend & PostgreSQL Cloud Sync ===
const SUPABASE_URL = "https://cgcsmyzonycpspzjvgtl.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_OiuKXeZiWXwrBdFzG-5QJg_lqrRP0t5";

const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const authLoggedOut = document.getElementById("authLoggedOut");
const authLoggedIn = document.getElementById("authLoggedIn");
const authUserEmail = document.getElementById("authUserEmail");
const authEmail = document.getElementById("authEmail");
const authPassword = document.getElementById("authPassword");
const signInBtn = document.getElementById("signInBtn");
const signUpBtn = document.getElementById("signUpBtn");
const signOutBtn = document.getElementById("signOutBtn");
const cloudSaveBtn = document.getElementById("cloudSaveBtn");
const cloudLoadBtn = document.getElementById("cloudLoadBtn");

let currentUser = null;

function updateAuthUI(user) {
  currentUser = user;
  if (user) {
    authLoggedOut.classList.add("hidden");
    authLoggedIn.classList.remove("hidden");
    authUserEmail.textContent = `Logged in as: ${user.email}`;
  } else {
    authLoggedOut.classList.remove("hidden");
    authLoggedIn.classList.add("hidden");
    authUserEmail.textContent = "";
  }
}

sb.auth.getSession().then(({ data }) => updateAuthUI(data.session?.user || null));
sb.auth.onAuthStateChange((_event, session) => updateAuthUI(session?.user || null));

// Sign Up
signUpBtn.addEventListener("click", async () => {
  const email = authEmail.value.trim();
  const password = authPassword.value.trim();
  if (!email || password.length < 6) return showToast("Enter valid email & 6+ char password!");
  const { error } = await sb.auth.signUp({ email, password });
  if (error) showToast(error.message);
  else showToast("Account created & signed in!");
});

// Sign In
signInBtn.addEventListener("click", async () => {
  const email = authEmail.value.trim();
  const password = authPassword.value.trim();
  const { error } = await sb.auth.signInWithPassword({ email, password });
  if (error) showToast(error.message);
  else showToast("Signed in successfully!");
});

// Logout
signOutBtn.addEventListener("click", async () => {
  await sb.auth.signOut();
  showToast("Logged out!");
});

// Save to Cloud (4 Relational Tables)
cloudSaveBtn.addEventListener("click", async () => {
  if (!currentUser) return;
  const uid = currentUser.id;
  try {
    // 1. Profiles
    const { error: pErr } = await sb.from("profiles").upsert({
      id: uid,
      full_name: state.name,
      bio: state.bio,
      photo: state.photo || "",
      show_badge: state.showBadge,
      badge_text: state.badgeText,
      theme: state.theme,
      accent: state.accent,
      btn_style: state.btnStyle,
      font: state.font,
      youtube_url: state.youtubeUrl || "",
      updated_at: new Date().toISOString()
    });
    if (pErr) throw pErr;

    // 2. Links (Replace user's links)
    await sb.from("links").delete().eq("profile_id", uid);
    if (state.links.length) {
      const linkRows = state.links.map((l, idx) => ({
        profile_id: uid,
        title: l.title || "",
        url: l.url || "",
        type: l.type || "link",
        featured: !!l.featured,
        sort_order: idx
      }));
      const { error: lErr } = await sb.from("links").insert(linkRows);
      if (lErr) throw lErr;
    }

    // 3. Socials (Replace user's socials)
    await sb.from("socials").delete().eq("profile_id", uid);
    const socialRows = Object.entries(state.socials || {})
      .filter(([, url]) => url && url.trim())
      .map(([platform, url]) => ({ profile_id: uid, platform, url: url.trim() }));
    if (socialRows.length) {
      const { error: sErr } = await sb.from("socials").insert(socialRows);
      if (sErr) throw sErr;
    }

    // 4. VCard
    const { error: vErr } = await sb.from("vcards").upsert({
      profile_id: uid,
      phone: state.vcardPhone || "",
      email: state.vcardEmail || "",
      org: state.vcardOrg || ""
    });
    if (vErr) throw vErr;

    showToast("Saved to Supabase Cloud!");
  } catch (err) {
    showToast("Cloud Save Error: " + err.message);
  }
});

// Load from Cloud
cloudLoadBtn.addEventListener("click", async () => {
  if (!currentUser) return;
  const uid = currentUser.id;
  try {
    const { data: profile, error: pErr } = await sb.from("profiles").select("*").eq("id", uid).single();
    if (pErr || !profile) return showToast("No cloud backup found yet!");

    const { data: links } = await sb.from("links").select("*").eq("profile_id", uid).order("sort_order");
    const { data: socials } = await sb.from("socials").select("*").eq("profile_id", uid);
    const { data: vcard } = await sb.from("vcards").select("*").eq("profile_id", uid).maybeSingle();

    const socialsObj = {};
    (socials || []).forEach((s) => { socialsObj[s.platform] = s.url; });

    state = {
      ...structuredClone(defaultState),
      name: profile.full_name || "",
      bio: profile.bio || "",
      photo: profile.photo || "",
      showBadge: profile.show_badge,
      badge_text: profile.badge_text || "",
      badgeText: profile.badge_text || "",
      theme: profile.theme || "minimal",
      accent: profile.accent || "#6366f1",
      btnStyle: profile.btn_style || "rounded",
      font: profile.font || "sans",
      youtubeUrl: profile.youtube_url || "",
      links: (links || []).map((l) => ({ title: l.title, url: l.url, type: l.type, featured: l.featured })),
      socials: socialsObj,
      vcardPhone: vcard?.phone || "",
      vcardEmail: vcard?.email || "",
      vcardOrg: vcard?.org || ""
    };

    saveState();
    init();
    showToast("Loaded profile from Supabase Cloud!");
  } catch (err) {
    showToast("Cloud Load Error: " + err.message);
  }
});
