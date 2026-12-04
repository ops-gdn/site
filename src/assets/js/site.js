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
  if (document.body.classList.contains("home") && OLD_ANCHORS[location.hash]) {
    location.replace("/briefs/001-huang-hearing/" + OLD_ANCHORS[location.hash]);
    return;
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

  /* 90 seconds / full brief */
  var root = document.documentElement;
  var modeBtns = document.querySelectorAll(".mode-btn");
  function setMode(mode, remember) {
    root.setAttribute("data-mode", mode);
    modeBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-mode") === mode)); });
    if (remember) { try { localStorage.setItem("gdn-mode", mode); } catch (e) { /* private mode: just don't remember */ } }
  }
  if (modeBtns.length) {
    var saved = null;
    try { saved = localStorage.getItem("gdn-mode"); } catch (e) { saved = null; }
    if (saved === "quick" || saved === "full") setMode(saved, false);
    modeBtns.forEach(function (b) {
      b.addEventListener("click", function () { setMode(b.getAttribute("data-mode"), true); });
    });
  }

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
