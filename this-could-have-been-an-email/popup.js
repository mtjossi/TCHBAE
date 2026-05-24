let state = {
  durationMins: 30,
  customDuration: false,
  attendees: [],
};

async function loadState() {
  const result = await chrome.storage.local.get(['attendees', 'defaultDuration']);
  if (result.attendees) state.attendees = result.attendees;
  if (result.defaultDuration) state.durationMins = result.defaultDuration;
}

async function saveAttendees() {
  await chrome.storage.local.set({ attendees: state.attendees });
}

function getHourlyRate(a) {
  if (a.rateType === 'daily') return a.rate / (a.hoursPerDay || 8);
  return a.rate;
}

function calculateMeetingCost() {
  const hours = state.durationMins / 60;
  let total = 0;
  const breakdown = [];
  for (const a of state.attendees) {
    const hourly = getHourlyRate(a);
    const cost = hourly * hours;
    total += cost;
    breakdown.push({ name: a.name, hourly, cost });
  }
  return { total, breakdown };
}

function getEquivalents(totalCost) {
  return findClosestEquivalents(totalCost);
}

function renderAttendees() {
  const list = document.getElementById('attendee-list');
  list.innerHTML = '';

  state.attendees.forEach((a, idx) => {
    const row = document.createElement('div');
    row.className = 'attendee-row';
    row.innerHTML = `
      <input type="text" class="attendee-name" value="${a.name}"
             placeholder="Name" data-index="${idx}">
      <input type="number" class="attendee-rate" value="${a.rate}"
             placeholder="Rate" data-index="${idx}" min="0">
      <select class="attendee-rate-type" data-index="${idx}">
        <option value="hourly" ${a.rateType === 'hourly' ? 'selected' : ''}>/hr</option>
        <option value="daily" ${a.rateType === 'daily' ? 'selected' : ''}>/day</option>
      </select>
      <button class="btn-remove" data-index="${idx}">&times;</button>
    `;
    list.appendChild(row);
  });

  list.querySelectorAll('.attendee-name, .attendee-rate, .attendee-rate-type').forEach(el =>
    el.addEventListener('change', updateAttendee)
  );
  list.querySelectorAll('.btn-remove').forEach(el =>
    el.addEventListener('click', removeAttendee)
  );
}

function renderResult() {
  const panel = document.getElementById('result-panel');
  const hasAttendees = state.attendees.length > 0 &&
    state.attendees.some(a => a.name && a.rate > 0);

  if (!hasAttendees) {
    panel.classList.add('hidden');
    return;
  }

  panel.classList.remove('hidden');
  const { total } = calculateMeetingCost();
  document.getElementById('total-cost').textContent =
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(total);

  const eqs = getEquivalents(total);
  document.getElementById('equivalents').innerHTML = eqs.map(e => `<div class="eq-item">${e}</div>`).join('');
}

function renderAll() {
  renderAttendees();
  renderResult();
  updateDurationPills();
}

function updateAttendee(e) {
  const idx = parseInt(e.target.dataset.index);
  const field = e.target.classList.contains('attendee-name') ? 'name' :
                e.target.classList.contains('attendee-rate') ? 'rate' : 'rateType';
  const value = field === 'rate' ? (parseFloat(e.target.value) || 0) : e.target.value;
  state.attendees[idx][field] = value;
  saveAttendees();
  renderResult();
}

function removeAttendee(e) {
  const idx = parseInt(e.target.dataset.index);
  state.attendees.splice(idx, 1);
  saveAttendees();
  renderAll();
}

function addAttendee() {
  state.attendees.push({
    id: Date.now(),
    name: '',
    rate: 150,
    rateType: 'hourly',
    hoursPerDay: 8,
  });
  saveAttendees();
  renderAll();
}

function setDuration(mins) {
  state.durationMins = mins;
  state.customDuration = false;
  const input = document.getElementById('custom-mins');
  input.value = '';
  input.classList.add('hidden');
  chrome.storage.local.set({ defaultDuration: mins });
  renderResult();
  updateDurationPills();
}

function updateDurationPills() {
  document.querySelectorAll('.pill[data-mins]').forEach(p => {
    const mins = parseInt(p.dataset.mins);
    p.classList.toggle('active', mins === state.durationMins && !state.customDuration);
  });
}

function enableCustom() {
  const input = document.getElementById('custom-mins');
  input.classList.remove('hidden');
  input.value = state.durationMins;
  input.focus();
  input.select();
  state.customDuration = true;
  updateDurationPills();
  document.querySelectorAll('.pill[data-mins]').forEach(p => p.classList.remove('active'));
}

function generateInvoice() {
  const { total, breakdown } = calculateMeetingCost();
  const eqs = getEquivalents(total);
  const invNum = `TCHBAE-${new Date().getFullYear()}${String(Math.floor(Math.random() * 9999)).padStart(4, '0')}`;

  const fmt = (n) => '$' + n.toFixed(2);
  const line = '─'.repeat(36);

  const lines = [];
  lines.push('');
  lines.push('  THIS COULD HAVE BEEN AN EMAIL, INC.');
  lines.push(`  Meeting Invoice #${invNum}`);
  lines.push('');
  lines.push(`  Duration:   ${state.durationMins} min`);
  lines.push(`  Attendees:  ${state.attendees.length}`);
  lines.push('');
  lines.push('  ' + line);

  const maxName = Math.max(...breakdown.map(b => b.name.length), 14);
  for (const b of breakdown) {
    const name = (b.name || 'Anonymous').padEnd(maxName);
    lines.push(`  ${name}    ${fmt(b.cost).padStart(10)}`);
  }

  lines.push('  ' + line);
  lines.push(`  SUBTOTAL                ${fmt(total).padStart(10)}`);
  lines.push(`  Dignity surcharge       $0.00`);
  lines.push('  ' + line);
  lines.push(`  TOTAL DUE               ${fmt(total).padStart(10)}`);
  lines.push('');
  lines.push('  What this could have bought:');
  for (const eq of eqs) {
    lines.push(`  ${eq}`);
  }
  lines.push('');
  lines.push('  Memo:   This could have been an email.');
  lines.push('  Status: Paid in regret.');
  lines.push('');

  return lines.join('\n');
}

function showToast(text) {
  const existing = document.querySelector('.status-toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'status-toast';
  toast.textContent = text;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2000);
}

async function copyInvoice() {
  try {
    await navigator.clipboard.writeText(generateInvoice());
    showToast('Invoice copied!');
  } catch {
    showToast('Copy failed');
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  await loadState();

  document.querySelectorAll('.pill[data-mins]').forEach(p => {
    p.addEventListener('click', () => setDuration(parseInt(p.dataset.mins)));
  });
  document.getElementById('custom-duration').addEventListener('click', enableCustom);

  document.getElementById('add-attendee').addEventListener('click', addAttendee);
  document.getElementById('copy-invoice').addEventListener('click', copyInvoice);

  document.getElementById('custom-mins').addEventListener('input', () => {
    const val = parseInt(document.getElementById('custom-mins').value) || 1;
    state.durationMins = val;
    state.customDuration = true;
    renderResult();
    updateDurationPills();
  });

  updateDurationPills();
  renderAll();
});
