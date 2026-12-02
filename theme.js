/* Visual preferences are isolated from physical-training-v1. Runs before CSS. */
(() => {
  'use strict';
  const key = 'physical-training-theme';
  const options = ['dark', 'light', 'system'];
  const root = document.documentElement;
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  let preference = 'dark';
  try {
    const saved = localStorage.getItem(key);
    if (options.includes(saved)) preference = saved;
  } catch { /* The theme still works for this session when storage is unavailable. */ }

  function apply() {
    root.dataset.theme = preference;
    const dark = preference === 'dark' || (preference === 'system' && media.matches);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = dark ? '#121417' : '#f4f5f7';
    const selector = document.getElementById('themePreference');
    if (selector) selector.value = preference;
  }

  window.PTTheme = Object.freeze({
    get: () => preference,
    set(value) {
      if (!options.includes(value)) return;
      preference = value;
      apply();
      let saved = true;
      try { localStorage.setItem(key, value); } catch { saved = false; }
      const status = document.getElementById('themeStatus');
      if (status) status.textContent = saved
        ? 'Preferencia de apariencia guardada.'
        : 'Tema aplicado. Este navegador no permite guardar la preferencia.';
    },
    settings() {
      return `<section class="card" aria-labelledby="appearanceTitle">
        <h2 id="appearanceTitle">Apariencia</h2>
        <p class="muted">Elige cómo quieres ver tu entrenamiento. Sistema sigue el aspecto de tu dispositivo.</p>
        <label class="theme-options" for="themePreference">Tema
          <select id="themePreference" onchange="PTTheme.set(this.value)">
            ${[['light','Claro'],['dark','Oscuro'],['system','Sistema']].map(([value,label]) =>
              `<option value="${value}" ${preference===value?'selected':''}>${label}</option>`).join('')}
          </select>
        </label>
        <p class="theme-status" id="themeStatus" role="status" aria-live="polite"></p>
      </section>`;
    }
  });
  if (media.addEventListener) media.addEventListener('change', () => {
    if (preference === 'system') apply();
  });
  window.addEventListener('storage', event => {
    if (event.key !== key && event.key !== null) return;
    preference = options.includes(event.newValue) ? event.newValue : 'dark';
    apply();
  });
  apply();
})();
