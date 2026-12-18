let resultsCache = [];
const HOUSE_NAMES = ["Yellow House", "Blue House", "Red House", "Green House"];
const $ = (id) => document.getElementById(id);

async function loadResults() {
  const { data, error } = await supabaseClient
    .from("results").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  resultsCache = (data || []).map(resultFromDatabase);
  return resultsCache;
}
function getResults() { return resultsCache; }
function reportError(error) {
  console.error(error);
  alert(`Supabase error: ${error.message || error}`);
}
function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function totalFor(house, rows = getResults()) {
  return rows.filter(r => r.house === house).reduce((sum, r) => sum + Number(r.points || 0), 0);
}
function animateNumber(element, target) {
  if (!element) return;
  const value = Number(target) || 0, duration = 900, start = performance.now();
  const format = new Intl.NumberFormat();
  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    element.textContent = format.format(Math.round(value * (1 - Math.pow(1 - progress, 4))));
    if (progress < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
function runScoreAnimations(root = document) {
  root.querySelectorAll("[data-count]").forEach(element => {
    if (element.dataset.countStarted) return;
    element.dataset.countStarted = "true";
    animateNumber(element, element.dataset.count);
  });
}
function setupScrollReveal() {
  const targets = document.querySelectorAll(".stats .stat, .house-card, .panel");
  if (!("IntersectionObserver" in window)) {
    targets.forEach(el => el.classList.add("is-visible")); return;
  }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible"); runScoreAnimations(entry.target); observer.unobserve(entry.target);
    }
  }), { threshold: 0.12 });
  targets.forEach(el => observer.observe(el));
}
function renderDashboard() {
  const rows = getResults(), total = rows.reduce((sum, row) => sum + Number(row.points || 0), 0);
  const stats = $("stats");
  if (stats) {
    stats.innerHTML = `<article class="stat"><span>Recorded Results</span><strong data-count="${rows.length}">0</strong></article><article class="stat"><span>Total Points Awarded</span><strong data-count="${total}">0</strong></article><article class="stat"><span>Houses</span><strong data-count="4">0</strong></article>`;
    runScoreAnimations(stats);
  }
  const houses = $("houses");
  if (houses) {
    houses.innerHTML = HOUSE_NAMES.map((house, index) => `<button class="house-card house-${index}" data-house="${house}" type="button"><span>${house}</span><strong><span data-count="${totalFor(house, rows)}">0</span> <small>pts</small></strong><em>View participants →</em></button>`).join("");
    houses.querySelectorAll("[data-house]").forEach(button => button.addEventListener("click", () => {
      showHouse(button.dataset.house); button.classList.remove("is-selected"); requestAnimationFrame(() => button.classList.add("is-selected"));
    }));
    runScoreAnimations(houses);
  }
  const eventResults = $("eventWiseRows");
  if (eventResults) {
    const grouped = {};
    rows.slice().sort((a,b) => String(a.event || "").localeCompare(String(b.event || "")) ||
      String(a.house || "").localeCompare(String(b.house || "")) ||
      String(a.participant || "").localeCompare(String(b.participant || "")))
      .forEach(row => {
        const eventName = row.event || "Unspecified Event";
        (grouped[eventName] ||= []).push(row);
      });
    const eventNames = Object.keys(grouped);
    eventResults.innerHTML = eventNames.length ? eventNames.map(eventName => `
      <section class="event-result-group">
        <h3>${esc(eventName)} <span>${grouped[eventName].length} result${grouped[eventName].length === 1 ? "" : "s"}</span></h3>
        <div class="table-wrap"><table>
          <thead><tr><th>S.No.</th><th>Date</th><th>House</th><th>Participant</th><th>Register No.</th><th>Rank</th><th>Points</th></tr></thead>
          <tbody>${grouped[eventName].map((row,index) => `<tr><td>${index + 1}</td><td>${esc(row.date || "—")}</td><td>${esc(row.house)}</td><td>${esc(row.participant)}</td><td>${esc(row.regNo || "—")}</td><td>${esc(row.rank)}</td><td><strong>${esc(row.points)}</strong></td></tr>`).join("")}</tbody>
        </table></div>
      </section>`).join("") : '<p class="muted">No results recorded yet.</p>';
  }
  setupScrollReveal();
}
function showHouse(house) {
  const section = $("houseDetails"); if (!section) return;
  const people = {};
  getResults().filter(row => row.house === house).forEach(row => {
    if (!people[row.participant]) people[row.participant] = { name: row.participant, regNo: row.regNo || "", points: 0, events: [] };
    people[row.participant].points += Number(row.points || 0); people[row.participant].events.push(row.event);
  });
  section.innerHTML = `<h2>${esc(house)} — Participant Points</h2><div class="table-wrap"><table><thead><tr><th>S.No.</th><th>Participant</th><th>Register No.</th><th>Events</th><th>Total Points</th></tr></thead><tbody>${Object.values(people).map((person,index) => `<tr><td>${index + 1}</td><td>${esc(person.name)}</td><td>${esc(person.regNo || "—")}</td><td>${esc(person.events.join(", "))}</td><td><strong>${person.points}</strong></td></tr>`).join("") || '<tr><td colspan="5" class="muted">No participants recorded for this house.</td></tr>'}</tbody></table></div>`;
  section.classList.remove("house-details-updated"); requestAnimationFrame(() => section.classList.add("house-details-updated"));
  section.scrollIntoView({ behavior: "smooth", block: "start" });
}
function renderAdmin() {
  const body = $("adminRows"); if (!body) return;
  const rows = getResults().slice().sort((a,b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
  body.innerHTML = rows.map((row,index) => `<tr><td>${index + 1}</td><td>${esc(row.date || "—")}</td><td>${esc(row.event)}</td><td>${esc(row.house)}</td><td>${esc(row.participant)}</td><td>${esc(row.regNo || "—")}</td><td>${esc(row.rank)}</td><td>${esc(row.points)}</td><td><button class="btn tiny" data-edit="${esc(row.id)}" type="button">Edit</button> <button class="btn tiny danger" data-delete="${esc(row.id)}" type="button">Delete</button></td></tr>`).join("");
  $("emptyAdmin").textContent = rows.length ? "" : "No results added yet.";
  body.querySelectorAll("[data-edit]").forEach(button => button.addEventListener("click", () => editResult(button.dataset.edit)));
  body.querySelectorAll("[data-delete]").forEach(button => button.addEventListener("click", () => deleteResult(button.dataset.delete)));
}
function renderAll() { renderDashboard(); renderAdmin(); }
function clearForm() { const form = $("resultForm"); if (!form) return; form.reset(); $("resultId").value = ""; $("formTitle").textContent = "Add Result"; }
function editResult(id) {
  const row = getResults().find(item => item.id === id); if (!row) return;
  $("resultId").value = row.id;
  [["event","event"],["house","house"],["participant","participant"],["regNo","regNo"],["rank","rank"],["points","points"],["date","date"],["remarks","remarks"]].forEach(([field,key]) => { $(field).value = row[key] ?? ""; });
  $("formTitle").textContent = "Edit Result"; window.scrollTo({ top: 0, behavior: "smooth" });
}
async function deleteResult(id) {
  if (!confirm("Delete this result?")) return;
  const { error } = await supabaseClient.from("results").delete().eq("id", id);
  if (error) return reportError(error);
  await refreshResults();
}
async function refreshResults() { try { await loadResults(); renderAll(); } catch (error) { reportError(error); } }

document.addEventListener("DOMContentLoaded", async () => {
  await refreshResults();
  const form = $("resultForm");
  if (form) form.addEventListener("submit", async event => {
    event.preventDefault();
    const id = $("resultId").value;
    const item = { event: $("event").value.trim(), house: $("house").value, participant: $("participant").value.trim(),
      regNo: $("regNo").value.trim(), rank: $("rank").value, points: Number($("points").value), date: $("date").value, remarks: $("remarks").value.trim() };
    const query = id
      ? supabaseClient.from("results").update(resultToDatabase(item)).eq("id", id)
      : supabaseClient.from("results").insert(resultToDatabase(item));
    const { error } = await query;
    if (error) return reportError(error);
    clearForm(); await refreshResults();
  });
  $("cancelEdit")?.addEventListener("click", clearForm);
  $("exportCsv")?.addEventListener("click", () => {
    const rows = getResults(), fields = ["date","event","house","participant","regNo","rank","points","remarks"];
    const csv = [fields.join(","), ...rows.map(row => fields.map(key => '"' + String(row[key] ?? "").replace(/"/g,'""') + '"').join(","))].join("\r\n");
    const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a"); link.href = url; link.download = "vibranza-house-points.csv"; link.click(); URL.revokeObjectURL(url);
  });
});
