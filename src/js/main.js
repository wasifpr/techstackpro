// TechStackPro JavaScript — deliberately tiny vanilla JS (no framework).
// Jobs: theme toggle, mobile menu, blog search, reading progress,
// table of contents, copy buttons. Each block is independent and labelled.

// 1) Dark / light theme toggle (choice remembered in localStorage)
var themeBtn = document.getElementById("themeBtn");
function paintThemeIcon() {
  if (themeBtn) themeBtn.textContent =
    document.documentElement.dataset.theme === "light" ? "☀️" : "🌙";
}
paintThemeIcon();
if (themeBtn) themeBtn.addEventListener("click", function () {
  var next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
  paintThemeIcon();
});

// 2) Mobile menu open/close
var menuBtn = document.getElementById("menuBtn");
var mainNav = document.getElementById("mainNav");
if (menuBtn && mainNav) menuBtn.addEventListener("click", function () {
  var open = mainNav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
});

// 3) Blog search: hide post cards that don't match what you type
var search = document.getElementById("postSearch");
if (search) search.addEventListener("input", function () {
  var q = search.value.toLowerCase();
  document.querySelectorAll("[data-search]").forEach(function (card) {
    card.style.display = card.dataset.search.toLowerCase().includes(q) ? "" : "none";
  });
});

// 4) Reading-progress bar on posts (element only exists on post pages)
var progress = document.getElementById("progressBar");
if (progress) {
  var paintProgress = function () {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  };
  window.addEventListener("scroll", paintProgress, { passive: true });
  paintProgress();
}

// 5) Table of contents: built from the post's own ## headings.
//    Also gives every heading an id so links like #step-1 work.
var tocList = document.getElementById("tocList");
var postBody = document.querySelector(".post-body");
if (tocList && postBody) {
  var headings = postBody.querySelectorAll("h2");
  if (headings.length < 2) {
    document.getElementById("toc").style.display = "none";
  } else {
    headings.forEach(function (h, i) {
      if (!h.id) h.id = "section-" + (i + 1) + "-" +
        h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = h.textContent;
      li.appendChild(a);
      tocList.appendChild(li);
    });
  }
}

// 6) Copy buttons on code blocks + "Copy link" share button
document.querySelectorAll(".post-body pre").forEach(function (pre) {
  var btn = document.createElement("button");
  btn.className = "copy-btn";
  btn.type = "button";
  btn.textContent = "Copy";
  btn.addEventListener("click", function () {
    navigator.clipboard.writeText(pre.innerText.replace(/^Copy\n/, "")).then(function () {
      btn.textContent = "Copied ✓";
      setTimeout(function () { btn.textContent = "Copy"; }, 1600);
    });
  });
  pre.appendChild(btn);
});
var copyLink = document.getElementById("copyLinkBtn");
if (copyLink) copyLink.addEventListener("click", function () {
  navigator.clipboard.writeText(window.location.href).then(function () {
    copyLink.textContent = "Link copied ✓";
    setTimeout(function () { copyLink.textContent = "Copy link"; }, 1600);
  });
});

// 7) Homepage news strip: show today's date (element only exists on home)
var todayLine = document.getElementById("todayLine");
if (todayLine) {
  var today = new Date().toLocaleDateString("en-GB", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });
  todayLine.textContent = today + " · Latest in enterprise IT, AI & cybersecurity";
}
