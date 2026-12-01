// Número único do WhatsApp — troque só aqui.
const WA = '5544997768990';

document.querySelectorAll('[data-wa]').forEach(a => {
  a.href = `https://wa.me/${WA}?text=${encodeURIComponent(a.dataset.wa)}`;
});

// Abas de situações (teclado: setas, Home, End)
const tabs = [...document.querySelectorAll('.sit__lista [role="tab"]')];
function abrir(tab, foco) {
  tabs.forEach(t => {
    const on = t === tab;
    t.setAttribute('aria-selected', on);
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
  if (foco) tab.focus();
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => {
    abrir(t);
    // No celular o painel fica abaixo da lista: traz para a vista.
    if (matchMedia('(max-width: 1023px)').matches) {
      document.getElementById(t.getAttribute('aria-controls'))
        .scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
    }
  });
  t.addEventListener('keydown', e => {
    const n = tabs.length;
    const alvo = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: n - 1 }[e.key];
    if (alvo === undefined) return;
    e.preventDefault();
    abrir(tabs[(alvo + n) % n], true);
  });
});

// Borda do topo e barra fixa do celular (some no hero e no CTA final)
const topo = document.querySelector('.topo');
const barra = document.querySelector('.barra-wa');
const hero = document.querySelector('.hero');
const final = document.querySelector('.final');
let heroVisivel = true, finalVisivel = false;
const atualiza = () => barra.classList.toggle('on', !heroVisivel && !finalVisivel);
new IntersectionObserver(([e]) => { heroVisivel = e.isIntersecting; topo.classList.toggle('rolou', !e.isIntersecting); atualiza(); },
  { rootMargin: '-80px 0px 0px 0px' }).observe(hero);
// Some a partir do CTA final até o fim da página.
new IntersectionObserver(([e]) => { finalVisivel = e.isIntersecting || e.boundingClientRect.top < 0; atualiza(); })
  .observe(final);

document.getElementById('ano').textContent = new Date().getFullYear();
