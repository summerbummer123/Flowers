/* ===== 1. YOUR BOUQUETS: edit names, prices, colors and descriptions here ===== */
// colors = [middle flower, left flower, right flower]
const BOUQUETS = [
  { name: 'Winter Berry', price: 95, colors: ['#8e1230', '#d7263d', '#2f6b3a'], text: 'Burgundy anemones, red ranunculus and winter berries.' },
  { name: 'Jewel Box', price: 95, colors: ['#5b2a86', '#b5179e', '#3a56b0'], text: 'Plum hellebores, purple anemones and magenta stock.' },
  { name: 'Peony Blush', price: 140, colors: ['#f48fb1', '#fbc4d4', '#d6336c'], text: 'Imported peonies with blush ranunculus. Limited, so we confirm first.' },
  { name: 'Citrus Pop', price: 85, colors: ['#ff7b00', '#ffc300', '#ff4d5a'], text: 'Ranunculus and tulips in orange, gold and coral.' },
  { name: 'Winter Sunshine', price: 75, colors: ['#ffd60a', '#ffe970', '#ffffff'], text: 'Mimosa, narcissus and white ranunculus.' },
  { name: 'Snow Day', price: 90, colors: ['#ffffff', '#cfe3d4', '#9db9d5'], text: 'White anemones, hellebores, stock and silvery greens.' },
];

/* ===== 2. SHOP SETTINGS ===== */
const ZIP = '90049';
const CUTOFF_HOUR = 13;                  // 13 = 1 PM, Los Angeles time
const COLLECTION_START = '2027-01-01';   // first delivery day for the bouquets above

/* ===== 3. HOW THE PAGE WORKS (no need to edit below) ===== */
const $ = (id) => document.getElementById(id);
const now = () => new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Los_Angeles' }));
const iso = (d) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');

// Draws one six-petal flower
function flower(x, y, color) {
  const petals = [0, 60, 120, 180, 240, 300]
    .map((a) => `<ellipse cx="${x}" cy="${y - 15}" rx="13" ry="17" transform="rotate(${a} ${x} ${y})" fill="${color}"/>`)
    .join('');
  return petals + `<circle cx="${x}" cy="${y}" r="9" fill="#2f2a12"/>`;
}

// Builds the bouquet cards and the dropdown from the list at the top
BOUQUETS.forEach(({ name, price, colors, text }) => {
  $('cards').insertAdjacentHTML('beforeend', `
    <article>
      <svg viewBox="0 0 200 110" width="100%" aria-hidden="true" stroke="#2f2a12">
        ${flower(48, 60, colors[1])}${flower(152, 60, colors[2])}${flower(100, 50, colors[0])}
      </svg>
      <h3>${name}, $${price}</h3>
      <p>${text}</p>
      <button type="button" data-n="${name}">Order this one</button>
    </article>`);
  $('pick').add(new Option(`${name}, $${price}`, name));
});

// Keeps the delivery date valid
function updateDate() {
  const day = now();
  if (day.getHours() >= CUTOFF_HOUR) day.setDate(day.getDate() + 1);
  let earliest = iso(day);
  const custom = $('pick').value === 'Custom';
  if (!custom && earliest < COLLECTION_START) earliest = COLLECTION_START;
  $('date').min = earliest;
  if ($('date').value < earliest) $('date').value = earliest;
  $('budget').disabled = !custom;
}

// Countdown banner
function countdown() {
  const n = now();
  const left = CUTOFF_HOUR * 60 - (n.getHours() * 60 + n.getMinutes());
  $('tick').textContent = left > 0
    ? `Order in the next ${Math.floor(left / 60)}h ${left % 60}m for delivery today!!!`
    : 'Today’s cutoff has passed. Order now for tomorrow!!!';
  updateDate();
}

// Switches between the home, custom order and delivery pages
function showPage() {
  const hash = location.hash.slice(1);
  const separate = hash === 'custom' || hash === 'delivery';
  $('home').hidden = separate;
  $('custom').hidden = hash !== 'custom';
  $('delivery').hidden = hash !== 'delivery';
  if (separate || !hash) scrollTo(0, 0);
  else if ($(hash)) $(hash).scrollIntoView();
}

document.querySelectorAll('[data-n]').forEach((button) => {
  button.onclick = () => {
    $('pick').value = button.dataset.n;
    updateDate();
    location.hash = 'custom';
  };
});

// Forms are previews only: nothing is sent yet
$('f').onsubmit = (event) => {
  event.preventDefault();
  $('msg').textContent = $('zip').value.trim() !== ZIP
    ? `We only deliver to ${ZIP} right now. Check the ZIP.`
    : `Preview: ${$('pick').value} on ${$('date').value}. Online ordering isn’t connected yet, so nothing was sent or charged.`;
};
$('g').onsubmit = (event) => {
  event.preventDefault();
  $('gm').textContent = $('gz').value.trim() !== ZIP
    ? `We only deliver to ${ZIP} right now. Check the ZIP.`
    : `Preview: ${ZIP}, ${$('gt').value.toLowerCase()}. DoorDash delivery isn’t connected yet, so no Dasher was booked.`;
};

addEventListener('hashchange', showPage);
$('pick').onchange = updateDate;
countdown();
setInterval(countdown, 60000);
showPage();
