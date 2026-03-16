// clock.js — Climate countdown to 1.5°C deadline (approximate 2029 target)

(function () {
  // IPCC deadline: roughly Jan 1 2029 (7 years from ~2022 estimate)
  const DEADLINE = new Date('2030-01-01T00:00:00Z');

  const yEl  = document.getElementById('clockYears');
  const dEl  = document.getElementById('clockDays');
  const hEl  = document.getElementById('clockHours');
  const mEl  = document.getElementById('clockMins');
  const sEl  = document.getElementById('clockSecs');

  if (!yEl) return;

  function pad(n, len = 2) { return String(n).padStart(len, '0'); }

  function tick() {
    const now  = new Date();
    const diff = DEADLINE - now;

    if (diff <= 0) {
      yEl.textContent = '00';
      dEl.textContent = '000';
      hEl.textContent = '00';
      mEl.textContent = '00';
      sEl.textContent = '00';
      return;
    }

    const totalSecs = Math.floor(diff / 1000);
    const secs  = totalSecs % 60;
    const mins  = Math.floor(totalSecs / 60) % 60;
    const hours = Math.floor(totalSecs / 3600) % 24;
    const days  = Math.floor(totalSecs / 86400) % 365;
    const years = Math.floor(totalSecs / (365 * 86400));

    yEl.textContent = pad(years);
    dEl.textContent = pad(days, 3);
    hEl.textContent = pad(hours);
    mEl.textContent = pad(mins);
    sEl.textContent = pad(secs);
  }

  tick();
  setInterval(tick, 1000);
})();
