/* 渲染与交互 */
(function () {
  "use strict";

  /* 标记 JS 可用：仅此时才启用入场动效的初始隐藏态 */
  document.documentElement.classList.add("js");

  /* ---- 动态列表 ---- */
  var newsList = document.getElementById("newsList");
  if (newsList && typeof NEWS !== "undefined") {
    NEWS.forEach(function (item) {
      var wrap = document.createElement("details");
      wrap.className = "news-item";

      var sum = document.createElement("summary");
      sum.className = "news-summary";

      var meta = document.createElement("span");
      meta.className = "news-date mono";
      meta.textContent = item.date;

      var title = document.createElement("span");
      title.className = "news-title";
      title.textContent = item.title;

      var marker = document.createElement("span");
      marker.className = "news-marker mono";
      marker.setAttribute("aria-hidden", "true");
      marker.textContent = "+";

      sum.appendChild(meta);
      sum.appendChild(title);
      sum.appendChild(marker);

      var body = document.createElement("div");
      body.className = "news-body";
      body.textContent = item.body;

      wrap.appendChild(sum);
      wrap.appendChild(body);
      newsList.appendChild(wrap);
    });
  }

  /* ---- 发表列表 ---- */
  var pubList = document.getElementById("pubList");
  if (pubList && typeof PUBLICATIONS !== "undefined") {
    PUBLICATIONS.forEach(function (pub) {
      var li = document.createElement("li");
      li.className = "pub-item";

      var year = document.createElement("span");
      year.className = "pub-year mono";
      year.textContent = pub.year;

      var text = document.createElement("span");
      text.className = "pub-text";
      text.textContent = pub.text;

      li.appendChild(year);
      li.appendChild(text);
      pubList.appendChild(li);
    });
  }

  /* ---- 移动端菜单 ---- */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("siteNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---- 分区入场显现（尊重 reduced-motion） ---- */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var sections = document.querySelectorAll(".section");
  if (!reduceMotion && "IntersectionObserver" in window && sections.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    sections.forEach(function (s) { io.observe(s); });
  } else {
    sections.forEach(function (s) { s.classList.add("is-visible"); });
  }

  /* ---- 页脚年份 ---- */
  var year = document.getElementById("year");
  if (year) { year.textContent = String(new Date().getFullYear()); }
})();
