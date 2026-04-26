(() => {
  const clockEl = document.getElementById('clock');
  const form = document.getElementById('alarmForm');
  const input = document.getElementById('alarmInput');
  const setBtn = document.getElementById('setBtn');
  const clearBtn = document.getElementById('clearBtn');
  const stopBtn = document.getElementById('stopBtn');
  const statusEl = document.getElementById('status');

  let alarmTime = null;
  let lastTriggeredMinute = null;
  let audioCtx = null;
  let beepInterval = null;

  const pad = (n) => String(n).padStart(2, '0');

  function renderClock(now = new Date()) {
    clockEl.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  }

  function tick() {
    const now = new Date();
    renderClock(now);

    if (!alarmTime) return;
    const current = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
    if (current === alarmTime && lastTriggeredMinute !== current) {
      lastTriggeredMinute = current;
      triggerAlarm();
    }
  }

  function setStatus(text, active = false) {
    statusEl.textContent = text;
    statusEl.classList.toggle('active', active);
  }

  function setAlarm(value) {
    alarmTime = value;
    lastTriggeredMinute = null;
    setStatus(`${value} にセット中`, true);
    input.disabled = true;
    setBtn.disabled = true;
    clearBtn.disabled = false;
  }

  function clearAlarm() {
    alarmTime = null;
    lastTriggeredMinute = null;
    setStatus('アラームは設定されてません');
    input.disabled = false;
    setBtn.disabled = false;
    clearBtn.disabled = true;
  }

  function ensureAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function beepOnce() {
    const ctx = ensureAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.25, ctx.currentTime + 0.02);
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.42);
  }

  function triggerAlarm() {
    setStatus('アラーム鳴動中', true);
    stopBtn.hidden = false;
    beepOnce();
    beepInterval = setInterval(beepOnce, 700);
  }

  function stopAlarm() {
    if (beepInterval) {
      clearInterval(beepInterval);
      beepInterval = null;
    }
    stopBtn.hidden = true;
    clearAlarm();
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!input.value) return;
    ensureAudioCtx();
    setAlarm(input.value);
  });

  clearBtn.addEventListener('click', () => {
    clearAlarm();
  });

  stopBtn.addEventListener('click', () => {
    stopAlarm();
  });

  renderClock();
  setInterval(tick, 1000);

  window.__alarm = { triggerAlarm, stopAlarm, getState: () => ({ alarmTime, beeping: !!beepInterval }) };
})();
