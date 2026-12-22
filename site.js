/* Affichage des cours. Rien à modifier ici pour changer les cours : voir cours.js. */
(() => {
  // ?aujourdhui=2027-03-08 permet de voir le site comme il sera à une autre date
  const force = new URLSearchParams(location.search).get("aujourdhui");
  const auj = /^\d{4}-\d{2}-\d{2}$/.test(force || "") ? force
    : new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

  // échappe le HTML et met des espaces insécables devant la ponctuation double
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])).replace(/ ([!?:;»])/g, "\u00a0$1");
  const f = (s, o) => new Date(s.date + "T12:00:00").toLocaleDateString("fr-CA", o);
  const heure = h => { const [a, b] = h.split(":"); return `${+a}\u00a0h${b === "00" ? "" : "\u00a0" + b}`; };
  const num = s => { const n = String(+s.date.slice(8)); return n === "1" ? "1er" : n; };
  const passee = s => s.date !== "" && s.date < auj;
  const derniere = c => c.seances.map(s => s.date).sort().pop() || "";
  const premiere = c => c.seances.map(s => s.date).filter(Boolean).sort()[0] || "";
  const FB = "https://www.facebook.com/decroissance.outaouais", COMMUN = "https://passerelles.encommun.io/c/upop-outaouais/";

  const cours = window.COURS || [];
  const actifs = cours.filter(c => derniere(c) >= auj).sort((a, b) => premiere(a).localeCompare(premiere(b)));
  const finis = cours.filter(c => derniere(c) < auj).sort((a, b) => derniere(b).localeCompare(derniere(a)));

  // heure de Gatineau convertie en heure universelle, pour que tous les agendas la lisent bien
  const utc = (date, h) => {
    const [y, m, j] = date.split("-").map(Number), [hh, mm] = h.split(":").map(Number);
    const t = new Date(Date.UTC(y, m - 1, j, hh + 5, mm));
    const local = +new Intl.DateTimeFormat("en-GB", { timeZone: "America/Toronto", hour: "2-digit", hourCycle: "h23" }).format(t);
    if (local !== hh) t.setUTCHours(t.getUTCHours() - 1); // heure avancée
    return t.toISOString().replace(/[-:]|\.\d{3}/g, "");
  };
  function agenda(c, s) {
    if (s.agenda) return `<a href="${esc(s.agenda)}">Ajouter à mon agenda</a>`;
    const x = v => String(v).replace(/([,;\\])/g, "\\$1");
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//UPop Outaouais//FR", "BEGIN:VEVENT", `UID:${c.id}-${s.date}@upop-outaouais`,
      `DTSTAMP:${utc(auj, "12:00")}`, `DTSTART:${utc(s.date, s.debut)}`, `DTEND:${utc(s.date, s.fin)}`,
      `SUMMARY:${x(`UPop Outaouais : ${c.titre} (${s.titre})`)}`, `LOCATION:${x(`${c.lieu.nom}, ${c.lieu.adresse}`)}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    return `<a href="data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}" download="upop-${c.id}-${s.date}.ics">Ajouter à mon agenda</a>`;
  }
  const facebook = s => s.facebook ? `<a href="${esc(s.facebook)}">Voir sur Facebook</a>` : "";

  /* ---------- l'affiche : le cours en cours ou à venir ---------- */
  const affiche = document.querySelector("[data-affiche]");
  if (affiche && actifs.length) {
    const c = actifs[0], suivante = c.seances.find(s => s.date && !passee(s));
    const memeHeure = c.seances.every(s => s.debut === suivante.debut && s.fin === suivante.fin);
    affiche.querySelector("[data-titre]").textContent = c.titre;
    affiche.querySelector("[data-ou]").innerHTML = `<strong>${esc(c.lieu.nom)}</strong>, ${esc(c.lieu.adresse)}${memeHeure ? `<br>De ${heure(suivante.debut)} à ${heure(suivante.fin)}` : ""}`;
    affiche.querySelector("[data-dates]").innerHTML = c.seances.map(s => `<li class="${passee(s) ? "passee" : s === suivante ? "suivante" : ""}">
      <time datetime="${s.date}"><b>${num(s)}</b> ${esc(f(s, { month: "long" }))}<span>${esc(f(s, { weekday: "long" }))}</span></time>
      <div><h2>${esc(s.titre)}</h2><p>${esc(s.avec)}</p>
      <p class="liens">${passee(s) ? "<span>Séance passée</span>" : agenda(c, s)}${facebook(s)}</p></div></li>`).join("");
  }
  const suite = document.querySelector("[data-suite]");
  if (suite && actifs.length > 1) {
    suite.hidden = false;
    suite.querySelector("ul").innerHTML = actifs.slice(1).map(c => `<li><strong>${esc(c.titre)}</strong>, dès le ${num({ date: premiere(c) })} ${esc(f({ date: premiere(c) }, { month: "long" }))}</li>`).join("");
  }

  /* ---------- cours passés ---------- */
  const seance = s => s.date
    ? `<li><time datetime="${s.date}">${num(s)} ${esc(f(s, { month: "long", year: "numeric" }))}</time><div><h4>${esc(s.titre)}</h4>${s.avec ? `<p>Avec ${esc(s.avec)}</p>` : ""}<p class="liens">${facebook(s)}${s.balado ? `<a href="${esc(s.balado)}">Écouter</a>` : ""}</p></div></li>`
    : `<li class="manque"><span>Date à compléter</span><div><h4>${esc(s.titre)}</h4></div></li>`;
  const archives = document.querySelector("[data-archives]");
  if (archives) {
    const saisons = [...new Set(finis.map(c => c.saison))];
    archives.innerHTML = saisons.map(sa => `<section class="saison"><h2>${esc(sa)}</h2>${finis.filter(c => c.saison === sa).map(c => `
      <article class="cours" id="${c.id}"><div><h3>${esc(c.titre)}</h3>${c.sousTitre ? `<p>${esc(c.sousTitre)}</p>` : ""}<p>${esc(c.lieu.nom)}</p>
        <p class="ressource">${c.contenu ? `<a class="bouton" href="${esc(c.contenu)}">Contenu du cours</a>` : `Contenu du cours à venir sur <a href="${COMMUN}">En commun</a>`}</p></div>
        <ol class="seances">${c.seances.map(seance).join("")}</ol></article>`).join("")}</section>`).join("");
  }
  const recents = document.querySelector("[data-recents]");
  if (recents) recents.innerHTML = finis.slice(0, 3).map(c => `<li><a href="archives.html#${c.id}">${esc(c.titre)}</a><span>${esc(c.saison)}, ${esc(c.lieu.nom)}</span></li>`).join("");

  /* ---------- balado ---------- */
  const balado = document.querySelector("[data-balado]");
  if (balado) balado.innerHTML = finis.filter(c => !c.sansBalado).flatMap(c => c.seances.filter(s => s.date).map(s => ({ c, s }))).sort((a, b) => b.s.date.localeCompare(a.s.date))
    .map(({ c, s }) => `<li${s.balado ? "" : ' class="attente"'}><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21"/><path d="M19 15.500 34 24 19 32.500Z"/></svg><div><h3>${esc(c.titre)}</h3><p>${esc(s.titre)}, ${num(s)} ${esc(f(s, { month: "long", year: "numeric" }))}</p></div>${s.balado ? `<a class="bouton" href="${esc(s.balado)}">Écouter</a>` : "<span>Enregistrement à venir</span>"}</li>`).join("");

  /* ---------- notes d'ébauche (à retirer au moment du passage à WordPress) ---------- */
  const notes = document.querySelectorAll(".note-ebauche"), btn = document.querySelector("[data-ebauche]");
  if (btn) {
    const mettre = v => {
      document.documentElement.classList.toggle("montre-notes", v);
      btn.setAttribute("aria-pressed", v);
      btn.textContent = v ? "Masquer les questions" : notes.length > 1 ? `Voir les ${notes.length} questions à régler` : "Voir la question à régler";
      try { localStorage.setItem("ebauche", v ? "1" : "0"); } catch {}
    };
    let garde = false;
    try { garde = localStorage.getItem("ebauche") === "1"; } catch {}
    mettre(garde);
    btn.addEventListener("click", () => {
      const v = btn.getAttribute("aria-pressed") !== "true";
      mettre(v);
      if (v && notes[0]) notes[0].scrollIntoView({ block: "center" });
    });
  }
  // les listes sont créées après le chargement : rejoindre l'ancre demandée
  if (archives && location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
