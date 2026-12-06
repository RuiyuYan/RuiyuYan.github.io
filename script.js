// Dark-mode toggle + show this page-load's network timings (Navigation Timing API)
const body = document.body;
const btn = document.getElementById("theme");
try { if (localStorage.getItem("theme") === "dark") body.classList.add("dark"); } catch (_) {}
btn.setAttribute("aria-pressed", String(body.classList.contains("dark")));
btn.addEventListener("click", () => {
  body.classList.toggle("dark");
  btn.setAttribute("aria-pressed", String(body.classList.contains("dark")));
  try { localStorage.setItem("theme", body.classList.contains("dark") ? "dark" : "light"); } catch (_) {}
});
document.getElementById("year").textContent = new Date().getFullYear();

window.addEventListener("load", () => setTimeout(() => {
  const n = performance.getEntriesByType("navigation")[0];
  if (!n) return;
  const ms = v => v.toFixed(1) + " ms";
  const rows = [
    ["Negotiated protocol", n.nextHopProtocol || "n/a"],
    ["DNS lookup", ms(n.domainLookupEnd - n.domainLookupStart)],
    ["TCP connect", ms((n.secureConnectionStart || n.connectEnd) - n.connectStart)],
    ["TLS handshake", n.secureConnectionStart ? ms(n.connectEnd - n.secureConnectionStart) : "n/a"],
    ["Time to first byte", ms(n.responseStart - n.requestStart)],
    ["Download", ms(n.responseEnd - n.responseStart)],
    ["Transferred size", n.transferSize ? n.transferSize + " B" : "cached / n/a"],
  ];
  document.querySelector("#timing tbody").innerHTML =
    rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("");
}, 0));
