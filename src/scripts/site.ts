// Interactions du site : langue, côté dev/cyber, ligne de séparation du hero.

type Mode = 'dev' | 'cyber';
type Lang = 'fr' | 'en';

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const titles: Record<Lang, string> = {
  fr: 'Antoine Bernard, développeur logiciel et pentester junior',
  en: 'Antoine Bernard, software developer and junior pentester',
};

function store(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* stockage indisponible : on ignore */ }
}

function setLang(lang: Lang) {
  root.dataset.lang = lang;
  root.lang = lang;
  document.title = titles[lang];
  store('lang', lang);
  document.querySelectorAll<HTMLButtonElement>('[data-set-lang]').forEach((b) =>
    b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)),
  );
}

function setMode(mode: Mode) {
  root.dataset.mode = mode;
  store('mode', mode);
  document.querySelectorAll<HTMLElement>('button[data-set-mode]').forEach((b) =>
    b.setAttribute('aria-pressed', String(b.dataset.setMode === mode)),
  );
}

export function initSite() {
  const hero = document.querySelector<HTMLElement>('.hero');
  const seam = document.querySelector<HTMLElement>('.seam');

  let seamValue = 50;
  const setSeam = (v: number, animate = false) => {
    seamValue = Math.min(92, Math.max(8, v));
    if (!hero) return;
    hero.classList.toggle('animating', animate && !reduceMotion);
    hero.style.setProperty('--seam', `${seamValue}%`);
    seam?.setAttribute('aria-valuenow', String(Math.round(seamValue)));
    seam?.setAttribute('aria-valuetext', seamValue < 50 ? 'Cyber' : 'Dev');
    // La ligne décide du côté : plus de cyber à l'écran = mode cyber.
    if (seamValue < 50 && root.dataset.mode !== 'cyber') setMode('cyber');
    if (seamValue > 50 && root.dataset.mode !== 'dev') setMode('dev');
  };

  setLang((root.dataset.lang as Lang) || 'fr');
  setMode((root.dataset.mode as Mode) || 'dev');

  document.querySelectorAll<HTMLButtonElement>('[data-set-lang]').forEach((b) =>
    b.addEventListener('click', () => setLang(b.dataset.setLang as Lang)),
  );

  document.querySelectorAll<HTMLElement>('[data-set-mode]').forEach((el) =>
    el.addEventListener('click', () => {
      const mode = el.dataset.setMode as Mode;
      setMode(mode);
      setSeam(mode === 'dev' ? 72 : 28, true);
    }),
  );

  // Glisser la ligne
  if (hero && seam) {
    let dragging = false;
    const fromEvent = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      setSeam(((e.clientX - r.left) / r.width) * 100);
    };
    seam.addEventListener('pointerdown', (e) => {
      dragging = true;
      seam.setPointerCapture(e.pointerId);
      hero.classList.add('dragging');
      fromEvent(e);
    });
    seam.addEventListener('pointermove', (e) => dragging && fromEvent(e));
    const stop = () => { dragging = false; hero.classList.remove('dragging'); };
    seam.addEventListener('pointerup', stop);
    seam.addEventListener('pointercancel', stop);
    seam.addEventListener('keydown', (e) => {
      const step = e.shiftKey ? 12 : 4;
      if (e.key === 'ArrowLeft') setSeam(seamValue - step, true);
      else if (e.key === 'ArrowRight') setSeam(seamValue + step, true);
      else if (e.key === 'Home') setSeam(8, true);
      else if (e.key === 'End') setSeam(92, true);
      else return;
      e.preventDefault();
    });
  }

  // Petite frappe de l'invite de commande, une seule fois
  const typed = document.querySelector<HTMLElement>('.typed');
  if (typed && !reduceMotion) {
    const text = typed.dataset.text || '';
    typed.textContent = '';
    let i = 0;
    const tick = () => {
      typed.textContent = text.slice(0, ++i);
      if (i < text.length) setTimeout(tick, 45 + Math.random() * 50);
    };
    setTimeout(tick, 500);
  }
}
