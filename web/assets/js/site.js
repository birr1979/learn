/* MUYA Online Technical Institute — shared header/footer, course data, forms. No dependencies. */
(function () {
  "use strict";

  // ---- Settings: change these in one place ----
  var CONTACT_EMAIL = "info@muyacourses.com"; // TODO: domain not registered yet — mailbox doesn't exist until it is.

  // ---- Icons (inline SVG, stroke = currentColor) ----
  var I = function (paths) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + "</svg>";
  };
  var ICONS = {
    bolt: I('<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>'),
    wrench: I('<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>'),
    home: I('<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>'),
    scissors: I('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/>'),
    leaf: I('<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>'),
    camera: I('<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>'),
    briefcase: I('<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>'),
    student: I('<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>'),
    globe: I('<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>'),
    video: I('<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>'),
    award: I('<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>'),
    users: I('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
    chart: I('<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>'),
    clock: I('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>'),
    phone: I('<rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>'),
    target: I('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>'),
    shield: I('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>'),
    menu: I('<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>')
  };

  // ---- Schools & courses (from the business plan's specialization list) ----
  var SCHOOLS = [
    { id: "electrical", name: "Electronics & Electrical", icon: "bolt",
      blurb: "Repair, wiring and clean energy for homes and businesses.",
      courses: [
        { name: "Electronics Repair (TV, PC, Phone)", desc: "Diagnose and repair TVs, computers and mobile phones — tools, components, soldering and fault-finding." },
        { name: "Electrical Installation", desc: "Safe residential and commercial wiring, circuits, protection devices and inspection." },
        { name: "Solar Energy Installation & Maintenance", desc: "Size, install and maintain solar PV systems, batteries and inverters." }
      ] },
    { id: "automotive", name: "Automotive & Metal Work", icon: "wrench",
      blurb: "Keep vehicles running and build with steel.",
      courses: [
        { name: "Automotive Mechanics", desc: "Engines, brakes, suspension and electrical systems — servicing and repair." },
        { name: "Welding & Metal Work", desc: "Arc and MIG welding, cutting, fabrication and workshop safety." }
      ] },
    { id: "construction", name: "Construction & Building", icon: "home",
      blurb: "The core trades behind every building project.",
      courses: [
        { name: "Masonry & Building Construction", desc: "Blockwork, concrete, foundations, finishing and reading plans." },
        { name: "Plumbing & Pipe Installation", desc: "Water supply, drainage, fixtures and pipe fitting." },
        { name: "Woodworking & Carpentry", desc: "Joinery, furniture making, roofing and finishing." }
      ] },
    { id: "fashion-food", name: "Fashion & Food", icon: "scissors",
      blurb: "Skills to start or grow a small business.",
      courses: [
        { name: "Tailoring & Fashion Design", desc: "Measuring, pattern making, cutting, sewing and garment design." },
        { name: "Baking & Food Preparation", desc: "Breads, pastries and food preparation with hygiene and costing." }
      ] },
    { id: "agriculture", name: "Agriculture", icon: "leaf",
      blurb: "Practical, profitable farming.",
      courses: [
        { name: "Animal Farming & Butchery", desc: "Livestock and poultry care, feeding, health, and hygienic meat processing." }
      ] },
    { id: "creative", name: "Creative & Digital", icon: "camera",
      blurb: "Design and media skills in demand everywhere.",
      courses: [
        { name: "Graphic Design & Printing", desc: "Design principles, layout, branding and print production." },
        { name: "Photography & Videography", desc: "Camera skills, lighting, editing and shooting for clients." }
      ] }
  ];

  var allCourses = [];
  SCHOOLS.forEach(function (s) {
    s.courses.forEach(function (c) { allCourses.push({ name: c.name, desc: c.desc, school: s }); });
  });

  // ---- Helpers ----
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  // ---- Header & footer ----
  var NAV = [
    ["index.html", "Home"],
    ["business.html", "For Business"],
    ["courses.html", "Courses"],
    ["admissions.html", "Admissions"],
    ["about.html", "About"],
    ["contact.html", "Contact"]
  ];
  var current = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  var brand =
    '<a class="brand" href="index.html" aria-label="MUYA Online Technical Institute — home">' +
    '<span class="brand-mark">M</span>' +
    '<span class="brand-text"><strong>MUYA</strong><span>ONLINE TECHNICAL INSTITUTE</span></span></a>';

  var header = $("#site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML =
      '<div class="container header-inner">' + brand +
      '<button class="nav-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="site-nav">' + ICONS.menu + "</button>" +
      '<nav class="nav" id="site-nav" aria-label="Main">' +
      NAV.map(function (n) {
        return '<a href="' + n[0] + '"' + (current === n[0] ? ' class="active" aria-current="page"' : "") + ">" + n[1] + "</a>";
      }).join("") +
      '<a class="btn btn-primary" href="business.html#request">Request training</a>' +
      "</nav></div>";
    var toggle = $(".nav-toggle", header), nav = $("#site-nav", header);
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var footer = $("#site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="container"><div class="footer-grid">' +
      '<div class="footer-brand">' + brand +
      '<p class="small">Practical online technical training — from Ethiopia to the world.</p></div>' +
      '<div><h4>Learn</h4><ul>' +
      '<li><a href="courses.html">Course catalog</a></li><li><a href="admissions.html">Admissions</a></li>' +
      '<li><a href="verify.html">Verify a certificate</a></li></ul></div>' +
      '<div><h4>Business</h4><ul>' +
      '<li><a href="business.html">Training for business</a></li><li><a href="business.html#request">Request training</a></li>' +
      '<li><a href="instructors.html">Teach with MUYA</a></li></ul></div>' +
      '<div><h4>Institute</h4><ul>' +
      '<li><a href="about.html">About us</a></li><li><a href="contact.html">Contact &amp; support</a></li></ul></div>' +
      '</div><div class="footer-bottom"><span>&copy; ' + new Date().getFullYear() +
      ' MUYA Online Technical Institute</span><span>Learn Skills. Build and Fix Stuff. Shape Your Future.</span></div></div>';
  }

  // ---- Icon placeholders: <span data-icon="bolt"></span> ----
  $all("[data-icon]").forEach(function (el) {
    var svg = ICONS[el.getAttribute("data-icon")];
    if (svg) el.innerHTML = svg;
  });

  // ---- Schools overview (home + about) ----
  $all("[data-schools]").forEach(function (root) {
    root.innerHTML = SCHOOLS.map(function (s) {
      return '<div class="card school"><div class="school-head"><span class="icon">' + ICONS[s.icon] + "</span><h3>" +
        esc(s.name) + '</h3></div><p class="muted small">' + esc(s.blurb) + '</p><ul class="course-list">' +
        s.courses.map(function (c) { return "<li>" + esc(c.name) + "</li>"; }).join("") +
        '</ul><p class="small" style="margin-top:12px"><a href="courses.html#' + s.id + '">See courses →</a></p></div>';
    }).join("");
  });

  // ---- Course catalog with filters ----
  var catalog = $("#catalog");
  if (catalog) {
    var filters = $("#filters");
    filters.innerHTML = '<button class="filter active" data-f="all">All courses</button>' +
      SCHOOLS.map(function (s) { return '<button class="filter" data-f="' + s.id + '">' + esc(s.name) + "</button>"; }).join("");

    var render = function (f) {
      var list = allCourses.filter(function (c) { return f === "all" || c.school.id === f; });
      catalog.innerHTML = list.map(function (c) {
        var q = encodeURIComponent(c.name);
        return '<div class="card course-card"><span class="icon">' + ICONS[c.school.icon] + "</span><h3>" + esc(c.name) +
          '</h3><div class="meta">' + esc(c.school.name) + " · Online · Certificate</div><p class=\"muted\">" + esc(c.desc) +
          '</p><div class="btn-row"><a class="btn btn-outline" href="admissions.html?course=' + q + '#interest">Register interest</a></div></div>';
      }).join("");
    };
    var setFilter = function (f) {
      $all(".filter", filters).forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-f") === f); });
      render(f);
    };
    filters.addEventListener("click", function (e) {
      var b = e.target.closest(".filter");
      if (b) setFilter(b.getAttribute("data-f"));
    });
    var hash = location.hash.replace("#", "");
    setFilter(SCHOOLS.some(function (s) { return s.id === hash; }) ? hash : "all");
  }

  // ---- Course <select> options ----
  $all("select[data-courses]").forEach(function (sel) {
    var html = '<option value="">Select a course…</option>';
    SCHOOLS.forEach(function (s) {
      html += '<optgroup label="' + esc(s.name) + '">' +
        s.courses.map(function (c) { return '<option value="' + esc(c.name) + '">' + esc(c.name) + "</option>"; }).join("") +
        "</optgroup>";
    });
    html += '<option value="Not sure yet">Not sure yet</option>';
    sel.innerHTML = html;
    var pre = new URLSearchParams(location.search).get("course");
    if (pre) sel.value = pre;
  });

  // ---- Forms: no server yet, so they open the visitor's email app with the details filled in ----
  $all("form[data-mail]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var lines = [];
      $all("input, select, textarea", form).forEach(function (f) {
        if (!f.name) return;
        var label = $('label[for="' + f.id + '"]', form);
        var val = f.type === "checkbox" ? (f.checked ? "Yes" : "No") : f.value;
        if (val) lines.push((label ? label.textContent.replace(/\s*\*$/, "") : f.name) + ": " + val);
      });
      var subject = form.getAttribute("data-mail");
      var href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
      window.location.href = href;
      var done = $(".form-done", form.parentNode);
      if (done) done.classList.remove("hidden");
    });
  });

  // ---- Certificate verification (placeholder until the LMS issues certificates) ----
  var vform = $("#verify-form");
  if (vform) {
    var p = new URLSearchParams(location.search).get("id");
    if (p) $("#cert-id").value = p;
    vform.addEventListener("submit", function (e) {
      e.preventDefault();
      var id = $("#cert-id").value.trim();
      var out = $("#verify-result");
      out.classList.remove("hidden");
      out.textContent = id
        ? "No certificate found for “" + id + "”. MUYA has not issued certificates yet — verification opens with our first graduating class."
        : "Please enter a certificate ID.";
    });
  }

  // ---- Email links ----
  $all("[data-email]").forEach(function (a) {
    a.href = "mailto:" + CONTACT_EMAIL;
    a.textContent = CONTACT_EMAIL;
  });
})();
