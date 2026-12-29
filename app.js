/* Builds the page from content.js. Nothing here needs editing for routine updates. */

/* A valid web address for siteUrl, e.g. https://shawarmagrilltemecula.com/ */
const SITE_URL = /^https:\/\/[^\s/]+\.[a-z]{2,}(\/\S*)?$/i;

/* Friendly error box for the owner. Never a blank screen. */
function showEditError(title, lines) {
  const box = document.getElementById("edit-error");
  box.textContent = "";
  const t = document.createElement("strong");
  t.textContent = title;
  const ul = document.createElement("ul");
  lines.forEach(l => { const li = document.createElement("li"); li.textContent = l; ul.append(li); });
  box.append(t, ul);
  box.hidden = false;
}

/* Gentle checks for the most common slips. The page still shows; the box lists what to fix. */
function checkContent(R) {
  const issues = [];
  const isText = v => typeof v === "string";
  const ph = v => isText(v) && /\[[^\]]*\]/.test(v);
  const time = v => ph(v) || (isText(v) && /^\d{1,2}:\d{2}$/.test(v));
  if (!isText(R.name)) issues.push('The restaurant name is missing. It should look like:  name: "Shawarma Grill",');
  if (!isText(R.phone)) issues.push('The phone number is missing. It should look like:  phone: "(951) 555-0123",');
  if (!R.address || typeof R.address !== "object") issues.push("The address block is missing its { } brackets.");
  if (!Array.isArray(R.hours)) issues.push("The hours list is missing its [ ] brackets.");
  else R.hours.forEach((h, i) => {
    if (!h || !isText(h.day)) { issues.push(`Hours line ${i + 1} is missing its day name.`); return; }
    if (!h.closed && (!time(h.open) || !time(h.close)))
      issues.push(`${h.day}: times should look like "11:00" and "21:00" (24-hour clock).`);
  });
  if (!Array.isArray(R.menu)) issues.push("The menu is missing its [ ] brackets.");
  else R.menu.forEach((c, i) => {
    if (!c || !Array.isArray(c.items)) { issues.push(`Menu section ${i + 1} is missing its items list.`); return; }
    c.items.forEach((it, j) => {
      if (!it || !isText(it.name) || !it.name.trim())
        issues.push(`Menu section "${c.category || i + 1}", item ${j + 1} is missing its name.`);
      else if (it.photo != null && !isText(it.photo))
        issues.push(`Menu item "${it.name}": the photo should be in quotes, like  photo: "images/menu/dish.webp",`);
      else if (isText(it.photo) && /\s/.test(it.photo.trim()) && !ph(it.photo))
        issues.push(`Menu item "${it.name}": photo file names can't have spaces. Rename the file, e.g. chicken-plate.webp`);
    });
  });
  if (isText(R.siteUrl) && R.siteUrl.trim() && !ph(R.siteUrl) && !SITE_URL.test(R.siteUrl.trim()))
    issues.push('The web address (siteUrl) should look like:  siteUrl: "https://www.example.com/",');
  if (R.specials != null && !Array.isArray(R.specials)) issues.push("The specials list is missing its [ ] brackets.");
  else (R.specials || []).forEach((d, i) => {
    if (!d || !isText(d.day)) { issues.push(`Special line ${i + 1} is missing its day name.`); return; }
    ["from", "until"].forEach(k => {
      if (isText(d[k]) && d[k].trim() && !time(d[k].trim()))
        issues.push(`${d.day} special: times should look like "12:00" and "16:00" (24-hour clock), or "" for all day.`);
    });
  });
  if (R.catering != null && (typeof R.catering !== "object" || (R.catering.events != null && !Array.isArray(R.catering.events))))
    issues.push('The catering block should look like:  catering: { title: "...", intro: "...", events: ["Birthdays", "Weddings"], note: "..." },');
  ["photos", "clips", "storyPhotos", "menuSlides"].forEach(k => {
    if (R[k] != null && !Array.isArray(R[k])) { issues.push(`The ${k} list is missing its [ ] brackets.`); return; }
    (R[k] || []).forEach((p, i) => { if (!p || !isText(p.src)) issues.push(`${k} line ${i + 1} is missing its file name (src).`); });
  });
  return issues;
}

(function () {
  const R = window.RESTAURANT;
  if (!R) {
    const ce = window.__contentError;
    showEditError("This page couldn't read the latest change to content.js.", [
      ce ? `Look at line ${ce.line} of content.js and the lines right around it. The usual cause is a missing quotation mark " or a missing comma , at the end of a line.`
         : 'The usual cause is a missing quotation mark " or a missing comma , at the end of a line.',
      "Quickest fix: undo your last change (Owner Update Guide, step E). The page comes right back.",
    ]);
    return;
  }
  const issues = checkContent(R);
  if (issues.length) showEditError("Something in content.js needs a small fix:", issues.concat("Fix the line(s) above, or undo your last change (Owner Update Guide, step E)."));
  try {
    render(R);
  } catch (err) {
    showEditError("Part of this page couldn't be built from content.js.", [
      "Check the line you changed last, or undo your last change (Owner Update Guide, step E).",
      "Details (for whoever helps you): " + err.message,
    ]);
  }
})();

function render(R) {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const isPH = v => typeof v === "string" && /\[[^\]]*\]/.test(v);
  const hasPH = obj => /\[[^\]"]*\]/.test(JSON.stringify(obj));
  const real = v => typeof v === "string" && v.trim() !== "" && !isPH(v);
  const unwrap = v => String(v || "").replace(/^\[|\]$/g, "");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) setText(n, text);
    return n;
  };
  // Placeholders get a soft highlight so they are easy to spot in previews.
  function setText(node, text) {
    node.textContent = text;
    node.classList.toggle("ph", isPH(text));
  }
  const show = (node, on) => { if (node) node.hidden = !on; };
  const disable = a => {
    // Not ready yet (placeholder phone or address): no link at all, so nothing dials a fake
    // number or jumps to the top. It shows as a sample, not a broken button.
    a.removeAttribute("href"); a.setAttribute("aria-disabled", "true"); a.classList.add("is-ph");
    a.title = "Coming soon";
  };

  R.address = R.address || {};
  const addrLine = a => `${a.street}, ${a.city}, ${a.state} ${a.zip}`;
  const addressReady = !hasPH(R.address) && real(R.name);
  const phoneReady = real(R.phone);
  // "(951) 302-0095" is shown as written; the link dials +19513020095.
  const digits = phoneReady ? R.phone.replace(/[^\d+]/g, "") : "";
  const telHref = phoneReady ? "tel:" + (/^\d{10}$/.test(digits) ? "+1" + digits : /^1\d{10}$/.test(digits) ? "+" + digits : digits) : null;
  const city = `${R.address.city || ""}, ${R.address.state || ""}`.replace(/^, |, $/g, "");

  /* ---------- Text bindings (phone is shown exactly as written, everywhere) ---------- */
  $$("[data-bind]").forEach(n => {
    const v = R[n.dataset.bind];
    if (v && String(v).trim()) setText(n, v); else n.hidden = true;
  });
  // Under the name: what this is and where, e.g. "Middle Eastern food in Temecula, CA".
  const cuisineText = R.cuisine && String(R.cuisine).trim() ? String(R.cuisine).trim() : "";
  setText($("#hero-sub"), cuisineText ? `${cuisineText} in ${city}` : city);

  /* ---------- Title and description for search ---------- */
  const name = real(R.name) ? R.name : "Restaurant";
  // e.g. "Shawarma Grill | Shawarma, kabobs and wraps in Temecula, CA": plain words people search for.
  const what = real(cuisineText) ? `${cuisineText} in ${city}` : city;
  document.title = `${name} | ${what}` + (R.draft ? " (preview)" : "");
  const desc = [`${name} in ${city}.`, real(R.tagline) ? R.tagline.replace(/\.?$/, ".") : "", phoneReady ? `Call ${R.phone} to order.` : "Call to order."].filter(Boolean).join(" ");
  $('meta[name="description"]').content = desc;

  /* ---------- Web address: canonical link, link previews (Open Graph), schema url ---------- */
  // All of this switches on from the single siteUrl line in content.js. Empty = preview, nothing added.
  const site = typeof R.siteUrl === "string" && SITE_URL.test(R.siteUrl.trim())
    ? R.siteUrl.trim().replace(/\/?$/, "/") : "";
  const meta = (prop, content) => {
    let m = $(`meta[property="${prop}"]`);
    if (!m) { m = document.createElement("meta"); m.setAttribute("property", prop); document.head.append(m); }
    m.content = content;
  };
  meta("og:title", `${name} | ${what}`);
  meta("og:description", desc);
  meta("og:site_name", name);
  if (site) {
    const link = document.createElement("link");
    link.rel = "canonical"; link.href = site;
    document.head.append(link);
    meta("og:url", site);
    const heroSrc = R.heroPhoto && R.heroPhoto.src;
    if (real(heroSrc)) meta("og:image", new URL(heroSrc, site).href);
  }

  /* ---------- Notice bar ---------- */
  if (R.notice && String(R.notice).trim()) { setText($("#notice"), R.notice); $("#notice").hidden = false; }
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Call buttons ---------- */
  $$("[data-call]").forEach(a => {
    if (telHref) a.href = telHref; else disable(a);
    if (a.classList.contains("btn")) a.setAttribute("aria-label", phoneReady ? `Call ${name} to order, ${R.phone}` : "Call to order (phone number coming soon)");
  });
  function callButton(label) {
    const a = el("a", "btn btn-call small");
    a.innerHTML = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>';
    a.append(el("span", "", "Call to order"));
    a.setAttribute("aria-label", phoneReady ? label + ", " + R.phone : "Call to order (phone number coming soon)");
    if (telHref) a.href = telHref; else disable(a);
    return a;
  }

  /* ---------- Photos: real image, or a styled sample tile in preview ---------- */
  // Returns null when there is nothing to show (live site, no photo): no empty box.
  function photo(src, alt, w, h, opts = {}) {
    const tile = label => {
      const d = el("div", "ph-photo");
      d.setAttribute("role", "img");
      d.setAttribute("aria-label", "Sample photo spot");
      if (!opts.tiny) d.append(el("span", "ph-label", label));
      return d;
    };
    if (!src || !String(src).trim()) return opts.sample && R.draft ? tile(opts.sample) : null;
    if (isPH(src)) return R.draft ? tile(opts.sample || (isPH(alt) || !alt ? "Photo" : "Photo: " + unwrap(alt))) : null;
    const img = document.createElement("img");
    img.src = src; img.alt = real(alt) ? alt : "";
    img.width = w; img.height = h; img.decoding = "async";
    if (opts.eager) { img.loading = "eager"; img.fetchPriority = "high"; } else img.loading = "lazy";
    img.addEventListener("error", () => {
      // File missing or misnamed: show a helpful tile in preview, hide quietly on the live site.
      if (R.draft) { (img.closest(".zoom") || img).replaceWith(tile(opts.tiny ? "" : "File not found: " + src)); return; }
      const slot = img.closest("[data-photo-slot]");
      if (slot && slot.parentElement) slot.parentElement.classList.remove("has-photo");
      (slot || img).remove();
    });
    if (opts.zoom === false) return img;
    const b = el("button", "zoom");
    b.type = "button";
    b.setAttribute("aria-label", "Enlarge photo" + (real(alt) ? ": " + alt : ""));
    b.append(img);
    b.addEventListener("click", () => openLightbox(src, real(alt) ? alt : "", b));
    return b;
  }

  /* ---------- Lightbox ---------- */
  const dlg = $("#lightbox"), lbImg = $("#lb-img"), lbCap = $("#lb-cap");
  let lastFocus = null;
  function openLightbox(src, alt, from) {
    if (typeof dlg.showModal !== "function") { window.open(src, "_blank", "noopener"); return; }
    lbImg.src = src; lbImg.alt = alt; lbCap.textContent = alt; show(lbCap, !!alt);
    lastFocus = from; dlg.showModal(); $("#lb-close").focus();
  }
  $("#lb-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", () => { lbImg.removeAttribute("src"); if (lastFocus) lastFocus.focus(); });

  /* ---------- Hero ---------- */
  // The logo sits softly behind the name: heroBackground "light", "dark", or "" for none.
  const hb = String(R.heroBackground || "").trim().toLowerCase();
  if (hb === "light" || hb === "dark") $(".hero").classList.add("bg-" + hb);
  const hp = R.heroPhoto || {};
  const hero = photo(hp.src, hp.alt, 1400, 1050, { eager: true, zoom: false });
  if (hero) $("#hero-media").append(hero); else { $("#hero-media").remove(); $(".hero").classList.add("no-photo"); }

  /* ---------- Services, payments, social ---------- */
  const services = (R.services || []).filter(Boolean);
  const pays = (R.payments || []).filter(Boolean);
  const list = (node, arr) => { node.textContent = ""; arr.forEach((s, i) => { if (i) node.append(" · "); node.append(el("span", "", s)); }); show(node, arr.length); };
  list($("#services"), services);
  list($("#payments"), pays);
  show($("#services").previousElementSibling, services.length);
  show($("#payments").previousElementSibling, pays.length);
  setText($("#foot-services"), services.join(" · ")); show($("#foot-services"), services.length);
  setText($("#foot-payments"), pays.length ? "Payment: " + pays.join(" · ") : ""); show($("#foot-payments"), pays.length);
  const social = $("#social");
  (R.social || []).forEach((s, i) => {
    const a = el("a", "", s.label); a.href = s.url; a.rel = "noopener";
    if (i) social.append(" · ");
    social.append(a);
  });
  show(social, (R.social || []).length);

  /* ---------- Hours and Open now ---------- */
  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const hours = Array.isArray(R.hours) ? R.hours : [];
  const toMin = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const fmt = t => {
    if (isPH(t)) return t;
    let [h, m] = t.split(":").map(Number);
    const ap = h >= 12 && h < 24 ? "PM" : "AM"; h = h % 12 || 12;
    return m ? `${h}:${String(m).padStart(2, "0")} ${ap}` : `${h} ${ap}`;
  };
  function nowInTZ() {
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: R.timezone || "America/Los_Angeles", weekday: "long", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date()).reduce((o, p) => (o[p.type] = p.value, o), {});
    return { day: parts.weekday, min: Number(parts.hour) * 60 + Number(parts.minute) };
  }
  const hoursReady = hours.length && !hasPH(hours);
  const byDay = Object.fromEntries(hours.map(h => [h.day, h]));
  const table = $("#hours-table");
  const dayRows = hours.map(h => {
    const tr = document.createElement("tr");
    const th = el("th", "", h.day); th.scope = "row";
    const td = el("td");
    if (h.closed) setText(td, "Closed");
    else td.append(el("span", "", fmt(h.open)), " – ", el("span", "", fmt(h.close)));
    tr.append(th, td);
    table.append(tr);
    return { day: h.day, tr, th };
  });

  function showToday(now) {
    dayRows.forEach(r => {
      const on = r.day === now.day, tag = r.th.querySelector(".today-tag");
      r.tr.classList.toggle("today", on);
      if (on && !tag) r.th.append(el("span", "today-tag", "Today"));
      if (!on && tag) tag.remove();
    });

    const todayH = byDay[now.day];
    const big = $("#today-hours");
    if (!todayH) setText(big, "See all hours");
    else if (todayH.closed) setText(big, "Closed today");
    else { big.textContent = ""; big.append(el("span", "", fmt(todayH.open)), " – ", el("span", "", fmt(todayH.close))); }

    const st = $("#status");
    if (hoursReady) {
      const yesterday = byDay[DAYS[(DAYS.indexOf(now.day) + 6) % 7]];
      let open = false, until = null, opensAt = null;
      if (todayH && !todayH.closed) {
        const o = toMin(todayH.open), c = toMin(todayH.close);
        open = c > o ? now.min >= o && now.min < c : now.min >= o;
        until = todayH.close;
        if (now.min < o) opensAt = todayH.open;
      }
      if (!open && yesterday && !yesterday.closed && toMin(yesterday.close) <= toMin(yesterday.open) && now.min < toMin(yesterday.close)) {
        open = true; until = yesterday.close;
      }
      st.textContent = open ? `Open now · until ${fmt(until)}` : opensAt ? `Closed now · opens at ${fmt(opensAt)}` : "Closed now";
      st.className = "status " + (open ? "open" : "closed");
      st.hidden = false;
    } else if (R.draft) {
      setText(st, "[Open now / Closed now]"); st.classList.add("status"); st.hidden = false;
    }
  }

  /* ---------- Today's special (by day of week, Temecula time) ---------- */
  const hhmm = v => typeof v === "string" && /^\d{1,2}:\d{2}$/.test(v.trim());
  function showSpecial(now) {
    const todaySp = (Array.isArray(R.specials) ? R.specials : []).find(d => d && d.day === now.day);
    let title = "", text = "", when = "";
    if (todaySp && real(todaySp.text)) {
      const from = hhmm(todaySp.from) ? todaySp.from.trim() : "", until = hhmm(todaySp.until) ? todaySp.until.trim() : "";
      // Hidden once the time window has ended for the day; it comes back next week.
      if (!until || now.min < toMin(until)) {
        title = real(todaySp.title) ? todaySp.title : "";
        text = todaySp.text;
        when = from && until ? (now.min < toMin(from) ? `Today from ${fmt(from)} to ${fmt(until)}` : `On now, until ${fmt(until)}`)
          : until ? `Today until ${fmt(until)}` : from ? `Today from ${fmt(from)}` : "All day today";
      }
    } else if (real(R.specialFallback)) text = R.specialFallback;
    [["#special-title", title], ["#special-text", text], ["#special-when", when]].forEach(([sel, t]) => { setText($(sel), t); show($(sel), t); });
    show($("#special"), text); // Nothing to show today: the whole box is gone.
  }

  /* ---------- Keep the time-based parts right on a page left open ---------- */
  // Everything uses one reading of the clock, so "Open now", today's hours and the special always agree.
  let shownAt = "";
  function refreshTime() {
    const now = nowInTZ(), key = now.day + now.min;
    if (key === shownAt) return;
    shownAt = key;
    showToday(now);
    showSpecial(now);
  }
  // Runs just after each new minute, and again when the visitor comes back to the page.
  (function everyMinute() {
    refreshTime();
    setTimeout(everyMinute, 60050 - Date.now() % 60000);
  })();
  document.addEventListener("visibilitychange", () => { if (!document.hidden) refreshTime(); });
  addEventListener("pageshow", refreshTime);

  /* ---------- Address, directions, map, listings ---------- */
  const fillAddr = node => {
    node.append(el("span", "", R.address.street), el("br"), el("span", "", `${R.address.city}, ${R.address.state} ${R.address.zip}`));
  };
  fillAddr($("#addr")); fillAddr($("#quick-addr"));
  $("#foot-addr").append(el("span", "", addrLine(R.address)));
  const dest = encodeURIComponent(addrLine(R.address));
  const dirLinks = [
    ["Google Maps", `https://www.google.com/maps/dir/?api=1&destination=${dest}`],
    ["Apple Maps", `https://maps.apple.com/?daddr=${dest}`],
  ];
  ["#quick-dir", "#visit-dir"].forEach((sel, k) => {
    const box = $(sel);
    if (k === 0) box.append(el("span", "dir-label", "Get directions:"));
    dirLinks.forEach(([label, url]) => {
      const a = el("a", "chip", k === 0 ? label : `Directions in ${label}`);
      if (addressReady) { a.href = url; a.target = "_blank"; a.rel = "noopener"; a.setAttribute("aria-label", `Get directions in ${label} (opens in a new tab)`); }
      else disable(a);
      box.append(a);
    });
  });

  // Map loads from Google only when the visitor asks for it: faster page, no third-party cookies until then.
  const map = $("#map");
  if (addressReady) {
    const b = el("button", "map-load");
    b.type = "button";
    b.append(el("strong", "", "Show map"), el("span", "", "Loads Google Maps"));
    b.addEventListener("click", () => {
      const f = document.createElement("iframe");
      f.src = `https://www.google.com/maps?q=${dest}&output=embed`;
      f.referrerPolicy = "no-referrer-when-downgrade";
      f.title = `Map showing ${name}`;
      map.textContent = ""; map.append(f);
    });
    map.append(b);
  } else {
    map.append(el("div", "map-ph", "The map appears here once the street address is added."));
  }

  const listings = [["Yelp", R.links && R.links.yelp, "Yelp"], ["Google", R.links && R.links.google, "Google"], ["Apple Maps", R.links && R.links.apple, "Apple Maps"]];
  const ll = $("#listing-links");
  listings.forEach(([label, url, text]) => {
    if (!real(url) && !R.draft) return;
    const a = el("a", "chip", real(url) ? text : `${text} (link added at launch)`);
    if (real(url)) { a.href = url; a.target = "_blank"; a.rel = "noopener"; }
    else disable(a);
    ll.append(a);
  });
  show($("#listings"), ll.children.length);

  /* ---------- Menu (categories open and close) ---------- */
  const menu = Array.isArray(R.menu) ? R.menu : [];
  const cats = $("#cats"), body = $("#menu-body");
  // "12.50" -> "$12.50".  "S 8.99 / L 12.99" -> "S $8.99 / L $12.99".  Words stay as written.
  const priceText = p => {
    const raw = p == null ? "" : String(p).trim();
    if (!raw) return raw;
    if (/^\$?\d+(\.\d{1,2})?$/.test(raw)) return "$" + raw.replace(/^\$/, "");
    return raw.replace(/(^|[\s\[\]\/])\$?(\d+\.\d{2})(?!\d)/g, "$1$$$2");
  };
  menu.forEach((c, i) => {
    if (!c || !Array.isArray(c.items)) return;
    const id = "cat-" + i;
    const chip = el("a", "chip", c.category); chip.href = "#" + id; chip.dataset.target = id;
    cats.append(chip);

    const det = document.createElement("details");
    det.className = "cat"; det.id = id;
    if (i === 0) det.open = true;
    const sum = document.createElement("summary");
    const n = c.items.length;
    sum.append(el("span", "cat-name", c.category), el("span", "cat-count", `${n} item${n === 1 ? "" : "s"}`));
    const chev = el("span", "chev"); chev.setAttribute("aria-hidden", "true");
    sum.append(chev);
    det.append(sum);

    const panel = el("div", "cat-panel");
    if (c.note && String(c.note).trim()) panel.append(el("p", "cat-note", c.note));
    const ul = el("ul", "items");
    c.items.forEach(it => {
      if (!it) return;
      const li = el("li", "item");
      const pic = photo(it.photo, it.alt || it.name, 264, 264, { tiny: true });
      if (pic) {
        const slot = el("div", "item-photo"); slot.dataset.photoSlot = "";
        slot.append(pic); li.append(slot); li.classList.add("has-photo");
      }
      const b = el("div", "item-body");
      const head = el("div", "item-head");
      const nm = el("h4", "item-name", it.name);
      if (it.badge && String(it.badge).trim()) { nm.append(" ", el("span", "badge", it.badge)); li.classList.add("featured"); }
      const pr = el("span", "item-price", priceText(it.price));
      if (/\//.test(pr.textContent)) { pr.classList.add("multi"); head.classList.add("multi"); }
      head.append(nm, pr);
      b.append(head);
      if (it.description && String(it.description).trim()) b.append(el("p", "item-desc", it.description));
      li.append(b);
      ul.append(li);
    });
    panel.append(ul);
    const foot = el("div", "cat-call");
    const line = el("span", "", "Order by phone: ");
    line.append(el("strong", "", R.phone || ""));
    foot.append(line, callButton(`Call to order from ${unwrap(c.category)}`));
    panel.append(foot);
    det.append(panel);
    body.append(det);
  });
  show(cats, menu.length > 1);

  /* ---------- Menu top slideshow: slow, faded photos behind the heading and buttons ---------- */
  (function slides() {
    const box = $("#menu-slides"), top = $("#menu-top");
    const list = (Array.isArray(R.menuSlides) ? R.menuSlides : []).filter(s => s && real(s.src));
    if (!box || !list.length) { if (box) box.hidden = true; return; }
    top.classList.add("has-slides");
    const phone = matchMedia("(max-width: 700px)").matches;
    const imgs = list.map(s => {
      const im = document.createElement("img");
      im.alt = ""; im.decoding = "async";
      im.style.objectPosition = typeof s.focus === "string" && s.focus.trim() ? s.focus : "center";
      im.dataset.src = phone && real(s.small) ? s.small : s.src;
      im.onerror = () => { im.dataset.bad = "1"; im.classList.remove("on"); };
      box.append(im); return im;
    });
    const load = im => { if (im && !im.src) im.src = im.dataset.src; };
    load(imgs[0]); imgs[0].classList.add("on");
    // One still photo for reduced motion, or when there is only one.
    if (calm || imgs.length < 2) return;
    let i = 0, timer = null, seen = false;
    const stop = () => { clearInterval(timer); timer = null; };
    const step = () => {
      const live = imgs.filter(im => !im.dataset.bad);
      if (live.length < 2) return stop();
      const cur = live[i % live.length]; i = (i + 1) % live.length;
      const nxt = live[i]; load(live[(i + 1) % live.length]);
      nxt.classList.add("on"); cur.classList.remove("on");
    };
    const start = () => { if (!timer && seen && !document.hidden) { load(imgs[1]); timer = setInterval(step, 7000); } };
    // Only runs while the menu top is on screen and the tab is visible (saves data and battery on phones).
    new IntersectionObserver(es => { seen = es[0].isIntersecting; seen ? start() : stop(); }).observe(top);
    document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
  })();

  const allCats = () => $$("#menu-body details");
  const toggleAll = $("#toggle-all");
  const syncToggle = () => {
    const allOpen = allCats().every(d => d.open);
    toggleAll.textContent = allOpen ? "Close all" : "Open all";
    toggleAll.setAttribute("aria-expanded", String(allOpen));
  };
  toggleAll.addEventListener("click", () => {
    const open = !allCats().every(d => d.open);
    allCats().forEach(d => { d.open = open; });
    syncToggle();
  });
  allCats().forEach(d => d.addEventListener("toggle", syncToggle));
  syncToggle();
  show(toggleAll, menu.length > 1);

  // Category shortcuts open the section, then scroll to it.
  const openCat = (id, focus) => {
    const d = document.getElementById(id);
    if (!d || d.tagName !== "DETAILS") return;
    d.open = true;
    d.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
    if (focus) d.querySelector("summary").focus({ preventScroll: true });
  };
  cats.addEventListener("click", e => {
    const a = e.target.closest("a[data-target]");
    if (!a) return;
    e.preventDefault();
    history.replaceState(null, "", "#" + a.dataset.target);
    openCat(a.dataset.target, true);
  });
  if (/^#cat-\d+$/.test(location.hash)) openCat(location.hash.slice(1), false);
  else if (/^#[\w-]+$/.test(location.hash)) {
    // The page is built after the browser's own jump to #menu etc., so jump again once it's ready.
    const t = document.getElementById(location.hash.slice(1));
    if (t && !t.hidden) requestAnimationFrame(() => t.scrollIntoView());
  }

  /* ---------- Photo slideshow ---------- */
  const track = $("#track");
  (R.photos || []).forEach(p => {
    const pic = photo(p.src, p.alt, 1200, 1500, { sample: "Photo: one of your dishes" });
    if (!pic) return;
    const fig = document.createElement("figure"); fig.dataset.photoSlot = "";
    const frame = el("div", "frame"); frame.append(pic); fig.append(frame);
    if (p.caption && String(p.caption).trim() && (R.draft || real(p.caption))) fig.append(el("figcaption", "", p.caption));
    track.append(fig);
  });
  show($("#gallery"), track.children.length);
  const slides = () => [...track.children];
  const counter = $("#counter");
  const arrows = $$(".arrow");
  function syncSlides() {
    const s = slides(); if (!s.length) return;
    const step = s[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
    const idx = Math.min(s.length - 1, Math.round(track.scrollLeft / step));
    counter.textContent = `${idx + 1} / ${s.length}`;
    arrows[0].disabled = track.scrollLeft <= 2;
    arrows[1].disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  }
  arrows.forEach(b => b.addEventListener("click", () => {
    const s = slides()[0]; if (!s) return;
    const step = s.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
    track.scrollBy({ left: Number(b.dataset.dir) * step, behavior: calm ? "auto" : "smooth" });
  }));
  track.addEventListener("keydown", e => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); arrows[e.key === "ArrowRight" ? 1 : 0].click(); }
  });
  track.addEventListener("scroll", () => requestAnimationFrame(syncSlides), { passive: true });
  addEventListener("resize", syncSlides);
  syncSlides();
  show($(".track-nav"), slides().length > 1);

  /* ---------- Our Story (hidden on the live site when empty) ---------- */
  const story = (R.story || []).filter(p => p && String(p).trim());
  story.forEach(p => $("#story-body").append(el("p", "", p)));
  if (R.storyQuote && String(R.storyQuote).trim() && (R.draft || real(R.storyQuote))) {
    setText($("#story-quote-text"), R.storyQuote);
    const by = R.storyQuoteBy && String(R.storyQuoteBy).trim() ? R.storyQuoteBy : "";
    setText($("#story-quote-by"), by); show($("#story-quote-by"), by);
    show($("#story-quote"), true);
  }
  const sp = $("#story-photos");
  (R.storyPhotos || []).slice(0, 2).forEach((p, k) => {
    const pic = photo(p.src, p.alt, 900, 1100, { sample: k ? "Photo: the family, or the kitchen" : "Photo: the family at the restaurant" });
    if (!pic) return;
    const fig = document.createElement("figure"); fig.dataset.photoSlot = "";
    const frame = el("div", "frame"); frame.append(pic); fig.append(frame);
    if (p.caption && String(p.caption).trim() && (R.draft || real(p.caption))) fig.append(el("figcaption", "", p.caption));
    sp.append(fig);
  });
  sp.classList.toggle("one", sp.children.length === 1);
  show(sp, sp.children.length);
  const storyOn = R.draft ? story.length > 0 : story.some(real);
  show($("#story"), storyOn);
  $$("[data-story-link]").forEach(a => show(a, storyOn));

  /* ---------- Reviews: links only, to the restaurant's own Yelp and Google pages ---------- */
  // No review text is copied onto this site. Hidden when both links are empty.
  const rl = $("#review-links");
  [["yelp", "See our reviews on Yelp"], ["google", "Read our Google reviews"]].forEach(([k, label]) => {
    const url = R.links && R.links[k];
    if (!real(url) && !(R.draft && isPH(url))) return;
    const a = el("a", "btn btn-ghost review-link", label);
    if (real(url)) { a.href = url; a.target = "_blank"; a.rel = "noopener"; a.setAttribute("aria-label", label + " (opens in a new tab)"); }
    else { disable(a); a.append(el("span", "soon", "link added at launch")); }
    rl.append(a);
  });
  show($("#reviews"), rl.children.length);
  // Yelp award above the buttons (yelpAward in content.js). Empty heading = hidden.
  const award = R.yelpAward && typeof R.yelpAward === "object" ? R.yelpAward : {};
  if (real(award.heading)) {
    $("#award-h").textContent = award.heading;
    $("#award-text").textContent = real(award.text) ? award.text : "";
    show($("#award-text"), real(award.text));
    show($("#award"), true);
  }

  /* ---------- Catering ---------- */
  const C = R.catering && typeof R.catering === "object" ? R.catering : {};
  const catOn = real(C.intro);
  if (catOn) {
    setText($("#catering-h"), real(C.title) ? C.title : "Catering");
    setText($("#catering-intro"), C.intro);
    (Array.isArray(C.events) ? C.events : []).filter(v => v && String(v).trim()).forEach(v => $("#catering-events").append(el("li", "", v)));
    show($("#catering-events"), $("#catering-events").children.length);
    if (C.note && String(C.note).trim()) setText($("#catering-note"), C.note); else $("#catering-note").hidden = true;
    // Optional photo behind the box. No photo, or a missing file: the box stays plain dark.
    if (real(C.photo)) {
      const box = $("#catering .catering-inner"), im = document.createElement("img");
      im.className = "catering-photo"; im.alt = ""; im.loading = "lazy"; im.decoding = "async";
      im.onerror = () => { im.hidden = true; box.classList.remove("has-photo"); };
      im.src = C.photo;
      box.classList.add("has-photo"); box.prepend(im);
    }
  }
  show($("#catering"), catOn);
  $$("[data-catering-link]").forEach(a => show(a, catOn));

  /* ---------- Clips: muted, looping, play only while on screen ---------- */
  const grid = $("#clip-grid");
  const clips = (R.clips || []).filter(c => c && real(c.src));
  const io = "IntersectionObserver" in window && !calm
    ? new IntersectionObserver(es => es.forEach(e => { e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause(); }), { threshold: 0.4 })
    : null;
  clips.forEach(c => {
    const fig = document.createElement("figure");
    const v = document.createElement("video");
    v.src = c.src; v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none";
    v.setAttribute("muted", ""); v.width = 540; v.height = 960;
    if (c.poster) v.poster = c.poster;
    if (!io) v.controls = true; else io.observe(v);
    v.setAttribute("aria-label", c.label || "Short video clip");
    fig.append(v);
    if (c.label) fig.append(el("figcaption", "", c.label));
    grid.append(fig);
  });
  // No clips: the whole section stays hidden.
  show($("#clips"), grid.children.length);

  /* ---------- Restaurant data for Google (schema.org), built from this file ---------- */
  if (real(R.name) && phoneReady && addressReady) {
    const base = site || location.href;
    const abs = src => { try { return new URL(src, base).href; } catch (e) { return src; } };
    const ld = {
      "@context": "https://schema.org", "@type": "Restaurant",
      name: R.name, telephone: R.phone,
      address: { "@type": "PostalAddress", streetAddress: R.address.street, addressLocality: R.address.city, addressRegion: R.address.state, postalCode: R.address.zip, addressCountry: "US" },
    };
    if (site) ld.url = site;
    if (real(R.cuisine)) ld.servesCuisine = R.cuisine;
    const imgs = [hp.src].concat((R.photos || []).map(p => p && p.src)).filter(real).map(abs);
    if (imgs.length) ld.image = imgs;
    const realPays = pays.filter(real);
    if (realPays.length) ld.paymentAccepted = realPays.join(", ");
    if (hoursReady) ld.openingHoursSpecification = hours.filter(h => !h.closed).map(h => ({
      "@type": "OpeningHoursSpecification", dayOfWeek: "https://schema.org/" + h.day, opens: h.open, closes: h.close,
    }));
    const same = ["yelp", "google", "apple"].map(k => R.links && R.links[k]).filter(real);
    if (same.length) ld.sameAs = same;
    const sections = menu.filter(c => c && real(c.category) && Array.isArray(c.items)).map(c => ({
      "@type": "MenuSection", name: c.category,
      hasMenuItem: c.items.filter(it => it && real(it.name)).map(it => {
        const mi = { "@type": "MenuItem", name: it.name };
        if (real(it.description)) mi.description = it.description;
        if (real(it.photo)) mi.image = abs(it.photo);
        const p = String(it.price || "").replace(/^\$/, "");
        if (/^\d+(\.\d{1,2})?$/.test(p)) mi.offers = { "@type": "Offer", price: p, priceCurrency: "USD" };
        return mi;
      }),
    })).filter(s => s.hasMenuItem.length);
    if (sections.length) ld.hasMenu = { "@type": "Menu", hasMenuSection: sections };
    const s = document.createElement("script");
    s.type = "application/ld+json"; s.textContent = JSON.stringify(ld);
    document.head.append(s);
  }
}
