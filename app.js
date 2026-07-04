const reelDisplay = document.getElementById('reelDisplay');
const spinBtn = document.getElementById('spinBtn');
const resultCard = document.getElementById('resultCard');
const resultName = document.getElementById('resultName');
const resultNameEn = document.getElementById('resultNameEn');
const resultDesc = document.getElementById('resultDesc');
const resultDescEn = document.getElementById('resultDescEn');
const resultTags = document.getElementById('resultTags');
const resultPrice = document.getElementById('resultPrice');
const emptyMsg = document.getElementById('emptyMsg');
const countMsg = document.getElementById('countMsg');
const confettiLayer = document.getElementById('confettiLayer');

const state = {
  category: 'todas',
  tags: new Set(), // active filter chips: vegetariana, vegana, no-lactose
  spinning: false,
};

function getFiltered() {
  return EMPANADAS.filter(item => {
    if (state.category !== 'todas' && item.category !== state.category) return false;
    if (state.tags.has('vegetariana') && !item.tags.includes('vegetariana') && !item.tags.includes('vegana')) return false;
    if (state.tags.has('vegana') && !item.tags.includes('vegana')) return false;
    if (state.tags.has('no-lactose') && item.tags.includes('lactose')) return false;
    return true;
  });
}

function updateCount() {
  const n = getFiltered().length;
  if (n > 0) {
    const pt = `${n} opç${n === 1 ? 'ão' : 'ões'} ${n === 1 ? 'disponível' : 'disponíveis'}`;
    const en = `${n} option${n === 1 ? '' : 's'} available`;
    countMsg.innerHTML = `${pt}<span class="count-en">${en}</span>`;
  } else {
    countMsg.innerHTML = '';
  }
  emptyMsg.classList.toggle('show', n === 0);
  spinBtn.disabled = n === 0 || state.spinning;
}

document.getElementById('categoryGroup').addEventListener('click', e => {
  const btn = e.target.closest('.pill');
  if (!btn) return;
  document.querySelectorAll('#categoryGroup .pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  state.category = btn.dataset.category;
  updateCount();
});

document.getElementById('tagGroup').addEventListener('click', e => {
  const btn = e.target.closest('.chip');
  if (!btn) return;
  const tag = btn.dataset.tag;
  if (state.tags.has(tag)) {
    state.tags.delete(tag);
    btn.classList.remove('active');
  } else {
    state.tags.add(tag);
    btn.classList.add('active');
  }
  updateCount();
});

function formatPrice(v) {
  return `R$ ${v.toFixed(2).replace('.', ',')}`;
}

function spawnConfetti() {
  const emojis = ['🥟', '✨', '🌶️', '🧀'];
  for (let i = 0; i < 14; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.animationDuration = `${1.2 + Math.random() * 1.2}s`;
    piece.style.animationDelay = `${Math.random() * 0.2}s`;
    confettiLayer.appendChild(piece);
    setTimeout(() => piece.remove(), 3000);
  }
}

function spin() {
  const pool = getFiltered();
  if (pool.length === 0 || state.spinning) return;

  state.spinning = true;
  spinBtn.disabled = true;
  resultCard.classList.remove('show');

  const target = pool[Math.floor(Math.random() * pool.length)];

  const delays = [];
  let d = 45;
  while (d < 260) {
    delays.push(d);
    d *= 1.18;
  }

  let i = 0;
  function tick() {
    if (i >= delays.length) {
      settle(target);
      return;
    }
    const random = pool[Math.floor(Math.random() * pool.length)];
    reelDisplay.textContent = random.name;
    reelDisplay.classList.remove('tick');
    void reelDisplay.offsetWidth;
    reelDisplay.classList.add('tick');
    i++;
    setTimeout(tick, delays[i - 1]);
  }
  tick();
}

function settle(item) {
  reelDisplay.textContent = item.name;
  reelDisplay.classList.remove('tick');
  void reelDisplay.offsetWidth;
  reelDisplay.classList.add('settled');

  resultName.textContent = item.name;
  resultNameEn.textContent = item.nameEn;
  resultDesc.textContent = item.desc;
  resultDescEn.textContent = item.descEn;
  resultPrice.textContent = formatPrice(item.price);
  resultTags.innerHTML = '';
  item.tags.forEach(t => {
    const meta = TAG_META[t];
    if (!meta) return;
    const span = document.createElement('span');
    span.textContent = `${meta.icon} ${meta.label}`;
    resultTags.appendChild(span);
  });
  resultCard.classList.add('show');

  spawnConfetti();

  state.spinning = false;
  updateCount();
}

spinBtn.addEventListener('click', spin);

updateCount();
