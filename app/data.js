// The Rahman Household — budget book data (fictional household, Jun–Nov 2026).
// Every figure is internally consistent: each month's transactions sum exactly
// to that month's category totals, and income minus spending equals savings.

export const HOUSEHOLD = {
  name: "The Rahman Household",
  tagline: "A Dhaka family's budget book",
  members: "Arif Rahman, Nusrat Rahman, Tanvir (12) and Nusrat Jr. (8)",
  home: "A rented 3-bedroom flat in Dhanmondi, Dhaka",
  currency: "৳",
  monthLabels: {
    "2026-06": "June 2026",
    "2026-07": "July 2026",
    "2026-08": "August 2026",
    "2026-09": "September 2026",
    "2026-10": "October 2026",
    "2026-11": "November 2026",
  },
};

export const MONTHS = ["2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"];

// Monthly budgets. They add to exactly ৳85,000 — the household's monthly income.
export const CATEGORIES = [
  { id: "rent", name: "Rent", budget: 25000, color: "#0f766e", note: "3-bed flat, Dhanmondi" },
  { id: "groceries", name: "Groceries", budget: 18000, color: "#65a30d", note: "Bazaar + supermarket" },
  { id: "utilities", name: "Utilities", budget: 6000, color: "#0284c7", note: "Power, gas, water, net" },
  { id: "transport", name: "Transport", budget: 5000, color: "#7c3aed", note: "Rickshaw, bus, CNG" },
  { id: "education", name: "Education", budget: 8000, color: "#db2777", note: "School fees, both children" },
  { id: "health", name: "Health", budget: 4000, color: "#dc2626", note: "Doctor, pharmacy" },
  { id: "dining", name: "Dining Out", budget: 5000, color: "#d97706", note: "Family meals out" },
  { id: "entertainment", name: "Entertainment", budget: 3000, color: "#4f46e5", note: "Movies, streaming" },
  { id: "savings", name: "Savings", budget: 10000, color: "#059669", note: "Set aside first" },
  { id: "misc", name: "Misc", budget: 1000, color: "#64748b", note: "Small odds and ends" },
];

export const INCOME_SOURCES = [
  { id: "salary", name: "Salary — Arif (bank officer)", amount: 65000, day: 1 },
  { id: "freelance", name: "Freelance — Nusrat (design work)", amount: 20000, day: 15 },
];

// 84 expense transactions, Jun–Nov 2026. Per month they sum exactly to:
// Jun ৳71,930 · Jul ৳75,510 · Aug ৳70,220 · Sep ৳73,340 · Oct ৳75,780 · Nov ৳73,290
// Six-month spending ৳440,070 against ৳510,000 income — ৳69,930 saved.
export const TRANSACTIONS = [
  // ---- June 2026 (৳71,930) ----
  { id: "t001", date: "2026-06-01", label: "Monthly house rent — Dhanmondi flat", category: "rent", amount: 25000 },
  { id: "t002", date: "2026-06-03", label: "Weekly bazaar — Karwan Bazar", category: "groceries", amount: 8640 },
  { id: "t003", date: "2026-06-16", label: "Supermarket run — Shwapno", category: "groceries", amount: 8600 },
  { id: "t004", date: "2026-06-10", label: "Electricity bill — DESCO", category: "utilities", amount: 2840 },
  { id: "t005", date: "2026-06-12", label: "Gas, water & internet", category: "utilities", amount: 3000 },
  { id: "t006", date: "2026-06-05", label: "Rickshaw & bus fares", category: "transport", amount: 2400 },
  { id: "t007", date: "2026-06-22", label: "CNG & ride-share", category: "transport", amount: 2320 },
  { id: "t008", date: "2026-06-02", label: "School fees — Tanvir & Nusrat", category: "education", amount: 8000 },
  { id: "t009", date: "2026-06-08", label: "Pharmacy — medicines", category: "health", amount: 1450 },
  { id: "t010", date: "2026-06-18", label: "Doctor visit — Dr. Chowdhury", category: "health", amount: 1700 },
  { id: "t011", date: "2026-06-07", label: "Family dinner — Star Kabab", category: "dining", amount: 2180 },
  { id: "t012", date: "2026-06-21", label: "Lunch out — BFC", category: "dining", amount: 2200 },
  { id: "t013", date: "2026-06-13", label: "Movie night — Cineplex", category: "entertainment", amount: 2650 },
  { id: "t014", date: "2026-06-25", label: "Stationery & household items", category: "misc", amount: 950 },
  // ---- July 2026 (৳75,510) ----
  { id: "t015", date: "2026-07-01", label: "Monthly house rent — Dhanmondi flat", category: "rent", amount: 25000 },
  { id: "t016", date: "2026-07-04", label: "Weekly bazaar — Karwan Bazar", category: "groceries", amount: 9180 },
  { id: "t017", date: "2026-07-18", label: "Supermarket + fish market", category: "groceries", amount: 8800 },
  { id: "t018", date: "2026-07-09", label: "Electricity bill — DESCO", category: "utilities", amount: 3120 },
  { id: "t019", date: "2026-07-11", label: "Gas, water & internet", category: "utilities", amount: 3000 },
  { id: "t020", date: "2026-07-06", label: "Rickshaw & bus fares", category: "transport", amount: 2540 },
  { id: "t021", date: "2026-07-23", label: "CNG & ride-share", category: "transport", amount: 2440 },
  { id: "t022", date: "2026-07-02", label: "School fees — Tanvir & Nusrat", category: "education", amount: 8000 },
  { id: "t023", date: "2026-07-10", label: "Dental check-up — Nusrat", category: "health", amount: 2430 },
  { id: "t024", date: "2026-07-19", label: "Pharmacy — medicines", category: "health", amount: 1800 },
  { id: "t025", date: "2026-07-08", label: "Family dinner — Kacchi Bhai", category: "dining", amount: 2860 },
  { id: "t026", date: "2026-07-24", label: "Lunch out with guests", category: "dining", amount: 2260 },
  { id: "t027", date: "2026-07-14", label: "Movie + streaming subscription", category: "entertainment", amount: 2980 },
  { id: "t028", date: "2026-07-26", label: "Mobile recharge & small items", category: "misc", amount: 1100 },
  // ---- August 2026 (৳70,220) ----
  { id: "t029", date: "2026-08-01", label: "Monthly house rent — Dhanmondi flat", category: "rent", amount: 25000 },
  { id: "t030", date: "2026-08-05", label: "Weekly bazaar — Karwan Bazar", category: "groceries", amount: 8450 },
  { id: "t031", date: "2026-08-17", label: "Supermarket run — Shwapno", category: "groceries", amount: 8400 },
  { id: "t032", date: "2026-08-09", label: "Electricity bill — DESCO", category: "utilities", amount: 2710 },
  { id: "t033", date: "2026-08-12", label: "Gas, water & internet", category: "utilities", amount: 3000 },
  { id: "t034", date: "2026-08-07", label: "Rickshaw & bus fares", category: "transport", amount: 2310 },
  { id: "t035", date: "2026-08-21", label: "CNG & ride-share", category: "transport", amount: 2300 },
  { id: "t036", date: "2026-08-02", label: "School fees — Tanvir & Nusrat", category: "education", amount: 8000 },
  { id: "t037", date: "2026-08-11", label: "Pharmacy — vitamins", category: "health", amount: 1290 },
  { id: "t038", date: "2026-08-20", label: "Eye check-up — Tanvir", category: "health", amount: 1600 },
  { id: "t039", date: "2026-08-09", label: "Family dinner — Star Kabab", category: "dining", amount: 2160 },
  { id: "t040", date: "2026-08-23", label: "Lunch out", category: "dining", amount: 1800 },
  { id: "t041", date: "2026-08-15", label: "Streaming + board games", category: "entertainment", amount: 2400 },
  { id: "t042", date: "2026-08-27", label: "Household repairs — small", category: "misc", amount: 800 },
  // ---- September 2026 (৳73,340) ----
  { id: "t043", date: "2026-09-01", label: "Monthly house rent — Dhanmondi flat", category: "rent", amount: 25000 },
  { id: "t044", date: "2026-09-04", label: "Weekly bazaar — Karwan Bazar", category: "groceries", amount: 8760 },
  { id: "t045", date: "2026-09-16", label: "Supermarket run — Shwapno", category: "groceries", amount: 8800 },
  { id: "t046", date: "2026-09-10", label: "Electricity bill — DESCO", category: "utilities", amount: 2980 },
  { id: "t047", date: "2026-09-12", label: "Gas, water & internet", category: "utilities", amount: 3000 },
  { id: "t048", date: "2026-09-06", label: "Rickshaw & bus fares", category: "transport", amount: 2440 },
  { id: "t049", date: "2026-09-22", label: "CNG & ride-share", category: "transport", amount: 2400 },
  { id: "t050", date: "2026-09-02", label: "School fees — Tanvir & Nusrat", category: "education", amount: 8000 },
  { id: "t051", date: "2026-09-08", label: "Pharmacy — medicines", category: "health", amount: 1560 },
  { id: "t052", date: "2026-09-19", label: "Doctor visit — check-up", category: "health", amount: 2000 },
  { id: "t053", date: "2026-09-07", label: "Family dinner — Kacchi Bhai", category: "dining", amount: 2510 },
  { id: "t054", date: "2026-09-20", label: "Lunch out — BFC", category: "dining", amount: 2200 },
  { id: "t055", date: "2026-09-14", label: "Movie night — Cineplex", category: "entertainment", amount: 2790 },
  { id: "t056", date: "2026-09-25", label: "Stationery & household items", category: "misc", amount: 900 },
  // ---- October 2026 (৳75,780) ----
  { id: "t057", date: "2026-10-01", label: "Monthly house rent — Dhanmondi flat", category: "rent", amount: 25000 },
  { id: "t058", date: "2026-10-03", label: "Weekly bazaar — Karwan Bazar", category: "groceries", amount: 9120 },
  { id: "t059", date: "2026-10-17", label: "Supermarket + fish market", category: "groceries", amount: 9000 },
  { id: "t060", date: "2026-10-10", label: "Electricity bill — DESCO", category: "utilities", amount: 3050 },
  { id: "t061", date: "2026-10-12", label: "Gas, water & internet", category: "utilities", amount: 3000 },
  { id: "t062", date: "2026-10-06", label: "Rickshaw & bus fares", category: "transport", amount: 2620 },
  { id: "t063", date: "2026-10-22", label: "CNG & ride-share", category: "transport", amount: 2500 },
  { id: "t064", date: "2026-10-02", label: "School fees — Tanvir & Nusrat", category: "education", amount: 8000 },
  { id: "t065", date: "2026-10-09", label: "Pharmacy — medicines", category: "health", amount: 1780 },
  { id: "t066", date: "2026-10-18", label: "Dental visit — Tanvir", category: "health", amount: 2200 },
  { id: "t067", date: "2026-10-08", label: "Family dinner — Kacchi Bhai", category: "dining", amount: 2940 },
  { id: "t068", date: "2026-10-24", label: "Lunch out with guests", category: "dining", amount: 2400 },
  { id: "t069", date: "2026-10-15", label: "Movie night + streaming", category: "entertainment", amount: 3120 },
  { id: "t070", date: "2026-10-26", label: "Mobile recharge & small items", category: "misc", amount: 1050 },
  // ---- November 2026 (৳73,290) ----
  { id: "t071", date: "2026-11-01", label: "Monthly house rent — Dhanmondi flat", category: "rent", amount: 25000 },
  { id: "t072", date: "2026-11-04", label: "Weekly bazaar — Karwan Bazar", category: "groceries", amount: 8680 },
  { id: "t073", date: "2026-11-16", label: "Supermarket run — Shwapno", category: "groceries", amount: 8800 },
  { id: "t074", date: "2026-11-10", label: "Electricity bill — DESCO", category: "utilities", amount: 2890 },
  { id: "t075", date: "2026-11-12", label: "Gas, water & internet", category: "utilities", amount: 3000 },
  { id: "t076", date: "2026-11-06", label: "Rickshaw & bus fares", category: "transport", amount: 2360 },
  { id: "t077", date: "2026-11-21", label: "CNG & ride-share", category: "transport", amount: 2400 },
  { id: "t078", date: "2026-11-02", label: "School fees — Tanvir & Nusrat", category: "education", amount: 8000 },
  { id: "t079", date: "2026-11-08", label: "Pharmacy — medicines", category: "health", amount: 1620 },
  { id: "t080", date: "2026-11-19", label: "Doctor visit — check-up", category: "health", amount: 1800 },
  { id: "t081", date: "2026-11-07", label: "Family dinner — Star Kabab", category: "dining", amount: 2590 },
  { id: "t082", date: "2026-11-22", label: "Lunch out — BFC", category: "dining", amount: 2300 },
  { id: "t083", date: "2026-11-14", label: "Movie night — Cineplex", category: "entertainment", amount: 2870 },
  { id: "t084", date: "2026-11-25", label: "Stationery & household items", category: "misc", amount: 980 },
];

// Savings goals. Balances include money set aside since January 2025, not
// only the Jun–Nov 2026 savings (৳69,930) shown in the monthly totals.
export const GOALS = [
  { id: "g1", name: "Emergency fund", detail: "Six months of essentials, kept in a separate savings account", target: 100000, saved: 62000, icon: "🛡" },
  { id: "g2", name: "Children's education", detail: "Tanvir and Nusrat's higher-education fund", target: 150000, saved: 48500, icon: "🎓" },
  { id: "g3", name: "Hajj / Umrah fund", detail: "One family Umrah trip, then Hajj when the fund is full", target: 300000, saved: 75000, icon: "🕋" },
  { id: "g4", name: "New fridge", detail: "Replace the 12-year-old fridge before next summer", target: 45000, saved: 28400, icon: "🧊" },
];

// November 2026 bills. Paid ones match transactions above; the three unpaid
// ones are still due before the month ends (today is 26 November 2026).
export const BILLS = [
  { id: "b1", name: "House rent", amount: 25000, due: "2026-11-01", paid: true, note: "Paid by bank transfer on 1 Nov" },
  { id: "b2", name: "School fees — Tanvir & Nusrat", amount: 8000, due: "2026-11-02", paid: true, note: "Paid at the school office on 2 Nov" },
  { id: "b3", name: "Electricity — DESCO", amount: 2890, due: "2026-11-10", paid: true, note: "Paid by bKash on 10 Nov" },
  { id: "b4", name: "Gas, water & internet", amount: 3000, due: "2026-11-12", paid: true, note: "Paid by bKash on 12 Nov" },
  { id: "b5", name: "Streaming subscription", amount: 1000, due: "2026-11-27", paid: false, note: "Auto-renews tomorrow" },
  { id: "b6", name: "Gas cylinder refill", amount: 1450, due: "2026-11-28", paid: false, note: "Order from the local supplier" },
  { id: "b7", name: "School exam fee — Tanvir", amount: 2500, due: "2026-11-30", paid: false, note: "Final-term exam fee, due at month end" },
];

// Monthly category totals, computed from TRANSACTIONS above (kept here as a
// check: totals.js in the test run verifies these against the transactions).
export const MONTHLY_CATEGORY_TOTALS = {
  "2026-06": { rent: 25000, groceries: 17240, utilities: 5840, transport: 4720, education: 8000, health: 3150, dining: 4380, entertainment: 2650, misc: 950 },
  "2026-07": { rent: 25000, groceries: 17980, utilities: 6120, transport: 4980, education: 8000, health: 4230, dining: 5120, entertainment: 2980, misc: 1100 },
  "2026-08": { rent: 25000, groceries: 16850, utilities: 5710, transport: 4610, education: 8000, health: 2890, dining: 3960, entertainment: 2400, misc: 800 },
  "2026-09": { rent: 25000, groceries: 17560, utilities: 5980, transport: 4840, education: 8000, health: 3560, dining: 4710, entertainment: 2790, misc: 900 },
  "2026-10": { rent: 25000, groceries: 18120, utilities: 6050, transport: 5120, education: 8000, health: 3980, dining: 5340, entertainment: 3120, misc: 1050 },
  "2026-11": { rent: 25000, groceries: 17480, utilities: 5890, transport: 4760, education: 8000, health: 3420, dining: 4890, entertainment: 2870, misc: 980 },
};

export const MONTHLY_TOTALS = {
  "2026-06": { income: 85000, spending: 71930, saved: 13070 },
  "2026-07": { income: 85000, spending: 75510, saved: 9490 },
  "2026-08": { income: 85000, spending: 70220, saved: 14780 },
  "2026-09": { income: 85000, spending: 73340, saved: 11660 },
  "2026-10": { income: 85000, spending: 75780, saved: 9220 },
  "2026-11": { income: 85000, spending: 73290, saved: 11710 },
};
