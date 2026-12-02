/* Cookie-Einwilligung + Google Ads (Google-Tag AW-18600482019), Stand 02.12.2026.
 * Google wird erst nach „Akzeptieren“ geladen (kein Laden vorab, kein Cookie ohne Einwilligung).
 * Die Wahl liegt in localStorage „h2-einwilligung“ (ja/nein, mit Datum) und gilt 12 Monate.
 * Links mit data-cookie-einstellungen öffnen das Banner erneut.
 * Conversion: Google Ads zählt die Anfrage über den Seitenaufruf von danke.html. */
(function () {
  var TAG_ID = "AW-18600482019";
  var SCHLUESSEL = "h2-einwilligung";
  var GUELTIG_TAGE = 365;

  function lesen() {
    try {
      var w = JSON.parse(localStorage.getItem(SCHLUESSEL) || "null");
      if (!w || (Date.now() - w.am) / 864e5 > GUELTIG_TAGE) return null;
      return w.wahl;
    } catch (e) { return null; }
  }
  function speichern(wahl) {
    try { localStorage.setItem(SCHLUESSEL, JSON.stringify({ wahl: wahl, am: Date.now() })); } catch (e) {}
  }

  var geladen = false;
  function googleLaden() {
    if (geladen) return;
    geladen = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("consent", "default", {
      ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted", analytics_storage: "denied",
    });
    window.gtag("js", new Date());
    window.gtag("config", TAG_ID);
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + TAG_ID;
    document.head.appendChild(s);
  }

  // Bei Widerruf: Google-Cookies dieser Domain löschen (_gcl_*), Seite neu laden
  function googleEntfernen() {
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (/^_gcl_|^_ga|^_gid/.test(name)) {
        var ablauf = "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
        document.cookie = name + ablauf;
        document.cookie = name + ablauf + "; domain=." + location.hostname.replace(/^www\./, "");
      }
    });
  }

  var STIL = ".h2-cookie{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;" +
    "background:#fff;color:#1a2e2e;border:1px solid #e1ebeb;border-radius:16px;box-shadow:0 16px 48px rgba(0,50,50,.18);" +
    "padding:20px;font:15px/1.5 Inter,system-ui,sans-serif}" +
    ".h2-cookie h2{font-size:17px;margin:0 0 6px}.h2-cookie p{margin:0 0 14px;color:#4a6363}" +
    ".h2-cookie a{color:#008080}.h2-cookie-knoepfe{display:flex;gap:10px;flex-wrap:wrap}" +
    ".h2-cookie button{flex:1 1 140px;min-height:44px;border-radius:10px;font:600 15px Inter,system-ui,sans-serif;cursor:pointer;" +
    "border:2px solid #008080;background:#fff;color:#008080}" +
    ".h2-cookie button.ja{background:#008080;color:#fff}.h2-cookie button:focus-visible{outline:3px solid #f5b800;outline-offset:2px}";

  function banner() {
    if (document.querySelector(".h2-cookie")) return;
    if (!document.getElementById("h2-cookie-stil")) {
      var st = document.createElement("style");
      st.id = "h2-cookie-stil";
      st.textContent = STIL;
      document.head.appendChild(st);
    }
    var box = document.createElement("div");
    box.className = "h2-cookie";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Cookie-Einstellungen");
    box.innerHTML =
      "<h2>Cookies &amp; Google Ads</h2>" +
      "<p>Wir möchten messen, ob unsere Google-Anzeigen zu Anfragen führen. Dafür setzt Google Ads Cookies – nur, wenn Sie zustimmen. " +
      "Ihre Wahl können Sie jederzeit unten auf der Seite unter „Cookie-Einstellungen“ ändern. " +
      "<a href=\"datenschutz.html#google-ads\">Mehr dazu</a></p>" +
      "<div class=\"h2-cookie-knoepfe\"><button type=\"button\" class=\"nein\">Ablehnen</button>" +
      "<button type=\"button\" class=\"ja\">Akzeptieren</button></div>";
    box.querySelector(".ja").addEventListener("click", function () {
      speichern("ja"); box.remove(); googleLaden();
    });
    box.querySelector(".nein").addEventListener("click", function () {
      var vorher = lesen();
      speichern("nein"); box.remove(); googleEntfernen();
      if (vorher === "ja" && geladen) location.reload();
    });
    document.body.appendChild(box);
  }

  function start() {
    var wahl = lesen();
    if (wahl === "ja") googleLaden();
    else if (wahl !== "nein") banner();
    document.addEventListener("click", function (e) {
      var link = e.target.closest && e.target.closest("[data-cookie-einstellungen]");
      if (!link) return;
      e.preventDefault();
      banner();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
