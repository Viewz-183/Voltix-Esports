// VOLTIX SITE SETTINGS — edit your Discord, announcements, sponsors and rosters here.
const DISCORD_INVITE = "https://discord.gg/YOUR-INVITE";
const PARTNERSHIP_EMAIL = "partnerships@voltixesports.com";

const fortnitePlayers = [
  { name: "VLTX GABE", role: "Fortnite Player", image: "media/voltix-emblem.webp" },
  { name: "VLTX RAMEN", role: "Fortnite Player", image: "media/voltix-emblem.webp" },
  { name: "VLTX MAX", role: "Fortnite Player", image: "media/voltix-emblem.webp" },
  { name: "VLTX LAW", role: "Fortnite Player", image: "media/voltix-emblem.webp" },
  { name: "VLTX VIN JFK", role: "Fortnite Player", image: "media/voltix-emblem.webp" }
];

const contentCreators = [
  { name: "VLTX RYZE", role: "Content Creator", image: "media/voltix-emblem.webp" },
  { name: "VLTX MAX", role: "Content Creator", image: "media/voltix-emblem.webp" }
];

const partners = [
  { name: "Partner One", category: "Official Partner", image: "media/voltix-emblem.webp" },
  { name: "Partner Two", category: "Official Partner", image: "media/voltix-emblem.webp" },
  { name: "Partner Three", category: "Official Partner", image: "media/voltix-emblem.webp" },
  { name: "Partner Four", category: "Official Partner", image: "media/voltix-emblem.webp" }
];

function initials(name) {
  return name.trim().split(/\\s+/).map(word => word[0]).join("").slice(0, 2).toUpperCase();
}
function renderRoster(id, people, tag) {
  document.getElementById(id).innerHTML = people.map((person, index) => `
    <article class="roster-card">
      <div class="card-top"><span>VTX / ${tag}</span><span>${String(index + 1).padStart(2, "0")}</span></div>
      <div class="card-num">${String(index + 1).padStart(2, "0")}</div>
      <div class="card-avatar">${person.image ? `<img src="${person.image}" alt="${person.name}">` : initials(person.name)}</div>
      <div class="card-bottom"><strong>${person.name}</strong><small>${person.role}</small></div>
    </article>`).join("");
}
function renderPartners() {
  document.getElementById("partner-list").innerHTML = partners.map(partner => `
    <div class="partner-logo">
      ${partner.image ? `<img src="${partner.image}" alt="${partner.name}">` : `<div class="partner-placeholder">${initials(partner.name)}</div>`}
      <strong>${partner.name}</strong><small>${partner.category}</small>
    </div>`).join("");
}
renderRoster("fortnite-roster", fortnitePlayers, "FN");
renderRoster("creator-roster", contentCreators, "MEDIA");
renderPartners();
document.getElementById("nav-discord").href = DISCORD_INVITE;
document.getElementById("join-discord").href = DISCORD_INVITE;
document.getElementById("sponsor-email").href = `mailto:${PARTNERSHIP_EMAIL}`;
document.getElementById("year").textContent = new Date().getFullYear();

const menu = document.querySelector(".menu");
const nav = document.querySelector(".nav");
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
}));
