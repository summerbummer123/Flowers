
/* ===== 1. YOUR BOUQUETS: edit names, prices, colors and descriptions here ===== */
// Icons are picked from the words in the name and text: rose, carnation, tulip, lily.
// colors = [middle flower, left flower, right flower]
// price: a number such as 65. Leave it as '' to show "Price coming soon".
// photo: a picture such as 'photos/winter-berry.jpg'. Leave it as '' to show the icons.
const BOUQUETS = [
  {name: 'Dozen red roses', price: '', colors: ['#d7263d', '#b5152b', '#b5152b'], text: '12 red roses for your favorite person.', photo: '' },
  { name: 'Carnation cheer', price: '', colors: ['#f48fb1', '#ffffff', '#d7263d'], text: 'Ruffled carnations in pink, white and red.', photo: '' },
  { name: 'Sweetheart mix', price: '', colors: ['#d7263d', '#f48fb1', '#ffffff'], text: 'Roses and carnations in red, pink and white.', photo: '' },
];

// The big Valentine's Day pack (one item)
const PACK = { name: 'Valentine’s date pack', price: '', text: 'A heart of roses, a heart box of chocolates and a teddy bear.', photo: '' };

// Extra bouquets shown under the pack
const VALENTINES = [];

/* ===== 2. SHOP SETTINGS ===== */
const ZIP = '90049';
const CUTOFF_HOUR = 13;                  // 13 = 1 PM, Los Angeles time
const COLLECTION_START = '2027-01-01';   // first delivery day for January bouquets
const VALENTINE_START = '2027-02-01';    // first delivery day for the Valentine's pack

/* ===== 3. HOW THE PAGE WORKS (no need to edit below) ===== */
const $ = (id) => document.getElementById(id);
const now = () => new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Los_Angeles' }));
const iso = (d) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');

// Each drawing is centered on 0,0
const around = (angles, shape) => angles.map((a) => `<g transform="rotate(${a})">${shape}</g>`).join('');
const ICONS = {
  rose: (c) => `<circle r="28" fill="${c}"/>
    <path d="M-20 5C-18 24 18 24 21 2M18 -10C8 -26-18-20-15 0C-12 15 12 14 12 0C12-11-6-12-6-1C-5 6 5 5 4-1" fill="none" stroke-width="2.5"/>`,
  carnation: (c) => `<path d="${Array.from({ length: 24 }, (_, i) => {
      const r = i % 2 ? 23 : 30, a = (i * Math.PI) / 12;
      return `${i ? 'L' : 'M'}${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
    }).join('')}Z" fill="${c}"/>
    <path d="M-17 2l6-7 5 7 6-9 6 9 5-7 6 7M-10 13l5-6 5 6 5-6 5 6" fill="none" stroke-width="2"/>`,
  lily: (c) => around([0, 60, 120, 180, 240, 300], `<path d="M0 0Q-15-18 0-34Q15-18 0 0Z" fill="${c}"/>`)
    + around([30, 150, 270], '<path d="M0 0V-16" fill="none"/><circle cy="-18" r="3" fill="#ff9f0a"/>'),
  tulip: (c) => `<path d="M0 22V48" stroke="#3a7d44" stroke-width="4"/>
    <path d="M-17-20V2Q-17 22 0 22Q17 22 17 2V-20L8-8 0-22-8-8Z" fill="${c}"/>`,
};

// Uses your photo if you gave one, otherwise draws the flowers you named
function picture({ name, text, colors, photo }) {
  if (photo) return `<img src="${photo}" alt="${name}">`;
  const words = `${name} ${text}`.toLowerCase();
  let kinds = [['rose', /\broses?\b/], ['lily', /\blil(y|ies|lies)\b/], ['carnation', /carnation|coronation/], ['tulip', /tulip/]]
    .filter(([, pattern]) => pattern.test(words)).map(([kind]) => kind);
  if (!kinds.length) kinds = ['lily'];
  const spots = [[100, 45], [45, 58], [155, 58]];
  const draw = (i) => `<g transform="translate(${spots[i]})">${ICONS[kinds[i % kinds.length]](colors[i])}</g>`;
  return `<svg viewBox="0 0 200 110" width="100%" aria-hidden="true" stroke="#2f2a12" stroke-width="1.5">${draw(1)}${draw(2)}${draw(0)}</svg>`;
}

// Draws the pack: teddy bear, heart of roses, heart box of chocolates
function packPicture() {
  if (PACK.photo) return `<img src="${PACK.photo}" alt="${PACK.name}">`;
  const heart = 'M0 45C-75 0-55-55-22-45Q-6-40 0-25Q6-40 22-45C55-55 75 0 0 45Z';
  const blooms = [[-32,-24],[32,-24],[-42,0],[0,-8],[42,0],[-20,16],[20,16],[0,31]]
    .map(([x, y], i) => `<g transform="translate(${x} ${y}) scale(.45)">${ICONS.rose(i % 2 ? '#b5152b' : '#d7263d')}</g>`).join('');
  const bear = `<g fill="#c68a52"><circle cx="-28" cy="-46" r="12"/><circle cx="28" cy="-46" r="12"/>
    <ellipse cy="24" rx="32" ry="34"/><circle cy="-22" r="33"/><circle cx="-26" cy="50" r="14"/><circle cx="26" cy="50" r="14"/></g>
    <ellipse cy="-12" rx="15" ry="12" fill="#f4d3ae"/><g fill="#2f2a12"><circle cx="-12" cy="-28" r="4"/><circle cx="12" cy="-28" r="4"/><ellipse cy="-16" rx="6" ry="4"/></g>`;
  const chocolates = [[-22,-20],[22,-20],[0,0],[-28,4],[28,4],[0,23]]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#6b3a1f"/>`).join('');
  return `<svg viewBox="0 0 440 170" role="img" aria-label="Teddy bear, rose heart and box of chocolates" stroke="#2f2a12" stroke-width="2">
    <g transform="translate(75 90)">${bear}</g>
    <g transform="translate(220 85) scale(1.3)"><path d="${heart}" fill="#4c956c"/>${blooms}</g>
    <g transform="translate(367 92)"><path d="${heart}" fill="#a3102f"/>${chocolates}</g>
  </svg>`;
}

// Adds the big Valentine's section above the January collection
document.head.insertAdjacentHTML('beforeend', `<style>
  #valentines { background: #ffd9e4; color: #4a0d1f; padding-top: 80px; padding-bottom: 80px; }
  #valentines h2 { font-size: clamp(40px, 7vw, 68px); color: #a3102f; }
  #valentines article { background: #fff; border-color: #d7263d; }
  #valentines button { background: #a3102f; color: #fff; }
  #pack { align-items: center; text-align: center; margin-bottom: 24px; border-width: 5px; }
  #pack svg, #pack img { width: 100%; max-width: 760px; }
  #pack h3 { font-size: clamp(28px, 4vw, 40px); }
  @media (max-width: 620px) { #valentines .grid { grid-template-columns: 1fr; } }
</style>`);
$('january').insertAdjacentHTML('beforebegin', `
  <section id="valentines"><div class="w">
    <h2>The Valentine’s Day pack!</h2>
    <p>Preview your order now for delivery from February 1. Valentine’s Day is Sunday, February 14.</p>
    <article id="pack">
      ${packPicture()}
      <h3>${PACK.name}${PACK.price === '' ? '' : `, $${PACK.price}`}</h3>
      <p>${PACK.text}${PACK.price === '' ? '<br>Price coming soon.' : ''}</p>
      <button type="button" data-n="${PACK.name}">Order the pack</button>
    </article>
    <div class="grid" id="vcards"></div>
  </div></section>`);
document.querySelector('nav').insertAdjacentHTML('afterbegin', '<a href="#valentines">Valentine’s!</a>');

// Builds the cards and the dropdown from the lists at the top
[[BOUQUETS, 'cards'], [VALENTINES, 'vcards']].forEach(([list, box]) => {
  list.forEach((b) => {
    const label = b.price === '' ? b.name : `${b.name}, $${b.price}`;
    $(box).insertAdjacentHTML('beforeend', `
      <article>
        ${picture(b)}
        <h3>${label}</h3>
        <p>${b.text}${b.price === '' ? '<br>Price coming soon.' : ''}</p>
        <button type="button" data-n="${b.name}">Order this one</button>
      </article>`);
    $('pick').add(new Option(label, b.name));
  });
});

$('pick').add(new Option(PACK.name, PACK.name), 1);

// Keeps the delivery date valid
function updateDate() {
  const day = now();
  if (day.getHours() >= CUTOFF_HOUR) day.setDate(day.getDate() + 1);
  let earliest = iso(day);
  const pick = $('pick').value;
  const start = [PACK, ...VALENTINES].some((b) => b.name === pick) ? VALENTINE_START
    : pick === 'Custom' ? earliest : COLLECTION_START;
  if (earliest < start) earliest = start;
  $('date').min = earliest;
  if ($('date').value < earliest) $('date').value = earliest;
  $('budget').disabled = pick !== 'Custom';
}

// Countdown banner
function countdown() {
  const n = now();
  const left = CUTOFF_HOUR * 60 - (n.getHours() * 60 + n.getMinutes());
  $('tick').textContent = left > 0
    ? `Order in the next ${Math.floor(left / 60)}h ${left % 60}m for delivery today!!!`
    : 'Order now for delivery tomorrow!!!';
  updateDate();
}

// Shows one page at a time. Every page in index.html has class="page" and an id.
// Any other link (like #january) shows the home page and scrolls to that spot.
function showPage() {
  const hash = location.hash.slice(1);
  const pages = [...document.querySelectorAll('.page')];
  const target = pages.find((page) => page.id === hash && page.id !== 'home');
  pages.forEach((page) => { page.hidden = target ? page !== target : page.id !== 'home'; });
  if (target || !hash) scrollTo(0, 0);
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
