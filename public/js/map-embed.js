document.querySelectorAll('.map-embed').forEach((el) => {
  if (el.dataset.bound === '1') return;
  el.dataset.bound = '1';
  el.querySelector('button')?.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = el.dataset.src ?? '';
    f.title = el.dataset.title ?? 'Map';
    f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    f.allowFullscreen = true;
    f.style.cssText = 'border:0;width:100%;height:100%;border-radius:12px';
    el.replaceChildren(f);
  });
});
