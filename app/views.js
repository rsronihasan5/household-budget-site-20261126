// Page renderers for the Rahman Household budget book. Each function takes
// the state object S (built by main.js) and returns an HTML string. Nothing
// here fetches from the network; every number comes from data.js or from the
// household's own saved edits in localStorage.
import { HOUSEHOLD, MONTHS, CATEGORIES, MONTHLY_TOTALS, GOALS, BILLS } from "./data.js";
import { donutChart, barChart, progressBar } from "./charts.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function monthSelect(current, id) {
  const opts = MONTHS.map(
    (m) => `<option value="${m}"${m === current ? " selected" : ""}>${HOUSEHOLD.monthLabels[m]}</option>`,
  ).join("");
  return `<label class="field">Month <select id="${id}" data-month-select>${opts}</select></label>`;
}

function monthSpending(S, month) {
  return S.txns.filter((t) => t.date.startsWith(month)).reduce((a, t) => a + t.amount, 0);
}

function monthCategory(S, month, cat) {
  return S.txns.filter((t) => t.date.startsWith(month) && t.category === cat).reduce((a, t) => a + t.amount, 0);
}

function healthLine(S, month) {
  const over = CATEGORIES.filter((c) => c.id !== "savings" && monthCategory(S, month, c.id) > S.budget(c.id));
  const under = CATEGORIES.filter((c) => c.id !== "savings" && monthCategory(S, month, c.id) <= S.budget(c.id));
  if (over.length === 0) return `<p class="good">✓ Every spending category stayed inside its budget this month.</p>`;
  return `<p class="warn">⚠ ${over.length} categor${over.length === 1 ? "y" : "ies"} over budget: ${over.map((c) => esc(c.name)).join(", ")}. ${under.length} within budget.</p>`;
}

export function renderDashboard(S) {
  const m = S.month;
  const spent = monthSpending(S, m);
  const income = 85000;
  const saved = income - spent;
  const rate = Math.round((saved / income) * 100);
  const segs = CATEGORIES.filter((c) => c.id !== "savings").map((c) => ({
    label: c.name,
    value: monthCategory(S, m, c.id),
    color: c.color,
  }));
  const trend = MONTHS.map((mo) => ({
    label: HOUSEHOLD.monthLabels[mo],
    short: HOUSEHOLD.monthLabels[mo].slice(0, 3),
    value: monthSpending(S, mo),
  }));
  const recent = [...S.txns].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 8);
  const unpaid = BILLS.filter((b) => !S.billPaid(b.id));
  const upcoming = unpaid.map(
    (b) =>
      `<li><span>${esc(b.name)}</span><span>৳${b.amount.toLocaleString("en-US")} · due ${b.due.slice(8)} ${HOUSEHOLD.monthLabels["2026-11"].split(" ")[0]} 2026</span></li>`,
  ).join("") || "<li>All November bills are paid. Nothing due.</li>";
  return `
  <section class="page-head"><h1>Dashboard — ${HOUSEHOLD.monthLabels[m]}</h1>${monthSelect(m, "dash-month")}</section>
  <div class="cards">
    <div class="card stat"><span>Income</span><strong>৳${income.toLocaleString("en-US")}</strong><small>Salary ৳65,000 + freelance ৳20,000</small></div>
    <div class="card stat"><span>Spending</span><strong>৳${spent.toLocaleString("en-US")}</strong><small>${CATEGORIES.filter((c) => c.id !== "savings").length} categories, ${S.txns.filter((t) => t.date.startsWith(m)).length} transactions</small></div>
    <div class="card stat"><span>Saved</span><strong>৳${saved.toLocaleString("en-US")}</strong><small>${rate}% of income set aside</small></div>
    <div class="card stat"><span>Budget health</span><strong>${CATEGORIES.filter((c) => c.id !== "savings" && monthCategory(S, m, c.id) <= S.budget(c.id)).length} / 9 on track</strong><small>${healthLine(S, m)}</small></div>
  </div>
  <div class="grid2">
    <div class="card"><h2>Where the money went</h2>${donutChart(segs, spent, "spent in " + HOUSEHOLD.monthLabels[m].split(" ")[0])}</div>
    <div class="card"><h2>Spending trend — Jun to Nov 2026</h2>${barChart(trend, { aria: "Monthly spending June to November 2026" })}<p class="note">Lowest month: August (৳70,220). Highest: October (৳75,780). Six-month average: ৳73,345 a month.</p></div>
  </div>
  <div class="grid2">
    <div class="card"><h2>Recent transactions</h2><ul class="txlist">${recent.map((t) => `<li><span>${t.date.slice(5)} · ${esc(t.label)}</span><b>−৳${t.amount.toLocaleString("en-US")}</b></li>`).join("")}</ul><p><a href="#/transactions">See all 84 transactions →</a></p></div>
    <div class="card"><h2>Upcoming bills</h2><ul class="txlist">${upcoming}</ul><p><a href="#/bills">All bills &amp; recurring →</a></p></div>
  </div>`;
}

export function renderTransactions(S) {
  const q = (S.filter.q || "").toLowerCase();
  const list = S.txns
    .filter((t) => (S.filter.month === "all" || t.date.startsWith(S.filter.month)) && (S.filter.cat === "all" || t.category === S.filter.cat) && (!q || t.label.toLowerCase().includes(q)))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  const total = list.reduce((a, t) => a + t.amount, 0);
  const rows = list
    .map(
      (t) =>
        `<tr><td>${t.date}</td><td>${esc(t.label)}</td><td><span class="catdot" style="background:${S.cat(t.category).color}"></span>${esc(S.cat(t.category).name)}</td><td class="num">৳${t.amount.toLocaleString("en-US")}</td><td><button data-edit-tx="${t.id}">Edit</button> <button data-del-tx="${t.id}">Delete</button></td></tr>`,
    )
    .join("");
  const catOpts = `<option value="all">All categories</option>` + CATEGORIES.filter((c) => c.id !== "savings").map((c) => `<option value="${c.id}"${S.filter.cat === c.id ? " selected" : ""}>${c.name}</option>`).join("");
  const monthOpts = `<option value="all">All months</option>` + MONTHS.map((m) => `<option value="${m}"${S.filter.month === m ? " selected" : ""}>${HOUSEHOLD.monthLabels[m]}</option>`).join("");
  return `
  <section class="page-head"><h1>Transactions</h1><p class="count">${list.length} shown · total ৳${total.toLocaleString("en-US")}</p></section>
  <div class="card"><form id="tx-form" class="formrow">
    <input type="hidden" id="tx-id" value="${S.editing || ""}">
    <label class="field">Date <input type="date" id="tx-date" value="${S.editing ? S.txns.find((t) => t.id === S.editing)?.date || "2026-11-26" : "2026-11-26"}" required></label>
    <label class="field">What was it? <input type="text" id="tx-label" placeholder="e.g. Weekly bazaar" required></label>
    <label class="field">Category <select id="tx-cat">${CATEGORIES.filter((c) => c.id !== "savings").map((c) => `<option value="${c.id}">${c.name}</option>`).join("")}</select></label>
    <label class="field">Amount (৳) <input type="number" id="tx-amount" min="1" step="1" placeholder="1200" required></label>
    <button type="submit" class="btn">${S.editing ? "Save changes" : "Add transaction"}</button>
    ${S.editing ? `<button type="button" class="btn ghost" data-cancel-edit>Cancel</button>` : ""}
  </form></div>
  <div class="card"><div class="formrow">
    <label class="field">Month <select id="flt-month">${monthOpts}</select></label>
    <label class="field">Category <select id="flt-cat">${catOpts}</select></label>
    <label class="field">Search <input type="search" id="flt-q" placeholder="Search bazaar, rent, BFC…" value="${esc(S.filter.q || "")}"></label>
  </div>
  <div class="tablewrap"><table><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th>Actions</th></tr></thead><tbody>${rows || `<tr><td colspan="5">No transactions match these filters.</td></tr>`}</tbody></table></div></div>`;
}

export function renderBudgets(S) {
  const m = S.month;
  const cards = CATEGORIES.map((c) => {
    if (c.id === "savings") {
      const saved = 85000 - monthSpending(S, m);
      const pct = Math.round((saved / c.budget) * 100);
      return `<div class="card budget"><h3><span class="catdot" style="background:${c.color}"></span>${c.name}</h3><p class="bignum">৳${saved.toLocaleString("en-US")} saved <small>of ৳${c.budget.toLocaleString("en-US")} target</small></p>${progressBar(pct, c.color, "Savings progress")}<p class="${saved >= c.budget ? "good" : "warn"}">${saved >= c.budget ? "✓ Target met — " + pct + "% of the savings goal" : "৳" + (c.budget - saved).toLocaleString("en-US") + " short of the ৳10,000 target (" + pct + "%)"}</p><p class="note">${c.note}</p></div>`;
    }
    const spent = monthCategory(S, m, c.id);
    const b = S.budget(c.id);
    const pct = Math.round((spent / b) * 100);
    const diff = b - spent;
    return `<div class="card budget"><h3><span class="catdot" style="background:${c.color}"></span>${c.name}</h3><p class="bignum">৳${spent.toLocaleString("en-US")} <small>of ৳${b.toLocaleString("en-US")}</small></p>${progressBar(pct, c.color, c.name + " budget progress")}<p class="${diff >= 0 ? "good" : "warn"}">${diff >= 0 ? "✓ ৳" + diff.toLocaleString("en-US") + " under budget (" + pct + "%)" : "⚠ ৳" + Math.abs(diff).toLocaleString("en-US") + " over budget (" + pct + "%)"}</p><label class="field small">Monthly budget (৳) <input type="number" min="0" step="100" value="${b}" data-budget-input="${c.id}"></label><p class="note">${c.note}</p></div>`;
  }).join("");
  const totalBudget = CATEGORIES.reduce((a, c) => a + S.budget(c.id), 0);
  return `
  <section class="page-head"><h1>Budgets — ${HOUSEHOLD.monthLabels[m]}</h1>${monthSelect(m, "bud-month")}</section>
  <p class="lede">Monthly budgets add to ৳${totalBudget.toLocaleString("en-US")} — exactly the household's ৳85,000 income. Change any budget below and the page re-draws at once; your changes are saved in this browser.</p>
  <div class="grid3">${cards}</div>`;
}

export function renderGoals(S) {
  const totalSaved = GOALS.reduce((a, g) => a + S.goalSaved(g.id), 0);
  const totalTarget = GOALS.reduce((a, g) => a + g.target, 0);
  const cards = GOALS.map((g) => {
    const saved = S.goalSaved(g.id);
    const pct = Math.round((saved / g.target) * 100);
    const left = g.target - saved;
    return `<div class="card goal"><div class="goal-icon" aria-hidden="true">${g.icon}</div><h3>${esc(g.name)}</h3><p>${esc(g.detail)}</p><p class="bignum">৳${saved.toLocaleString("en-US")} <small>of ৳${g.target.toLocaleString("en-US")}</small></p>${progressBar(pct, "#0f766e", g.name + " progress")}<p class="${pct >= 100 ? "good" : ""}">${pct}% there — ৳${left.toLocaleString("en-US")} to go</p><form class="formrow" data-goal-form="${g.id}"><label class="field">Add money (৳) <input type="number" min="1" step="100" placeholder="1000" required></label><button class="btn" type="submit">Add to goal</button></form></div>`;
  }).join("");
  return `
  <section class="page-head"><h1>Savings goals</h1><p class="count">৳${totalSaved.toLocaleString("en-US")} saved of ৳${totalTarget.toLocaleString("en-US")} (${Math.round((totalSaved / totalTarget) * 100)}%)</p></section>
  <p class="lede">Goals carry balances built since January 2025, not only the last six months' savings. Adding money here moves it into the goal and updates the total above at once.</p>
  <div class="grid2">${cards}</div>`;
}

export function renderBills(S) {
  const unpaid = BILLS.filter((b) => !S.billPaid(b.id));
  const paid = BILLS.filter((b) => S.billPaid(b.id));
  const unpaidTotal = unpaid.reduce((a, b) => a + b.amount, 0);
  const paidTotal = paid.reduce((a, b) => a + b.amount, 0);
  const row = (b) => `<tr><td>${esc(b.name)}</td><td class="num">৳${b.amount.toLocaleString("en-US")}</td><td>${b.due}</td><td>${S.billPaid(b.id) ? `<span class="pill paid">Paid</span>` : `<span class="pill due">Due</span>`}</td><td>${esc(b.note)}</td><td>${S.billPaid(b.id) ? "—" : `<button data-pay-bill="${b.id}">Mark paid</button>`}</td></tr>`;
  return `
  <section class="page-head"><h1>Bills &amp; recurring</h1><p class="count">৳${unpaidTotal.toLocaleString("en-US")} still due in November · ৳${paidTotal.toLocaleString("en-US")} paid</p></section>
  <div class="card"><h2>November 2026 bills</h2><div class="tablewrap"><table><thead><tr><th>Bill</th><th class="num">Amount</th><th>Due</th><th>Status</th><th>Note</th><th>Action</th></tr></thead><tbody>${BILLS.map(row).join("")}</tbody></table></div>
  <p class="note">Marking a bill paid updates its status and the totals above, and it stays paid when you come back — the change is saved in this browser. Rent, school fees and utilities repeat every month on the same dates.</p></div>
  <div class="card"><h2>Recurring every month</h2><ul class="txlist"><li><span>House rent</span><b>৳25,000 · 1st</b></li><li><span>School fees — both children</span><b>৳8,000 · 2nd</b></li><li><span>Electricity — DESCO</span><b>about ৳2,900 · 10th</b></li><li><span>Gas, water &amp; internet</span><b>৳3,000 · 12th</b></li><li><span>Streaming subscription</span><b>৳1,000 · 27th</b></li></ul></div>`;
}

export function renderReports(S) {
  const paired = MONTHS.map((mo) => ({
    label: HOUSEHOLD.monthLabels[mo],
    short: HOUSEHOLD.monthLabels[mo].slice(0, 3),
    value: MONTHLY_TOTALS[mo].income,
    value2: MONTHLY_TOTALS[mo].spending,
  }));
  const six = CATEGORIES.filter((c) => c.id !== "savings")
    .map((c) => ({ ...c, total: MONTHS.reduce((a, mo) => a + monthCategory(S, mo, c.id), 0) }))
    .sort((a, b) => b.total - a.total);
  const grand = six.reduce((a, c) => a + c.total, 0);
  const top = six[0];
  const avgSave = Math.round(MONTHS.reduce((a, mo) => a + MONTHLY_TOTALS[mo].saved, 0) / 6);
  const bestMonth = MONTHS.reduce((a, mo) => (MONTHLY_TOTALS[mo].saved > MONTHLY_TOTALS[a].saved ? mo : a), MONTHS[0]);
  const overMonths = MONTHS.map((mo) => {
    const over = CATEGORIES.filter((c) => c.id !== "savings" && monthCategory(S, mo, c.id) > S.budget(c.id));
    return { mo, over };
  }).filter((x) => x.over.length > 0);
  const bars = six
    .map((c) => {
      const pct = Math.round((c.total / grand) * 100);
      return `<li class="hbar"><span class="hbar-label">${esc(c.name)}</span><span class="hbar-track"><span style="width:${pct}%;background:${c.color}"></span></span><b>৳${c.total.toLocaleString("en-US")} · ${pct}%</b></li>`;
    })
    .join("");
  return `
  <section class="page-head"><h1>Reports — Jun to Nov 2026</h1><button class="btn" id="csv-btn">Download transactions (CSV)</button></section>
  <div class="grid2">
    <div class="card"><h2>Income vs spending</h2>${barChart(paired, { paired: true, color: "#0f766e", color2: "#d97706", aria: "Income versus spending by month" })}<p class="note"><span class="swatch" style="background:#0f766e"></span> Income (৳85,000) &nbsp; <span class="swatch" style="background:#d97706"></span> Spending</p></div>
    <div class="card"><h2>Six-month spending by category</h2><ul class="hbars">${bars}</ul><p class="note">Total spending ৳${grand.toLocaleString("en-US")} over six months.</p></div>
  </div>
  <div class="card"><h2>What the numbers say</h2><ul class="insights">
    <li><b>${esc(top.name)} is the biggest cost after rent.</b> ৳${top.total.toLocaleString("en-US")} over six months — ${Math.round((top.total / grand) * 100)}% of all spending. A weekly bazaar list, written before leaving home, is the cheapest way to pull this down.</li>
    <li><b>The household saves ৳${avgSave.toLocaleString("en-US")} a month on average.</b> Six months of saving total ৳69,930 — 13.7% of income. ${HOUSEHOLD.monthLabels[bestMonth]} was the best month (৳${MONTHLY_TOTALS[bestMonth].saved.toLocaleString("en-US")} saved).</li>
    <li><b>Rent and school fees never move.</b> Together they are ৳33,000 a month — 39% of income — so every taka of flexibility lives in groceries, dining and transport.</li>
    <li><b>Over-budget months:</b> ${overMonths.length === 0 ? "none — every category stayed inside budget in all six months." : overMonths.map((x) => `${HOUSEHOLD.monthLabels[x.mo]} (${x.over.map((c) => c.name).join(", ")})`).join("; ") + "."} October was the tightest month: dining ৳5,340 against a ৳5,000 budget and transport ৳5,120 against ৳5,000.</li>
    <li><b>Dining out averages ৳${Math.round(six.find((c) => c.id === "dining").total / 6).toLocaleString("en-US")} a month.</b> One fewer restaurant meal a month would free about ৳2,300 — almost a quarter of the monthly savings target.</li>
  </ul></div>`;
}
