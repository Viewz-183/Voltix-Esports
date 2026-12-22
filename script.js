

// VOLTIX SITE SETTINGS
const DISCORD_INVITE = "https://discord.gg/YOUR-INVITE";
const PARTNERSHIP_EMAIL = "partnerships@voltixesports.com";

// FORTNITE ROSTER
const fortnitePlayers = [
  { name: "VLTX GABE", role: "Fortnite Player", image: "voltix-emblem.webp" },
  { name: "VLTX RAMEN", role: "Fortnite Player", image: "voltix-emblem.webp" },
  { name: "VLTX REYLI", role: "Fortnite Player", image: "voltix-emblem.webp" },
  { name: "VLTX LAW", role: "Fortnite Player", image: "voltix-emblem.webp" },
  { name: "VLTX VIN JFK", role: "Fortnite Player", image: "voltix-emblem.webp" }
];

// RAINBOW SIX SIEGE ROSTER
const siegePlayers = [
  { name: "VLTX Viewz", role: "Siege Manager", image: "voltix-emblem.webp" },
  { name: "COMING SOON", role: "Siege Player", image: "voltix-emblem.webp" },
  { name: "COMING SOON", role: "Siege Player", image: "voltix-emblem.webp" },
  { name: "COMING SOON", role: "Siege Player", image: "voltix-emblem.webp" },
  { name: "COMING SOON", role: "Siege Player", image: "voltix-emblem.webp" },
  { name: "COMING SOON", role: "Siege Player", image: "voltix-emblem.webp" }
];

// CONTENT CREATORS
const contentCreators = [
  { name: "VLTX RYZE", role: "Content Creator", image: "voltix.PNG" },
  { name: "COMING SOON", role: "Content Creator", image: "voltix.PNG" }
];

// PARTNERS
const partners = [
  { name: "Partner One", category: "Official Partner", image: "voltix-emblem.webp" },
  { name: "Partner Two", category: "Official Partner", image: "voltix-emblem.webp" },
  { name: "Partner Three", category: "Official Partner", image: "voltix-emblem.webp" },
  { name: "Partner Four", category: "Official Partner", image: "voltix-emblem.webp" }
];

// PLAYER INITIALS
function initials(name) {
  return name.trim().split(/\s+/).map(word => word[0]).join("").slice(0, 2).toUpperCase();
}

// ROSTER RENDERING
function renderRoster(id, people, tag) {
  const roster = document.getElementById(id);
  if (!roster) return;

  roster.innerHTML = people.map((person, index) => `
    <article class="roster-card">
      <div class="card-top">
        <span>VTX / ${tag}</span>
        <span>${String(index + 1).padStart(2, "0")}</span>
      </div>

      <div class="card-num">${String(index + 1).padStart(2, "0")}</div>

      <div class="card-avatar">
        ${person.image
          ? `<img src="${person.image}" alt="${person.name}">`
          : initials(person.name)}
      </div>

      <div class="card-bottom">
        <strong>${person.name}</strong>
        <small>${person.role}</small>
      </div>
    </article>
  `).join("");
}

// PARTNER RENDERING
function renderPartners() {
  const list = document.getElementById("partner-list");
  if (!list) return;

  list.innerHTML = partners.map(partner => `
    <div class="partner-logo">
      ${partner.image
        ? `<img src="${partner.image}" alt="${partner.name}">`
        : `<div class="partner-placeholder">${initials(partner.name)}</div>`}
      <strong>${partner.name}</strong>
      <small>${partner.category}</small>
    </div>
  `).join("");
}

// LOAD ALL SECTIONS
renderRoster("fortnite-roster", fortnitePlayers, "FN");
renderRoster("siege-roster", siegePlayers, "R6");
renderRoster("creator-roster", contentCreators, "MEDIA");
renderPartners();

// WEBSITE LINKS
const navDiscord = document.getElementById("nav-discord");
const joinDiscord = document.getElementById("join-discord");
const sponsorEmail = document.getElementById("sponsor-email");
const year = document.getElementById("year");

if (navDiscord) navDiscord.href = DISCORD_INVITE;
if (joinDiscord) joinDiscord.href = DISCORD_INVITE;
if (sponsorEmail) sponsorEmail.href = `mailto:${PARTNERSHIP_EMAIL}`;
if (year) year.textContent = new Date().getFullYear();

// MOBILE MENU
const menu = document.querySelector(".menu");
const nav = document.querySelector(".nav");

if (menu && nav) {
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
    });
  });
}

