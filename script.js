// 사진 카드: 누르면 큰 사진이 바뀜
const main = document.querySelector('#main-photo');
const cards = [...document.querySelectorAll('.card')];
let turn = 0;
async function show(card) {
  const mine = ++turn;
  cards.forEach(c => c.setAttribute('aria-pressed', c === card));
  const next = new Image();
  next.sizes = main.sizes;
  next.srcset = card.dataset.srcset;
  next.src = card.dataset.src;
  main.classList.add('out');
  await Promise.all([next.decode().catch(() => {}), new Promise(r => setTimeout(r, 200))]);
  if (mine !== turn) return; // 그 사이 다른 카드를 눌렀으면 무시
  main.srcset = next.srcset;
  main.src = next.src;
  main.alt = card.dataset.alt;
  main.classList.remove('out');
}
cards.forEach(c => c.addEventListener('click', () => show(c)));

// 안내 문구 (실제 결제 기능은 없음)
const toast = document.querySelector('.toast');
let timer;
function say(text) {
  toast.textContent = text;
  toast.classList.add('on');
  clearTimeout(timer);
  timer = setTimeout(() => toast.classList.remove('on'), 2400);
}
document.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => say(b.dataset.say)));

// 장바구니 숫자
const count = document.querySelector('.count');
let bag = 0;
document.querySelectorAll('[data-add]').forEach(b => b.addEventListener('click', () => {
  count.textContent = ++bag;
  count.hidden = false;
  say('Added to bag');
}));
document.querySelector('#bag').addEventListener('click', () =>
  say(bag ? `${bag} item${bag > 1 ? 's' : ''} in your bag` : 'Your bag is empty'));

// 하트
const heart = document.querySelector('#heart');
heart.addEventListener('click', () => heart.setAttribute('aria-pressed', heart.getAttribute('aria-pressed') !== 'true'));

// 커버의 구매 버튼이 보이는 동안은 하단 바를 숨김
const bar = document.querySelector('.bar');
new IntersectionObserver(([e]) => bar.classList.toggle('hide', e.isIntersecting)).observe(document.querySelector('.buy'));
