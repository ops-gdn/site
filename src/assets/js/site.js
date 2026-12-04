(function () {
  "use strict";

  /* Links into the old single-page site (dev.ops.gdn/#snark etc.) were shared before
     briefs had their own pages. Send them to the same spot on Brief 001 instead of
     dropping readers at the top of the front page. */
  var OLD_ANCHORS = {
    "#brief": "#folder", "#b-findings": "#key-findings", "#b-background": "#background",
    "#b-hearing": "#the-hearing-december-3-2026", "#b-evidence": "#what-the-evidence-shows-and-what-it-doesnt",
    "#b-gaps": "#gaps-and-loopholes", "#b-sources": "#sources",
    "#videos": "#videos", "#watch": "#watch", "#snark": "#snark"
  };
  /* The front page became one screen (just the folder); its old sections moved to
     their own pages. Links to them still arrive here, so send them on. */
  var MOVED = { "#briefs": "/briefs/", "#beds": "/about/#beds", "#about": "/about/#about" };
  if (document.body.classList.contains("home")) {
    if (OLD_ANCHORS[location.hash]) { location.replace("/briefs/001-huang-hearing/" + OLD_ANCHORS[location.hash]); return; }
    if (MOVED[location.hash]) { location.replace(MOVED[location.hash]); return; }
  }

  /* Reading progress */
  var bar = document.getElementById("progress");
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function flash(btn, text) {
    var msg = btn.parentNode.querySelector(".copied");
    if (!msg) return;
    msg.textContent = text;
    setTimeout(function () { msg.textContent = ""; }, 2600);
  }

  function copyText(text, btn) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      // execCommand returns false rather than throwing when the browser refuses;
      // saying "copied" then would be a lie the reader only finds when they paste.
      flash(btn, ok ? "copied ✓" : "Copy blocked — select the text instead.");
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { flash(btn, "copied ✓"); }, fallback);
    } else { fallback(); }
  }

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () { copyText(btn.getAttribute("data-copy"), btn); });
  });

  document.querySelectorAll("[data-share]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var url = btn.getAttribute("data-share");
      if (navigator.share) {
        navigator.share({ title: btn.getAttribute("data-share-title"), url: url }).catch(function () {});
      } else {
        copyText(url, btn);
      }
    });
  });

  /* Folders. The head script already chose open or closed before first paint; this
     only animates the change. Every path to the content (focus, a contents link, a
     click anywhere on the folder, simply scrolling to it) opens it, so nothing is
     ever left shut behind a cover. */
  var root = document.documentElement;
  var reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var folder = document.querySelector(".folder[data-folder]");
  function openFolder(instant) {
    if (!folder || folder.classList.contains("is-open") || folder.classList.contains("is-opening")) return;
    var inside = folder.querySelector(".folder-inside");
    if (instant || reduceMotion) { folder.classList.add("is-open"); inside.style.height = ""; return; }
    inside.style.height = inside.getBoundingClientRect().height + "px";
    folder.classList.add("is-opening");
    requestAnimationFrame(function () { inside.style.height = inside.scrollHeight + "px"; });
    // A timer, not transitionend: the transition may never fire (tab in the background,
    // style changed underneath), and a folder stuck half-open is worse than no animation.
    setTimeout(function () {
      folder.classList.remove("is-opening");
      folder.classList.add("is-open");
      inside.style.height = "";
    }, 1000);
  }
  if (folder) {
    if (root.getAttribute("data-folder") !== "closed") {
      folder.classList.add("is-open");
    } else {
      var cover = folder.querySelector(".cover");
      var fitCover = function () { folder.style.setProperty("--cover-h", cover.offsetHeight + "px"); };
      fitCover();
      window.addEventListener("resize", fitCover);
      // The cover is inert, so clicks land on the folder beneath it.
      folder.addEventListener("click", function (e) {
        if (folder.classList.contains("is-open")) return;
        e.preventDefault();
        openFolder(false);
      });
      folder.addEventListener("focusin", function () { openFolder(true); });
      document.querySelectorAll('.toc a[href^="#"], a[href="#file"]').forEach(function (a) {
        a.addEventListener("click", function () { openFolder(true); });
      });
      // Opens once a good share of the screen is folder. Measured directly on load and on
      // every scroll, not with IntersectionObserver thresholds: those are fractions of the
      // folder, and a closed folder on a phone is taller than three screens, so it sat
      // between thresholds and never opened. A layout shift after load (fonts) could also
      // leave it there with no further callback.
      var pending = false, armed = true;
      var check = function () {
        pending = false;
        if (!armed) return;
        var r = folder.getBoundingClientRect();
        var shown = Math.min(window.innerHeight, r.bottom) - Math.max(0, r.top);
        if (shown >= Math.min(r.height, window.innerHeight) * 0.3) {
          armed = false;
          window.removeEventListener("scroll", onScrollCheck);
          // A beat with the cover shut, so the reader sees it is a folder.
          setTimeout(function () { openFolder(false); }, 550);
        }
      };
      var onScrollCheck = function () { if (!pending) { pending = true; requestAnimationFrame(check); } };
      window.addEventListener("scroll", onScrollCheck, { passive: true });
      window.addEventListener("load", check);
      check();
    }
  }

  /* Reading settings. The head script already applied the saved choice; this ticks the
     matching boxes and saves changes. Default values remove the attribute rather than
     set it, so the default look is the plain stylesheet with nothing layered on. */
  var prefs = document.querySelector("[data-prefs]");
  if (prefs) {
    var note = prefs.querySelector("[data-prefs-note]");
    [["gdn-theme", "data-theme", "light"], ["gdn-size", "data-size", "m"]].forEach(function (p) {
      var current = root.getAttribute(p[1]) || p[2];
      prefs.querySelectorAll('input[name="' + p[0] + '"]').forEach(function (input) {
        input.checked = input.value === current;
        input.addEventListener("change", function () {
          if (input.value === p[2]) root.removeAttribute(p[1]); else root.setAttribute(p[1], input.value);
          // A new text size moves everything that was measured (the pinned header's
          // offset, the folder cover's height). They all re-measure on resize; without
          // this the wrong part of the header stayed pinned until the window changed.
          window.dispatchEvent(new Event("resize"));
          try { localStorage.setItem(p[0], input.value); }
          catch (e) { note.textContent = "This browser won't save it, so it lasts for this page only."; }
        });
      });
    });
    document.addEventListener("click", function (e) { if (prefs.open && !prefs.contains(e.target)) prefs.open = false; });
    prefs.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && prefs.open) { prefs.open = false; prefs.querySelector("summary").focus(); }
    });
    prefs.hidden = false;
  }

  /* Sticky header that shrinks: the header is position:sticky with a negative top equal to
     the height above its nav row, so the wordmark and tagline scroll away and the nav row
     stays pinned. Nothing changes height as you scroll. A header that resized itself would
     shorten the page under the reader, move the scroll position, and could flip back and
     forth at the threshold. The one-screen front page never scrolls, so it is left alone. */
  var mast = document.querySelector("header.mast");
  if (mast && !document.body.classList.contains("one-screen")) {
    var dateline = mast.querySelector(".dateline");
    var collapse = 0;
    var fitMast = function () {
      collapse = dateline.offsetTop;
      mast.style.setProperty("--mast-collapse", collapse + "px");
      // Jump links and the contents panel must clear the pinned bar, or headings land under it.
      root.style.setProperty("--bar-h", dateline.offsetHeight + "px");
      onStick();
    };
    var stickPending = false;
    var onStick = function () {
      stickPending = false;
      mast.classList.toggle("is-stuck", collapse > 0 && mast.getBoundingClientRect().top <= -collapse + 1);
    };
    window.addEventListener("scroll", function () { if (!stickPending) { stickPending = true; requestAnimationFrame(onStick); } }, { passive: true });
    window.addEventListener("resize", fitMast);
    // The webfont changes the wordmark's height after first layout; measure again then.
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitMast);
    fitMast();
  }

  /* Back to top, once the reader is well down a long page. Focus goes to the wordmark,
     so a keyboard reader starts again from the top too, not from the bottom of the page. */
  var toTop = document.querySelector("[data-to-top]");
  if (toTop) {
    var topPending = false;
    var showTop = function () {
      topPending = false;
      toTop.hidden = window.scrollY < window.innerHeight * 1.5;
    };
    window.addEventListener("scroll", function () { if (!topPending) { topPending = true; requestAnimationFrame(showTop); } }, { passive: true });
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      var mark = document.querySelector(".wordmark");
      if (mark) mark.focus({ preventScroll: true });
    });
    showTop();
  }

  /* Closed case files elsewhere (front page, next in the drawer): the cover swings open
     onto the sheet beneath, then the brief loads with its folder already open. A
     modified click (new tab, etc.) or reduced motion just follows the link. */
  document.querySelectorAll("[data-case] [data-open-folder]").forEach(function (link) {
    link.addEventListener("click", function (e) {
      if (reduceMotion || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var kase = link.closest("[data-case]");
      var href = link.getAttribute("href");
      e.preventDefault();
      kase.classList.add("is-opening");
      try { sessionStorage.setItem("gdn-opened", new URL(href, location.href).pathname); } catch (err) { /* opens with its own swing instead */ }
      setTimeout(function () { location.href = href; }, 720);
    });
  });

  /* Video desk: a facade until the reader presses play, so YouTube gets no request
     (and sets nothing) for readers who never watch. */
  var slot = document.querySelector("[data-player]");
  if (slot) {
    var facade = slot.querySelector("[data-facade]");
    var rows = document.querySelectorAll(".vrow");
    var current = rows[0];
    var play = function () {
      var ifr = document.createElement("iframe");
      ifr.src = "https://www.youtube-nocookie.com/embed/" + current.getAttribute("data-vid") + "?autoplay=1&rel=0";
      ifr.title = current.getAttribute("data-title");
      ifr.setAttribute("allow", "accelerometer; autoplay; encrypted-media; picture-in-picture");
      ifr.setAttribute("allowfullscreen", "");
      ifr.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      slot.innerHTML = "";
      slot.appendChild(ifr);
    };
    facade.addEventListener("click", play);
    rows.forEach(function (row) {
      row.addEventListener("click", function () {
        rows.forEach(function (r) { r.setAttribute("aria-pressed", "false"); });
        row.setAttribute("aria-pressed", "true");
        current = row;
        facade.querySelector("[data-facade-title]").textContent = row.getAttribute("data-title");
        facade.querySelector("[data-facade-meta]").textContent = row.getAttribute("data-meta") + " · Tap to play";
        slot.innerHTML = "";
        slot.appendChild(facade);
        facade.focus();
      });
    });
  }

  /* What-to-watch countdowns. Dates are calendar days, so compare calendar days in the
     reader's own timezone. A date that has passed says so: the old page went blank,
     which read the same as "nothing scheduled". */
  var today = new Date(); today.setHours(0, 0, 0, 0);
  document.querySelectorAll(".tl-item[data-date]").forEach(function (item) {
    var d = item.getAttribute("data-date").slice(0, 10).split("-");
    var when = new Date(+d[0], +d[1] - 1, +d[2]);
    var days = Math.round((when - today) / 86400000);
    var el = item.querySelector(".count");
    if (days < 0) { item.classList.add("done"); el.textContent = "— done"; }
    else if (days === 0) { item.classList.add("today"); el.textContent = "— today"; }
    else if (days === 1) { el.textContent = "— tomorrow"; }
    else { el.textContent = "— in " + days + " days"; }
  });
})();
