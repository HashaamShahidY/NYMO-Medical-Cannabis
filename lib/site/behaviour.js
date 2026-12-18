/* NYMO Medical Cannabis: interactive product screens (fictional data only).
   Each block is driven by a data-attribute and works without the others. */
// Ported to Next.js: called by <NymoBehaviour/> after initCore, once per page view.
export function initSite(signal) {
  "use strict";
  var d = document, $ = function (s, c) { return (c || d).querySelector(s); }, $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var track = function (e, x) { window.nymoTrack && window.nymoTrack(e, x || {}); };
  function flash(el) { if (reduce || !el) return; el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }
  function nowTime(addMin) { var t = new Date(Date.now() + (addMin || 0) * 60000); return t.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }); }

  /* ---------- 1. Clinic + pharmacy screens share one prescription ---------- */
  var STAGES = [
    { clinic: "Approved by prescriber", pmr: "Not received", pill: "pill-grey", act: "clinic", label: "Send to pharmacy" },
    { clinic: "Sent to pharmacy", pmr: "Received", pill: "pill-info", act: "pmr", label: "Complete clinical check" },
    { clinic: "Clinical check complete", pmr: "Checked", pill: "pill-info", act: "pmr", label: "Mark as dispensed" },
    { clinic: "Dispensed", pmr: "Dispensed", pill: "pill-ok", act: "pmr", label: "Dispatch to patient" },
    { clinic: "Dispatched to patient", pmr: "Dispatched", pill: "pill-ok", act: "done", label: "Replay" }
  ];
  $$("[data-rx-demo]").forEach(function (box) {
    var stage = 0, times = [];
    var cBtn = $("[data-act=clinic]", box), pBtn = $("[data-act=pmr]", box);
    var cTl = $$("[data-tl=clinic] li", box), pRow = $("[data-pmr-row]", box), pPill = $("[data-pmr-status]", box), cPill = $("[data-clinic-status]", box);
    var link = $(".rx-link", box), live = $("[data-live]", box);
    function render(sync) {
      var s = STAGES[stage];
      cTl.forEach(function (li, i) {
        li.className = i < stage ? "done" : i === stage ? "now" : "";
        var sm = $("small", li); if (sm) sm.textContent = times[i] ? times[i] : i <= stage ? "" : "Pending";
      });
      cPill.textContent = s.clinic; cPill.className = "pill " + (stage >= 3 ? "pill-ok" : "pill-info");
      pPill.textContent = s.pmr; pPill.className = "pill " + s.pill;
      pRow.classList.toggle("is-new", stage >= 1);
      cBtn.disabled = s.act !== "clinic"; cBtn.hidden = stage > 0;
      pBtn.disabled = stage === 0;
      $("span", pBtn).textContent = stage === 0 ? "Waiting for clinic" : s.label;
      live.textContent = "Prescription NX-20418: " + s.clinic + ". Both screens updated.";
      if (sync) { flash(cPill); flash(pPill); if (link && !reduce) { link.classList.remove("go"); void link.offsetWidth; link.classList.add("go", stage % 2 ? "rtl" : "ltr"); } }
    }
    function advance() {
      if (stage === STAGES.length - 1) { stage = 0; times = [nowTime(-40)]; render(false); return; }
      stage++; times[stage] = nowTime(-40 + stage * 9); render(true);
      track("hero_demo_step", { stage: STAGES[stage].clinic });
      var g = box.closest("section") && box.closest("section").querySelector("canvas[data-globe]");
      var route = [null, ["Clinic", "Pharmacy"], ["Prescriber", "Pharmacy"], ["Pharmacy", "Clinic"], ["Pharmacy", "Patient"]][stage];
      if (g && g.nymoSend && route) g.nymoSend(route[0], route[1]);
    }
    times[0] = nowTime(-40);
    cBtn.addEventListener("click", advance, { signal: signal }); pBtn.addEventListener("click", advance, { signal: signal });
    render(false);
  });

  /* ---------- 2. Hub diagram: who sees what ---------- */
  $$("[data-hub]").forEach(function (hub) {
    var nodes = $$(".hub-node", hub), cap = $(".hub-cap", hub.parentElement);
    function sel(n) {
      nodes.forEach(function (x) { x.setAttribute("aria-pressed", x === n ? "true" : "false"); });
      $$("svg.lines line", hub).forEach(function (l) { l.classList.toggle("on", l.dataset.k === n.dataset.k); });
      cap.innerHTML = "<b>" + n.dataset.label + ":</b> " + n.dataset.sees;
    }
    nodes.forEach(function (n) { n.addEventListener("click", function () { sel(n); track("hub_select", { node: n.dataset.k }); }, { signal: signal }); });
    sel(nodes[0]);
  });

  /* ---------- 3. MDT: select a case, record the decision ---------- */
  $$("[data-mdt]").forEach(function (m) {
    var rows = $$("tr[data-row]", m), out = $("[data-mdt-out]", m), name = $("[data-mdt-name]", m);
    var choices = $$("[data-decision]", m), rec = $("[data-mdt-record]", m), reason = $("[data-mdt-reason]", m);
    var state = {};
    function pick(r) {
      rows.forEach(function (x) { x.setAttribute("aria-selected", x === r ? "true" : "false"); });
      name.textContent = r.dataset.name;
      choices.forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
      rec.disabled = true; show(r.dataset.name);
    }
    function show(n) {
      var s = state[n];
      out.innerHTML = s ? '<span class="pill pill-ok">Decision recorded</span><div class="kv"><dt>Outcome</dt><dd>' + s.o + "</dd><dt>Reason</dt><dd>" + s.r + "</dd><dt>Present</dt><dd>Dr S. Hale (chair), Dr P. Imani, R. Cole (pharmacist)</dd><dt>Recorded</dt><dd>" + s.t + "</dd></div>" : '<span class="pill pill-grey">No decision yet</span><p class="scr-sub" style="margin-top:8px">Choose an outcome to record it on the patient\'s record.</p>';
    }
    rows.forEach(function (r) { r.addEventListener("click", function () { pick(r); }, { signal: signal }); r.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(r); } }, { signal: signal }); });
    choices.forEach(function (c) { c.addEventListener("click", function () { choices.forEach(function (x) { x.setAttribute("aria-pressed", x === c ? "true" : "false"); }); rec.disabled = false; }, { signal: signal }); });
    rec.addEventListener("click", function () {
      var c = choices.filter(function (x) { return x.getAttribute("aria-pressed") === "true"; })[0]; if (!c) return;
      var n = name.textContent;
      state[n] = { o: c.textContent.trim(), r: c.dataset.reason, t: "Today " + nowTime() + " · Case review" };
      var row = rows.filter(function (r) { return r.dataset.name === n; })[0];
      $(".pill", row).className = "pill pill-ok"; $(".pill", row).textContent = "Decided";
      show(n); flash(out); rec.disabled = true; track("mdt_record", {});
    }, { signal: signal });
    pick(rows[0]);
  });

  /* ---------- 4. Repeat requests linked to review ---------- */
  $$("[data-repeats]").forEach(function (r) {
    var seg = $$(".seg button", r), rows = $$("tbody tr", r);
    seg.forEach(function (b) {
      b.addEventListener("click", function () {
        seg.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        rows.forEach(function (row) { row.hidden = b.dataset.f !== "all" && row.dataset.s !== b.dataset.f; });
      }, { signal: signal });
    });
    $$("[data-send-form]", r).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var row = btn.closest("tr"); var p = $(".pill", row);
        p.className = "pill pill-info"; p.textContent = "Form sent " + nowTime();
        btn.replaceWith(Object.assign(d.createElement("span"), { className: "scr-sub", textContent: "Awaiting patient" }));
        flash(p); track("repeat_form_sent", {});
      }, { signal: signal });
    });
  });

  /* ---------- 5. Controlled drug stock ---------- */
  $$("[data-cd]").forEach(function (c) {
    var rows = $$("tr[data-row]", c), det = $("[data-cd-detail]", c);
    function pick(row) {
      rows.forEach(function (x) { x.setAttribute("aria-selected", x === row ? "true" : "false"); });
      det.innerHTML = '<div class="kv"><dt>Batch</dt><dd>' + row.dataset.batch + "</dd><dt>Expiry</dt><dd>" + row.dataset.exp + "</dd><dt>Running balance</dt><dd>" + row.dataset.qty + "</dd><dt>Last entry</dt><dd>" + row.dataset.last + "</dd></div>";
    }
    rows.forEach(function (row) { row.addEventListener("click", function () { pick(row); }, { signal: signal }); row.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(row); } }, { signal: signal }); });
    $$("[data-po]", c).forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.stopPropagation();
        var p = $(".pill", b.closest("tr")); p.className = "pill pill-info"; p.textContent = "PO-" + (4100 + Math.floor(Math.random() * 800)) + " raised";
        b.remove(); flash(p); track("cd_po_raised", {});
      }, { signal: signal });
    });
    pick(rows[0]);
  });

  /* ---------- 6. Patient portal phones ---------- */
  $$("[data-portal]").forEach(function (p) {
    var req = $("[data-repeat-req]", p), st = $("[data-repeat-status]", p);
    if (req) req.addEventListener("click", function () {
      req.hidden = true; st.hidden = false; flash(st); track("portal_repeat_request", {});
    }, { signal: signal });
    $$("[data-task]", p).forEach(function (t) {
      t.addEventListener("click", function () {
        var on = t.getAttribute("aria-pressed") !== "true";
        t.setAttribute("aria-pressed", on ? "true" : "false");
        var left = $$("[data-task][aria-pressed=false]", p).length, c = $("[data-tasks-left]", p);
        if (c) c.textContent = left ? left + " to do" : "All done";
      }, { signal: signal });
    });
  });

  /* ---------- 7. White-label: recolour a fictional clinic brand ---------- */
  $$("[data-brand]").forEach(function (b) {
    var sw = $$("[data-swatch]", b), host = $(".brand-demo", b);
    sw.forEach(function (s) {
      s.addEventListener("click", function () {
        sw.forEach(function (x) { x.setAttribute("aria-pressed", x === s ? "true" : "false"); });
        host.style.setProperty("--brand", s.dataset.swatch);
        $$("[data-brand-name]", host).forEach(function (n) { n.textContent = s.dataset.name; });
        track("whitelabel_swatch", { name: s.dataset.name });
      }, { signal: signal });
    });
  });

  /* ---------- 8. AI documentation: clinician approval ---------- */
  $$("[data-ai]").forEach(function (a) {
    var appr = $("[data-approve]", a), reset = $("[data-ai-reset]", a), out = $("[data-approved]", a), draftPill = $("[data-draft-pill]", a), edits = $$("mark[data-edit]", a);
    edits.forEach(function (m) {
      m.tabIndex = 0; m.setAttribute("role", "button"); m.title = "Click to accept the clinician's edit";
      function accept() { m.outerHTML = "<span class=\"accepted\">" + m.dataset.edit + "</span>"; }
      m.addEventListener("click", accept, { signal: signal }); m.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); accept(); } }, { signal: signal });
    });
    appr.addEventListener("click", function () {
      a.classList.add("is-approved"); out.hidden = false; $("[data-approved-time]", a).textContent = "Today, " + nowTime();
      draftPill.className = "pill pill-ok"; draftPill.textContent = "Approved"; appr.hidden = true; reset.hidden = false; flash(out); track("ai_approve", {});
    }, { signal: signal });
    reset.addEventListener("click", function () { a.classList.remove("is-approved"); out.hidden = true; draftPill.className = "pill pill-warn"; draftPill.textContent = "Draft for review"; appr.hidden = false; reset.hidden = true; }, { signal: signal });
  });

  /* ---------- 9. GP records checklist ---------- */
  $$("[data-gp]").forEach(function (g) {
    var b = $("[data-gp-request]", g);
    if (b) b.addEventListener("click", function () {
      $$("[data-missing]", g).forEach(function (li) { var p = $(".pill", li); p.className = "pill pill-info"; p.textContent = "Requested " + nowTime(); flash(p); });
      b.disabled = true; $("span", b).textContent = "Request sent to practice";
    }, { signal: signal });
  });

  /* ---------- 10. Pricing: quote builder ---------- */
  $$("[data-quote]").forEach(function (q) {
    var out = $("[data-q-summary]", q), link = $("[data-q-link]", q), size = $("[data-q-size]", q), sizeOut = $("[data-q-size-out]", q);
    q.addEventListener("submit", function (e) { e.preventDefault(); }, { signal: signal }); // builder only, nothing to send
    function upd() {
      var svc = ($("input[name=svc]:checked", q) || {}).value || "Clinic";
      var mods = $$("input[name=mod]:checked", q).map(function (x) { return x.value; });
      var team = +size.value, teamTxt = team >= 30 ? "30+ users" : team + (team === 1 ? " user" : " users");
      sizeOut.textContent = teamTxt;
      var inc = { "Clinic": ["NYMO Clinic", "NYMO Rx"], "Pharmacy": ["NYMO PMR"], "Clinic and pharmacy": ["NYMO Clinic", "NYMO Rx", "NYMO PMR"] }[svc];
      out.innerHTML = '<div class="q-line"><span>Service</span><b>' + svc + '</b></div><div class="q-line"><span>Team size</span><b>' + teamTxt + '</b></div><div class="q-line"><span>Core products</span><b>' + inc.join(", ") + '</b></div><div class="q-line"><span>Add-ons</span><b>' + (mods.length ? mods.join(", ") : "None yet") + "</b></div>";
      var pkg = svc + " | " + teamTxt + (mods.length ? " | " + mods.join(", ") : "");
      link.setAttribute("href", "/book-a-demo/?package=" + encodeURIComponent(pkg));
      $$("[data-svc-card]", q).forEach(function (c) { c.classList.toggle("on", c.querySelector("input").checked); });
    }
    q.addEventListener("input", upd, { signal: signal }); q.addEventListener("change", upd, { signal: signal }); upd();
  });
}
