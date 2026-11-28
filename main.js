// HomeBudget: a household budget site that runs fully offline.
// Hash routes: #/ dashboard, #/transactions, #/budgets, #/goals, #/reports.
// State lives in localStorage; the seed in data.js fills it on first load.
import { seed, categories } from './data.js';

const KEY = 'homebudget-v1';
const app = document.getElementById('app');
const money = (n) => '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function loadState() {
  try { const raw = localStorage.getItem(KEY); if (raw) return JSON.parse(raw); } catch (e) {}
  return JSON.parse(JSON.stringify(seed));
}
function saveState() { localStorage.setItem(KEY, JSON.stringify(state)); }
let state = loadState();
function spentTotal() { return state.budgets.reduce((s, b) => s + b.spent, 0); }
function expenseTotal() { return state.transactions.filter((t) => t.amount < 0).reduce((s, t) => s + -t.amount, 0); }

function nav(name) {
  document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('active', a.dataset.nav === name));
}
function barRow(label, spent, budget) {
  const pct = Math.min(100, Math.round((spent / budget) * 100));
  const cls = spent > budget ? 'over' : pct > 80 ? '' : 'ok';
  return `<div class="bar-row"><span>${label}</span><div class="bar"><span class="${cls}" style="width:${pct}%"></span></div><span>${money(spent)} / ${money(budget)}</span></div>`;
}
function txRows(list) {
  return list.map((t) => `<tr><td>${t.date}</td><td>${t.desc}</td><td><span class="tag">${t.category}</span></td><td class="${t.amount < 0 ? 'neg' : 'pos'}">${t.amount < 0 ? '−' : '+'}${money(t.amount)}</td><td><button class="small ghost" data-del="${t.id}">Delete</button></td></tr>`).join('');
}
function viewDashboard() {
  const spent = expenseTotal();
  const saved = state.income - spent;
  const recent = [...state.transactions].slice(0, 6);
  return `<h1>Dashboard</h1><p class="sub">Your household at a glance — November 2026.</p>
  <div class="cards">
    <div class="card"><div class="label">Income</div><div class="big pos">+${money(state.income)}</div><div class="note">Salary + side work</div></div>
    <div class="card"><div class="label">Spent</div><div class="big neg">−${money(spent)}</div><div class="note">Across ${state.transactions.filter((t) => t.amount < 0).length} expenses</div></div>
    <div class="card"><div class="label">Saved this month</div><div class="big pos">+${money(saved)}</div><div class="note">${Math.round((saved / state.income) * 100)}% of income</div></div>
    <div class="card"><div class="label">Balance</div><div class="big">$6,214.00</div><div class="note">Checking + cash</div></div>
  </div>
  <div class="grid2">
    <div class="panel"><h2>Budget vs actual</h2>${state.budgets.map((b) => barRow(b.category, b.spent, b.budget)).join('')}</div>
    <div class="panel"><h2>Upcoming bills</h2>${state.bills.map((b) => `<div class="bar-row"><span>${b.name}</span><span>${b.due}</span><span>${b.paid ? 'Paid ✓' : money(b.amount) + ' due'}</span></div>`).join('')}</div>
  </div>
  <div class="panel"><h2>Recent transactions</h2><table><tr><th>Date</th><th>Description</th><th>Category</th><th>Amount</th><th></th></tr>${txRows(recent)}</table><p><a href="#/transactions">See all transactions →</a></p></div>`;
}
function viewTransactions(filter, query) {
  let list = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date));
  if (filter && filter !== 'All') list = list.filter((t) => t.category === filter);
  if (query) list = list.filter((t) => (t.desc + t.category).toLowerCase().includes(query.toLowerCase()));
  return `<h1>Transactions</h1><p class="sub">${state.transactions.length} transactions in November 2026.</p>
  <form class="add" id="add-form">
    <input name="desc" placeholder="Description" required>
    <input name="amount" type="number" step="0.01" placeholder="Amount" required>
    <select name="category">${categories.map((c) => `<option>${c}</option>`).join('')}</select>
    <input name="date" type="date" value="2026-11-28" required>
    <button type="submit">Add transaction</button>
  </form>
  <div class="toolbar">
    <select id="filter"><option>All</option>${categories.map((c) => `<option ${c === filter ? 'selected' : ''}>${c}</option>`).join('')}</select>
    <input id="search" placeholder="Search transactions…" value="${query || ''}">
  </div>
  <div class="panel"><table><tr><th>Date</th><th>Description</th><th>Category</th><th>Amount</th><th></th></tr>${txRows(list) || '<tr><td colspan="5">No transactions match.</td></tr>'}</table></div>`;
}
function viewBudgets() {
  return `<h1>Budgets</h1><p class="sub">Monthly plan: ${money(state.budgets.reduce((s, b) => s + b.budget, 0))} planned, ${money(spentTotal())} spent so far.</p>
  <div class="panel">${state.budgets.map((b, i) => `<div class="bar-row"><span>${b.category}</span><div class="bar"><span class="${b.spent > b.budget ? 'over' : 'ok'}" style="width:${Math.min(100, Math.round((b.spent / b.budget) * 100))}%"></span></div><span>${money(b.spent)} / $${b.budget} <button class="small ghost" data-edit="${i}">Edit</button></span></div>`).join('')}
  <p>Tip: tap Edit to change a monthly budget — the bar updates immediately.</p></div>`;
}
function viewGoals() {
  return `<h1>Savings goals</h1><p class="sub">Three goals, ${money(state.goals.reduce((s, g) => s + g.saved, 0))} saved toward ${money(state.goals.reduce((s, g) => s + g.target, 0))}.</p>
  <div class="panel">${state.goals.map((g, i) => `<div class="goal"><div><b>${g.name}</b><div class="bar" style="margin-top:6px"><span class="ok" style="width:${Math.round((g.saved / g.target) * 100)}%"></span></div><small>${money(g.saved)} of ${money(g.target)} — ${Math.round((g.saved / g.target) * 100)}%</small></div><button data-goal="${i}">+ $50</button></div>`).join('')}</div>`;
}
function viewReports() {
  const max = Math.max(...state.monthly.map((m) => m.spent));
  return `<h1>Reports</h1><p class="sub">Six months of household spending.</p>
  <div class="panel"><h2>Spending by month</h2><div class="chart">${state.monthly.map((m) => `<div class="col"><span style="height:${Math.round((m.spent / max) * 130)}px"></span><b>${m.month}</b><small>${money(m.spent)}</small></div>`).join('')}</div></div>
  <div class="panel"><h2>Where November went</h2>${state.budgets.map((b) => barRow(b.category, b.spent, state.budgets.reduce((s, x) => s + x.spent, 0))).join('')}</div>
  <div class="panel"><h2>Top expenses</h2><table><tr><th>Description</th><th>Category</th><th>Amount</th></tr>${[...state.transactions].filter((t) => t.amount < 0).sort((a, b) => a.amount - b.amount).slice(0, 5).map((t) => `<tr><td>${t.desc}</td><td><span class="tag">${t.category}</span></td><td class="neg">−${money(t.amount)}</td></tr>`).join('')}</table></div>`;
}
function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const [path, queryString] = hash.slice(2).split('?');
  const params = new URLSearchParams(queryString || '');
  const filter = params.get('cat') || 'All';
  const q = params.get('q') || '';
  let html = '';
  if (path === '' || path === '/') { nav('dashboard'); html = viewDashboard(); document.title = 'HomeBudget — Dashboard'; }
  else if (path === 'transactions') { nav('transactions'); html = viewTransactions(filter, q); document.title = 'HomeBudget — Transactions'; }
  else if (path === 'budgets') { nav('budgets'); html = viewBudgets(); document.title = 'HomeBudget — Budgets'; }
  else if (path === 'goals') { nav('goals'); html = viewGoals(); document.title = 'HomeBudget — Goals'; }
  else if (path === 'reports') { nav('reports'); html = viewReports(); document.title = 'HomeBudget — Reports'; }
  else { html = '<h1>Page not found</h1><p><a href="#/">Back to dashboard</a></p>'; }
  app.innerHTML = html;
  const form = document.getElementById('add-form');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const amount = Math.abs(parseFloat(d.get('amount')));
    const cat = d.get('category');
    const tx = { id: Date.now(), date: d.get('date'), desc: d.get('desc'), category: cat, amount: cat === 'Income' ? amount : -amount };
    state.transactions.unshift(tx);
    const b = state.budgets.find((x) => x.category === cat);
    if (b && tx.amount < 0) b.spent += amount;
    saveState(); render();
  });
  const filterEl = document.getElementById('filter');
  if (filterEl) filterEl.addEventListener('change', (e) => { location.hash = '#/transactions?cat=' + encodeURIComponent(e.target.value); });
  const searchEl = document.getElementById('search');
  if (searchEl) searchEl.addEventListener('input', (e) => { const v = e.target.value; location.hash = '#/transactions?q=' + encodeURIComponent(v) + (filter !== 'All' ? '&cat=' + encodeURIComponent(filter) : ''); });
  app.querySelectorAll('[data-del]').forEach((btn) => btn.addEventListener('click', () => {
    const id = Number(btn.dataset.del);
    const tx = state.transactions.find((t) => t.id === id);
    if (tx && tx.amount < 0) { const b = state.budgets.find((x) => x.category === tx.category); if (b) b.spent = Math.max(0, b.spent + tx.amount); }
    state.transactions = state.transactions.filter((t) => t.id !== id);
    saveState(); render();
  }));
  app.querySelectorAll('[data-edit]').forEach((btn) => btn.addEventListener('click', () => {
    const i = Number(btn.dataset.edit);
    const v = prompt('Monthly budget for ' + state.budgets[i].category + ' (USD):', state.budgets[i].budget);
    if (v !== null && !isNaN(parseFloat(v)) && parseFloat(v) > 0) { state.budgets[i].budget = Math.round(parseFloat(v)); saveState(); render(); }
  }));
  app.querySelectorAll('[data-goal]').forEach((btn) => btn.addEventListener('click', () => {
    const g = state.goals[Number(btn.dataset.goal)];
    g.saved = Math.min(g.target, g.saved + 50); saveState(); render();
  }));
  window.scrollTo(0, 0);
  window.__shotReady = true;
}
window.addEventListener('hashchange', render);
render();
