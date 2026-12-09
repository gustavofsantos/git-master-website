'use strict';

for (const copy of document.querySelectorAll('[data-copy]')) {
  let copyFeedback;
  copy.addEventListener('click', async () => {
    clearTimeout(copyFeedback);
    try {
      await navigator.clipboard.writeText(document.querySelector(copy.dataset.copy).textContent.trim());
      copy.textContent = 'Copied';
    } catch {
      copy.textContent = 'Copy unavailable';
    }
    copyFeedback = setTimeout(() => { copy.textContent = 'Copy'; }, 1500);
  });
}

const theme = document.documentElement.dataset;
try {
  const saved = localStorage.getItem('gm-theme');
  if (saved === 'light' || saved === 'dark') theme.theme = saved;
} catch { /* Storage may be unavailable. */ }

document.querySelector('[data-theme-toggle]').addEventListener('click', () => {
  const current = theme.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  theme.theme = current === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem('gm-theme', theme.theme);
  } catch { /* The theme still applies to this page. */ }
});
