// Router, state and controls for the Rahman Household budget book.
// State: the book's own figures come from data.js; the household's edits
// (added/edited/deleted transactions, budget changes, goal top-ups, bills
// marked paid) are kept in localStorage under one key and re-applied on load.
import { HOUSEHOLD, MONTHS, CATEGORIES, TRANSACTIONS, GOALS, BILLS } from "./data.js";
import { renderDashboard, renderTransactions, renderBudgets, renderGoals, renderBills, renderReports } from "./views.js";

const STORE_KEY = "rahman-budget-v1";
const ROUTES = {
  "/dashboard": renderDashboard,
  "/transactions": renderTransactions,
  "/budgets": renderBudgets,
  "/goals": renderGoals,
  "/bills": renderBills,
  "/reports": renderReports,
};
const NAV = [
  ["/dashboard", "Dashboard"],
  ["/transactions", "Transactions"],
  ["/budgets", "Budgets"],
  ["/goals", "Goals"],
  ["/bills", "Bills & recurring"],
  ["/reports", "Reports"],
];

function loadStore() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
  } catch {
    return {};
  }
}
function saveStore(s) {
  localStorage.setItem(STORE_KEY, JSON.stringify(s));
}

let store = loadStore();
let month = "2026-11";
let filter = { month: "all", cat: "all", q: "" };
let editing = null;

function cat(id) {
  return CATEGORIES.find((c) => c.id === id) || CATEGORIES[9];
}

// Effective transactions: base list, minus deleted, with edits applied, plus
// anything the household added.
function effectiveTxns() {
  const out = [];
  for (const t of TRANSACTIONS) {
    if ((store.deleted || []).includes(t.id)) continue;
    out.push({ ...(store.edited || {})[t.id] ? { ...t, ...(store.edited[t.id]) } : t });
  }
  return out.concat(store.added || []);
}

function budget(id) {
  return (store.budgets || {})[id] ?? CATEGORIES.find((c) => c.id === id).budget;
}
function goalSaved(id) {
  return GOALS.find((g) => g.id === id).saved + ((store.goalAdds || {})[id] || 0);
}
function billPaid(id) {
  const b = BILLS.find((x) => x.id === id);
  return (store.billsPaid || {})[id] ?? b.paid;
}

const S = {
  get month() {
    return month;
  },
  get filter() {
    return filter;
  },
  get editing() {
    return editing;
  },
  get txns() {
    return effectiveTxns();
  },
  cat,
  budget,
  goalSaved,
  billPaid,
};

function render() {
  const hash = location.hash || "#/dashboard";
  const path = hash.slice(1);
  const view = ROUTES[path] || renderDashboard;
  document.querySelectorAll("nav a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + path);
    if (a.getAttribute("href") === "#" + path) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  document.getElementById("view").innerHTML = view(S);
  wire();
}

function wire() {
  // Month selectors re-draw the page they sit on.
  document.querySelectorAll("[data-month-select]").forEach((sel) => {
    sel.addEventListener("change", () => {
      month = sel.value;
      render();
    });
  });
  // Transaction filters.
  const fm = document.getElementById("flt-month");
  if (fm) fm.addEventListener("change", () => { filter.month = fm.value; render(); });
  const fc = document.getElementById("flt-cat");
  if (fc) fc.addEventListener("change", () => { filter.cat = fc.value; render(); });
  const fq = document.getElementById("flt-q");
  if (fq) fq.addEventListener("input", () => { filter.q = fq.value; render(); });
  // Add / edit transaction form.
  const form = document.getElementById("tx-form");
  if (form) {
    const labelInput = document.getElementById("tx-label");
    if (editing) {
      const t = effectiveTxns().find((x) => x.id === editing);
      if (t) {
        labelInput.value = t.label;
        document.getElementById("tx-cat").value = t.category;
        document.getElementById("tx-amount").value = t.amount;
      }
    }
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const rec = {
        date: document.getElementById("tx-date").value,
        label: labelInput.value.trim(),
        category: document.getElementById("tx-cat").value,
        amount: Math.round(Number(document.getElementById("tx-amount").value)),
      };
      if (!rec.label || !rec.amount || rec.amount <= 0) return;
      if (editing) {
        store.edited = store.edited || {};
        store.edited[editing] = rec;
        editing = null;
      } else {
        store.added = store.added || [];
        store.added.push({ id: "u" + Date.now().toString(36), ...rec });
      }
      saveStore(store);
      render();
    });
  }
  document.querySelectorAll("[data-edit-tx]").forEach((b) =>
    b.addEventListener("click", () => {
      editing = b.dataset.editTx;
      render();
      document.getElementById("tx-label")?.focus();
    }),
  );
  document.querySelectorAll("[data-del-tx]").forEach((b) =>
    b.addEventListener("click", () => {
      if (!confirm("Delete this transaction?")) return;
      store.deleted = store.deleted || [];
      store.deleted.push(b.dataset.delTx);
      store.added = (store.added || []).filter((t) => t.id !== b.dataset.delTx);
      saveStore(store);
      render();
    }),
  );
  document.querySelectorAll("[data-cancel-edit]").forEach((b) =>
    b.addEventListener("click", () => {
      editing = null;
      render();
    }),
  );
  // Editable budget amounts re-render the page at once.
  document.querySelectorAll("[data-budget-input]").forEach((inp) =>
    inp.addEventListener("change", () => {
      const v = Math.max(0, Math.round(Number(inp.value) || 0));
      store.budgets = store.budgets || {};
      store.budgets[inp.dataset.budgetInput] = v;
      saveStore(store);
      render();
    }),
  );
  // Add money to a savings goal.
  document.querySelectorAll("[data-goal-form]").forEach((f) =>
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const amt = Math.round(Number(f.querySelector("input").value));
      if (!amt || amt <= 0) return;
      store.goalAdds = store.goalAdds || {};
      store.goalAdds[f.dataset.goalForm] = (store.goalAdds[f.dataset.goalForm] || 0) + amt;
      saveStore(store);
      render();
    }),
  );
  // Mark a bill paid.
  document.querySelectorAll("[data-pay-bill]").forEach((b) =>
    b.addEventListener("click", () => {
      store.billsPaid = store.billsPaid || {};
      store.billsPaid[b.dataset.payBill] = true;
      saveStore(store);
      render();
    }),
  );
  // CSV download of every transaction in the book.
  const csvBtn = document.getElementById("csv-btn");
  if (csvBtn) {
    csvBtn.addEventListener("click", () => {
      const head = "date,description,category,amount_taka\n";
      const lines = effectiveTxns()
        .sort((a, b) => (a.date < b.date ? -1 : 1))
        .map((t) => `${t.date},"${t.label.replace(/"/g, '""')}",${cat(t.category).name},${t.amount}`)
        .join("\n");
      const blob = new Blob([head + lines], { type: "text/csv" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "rahman-household-transactions.csv";
      a.click();
      URL.revokeObjectURL(a.href);
    });
  }
}

// Header and navigation are static HTML; the footer year is set here.
document.getElementById("year").textContent = "2026";
document.getElementById("house-name").textContent = HOUSEHOLD.name;
document.getElementById("house-tag").textContent = HOUSEHOLD.tagline;

window.addEventListener("hashchange", render);
render();
