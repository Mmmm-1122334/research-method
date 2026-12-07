(() => {
  const tracks = document.body.dataset.ambient.split(',');
  const audio = new Audio(tracks[0]);
  audio.preload = 'auto';
  audio.volume = 0.45;
  let index = 0, enabled = false, autoPending = true;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'ambient-toggle';
  document.body.appendChild(button);
  function update() {
    button.textContent = enabled ? '♪ Sound off' : '♪ Sound on';
    button.setAttribute('aria-pressed', String(enabled));
  }
  function clearRetry() {
    document.removeEventListener('pointerdown', retry);
    document.removeEventListener('keydown', retry);
  }
  async function start() {
    try { await audio.play(); enabled = true; autoPending = false; clearRetry(); update(); }
    catch (error) {
      enabled = false; update();
      if (error.name !== 'NotAllowedError') { autoPending = false; clearRetry(); button.textContent = '♪ Sound unavailable'; }
    }
  }
  function retry(event) {
    if (!autoPending || event.target.closest('.ambient-toggle')) return;
    start();
  }
  button.addEventListener('click', () => {
    autoPending = false; clearRetry();
    if (enabled) { audio.pause(); enabled = false; update(); }
    else start();
  });
  audio.addEventListener('ended', () => {
    if (!enabled) return;
    index = (index + 1) % tracks.length;
    audio.src = tracks[index];
    start();
  });
  audio.addEventListener('error', () => { enabled = false; autoPending = false; clearRetry(); update(); button.textContent = '♪ Sound unavailable'; });
  update();
  document.addEventListener('pointerdown', retry);
  document.addEventListener('keydown', retry);
  start();
})();
