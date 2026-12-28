(() => {
  const log = document.getElementById('erp-challenge-log');
  const study = document.getElementById('erp-study');
  const status = document.getElementById('erp-copy-status');
  if (!log || !study || !status) return;
  const notice = 'Modo reto XEMO: copiar el log no era la solución. Intenta investigar las 45 líneas y formular tu hipótesis. El modo estudio permite copiar el original.';
  document.addEventListener('copy', (event) => {
    if (study.open || !event.clipboardData) return;
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed || selection.rangeCount === 0) return;
    if (!log.contains(selection.anchorNode) || !log.contains(selection.focusNode)) return;
    event.clipboardData.setData('text/plain', notice);
    event.preventDefault();
    status.textContent = notice;
  });
  study.addEventListener('toggle', () => {
    status.textContent = study.open ? 'Modo estudio: copia normal habilitada.' : 'Modo reto activado.';
  });
})();
