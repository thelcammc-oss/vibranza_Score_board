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
  const houseTotals = HOUSE_NAMES.map(house => ({ house, points: totalFor(house, rows) }));
  const highestPoints = Math.max(0, ...houseTotals.map(item => item.points));
  const leadingHouses = new Set(houseTotals.filter(item => item.points === highestPoints && highestPoints > 0).map(item => item.house));
  const houses = $("houses");
  if (houses) {
    houses.innerHTML = HOUSE_NAMES.map((house, index) => `<button class="house-card house-${index}${leadingHouses.has(house) ? " highest-house" : ""}" data-house="${house}" type="button">${leadingHouses.has(house) ? '<span class="winner-label">🏆 Highest Points</span>' : ""}<span>${house}</span><strong><span data-count="${totalFor(house, rows)}">0</span> <small>pts</small></strong><em>View participants →</em></button>`).join("");
    houses.querySelectorAll("[data-house]").forEach(button => button.addEventListener("click", () => {
      showHouse(button.dataset.house); button.classList.remove("is-selected"); requestAnimationFrame(() => button.classList.add("is-selected"));
    }));
    runScoreAnimations(houses);
  }
  renderEventWiseResults(rows);
  renderEventSummary(rows);
  const recent = $("recentRows");
  if (recent) recent.innerHTML = rows.slice().sort((a,b) => (b.createdAt || "").localeCompare(a.createdAt || "")).slice(0,8)
    .map(row => `<tr><td>${esc(row.date || "—")}</td><td>${esc(row.event)}</td><td>${esc(row.house)}</td><td>${esc(row.participant)}</td><td>${esc(row.rank)}</td><td>${esc(row.points)}</td></tr>`).join("")
    || '<tr><td colspan="6" class="muted">No results recorded yet.</td></tr>';
  setupScrollReveal();
}

function renderEventWiseResults(rows = getResults()) {
  const container = $("eventWiseRows");
  if (!container) return;
  const events = new Map();
  rows.forEach(row => {
    const eventName = String(row.event || "Unspecified Event").trim() || "Unspecified Event";
    if (!events.has(eventName)) events.set(eventName, []);
    events.get(eventName).push(row);
  });
  const sortedEvents = [...events.entries()].sort(([a], [b]) => a.localeCompare(b, undefined, { sensitivity: "base" }));
  if (!sortedEvents.length) {
    container.innerHTML = '<p class="muted event-empty">No event results recorded yet. Results will appear here after they are added.</p>';
    return;
  }
  container.innerHTML = sortedEvents.map(([eventName, eventRows], eventIndex) => {
    const eventTotals = HOUSE_NAMES.map(house => ({ house, points: eventRows.filter(row => row.house === house).reduce((sum, row) => sum + Number(row.points || 0), 0) }));
    const topPoints = Math.max(0, ...eventTotals.map(item => item.points));
    const winners = new Set(eventTotals.filter(item => item.points === topPoints && topPoints > 0).map(item => item.house));
    const orderedRows = eventRows.slice().sort((a, b) => HOUSE_NAMES.indexOf(a.house) - HOUSE_NAMES.indexOf(b.house) || String(a.participant || "").localeCompare(String(b.participant || "")));
    return `<article class="event-result-card"><div class="event-result-heading"><div><span class="event-number">EVENT ${eventIndex + 1}</span><h3>${esc(eventName)}</h3></div><strong>${eventRows.reduce((sum, row) => sum + Number(row.points || 0), 0)} <small>pts</small></strong></div><div class="event-house-totals">${eventTotals.filter(item => item.points > 0).sort((a,b) => b.points-a.points).map(item => `<span class="event-house-chip ${winners.has(item.house) ? "event-house-winner" : ""}">${winners.has(item.house) ? "🏆 " : ""}${esc(item.house)}: <b>${item.points}</b></span>`).join("") || '<span class="muted">No points awarded</span>'}</div><div class="table-wrap"><table><thead><tr><th>S.No.</th><th>House</th><th>Participant</th><th>Register No.</th><th>Rank</th><th>Points</th></tr></thead><tbody>${orderedRows.map((row, index) => `<tr><td>${index + 1}</td><td>${esc(row.house)}</td><td>${esc(row.participant)}</td><td>${esc(row.regNo || "—")}</td><td>${esc(row.rank || "—")}</td><td><strong>${esc(row.points)}</strong></td></tr>`).join("")}</tbody></table></div></article>`;
  }).join("");
}

function renderEventSummary(rows = getResults()) {
  const panel = $("eventSummary");
  if (!panel) return;
  const events = new Map();
  rows.forEach(row => {
    const name = String(row.event || "Unspecified Event").trim() || "Unspecified Event";
    if (!events.has(name)) events.set(name, { count: 0, points: 0 });
    const item = events.get(name);
    item.count += 1;
    item.points += Number(row.points || 0);
  });
  const list = [...events.entries()].sort(([a], [b]) =>
    a.localeCompare(b, undefined, { sensitivity: "base" })
  );
  panel.innerHTML = `<div class="event-summary-top"><span class="event-summary-label">TOTAL EVENTS UPLOADED</span><strong>${list.length}</strong><small>${rows.length} score record${rows.length === 1 ? "" : "s"} uploaded</small></div>
    <h3>Uploaded Event Details</h3>
    ${list.length ? `<ol class="event-summary-list">${list.map(([name, info]) =>
      `<li><div><b>${esc(name)}</b><span>${info.count} score record${info.count === 1 ? "" : "s"}</span></div><strong>${info.points} pts</strong></li>`
    ).join("")}</ol>` : '<p class="muted">No event scores uploaded yet.</p>'}`;
}

function showHouse(house) {
  const section = $("houseDetails"); if (!section) return;
  const people = {};
  getResults().filter(row => row.house === house).forEach(row => {
    if (!people[row.participant]) people[row.participant] = { name: row.participant, regNo: row.regNo || "", points: 0, events: [] };
    people[row.participant].points += Number(row.points || 0); people[row.participant].events.push(row.event);
  });
  section.innerHTML = `<h2>${esc(house)} — Participant Points</h2><div class="table-wrap"><table><thead><tr><th>Participant</th><th>Register No.</th><th>Events</th><th>Total Points</th></tr></thead><tbody>${Object.values(people).map(person => `<tr><td>${esc(person.name)}</td><td>${esc(person.regNo || "—")}</td><td>${esc(person.events.join(", "))}</td><td><strong>${person.points}</strong></td></tr>`).join("") || '<tr><td colspan="4" class="muted">No participants recorded for this house.</td></tr>'}</tbody></table></div>`;
  section.classList.remove("house-details-updated"); requestAnimationFrame(() => section.classList.add("house-details-updated"));
  section.scrollIntoView({ behavior: "smooth", block: "start" });
}
function renderAdmin() {
  const body = $("adminRows"); if (!body) return;
  const rows = getResults().slice().sort((a,b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
  body.innerHTML = rows.map(row => `<tr><td>${esc(row.date || "—")}</td><td>${esc(row.event)}</td><td>${esc(row.house)}</td><td>${esc(row.participant)}</td><td>${esc(row.regNo || "—")}</td><td>${esc(row.rank)}</td><td>${esc(row.points)}</td><td><button class="btn tiny" data-edit="${esc(row.id)}" type="button">Edit</button> <button class="btn tiny danger" data-delete="${esc(row.id)}" type="button">Delete</button></td></tr>`).join("");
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

// Excel import: validate spreadsheet rows, preview them, then insert into Supabase.
let excelImportRows = [];
const EXCEL_HOUSES = ["Yellow House", "Blue House", "Red House", "Green House"];
const EXCEL_RANKS = ["1st Place", "2nd Place", "3rd Place", "Participation", "Special Award"];
function excelHeader(value) { return String(value ?? "").trim().toLowerCase().replace(/[\s._-]+/g, ""); }
function excelValue(row, aliases) { const key = Object.keys(row).find(item => aliases.includes(excelHeader(item))); return key === undefined ? "" : row[key]; }
function excelDate(value) {
  if (!value) return "";
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value.toISOString().slice(0, 10);
  if (typeof value === "number" && window.XLSX?.SSF) { const d = XLSX.SSF.parse_date_code(value); if (d) return `${d.y}-${String(d.m).padStart(2,"0")}-${String(d.d).padStart(2,"0")}`; }
  const t = String(value).trim(); if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(t)) return t;
  const d = new Date(t); return Number.isNaN(d.getTime()) ? "" : d.toISOString().slice(0, 10);
}
function normalizeExcelRow(source, index) {
  const event = String(excelValue(source,["event","eventname","competition","competitionname"])).trim();
  const houseRaw = String(excelValue(source,["house","housename","team"])).trim();
  const participant = String(excelValue(source,["participant","participantname","name","studentname"])).trim();
  const regNo = String(excelValue(source,["regno","registernumber","registrationnumber"])).trim();
  const rankRaw = String(excelValue(source,["rank","position","place","result"])).trim();
  const pointsRaw = excelValue(source,["points","point","score"]), points = Number(pointsRaw);
  const date = excelDate(excelValue(source,["date","eventdate"]));
  const remarks = String(excelValue(source,["remarks","remark","notes"])).trim();
  const house = EXCEL_HOUSES.find(x => x.toLowerCase() === houseRaw.toLowerCase()) || houseRaw;
  const rank = EXCEL_RANKS.find(x => x.toLowerCase() === rankRaw.toLowerCase()) || rankRaw;
  const errors=[]; if(!event) errors.push("Event is required"); if(!EXCEL_HOUSES.includes(house)) errors.push("House must be Yellow, Blue, Red or Green House");
  if(!participant) errors.push("Participant is required"); if(!EXCEL_RANKS.includes(rank)) errors.push("Invalid rank");
  if(pointsRaw === "" || pointsRaw === null || pointsRaw === undefined || !Number.isFinite(points) || points < 0) errors.push("Points must be a number 0 or above");
  return {excelRow:index+2,event,house,participant,regNo,rank,points,date,remarks,errors};
}
function setExcelStatus(message,isError=false) { const el=$("excelImportStatus"); if(el){el.textContent=message;el.classList.toggle("excel-error",isError);} }
function renderExcelPreview() {
  const wrap=$("excelPreviewWrap"), body=$("excelPreviewRows"), button=$("importExcel"); if(!wrap||!body||!button)return;
  wrap.hidden=!excelImportRows.length;
  body.innerHTML=excelImportRows.map(r=>`<tr><td>${r.excelRow}</td><td>${esc(r.event)}</td><td>${esc(r.house)}</td><td>${esc(r.participant)}</td><td>${esc(r.regNo||"—")}</td><td>${esc(r.rank)}</td><td>${esc(r.points)}</td><td class="${r.errors.length?"excel-error":"excel-valid"}">${esc(r.errors.join("; ")||"Ready")}</td></tr>`).join("");
  const valid=excelImportRows.filter(r=>!r.errors.length).length; button.disabled=valid===0;
  setExcelStatus(`${excelImportRows.length} row(s) found · ${valid} ready to import · ${excelImportRows.length-valid} invalid.`);
}
async function readExcelFile(file) {
  if(!window.XLSX) throw new Error("Excel reader did not load. Check your internet connection and reload.");
  const wb=XLSX.read(await file.arrayBuffer(),{type:"array",cellDates:true}), sheet=wb.Sheets[wb.SheetNames[0]];
  if(!sheet) throw new Error("The selected file does not contain a worksheet.");
  const rows=XLSX.utils.sheet_to_json(sheet,{defval:"",raw:true}); if(!rows.length) throw new Error("No data rows found. Put column headings in the first row.");
  excelImportRows=rows.map(normalizeExcelRow); renderExcelPreview();
}
async function importExcelResults() {
  const valid=excelImportRows.filter(r=>!r.errors.length); if(!valid.length)return; const skipped=excelImportRows.length-valid.length;
  if(!confirm(`Import ${valid.length} valid result(s) into the live scoreboard?${skipped?` ${skipped} invalid row(s) will be skipped.`:""} Existing results will not be deleted.`))return;
  const button=$("importExcel"); button.disabled=true; button.textContent="Importing...";
  try {
    const payload=valid.map(resultToDatabase);
    for(let i=0;i<payload.length;i+=100){const {error}=await supabaseClient.from("results").insert(payload.slice(i,i+100));if(error)throw error;}
    await refreshResults(); excelImportRows=[]; $("excelFile").value=""; $("excelPreviewWrap").hidden=true;
    setExcelStatus(`Successfully imported ${valid.length} result(s). ${skipped} invalid row(s) skipped.`); alert(`Successfully imported ${valid.length} result(s).`);
  } catch(error){reportError(error);setExcelStatus(`Import stopped: ${error.message||error}`,true);}
  finally{button.textContent="Import Results";button.disabled=!excelImportRows.some(r=>!r.errors.length);}
}
function downloadExcelTemplate() {
  if(!window.XLSX)return alert("Template download unavailable. Check your internet connection and reload.");
  const rows=[["Event","House","Participant","RegNo","Rank","Points","Date","Remarks"],["Solo Dance","Yellow House","Student Name","REG001","1st Place",10,"2026-12-19",""]];
  const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(rows),"Results");XLSX.writeFile(wb,"VIBRANZA_Results_Template.xlsx");
}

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
  $("excelFile")?.addEventListener("change", async event => { const file=event.target.files?.[0]; excelImportRows=[]; if(!file)return; try{await readExcelFile(file);}catch(error){setExcelStatus(error.message||String(error),true);$("importExcel").disabled=true;} });
  $("importExcel")?.addEventListener("click", importExcelResults);
  $("downloadExcelTemplate")?.addEventListener("click", downloadExcelTemplate);
  $("exportCsv")?.addEventListener("click", () => {
    const rows = getResults(), fields = ["date","event","house","participant","regNo","rank","points","remarks"];
    const csv = [fields.join(","), ...rows.map(row => fields.map(key => '"' + String(row[key] ?? "").replace(/"/g,'""') + '"').join(","))].join("\r\n");
    const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a"); link.href = url; link.download = "vibranza-house-points.csv"; link.click(); URL.revokeObjectURL(url);
  });
});
