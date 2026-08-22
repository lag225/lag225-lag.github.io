document.addEventListener("DOMContentLoaded", () => {
  initOverlay();
  initTitle();
  initPercentCounters();
  initDiscordCopy();
  initTyper();
});

function initOverlay() {
  const overlay = document.getElementById("overlay");
  const yt = document.getElementById('youtubeVideo');

  const links = [
    "https://www.youtube.com/embed/zIwaiK1IXTc?autoplay=1&mute=1",
    "https://www.youtube.com/embed/DBhfYWOWR_k?autoplay=1&mute=1",
    "https://www.youtube.com/embed/BQPSDWKURuE?autoplay=1&mute=1",
    "https://www.youtube.com/embed/05ZLIDR4sz8?autoplay=1&mute=1",
    "https://www.youtube.com/embed/gzYGiPuCBqk?autoplay=1&mute=1",
    "https://www.youtube.com/embed/tJJiIn-JBVI?autoplay=1&mute=1",
    "https://www.youtube.com/embed/ZEfTNcM-HY0?autoplay=1&mute=1"
  ];
  yt.src = links[Math.floor(Math.random() * links.length)];

  overlay.addEventListener('click', () => {
    overlay.style.opacity = '0';
    setTimeout(() => {
      overlay.style.display = 'none';
      yt.src = yt.src.replace('mute=1', 'mute=0');
      initAudioVisualizer();
    }, 500);
  });
}

function initTitle() {
  const target = "lag";
  let i = 0, cur = "";
  const tick = () => {
    if (i < target.length) {
      cur += target[i++];
      document.title = cur;
      setTimeout(tick, 110);
    }
  };
  tick();
}

function initPercentCounters() {
  const nodes = document.querySelectorAll('.val');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseFloat(el.dataset.target);
      const start = performance.now();
      const dur = 1200;
      const tick = t => {
        const p = Math.min(1, (t - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(1) + '%';
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  }, { threshold: 0.4 });
  nodes.forEach(n => obs.observe(n));
}

function initTyper() {
  const typer = document.getElementById('typer');
  if (!typer) return;
  const out = typer.querySelector('.typed');
  const word = 'L.A.G.';
  const typeDelay = 180;
  const dotPause = 90;
  const eraseDelay = 90;
  const holdFull = 1400;
  const holdEmpty = 500;

  let i = 0;
  let mode = 'typing';

  const step = () => {
    if (mode === 'typing') {
      i++;
      out.textContent = word.slice(0, i);
      if (i >= word.length) {
        mode = 'holding-full';
        setTimeout(step, holdFull);
        return;
      }
      const nextIsDot = word[i] === '.';
      setTimeout(step, nextIsDot ? dotPause : typeDelay);
    } else if (mode === 'holding-full') {
      mode = 'erasing';
      setTimeout(step, eraseDelay);
    } else if (mode === 'erasing') {
      i--;
      out.textContent = word.slice(0, i);
      if (i <= 0) {
        mode = 'holding-empty';
        setTimeout(step, holdEmpty);
        return;
      }
      setTimeout(step, eraseDelay);
    } else {
      mode = 'typing';
      setTimeout(step, typeDelay);
    }
  };

  setTimeout(step, 400);
}

function initDiscordCopy() {
  const orb = document.getElementById('discord-orb');
  if (!orb) return;

  orb.addEventListener('click', async () => {
    const text = orb.dataset.copy || 'lag_pll';
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const t = document.createElement('textarea');
      t.value = text;
      t.style.position = 'fixed';
      t.style.opacity = '0';
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      document.body.removeChild(t);
    }
    orb.classList.add('copied');
    clearTimeout(orb._t);
    orb._t = setTimeout(() => orb.classList.remove('copied'), 1600);
  });
}

function initAudioVisualizer() {
  const canvas = document.getElementById('visualizer');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = devicePixelRatio || 1;

  const resize = () => {
    canvas.width = innerWidth * dpr;
    canvas.height = canvas.parentElement.clientHeight * dpr;
  };
  resize();
  addEventListener('resize', resize);

  const bars = 84;
  const draw = () => {
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    const bw = w / bars;
    const t = Date.now() / 420;
    for (let i = 0; i < bars; i++) {
      const n = Math.abs(Math.sin(t + i * 0.28) * Math.cos(t * 0.6 + i * 0.12));
      const bh = n * h * 0.85 + 2;
      ctx.fillStyle = `rgba(217, 119, 6, ${0.3 + n * 0.45})`;
      ctx.fillRect(i * bw + 1, h - bh, bw - 2, bh);
    }
    requestAnimationFrame(draw);
  };
  draw();
}
