(function () {
  "use strict";

  var root = document.querySelector("[data-blog-cards]");
  if (!root) return;

  var limit = root.getAttribute("data-limit") || "6";
  var grid = root.querySelector("[data-blog-grid]");
  var status = root.querySelector("[data-blog-status]");
  if (!grid) return;

  function esc(text) {
    return String(text == null ? "" : text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function cardHtml(post) {
    var media = post.image
      ? '<img class="blog-card__img" src="' +
        esc(post.image) +
        '" alt="" loading="lazy" decoding="async" width="640" height="427">'
      : '<span class="blog-card__ph" aria-hidden="true"><span class="blog-card__ph-mark"></span></span>';
    var chip = post.category
      ? '<span class="blog-card__chip">' + esc(post.category) + "</span>"
      : "";
    var mins = post.minutes ? esc(String(post.minutes)) + " min" : "";
    return (
      '<article class="blog-card">' +
      '<a class="blog-card__link" href="' +
      esc(post.link) +
      '" target="_blank" rel="noopener">' +
      '<span class="blog-card__media">' +
      media +
      chip +
      "</span>" +
      '<span class="blog-card__body">' +
      '<span class="blog-card__meta">' +
      (post.dateLabel ? "<time datetime=\"" + esc(post.date) + "\">" + esc(post.dateLabel) + "</time>" : "<span></span>") +
      (mins ? '<span class="blog-card__mins">' + mins + "</span>" : "") +
      "</span>" +
      "<h3 class=\"blog-card__title\">" +
      esc(post.title) +
      "</h3>" +
      (post.excerpt ? '<span class="blog-card__excerpt">' + esc(post.excerpt) + "</span>" : "") +
      '<span class="blog-card__more">Read <span class="blog-card__arrow" aria-hidden="true"></span></span>' +
      "</span></a></article>"
    );
  }

  fetch("/api/blog/posts?limit=" + encodeURIComponent(limit), {
    headers: { Accept: "application/json" },
  })
    .then(function (res) {
      if (!res.ok) throw new Error("bad status");
      return res.json();
    })
    .then(function (data) {
      var posts = (data && data.posts) || [];
      if (!posts.length) {
        root.hidden = true;
        return;
      }
      grid.innerHTML = posts.map(cardHtml).join("");
      if (status) status.hidden = true;
      root.hidden = false;
      root.classList.add("is-ready");
    })
    .catch(function () {
      root.hidden = true;
    });
})();
