/* finch. – Verhalten der Seite (reines JavaScript, ohne Framework)
   Die Einstellungen unten kannst du anpassen. Inhalte stehen in content/inhalt.js. */

(function () {
  "use strict";

  // ---------- Einstellungen ----------
  const EINSTELLUNGEN = {
    tempo: 1,            // Grundgeschwindigkeit der Collage (0 = steht still)
    muster: 7,           // andere Zahl = andere zufällige Anordnung
    kachelnProProjekt: 2,// wie oft jedes Projekt in der Collage auftaucht
    maxVideos: 8         // so viele Loops laufen höchstens gleichzeitig
  };

  const SEITE = window.FINCH_SEITE || {};
  const PROJEKTE = (window.FINCH_PROJEKTE || []).filter((p) => p && p.ordner);
  const mediaPfad = (p, datei) => "media/projekte/" + encodeURIComponent(p.ordner) + "/" + datei;
  const zwei = (n) => (n < 10 ? "0" : "") + n;
  const verhaeltnis = (f) => {
    const t = String(f || "16:9").split(":").map(Number);
    return t[0] > 0 && t[1] > 0 ? t[0] / t[1] : 16 / 9;
  };
  const meta = (p) => [p.art, p.jahr].filter(Boolean).join(" · ");
  const reduziert = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Texte einsetzen ----------
  const $ = (id) => document.getElementById(id);
  const leeren = (el) => { if (el) while (el.firstChild) el.removeChild(el.firstChild); };   // auch für ältere iPhones
  const text = (id, t) => { const el = $(id); if (el) el.textContent = t; };
  const klick = (id, fn) => { const el = $(id); if (el) el.addEventListener("click", fn); };
  $("stadt").textContent = SEITE.stadt || "";
  $("ueber-text").textContent = SEITE.ueber || "";
  $("jahr").textContent = SEITE.jahr || String(new Date().getFullYear());
  if (SEITE.email) {
    for (const a of [$("kopf-mail"), $("kontakt-mail")]) {
      a.href = "mailto:" + SEITE.email;
      a.textContent = SEITE.email;
    }
  }
  $("p-gesamt").textContent = zwei(PROJEKTE.length);

  // ---------- Zufall mit festem Startwert (gleiche Anordnung bei jedem Besuch) ----------
  function zufall(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // ---------- Collage aufbauen ----------
  const feld = $("feld");
  const kacheln = [];
  (function aufbauen() {
    const rnd = zufall(EINSTELLUNGEN.muster);
    const pool = [];
    for (let r = 0; r < EINSTELLUNGEN.kachelnProProjekt; r++) PROJEKTE.forEach((_, i) => pool.push(i));
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    const cols = Math.max(1, Math.ceil(pool.length / 2)), rows = 2;
    const kopie = {};                         // wie oft das Projekt schon vorkam
    const startZufall = zufall(EINSTELLUNGEN.muster + 101);

    pool.forEach((pi, k) => {
      const p = PROJEKTE[pi];
      const r = verhaeltnis(p.format);
      const c = k % cols, rw = Math.floor(k / cols);
      const gross = k % 7 === 0;
      const flaeche = gross ? 0.034 + rnd() * 0.02 : 0.007 + Math.pow(rnd(), 1.7) * 0.028;
      const wf = Math.min(Math.sqrt(flaeche * r), 0.27);

      const el = document.createElement("div");
      el.className = "kachel";
      el.style.zIndex = String(1 + Math.round((1 - wf / 0.27) * 20 + rnd() * 10));

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "kachel-btn";
      btn.setAttribute("aria-label", "Projekt " + zwei(pi + 1) + " öffnen: " + p.titel);

      const medium = document.createElement("div");
      medium.className = "kachel-medium";
      medium.style.aspectRatio = String(r);

      const v = document.createElement("video");
      v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
      v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
      v.preload = "auto";
      v.poster = mediaPfad(p, "poster.jpg");
      // zweite Kachel eines Projekts zeigt einen anderen Ausschnitt (loop-2.mp4), falls vorhanden
      const nr = (kopie[pi] = (kopie[pi] || 0) + 1);
      const loopDatei = nr === 2 ? "loop-2.mp4" : "loop.mp4";
      v.src = mediaPfad(p, loopDatei);
      if (loopDatei !== "loop.mp4") v.addEventListener("error", () => { v.src = mediaPfad(p, "loop.mp4"); }, { once: true });
      // nicht alle Loops vom ersten Bild an starten
      const start = startZufall();
      // iPhones ignorieren das Springen manchmal, solange das Video noch nicht läuft –
      // deshalb beim ersten Abspielen nochmal prüfen
      const versetzen = () => { if (v.duration && v.currentTime < 0.3) { try { v.currentTime = start * v.duration; } catch (e) {} } };
      v.addEventListener("loadedmetadata", versetzen, { once: true });
      v.addEventListener("playing", versetzen, { once: true });
      v.setAttribute("aria-hidden", "true");
      medium.appendChild(v);

      const titel = document.createElement("span");
      titel.className = "kachel-titel";
      titel.textContent = zwei(pi + 1) + "  " + p.titel;
      medium.appendChild(titel);

      const m = document.createElement("span");
      m.className = "kachel-meta";
      m.textContent = meta(p);

      btn.append(medium, m);
      el.appendChild(btn);
      feld.appendChild(el);

      btn.addEventListener("click", () => projektOeffnen(pi));
      // Nur eine echte Maus bremst die Collage. Auf dem Handy blieb das „Bremsen“ nach einem
      // Antippen sonst hängen, und die Kacheln standen fast still.
      btn.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { hover = true; if (window.finchVorbereiten) window.finchVorbereiten(pi); } });
      btn.addEventListener("pointerleave", () => { hover = false; });

      kacheln.push({
        el, video: v, wf, pi, aktiv: true,
        fx: (c + 0.1 + rnd() * 0.8) / cols,
        fy: (((rw + 0.1 + rnd() * 0.8 + (c % 2) * 0.5) / rows) % 1),
        sp: 0.75 + wf * 2.2 + rnd() * 0.15,
        x: 0, y: 0, w: 0, h: 0
      });
    });
  })();

  // ---------- Bewegung ----------
  let vw = window.innerWidth, vh = window.innerHeight;
  let pad = 0, TW = 0, TH = 0;
  let offset = 0, tempo = 0, hover = false, zuletzt = 0, bild = 0, dtGlatt = 1 / 60;
  const projektOffen = () => !$("projekt").hidden;
  const ueberOffen = () => !$("ueber").hidden;
  const offen = () => projektOffen() || ueberOffen();
  const mod = (n, m) => ((n % m) + m) % m;

  const istHandy = () => window.matchMedia("(max-width: 800px)").matches;

  function groessen() {
    vw = window.innerWidth; vh = window.innerHeight;
    // Auf dem Handy sind die Kacheln im Verhältnis zur Bildschirmbreite deutlich größer,
    // sonst wären sie winzig und das Feld wirkte leer.
    const faktor = istHandy() ? 3 : 1;
    let groesste = 0;
    for (const k of kacheln) {
      k.w = Math.min(Math.max(k.wf * vw * faktor, istHandy() ? 150 : 90), vw * 0.8);
      k.el.style.width = k.w.toFixed(0) + "px";
      k.h = k.el.offsetHeight;
      groesste = Math.max(groesste, k.w, k.h);
    }
    // Der unsichtbare Rand, in dem die Kacheln „umlaufen“, ist nur so groß wie nötig:
    // so sind auf kleinen Bildschirmen mehr Kacheln gleichzeitig zu sehen.
    pad = istHandy() ? groesste + 20 : Math.max(vw * 0.26, 260);
    TW = vw + pad * 2; TH = vh + pad * 2;
    platzieren();
  }

  function platzieren() {
    for (const k of kacheln) {
      k.x = mod(k.fx * TW + offset * k.sp * 0.82, TW) - pad;
      k.y = mod(k.fy * TH + offset * k.sp * 0.57, TH) - pad;
      k.el.style.transform = "translate3d(" + k.x.toFixed(2) + "px," + k.y.toFixed(2) + "px,0)";
    }
    if (istHandy()) keineDoppelten();
  }

  // Handy: dasselbe Projekt nie zweimal gleichzeitig im Bild. Kommt die zweite Kachel ins Bild,
  // während die erste noch zu sehen ist, bleibt sie unsichtbar, bis die erste verschwunden ist.
  const imBild = (k) => k.x < vw && k.x + k.w > 0 && k.y < vh && k.y + k.h > 0;
  function keineDoppelten() {
    const gesehen = {};
    // zuerst die Kacheln, die schon sichtbar waren – die behalten ihren Platz
    const reihe = kacheln.slice().sort((a, b) => (b.aktiv && imBild(b)) - (a.aktiv && imBild(a)));
    for (const k of reihe) {
      let an = true;
      if (imBild(k)) {
        // eine ausgeblendete Kachel bleibt aus, bis sie das Bild verlassen hat (kein Aufploppen mitten im Bild)
        if (!k.aktiv || gesehen[k.pi]) an = false; else gesehen[k.pi] = true;
      }
      if (an !== k.aktiv) {
        k.aktiv = an;
        k.el.style.opacity = an ? "" : "0";
        k.el.style.pointerEvents = an ? "" : "none";
      }
    }
  }

  // nur die sichtbaren Loops nahe der Mitte abspielen – spart Rechenleistung
  function videosSteuern() {
    const pausiert = projektOffen() || document.hidden;
    const rand = 250; // Loops schon kurz vor dem Bildrand starten, damit das Anlaufen nicht im Bild ruckelt
    const liste = kacheln.map((k) => {
      const sichtbar = !pausiert && k.x < vw + rand && k.x + k.w > -rand && k.y < vh + rand && k.y + k.h > -rand;
      const dx = k.x + k.w / 2 - vw / 2, dy = k.y + k.h / 2 - vh / 2;
      return { k, sichtbar, d: dx * dx + dy * dy };
    }).sort((a, b) => a.d - b.d);
    let n = 0;
    for (const e of liste) {
      const an = e.sichtbar && n < EINSTELLUNGEN.maxVideos;
      if (an) n++;
      const v = e.k.video;
      if (an && v.paused) { const pr = v.play(); if (pr && pr.catch) pr.catch(() => {}); }
      else if (!an && !v.paused) v.pause();
    }
  }

  function schritt(t) {
    const roh = zuletzt ? Math.min(0.05, (t - zuletzt) / 1000) : 1 / 60;
    zuletzt = t;
    dtGlatt += (roh - dtGlatt) * 0.12;   // gleicht unregelmäßige Bildwechsel aus → ruhigere Bewegung
    const dt = dtGlatt;
    const ziel = projektOffen() ? 0 : (hover ? 0.15 : 1) * (reduziert ? 0.4 : 1) * EINSTELLUNGEN.tempo * 55;
    tempo += (ziel - tempo) * Math.min(1, dt * 1.8);
    if (Math.abs(tempo) > 0.05) { offset += tempo * dt; platzieren(); }
    if (++bild % 12 === 0) videosSteuern();
    requestAnimationFrame(schritt);
  }

  // Scrollrad / Wischen bremst, beschleunigt oder dreht die Richtung
  window.addEventListener("wheel", (e) => {
    if (offen()) return;
    e.preventDefault();
    tempo = Math.max(-2500, Math.min(2500, tempo + ((e.deltaY || 0) + (e.deltaX || 0)) * 2.2));
  }, { passive: false });
  let touchY = null;
  window.addEventListener("touchstart", (e) => { touchY = e.touches[0].clientY; }, { passive: true });
  window.addEventListener("touchmove", (e) => {
    if (touchY === null || offen()) return;
    const y = e.touches[0].clientY;
    tempo = Math.max(-2500, Math.min(2500, tempo + (touchY - y) * 6));
    touchY = y;
  }, { passive: true });
  window.addEventListener("touchend", () => { touchY = null; }, { passive: true });
  // Manche Handys (z. B. im Stromsparmodus) spielen Videos erst nach einer Berührung ab:
  // bei jeder Berührung die sichtbaren Loops direkt anstoßen.
  window.addEventListener("pointerdown", () => {
    if (projektOffen()) return;
    for (const k of kacheln) {
      if (k.x < vw && k.x + k.w > 0 && k.y < vh && k.y + k.h > 0 && k.video.paused) {
        const pr = k.video.play(); if (pr && pr.catch) pr.catch(() => {});
      }
    }
  }, { passive: true });
  window.addEventListener("resize", () => { groessen(); if (!$("projekt").hidden) videoGroesse(); });
  document.addEventListener("visibilitychange", videosSteuern);

  // Startseite sofort starten – auch falls weiter unten etwas schiefgeht, bewegt sich die Collage
  groessen();
  videosSteuern();
  requestAnimationFrame(schritt);

  // ---------- Projektansicht ----------
  const SEITENTITEL = document.title;
  const kurzname = (p) => String(p.ordner || "").toLowerCase().replace(/^\d+[-_]?/, "");
  // Adresse in der Browserleiste anpassen, ohne neue Einträge im Verlauf anzulegen
  function adresse(hash, titel) {
    const ziel = location.pathname + location.search + hash;
    if (ziel !== location.pathname + location.search + location.hash) {
      try { history.replaceState(null, "", ziel); } catch (e) {}
    }
    document.title = titel ? titel + " – finch." : SEITENTITEL;
  }
  let video = $("video");
  const spulen = $("spulen");
  let aktuell = -1, tonAn = false, vonHandPausiert = false, letzterFokus = null, aktuellesFormat = 16 / 9;

  // Videogröße fest in Pixeln ausrechnen: so groß wie möglich, ohne Beschnitt,
  // unten links ausgerichtet. (Verhindert, dass das Video beim Wechseln kurz klein erscheint.)
  function videoGroesse() {
    const flaeche = $("video-flaeche"), box = $("video-box");
    const handy = istHandy();
    // Handy: volle Breite, höchstens 70 % der Bildschirmhöhe, die Fläche passt sich dem Video an
    const W = flaeche.clientWidth, H = handy ? Math.round(window.innerHeight * 0.7) : flaeche.clientHeight;
    if (!W || !H) return;
    let w = W, h = W / aktuellesFormat;
    if (h > H) { h = H; w = H * aktuellesFormat; }
    box.style.width = Math.floor(w) + "px";
    box.style.height = Math.floor(h) + "px";
    flaeche.style.height = handy ? Math.floor(h) + "px" : "";
  }

  const listeEl = $("liste");
  const KATEGORIEN = Array.isArray(SEITE.kategorien) ? SEITE.kategorien : [];
  const hatKategorie = (p, k) => Array.isArray(p.kategorien) && p.kategorien.indexOf(k) !== -1;

  // Bereiche unten links auf der Startseite: Links in die Projektansicht.
  // Geöffnet wird das erste Projekt des Bereichs, ohne passendes Projekt das erste der Liste.
  (function kategorienStartseite() {
    const nav = $("kategorien");
    KATEGORIEN.forEach((k, n) => {
      if (n > 0) { const t = document.createElement("span"); t.textContent = "·"; t.setAttribute("aria-hidden", "true"); nav.appendChild(t); }
      const b = document.createElement("button");
      b.type = "button"; b.className = "link-btn"; b.textContent = k;
      b.addEventListener("click", () => projektOeffnen(Math.max(0, PROJEKTE.findIndex((p) => hatKategorie(p, k)))));
      nav.appendChild(b);
    });
  })();

  function listeZeigen() {
    leeren(listeEl);
    const mobil = $("mn-liste") || document.createElement("div");
    leeren(mobil);
    PROJEKTE.forEach((p, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "liste-eintrag";
      b.setAttribute("aria-label", "Projekt " + zwei(i + 1) + " anzeigen: " + p.titel);
      b.setAttribute("aria-current", i === aktuell ? "true" : "false");
      const nr = document.createElement("span"); nr.className = "liste-nr"; nr.textContent = zwei(i + 1);
      const ti = document.createElement("span"); ti.className = "liste-titel"; ti.textContent = p.titel;
      const ar = document.createElement("span"); ar.className = "liste-art"; ar.textContent = p.art || (p.fotos ? "Fotos" : "Video");
      b.append(nr, ti, ar);
      b.addEventListener("click", () => projektZeigen(i));
      listeEl.appendChild(b);
      // dieselbe Zeile für die ausklappbare Liste auf dem Handy
      const m = b.cloneNode(true);
      m.addEventListener("click", () => { mobilListe(false); projektZeigen(i); $("projekt").scrollTop = 0; });
      mobil.appendChild(m);
    });
  }
  function mobilListe(auf) {
    const liste = $("mn-liste"), alle = $("mn-alle");
    if (!liste || !alle) return;
    liste.hidden = !auf;
    alle.setAttribute("aria-expanded", auf ? "true" : "false");
    alle.classList.toggle("offen", auf);
  }
  klick("mn-alle", () => mobilListe($("mn-liste").hidden));
  klick("mn-zurueck", () => { mobilListe(false); projektZeigen(aktuell - 1); $("projekt").scrollTop = 0; });
  klick("mn-weiter", () => { mobilListe(false); projektZeigen(aktuell + 1); $("projekt").scrollTop = 0; });

  // Handy: in der Projektansicht nach links/rechts wischen = nächstes/vorheriges Projekt.
  // Nicht beim Spulen, in der Fotoreihe oder in der aufgeklappten Projektliste.
  (function wischen() {
    const ebene = $("projekt");
    if (!ebene) return;
    let sx = null, sy = 0, st = 0;
    ebene.addEventListener("touchstart", (e) => {
      if (!istHandy() || e.touches.length !== 1 || e.target.closest("#spulen, #foto-raster, #mn-liste, input")) { sx = null; return; }
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; st = Date.now();
    }, { passive: true });
    ebene.addEventListener("touchend", (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      sx = null;
      if (Date.now() - st > 800 || Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      const r = dx < 0 ? 1 : -1;   // nach links wischen = weiter
      mobilListe(false);
      projektZeigen(aktuell + r);
      ebene.scrollTop = 0;
      const raster = ebene.querySelector(".projekt-raster");
      if (raster && raster.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        raster.animate([{ transform: "translateX(" + (r * 40) + "px)", opacity: 0.3 }, { transform: "none", opacity: 1 }],
          { duration: 260, easing: "cubic-bezier(.2,.7,.2,1)" });
      }
    }, { passive: true });
  })();
  const blaettern = (schritt) => projektZeigen(aktuell + schritt);

  function zeitText(s) {
    s = Math.floor(s || 0);
    return zwei(Math.floor(s / 60)) + ":" + zwei(s % 60);
  }
  function fortschritt() {
    const d = video.duration || 0, t = video.currentTime || 0;
    spulen.max = d ? String(d) : "1";
    spulen.value = String(t);
    spulen.style.setProperty("--fortschritt", (d ? (100 * t) / d : 0).toFixed(2) + "%");
    $("zeit").textContent = zeitText(t) + " / " + zeitText(d);
  }
  function playText() {
    $("btn-play").textContent = video.paused ? "Abspielen" : "Pause";
    $("video-box").classList.toggle("pausiert", video.paused);   // zeigt das Dreieck auf dem Video
  }

  function projektZeigen(i) {
    aktuell = (i + PROJEKTE.length) % PROJEKTE.length;
    const p = PROJEKTE[aktuell];
    adresse("#" + kurzname(p), p.titel);
    $("p-nummer").textContent = zwei(aktuell + 1);
    text("mn-nr", zwei(aktuell + 1));
    text("mn-titel", p.titel);
    text("mn-art", p.art || "");
    $("p-titel").textContent = p.titel;
    $("p-meta").textContent = meta(p);
    $("p-text").textContent = p.text || "";
    listeZeigen();

    const fotos = Array.isArray(p.fotos) && p.fotos.length > 0;
    $("video-flaeche").hidden = fotos;
    $("foto-raster").hidden = !fotos;

    if (fotos) {
      video.pause(); video.removeAttribute("src"); video.load(); video.style.opacity = "0";
      const raster = $("foto-raster");
      leeren(raster);
      for (const f of p.fotos) {
        const img = document.createElement("img");
        img.src = mediaPfad(p, f.datei || f);
        img.alt = f.beschreibung || "";
        img.loading = "lazy";
        raster.appendChild(img);
      }
    } else {
      aktuellesFormat = verhaeltnis(p.format);
      $("video-box").classList.add("laedt");   // erst zeigen, wenn Größe und erstes Bild stehen
      videoGroesse();
      requestAnimationFrame(videoGroesse);
      vonHandPausiert = false;
      // erstes Bild des Videos als Standbild, bis das Video läuft – statt einer leeren grauen Fläche
      $("video-box").style.backgroundImage = 'url("' + mediaPfad(p, "erstes-bild.jpg") + '")';
      neuesVideo(mediaPfad(p, "video.mp4"));
      const jetzt = aktuell;
      setTimeout(() => { if (aktuell === jetzt) { vorbereiten(jetzt + 1); vorbereiten(jetzt - 1); } }, 1200);
    }
    fortschritt(); playText();
  }

  function projektOeffnen(i) {
    letzterFokus = document.activeElement;
    hover = false;
    $("ueber").hidden = true;
    $("projekt").hidden = false;
    projektZeigen(i);
    requestAnimationFrame(videoGroesse);
    videosSteuern();
    $("projekt").querySelector("[data-schliessen]").focus();
  }
  function ebeneSchliessen() {
    adresse("", "");
    if (!$("projekt").hidden) { video.pause(); $("projekt").hidden = true; }
    hover = false;
    $("ueber").hidden = true;
    document.body.classList.remove("ueber-offen");
    if (letzterFokus && letzterFokus.focus) letzterFokus.focus();
    videosSteuern();
  }

  // Für jedes Projekt ein frisches Video-Element: es bleibt unsichtbar, bis es wirklich
  // in voller Größe abspielt. So sieht man nie ein kleines oder halb geladenes Video.
  function videoBinden(v) {
    v.addEventListener("timeupdate", () => { if (v === video) fortschritt(); });
    v.addEventListener("loadedmetadata", () => { if (v === video) fortschritt(); });
    v.addEventListener("play", () => { if (v === video) playText(); });
    v.addEventListener("pause", () => { if (v === video) playText(); });
    v.addEventListener("click", () => playPause());
  }
  // Vorrat an schon vorgeladenen Projektvideos: Beim Drüberfahren über eine Kachel und für das
  // nächste/vorherige Projekt lädt der Browser das Video schon vorher, damit es sofort startet.
  const vorrat = new Map();
  const lager = document.createElement("div");
  lager.hidden = true;
  document.body.appendChild(lager);
  function machVideo(src) {
    const v = document.createElement("video");
    v.playsInline = true; v.loop = true; v.preload = "auto";
    v.setAttribute("playsinline", ""); v.setAttribute("loop", "");
    v.muted = true; v.setAttribute("muted", "");
    videoBinden(v);
    v.src = src;
    return v;
  }
  function vorbereiten(i) {
    const p = PROJEKTE[(i + PROJEKTE.length) % PROJEKTE.length];
    if (!p || (Array.isArray(p.fotos) && p.fotos.length)) return;
    const src = mediaPfad(p, "video.mp4");
    new Image().src = mediaPfad(p, "erstes-bild.jpg");   // Standbild schon mal laden
    if (vorrat.has(src) || (video && video.getAttribute("src") === src)) return;
    const v = machVideo(src);
    lager.appendChild(v);
    vorrat.set(src, v);
    while (vorrat.size > 4) {           // höchstens 4 Videos im Voraus, der älteste fliegt raus
      const [altSrc, alt] = vorrat.entries().next().value;
      vorrat.delete(altSrc); alt.removeAttribute("src"); alt.load(); alt.remove();
    }
  }
  function neuesVideo(src) {
    const alt = video;
    let v = vorrat.get(src);
    if (v) vorrat.delete(src); else v = machVideo(src);
    v.id = "video";
    v.muted = !tonAn;
    if (tonAn) v.removeAttribute("muted");
    v.currentTime = 0;
    v.style.opacity = "0";
    let gezeigt = false;
    const zeigen = () => {
      if (gezeigt || v !== video) return;
      gezeigt = true;
      videoGroesse();
      // zwei Bilder warten, damit der Browser das Video fertig in voller Größe gezeichnet hat
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (v !== video) return;
        v.style.opacity = "1";
        $("video-box").classList.remove("laedt");
      }));
    };
    v.addEventListener("playing", zeigen);
    v.addEventListener("pause", () => { if (v.readyState >= 2) zeigen(); });
    if ("requestVideoFrameCallback" in v) v.requestVideoFrameCallback(zeigen);
    // das bisherige Video kommt zurück in den Vorrat (für „Zurück“), statt neu geladen zu werden
    alt.pause();
    alt.replaceWith(v);
    const altSrc = alt.getAttribute("src");
    if (altSrc) { alt.id = ""; alt.style.opacity = "0"; alt.muted = true; lager.appendChild(alt); vorrat.set(altSrc, alt); }
    video = v;
    const pr = v.play();
    if (pr && pr.catch) pr.catch(() => { playText(); v.addEventListener("loadeddata", zeigen, { once: true }); });
    if (v.readyState >= 3) zeigen();
  }

  videoBinden(video);
  window.finchVorbereiten = vorbereiten;
  // Standbilder aller Projekte kurz nach dem Start im Hintergrund laden (zusammen unter 1 MB),
  // damit beim Öffnen eines Projekts nie eine leere Fläche zu sehen ist
  setTimeout(() => {
    PROJEKTE.forEach((p) => { if (!(Array.isArray(p.fotos) && p.fotos.length)) new Image().src = mediaPfad(p, "erstes-bild.jpg"); });
  }, 2500);
  // Zeigt kurz die zwei Striche: beim Weiterspielen und wenn die Maus aufs Video kommt.
  // Danach verschwinden sie, damit sie die Arbeit nicht verdecken.
  let symbolZeit = 0;
  function symbolKurzZeigen() {
    clearTimeout(symbolZeit);
    $("video-box").classList.add("symbol-kurz");
    symbolZeit = setTimeout(() => $("video-box").classList.remove("symbol-kurz"), 700);
  }
  function playPause() {
    if (video.paused) { symbolKurzZeigen(); vonHandPausiert = false; const pr = video.play(); if (pr && pr.catch) pr.catch(() => {}); }
    else { vonHandPausiert = true; video.pause(); }
  }
  $("btn-play").addEventListener("click", playPause);
  $("video-box").addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") symbolKurzZeigen(); });
  $("btn-ton").addEventListener("click", () => {
    tonAn = !tonAn;
    video.muted = !tonAn;
    $("btn-ton").textContent = tonAn ? "Ton: an" : "Ton: aus";
    if (tonAn && video.paused && !vonHandPausiert) video.play().catch(() => {});
  });
  spulen.addEventListener("input", () => {
    const t = parseFloat(spulen.value);
    if (isFinite(t)) video.currentTime = t;
    fortschritt();
  });
  $("btn-zurueck").addEventListener("click", () => blaettern(-1));
  $("btn-weiter").addEventListener("click", () => blaettern(1));

  // ---------- Über & Kontakt ----------
  function ueberOeffnen() {
    adresse("#ueber", "Über & Kontakt");
    $("ueber").hidden = false;
    document.body.classList.add("ueber-offen");
    videosSteuern();
    $("ueber").querySelector("[data-schliessen]").focus();
  }
  document.querySelectorAll("[data-oeffne='ueber']").forEach((b) => b.addEventListener("click", () => {
    letzterFokus = document.activeElement;
    ueberOeffnen();
  }));

  // ---------- Eigene Adresse für jedes Projekt ----------
  // z. B. finjasindemann.com/#zehrstrasse öffnet direkt das Projekt, #ueber öffnet Über & Kontakt.
  // Der Name kommt aus dem Ordnernamen ohne Nummer („01-zehrstrasse“ → „zehrstrasse“).
  function projektAusAdresse() {
    const h = decodeURIComponent(location.hash.slice(1)).toLowerCase();
    if (!h) { if (offen()) ebeneSchliessen(); return; }
    if (h === "ueber" || h === "kontakt") { if (!ueberOffen()) { if (projektOffen()) { video.pause(); $("projekt").hidden = true; } ueberOeffnen(); } return; }
    const i = PROJEKTE.findIndex((p) => kurzname(p) === h || String(p.ordner || "").toLowerCase() === h);
    if (i === -1) return;
    if (projektOffen()) { if (i !== aktuell) projektZeigen(i); } else projektOeffnen(i);
  }
  window.addEventListener("hashchange", projektAusAdresse);
  projektAusAdresse();
  document.querySelectorAll("[data-schliessen]").forEach((b) => b.addEventListener("click", ebeneSchliessen));
  // Klick neben den Text schließt Über/Kontakt
  $("ueber").addEventListener("click", (e) => { if (e.target === $("ueber")) ebeneSchliessen(); });

  // Tastatur: Esc schließt, Leertaste = Play/Pause, Pfeile = blättern
  let perTastatur = false;
  document.addEventListener("mousedown", () => { perTastatur = false; });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Tab") perTastatur = true;
    if (e.key === "Escape" && offen()) { ebeneSchliessen(); return; }
    if (!projektOffen()) return;
    const tag = e.target && e.target.tagName;
    if (e.key === " " || e.code === "Space") {
      // Wer mit Tab einen Knopf ausgewählt hat, soll ihn mit der Leertaste weiter auslösen können
      if (perTastatur && (tag === "BUTTON" || tag === "A")) return;
      if (tag === "INPUT" && e.target !== spulen) return;
      e.preventDefault();
      if ($("video-flaeche").hidden) return;
      playPause();
    } else if (e.key === "ArrowRight" && tag !== "INPUT") { blaettern(1); }
    else if (e.key === "ArrowLeft" && tag !== "INPUT") { blaettern(-1); }
  });

})();
