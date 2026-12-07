// Draws the publication cards from the list in publications.js.
// You normally don't need to edit this file.

(function () {
  var catalog = document.getElementById("catalog");
  var pubs = window.PUBLICATIONS;

  function safeUrl(url) {
    return /^https?:\/\//i.test(url || "") ? url : null;
  }

  function makeLink(label, url) {
    var href = safeUrl(url);
    if (!href) return null;
    var a = document.createElement("a");
    a.href = href;
    a.target = "view";
    a.rel = "noopener noreferrer";
    a.textContent = label;
    return a;
  }

  function renderCard(pub) {
    var card = document.createElement("article");
    card.className = "card";
    card.setAttribute("data-tag", pub.year || "—");

    var h3 = document.createElement("h3");
    h3.textContent = pub.title;
    card.appendChild(h3);

    if (pub.authors) {
      var authors = document.createElement("p");
      authors.className = "authors";
      authors.textContent = pub.authors;
      card.appendChild(authors);
    }

    if (pub.venue) {
      var venue = document.createElement("p");
      venue.className = "venue";
      venue.textContent = pub.venue;
      card.appendChild(venue);
    }

    var link = makeLink("View", pub.link);
    if (link) {
      var meta = document.createElement("div");
      meta.className = "meta";
      meta.appendChild(link);
      card.appendChild(meta);
    }

    return card;
  }

  function showStatus(text, isError) {
    catalog.innerHTML = "";
    var p = document.createElement("p");
    p.className = "catalog-status" + (isError ? " error" : "");
    p.textContent = text;
    catalog.appendChild(p);
  }

  if (!Array.isArray(pubs)) {
    showStatus("Publications could not be loaded. Check publications.js for a missing comma or quote.", true);
    return;
  }

  var visible = pubs
    .filter(function (p) { return p && p.title && !p.hide; })
    .sort(function (a, b) { return (parseInt(b.year, 10) || 0) - (parseInt(a.year, 10) || 0); });

  if (!visible.length) {
    showStatus("No publications listed yet.");
    return;
  }

  catalog.innerHTML = "";
  visible.forEach(function (p) { catalog.appendChild(renderCard(p)); });
})();
document.getElementById('calcBtn1').addEventListener('click', function () {
  window.open('stochastic-sample-paths.html', '_blank', 'noopener');
});

document.getElementById('calcBtn2').addEventListener('click', function () {
  window.open('binomial-option-pricing.html', '_blank', 'noopener');
});

document.getElementById('calcBtn3').addEventListener('click', function () {
  window.open('black-scholes.html', '_blank', 'noopener');
});

document.getElementById('calcBtn4').addEventListener('click', function () {
  window.open('crr-option-pricing.html', '_blank', 'noopener');
});
