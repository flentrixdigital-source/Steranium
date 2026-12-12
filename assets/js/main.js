/* Steranium — interactions & motion (vanilla JS, no dependencies) */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;

  /* ---------- year ---------- */
  $('#yr').textContent = new Date().getFullYear();

  /* ---------- testimonials (edit here) ---------- */
  // ⚠️ Replace "Client" attributions with real names + permission.
  const REVIEWS = [
    { q: 'Our Shopify conversions jumped 28% after their CRO work.', n: 'Rohit Iyer', r: 'Head of Marketing, Urban Den' },
    { q: 'From creatives to campaigns, they feel like our in-house team.', n: 'Karthik Menon', r: 'Co-Founder, FitFuel Nutrition' },
    { q: 'We were struggling with high cart abandonment until Steranium stepped in. With their CRO strategies, not only did we recover sales, but our AOV also went up significantly.', n: 'Client', r: 'D2C brand founder' },
    { q: "What stood out with Steranium is their obsession with results. They don't just run ads, they build full systems — CRO, funnels, and automations. Our Shopify conversions went up by 28%.", n: 'Client', r: 'E-commerce director' },
    { q: "The team at Steranium feels like an extension of ours. From scroll-stopping ad creatives to performance-driven campaigns, they've been crucial in scaling our brand across India.", n: 'Client', r: 'Marketing lead, consumer brand' },
  ];
  const card = (x) => {
    const ini = x.n.split(' ').map(w => w[0]).join('').slice(0, 2);
    return `<article class="rev"><div class="stars" aria-label="5 stars">★★★★★</div><p>“${x.q}”</p>
      <footer><span class="av">${ini}</span><span><b>${x.n}</b><small>${x.r}</small></span></footer></article>`;
  };
  const cols = $('#revCols');
  if (cols) {
    const order = [[0, 2, 4, 1, 3], [3, 1, 0, 4, 2], [4, 0, 3, 2, 1]];
    cols.innerHTML = order.map(o => {
      const html = o.map(i => card(REVIEWS[i])).join('');
      return `<div class="rev-col">${html}${html}</div>`; // doubled for seamless loop
    }).join('');
  }

  /* ---------- duplicate marquee tracks for seamless loop ---------- */
  $$('.marquee .track').forEach(t => { t.innerHTML += t.innerHTML; [...t.children].slice(t.children.length / 2).forEach(c => c.setAttribute('aria-hidden', 'true')); });

  /* ---------- nav: scroll state, progress, to-top ---------- */
  const progress = $('.progress'), toTop = $('.to-top');
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    document.body.classList.toggle('scrolled', y > 40);
    progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    toTop.classList.toggle('show', y > 900);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- mobile menu + services dropdown ---------- */
  const burger = $('.burger'), mm = $('.mobile-menu');
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open); mm.hidden = !open;
  });
  $$('a', mm).forEach(a => a.addEventListener('click', () => { burger.setAttribute('aria-expanded', 'false'); mm.hidden = true; }));
  const menu = $('.has-menu'), menuBtn = $('.has-menu > button');
  menuBtn.addEventListener('click', () => { const o = menu.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o); });
  document.addEventListener('click', e => { if (!menu.contains(e.target)) { menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); } });
  $$('.mega a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

  /* ---------- reveal + counters ---------- */
  const countUp = (el) => {
    const end = +el.dataset.count, pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
    if (reduce) { el.textContent = pre + end + suf; return; }
    const t0 = performance.now(), dur = 1800;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
      el.textContent = pre + Math.round(end * e) + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      $$('[data-count]', en.target).forEach(c => { if (!c.dataset.done) { c.dataset.done = 1; countUp(c); } });
      if (en.target.dataset.count && !en.target.dataset.done) { en.target.dataset.done = 1; countUp(en.target); }
      io.unobserve(en.target);
    });
  }, { threshold: .15, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal, .card-sales, .stats, [data-count]').forEach(el => io.observe(el));

  /* ---------- cursor glow, card spotlight & tilt, hero parallax ---------- */
  if (fine && !reduce) {
    const glow = $('.cursor-glow');
    addEventListener('pointermove', e => {
      glow.style.opacity = 1;
      glow.style.transform = `translate(${e.clientX - 260}px, ${e.clientY - 260}px)`;
    }, { passive: true });

    $$('.tilt').forEach(c => {
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
        c.style.transform = `perspective(800px) rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 8}deg) translateY(-4px)`;
      });
      c.addEventListener('pointerleave', () => { c.style.transform = ''; });
    });

    const hv = $('[data-parallax]');
    const sales = $('.card-sales', hv), crea = $('.card-creative', hv), orb = $('.orb', hv);
    hv.closest('section').addEventListener('pointermove', e => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      sales.style.translate = `${x * -18}px ${y * -14}px`;
      crea.style.translate = `${x * 18}px ${y * 14}px`;
      orb.style.translate = `${x * 8}px ${y * 8}px`;
    });
  }

  /* ---------- projects: stacked cards scale down as next one covers ---------- */
  const projects = $$('.project');
  if (!reduce && projects.length) {
    const onP = () => {
      if (innerWidth <= 760) { projects.forEach(p => p.style.transform = ''); return; }
      projects.forEach((p, i) => {
        const next = projects[i + 1]; if (!next) return;
        const a = p.getBoundingClientRect(), b = next.getBoundingClientRect();
        const overlap = Math.max(0, Math.min(1, (a.bottom - b.top) / a.height));
        p.style.transform = `scale(${1 - overlap * 0.06})`;
        p.style.filter = `brightness(${1 - overlap * 0.35})`;
      });
    };
    addEventListener('scroll', onP, { passive: true }); onP();
  }

  /* ---------- run canvas loops only while visible ---------- */
  const animOnView = (canvas, draw) => {
    let on = false, raf;
    const loop = (t) => { draw(t); if (on) raf = requestAnimationFrame(loop); };
    new IntersectionObserver(([e]) => {
      on = e.isIntersecting && !reduce;
      if (on) raf = requestAnimationFrame(loop); else { cancelAnimationFrame(raf); draw(0); }
    }).observe(canvas);
  };
  const fit = (c) => {
    const dpr = Math.min(devicePixelRatio || 1, 2), r = c.getBoundingClientRect();
    c.width = r.width * dpr; c.height = r.height * dpr;
    const ctx = c.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w: r.width, h: r.height };
  };

  /* ---------- dotted rotating globe ---------- */
  const g = $('#globe');
  if (g && window.LAND) {
    const W = 180, H = 90, pts = [];
    const bits = window.LAND.split('').map(c => parseInt(c, 16).toString(2).padStart(4, '0')).join('');
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (bits[y * W + x] === '1') {
        const lat = (90 - (y + .5) * 2) * Math.PI / 180, lon = (-180 + (x + .5) * 2) * Math.PI / 180;
        pts.push([lat, lon]);
      }
    }
    let S = fit(g);
    addEventListener('resize', () => { S = fit(g); });
    const tilt = 0.3; // radians, shows Europe / northern hemisphere
    const draw = (t) => {
      const { ctx, w, h } = S;
      ctx.clearRect(0, 0, w, h);
      const R = Math.min(w * 0.47, 600), cx = w / 2, cy = h * 0.26 + R;
      // atmosphere glow
      const atm = ctx.createRadialGradient(cx, cy, R * 0.92, cx, cy, R * 1.12);
      atm.addColorStop(0, 'rgba(150,140,255,0)'); atm.addColorStop(.38, 'rgba(160,150,255,.55)');
      atm.addColorStop(.5, 'rgba(110,90,255,.25)'); atm.addColorStop(1, 'rgba(98,58,230,0)');
      ctx.fillStyle = atm; ctx.beginPath(); ctx.arc(cx, cy, R * 1.12, 0, Math.PI * 2); ctx.fill();
      // sphere body
      const body = ctx.createRadialGradient(cx, cy - R * .3, R * .2, cx, cy, R);
      body.addColorStop(0, '#2a1d7a'); body.addColorStop(.8, '#1a1150'); body.addColorStop(1, '#3a3aa8');
      ctx.fillStyle = body; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
      // rim
      ctx.strokeStyle = 'rgba(220,215,255,.9)'; ctx.lineWidth = 2; ctx.shadowColor = '#b8b0ff'; ctx.shadowBlur = 24;
      ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI, 2 * Math.PI); ctx.stroke(); ctx.shadowBlur = 0;
      // dots
      const rot = (t || 0) * 0.00004 - 0.35;
      const ct = Math.cos(tilt), st = Math.sin(tilt);
      for (let i = 0; i < pts.length; i++) {
        const [lat, lon] = pts[i];
        const cl = Math.cos(lat), x0 = cl * Math.sin(lon + rot), y0 = Math.sin(lat), z0 = cl * Math.cos(lon + rot);
        const y1 = y0 * ct - z0 * st, z1 = y0 * st + z0 * ct;
        if (z1 <= 0.05) continue;
        const px = cx + x0 * R, py = cy - y1 * R;
        if (py > h + 4) continue;
        ctx.fillStyle = `rgba(${150 + z1 * 70|0},${140 + z1 * 60|0},255,${0.35 + z1 * 0.65})`;
        const s = (1.4 + z1 * 1.8) * Math.min(1, R / 480);
        ctx.fillRect(px - s / 2, py - s / 2, s, s);
      }
      // fade bottom into page
      const fade = ctx.createLinearGradient(0, h * .55, 0, h);
      fade.addColorStop(0, 'rgba(11,5,32,0)'); fade.addColorStop(1, 'rgba(11,5,32,.85)');
      ctx.fillStyle = fade; ctx.fillRect(0, h * .55, w, h * .45);
    };
    draw(0); animOnView(g, draw);
  }

  /* ---------- 3D dot landscape (replaces line wave) ---------- */
  $$('canvas.wave').forEach(c => {
    let S = fit(c);
    addEventListener('resize', () => { S = fit(c); });
    const small = c.closest('.cta');
    const COLS = small ? 70 : 96, ROWS = small ? 16 : 26;
    let mx = 0.5, tmx = 0.5;
    c.parentElement.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); tmx = (e.clientX - r.left) / r.width; });
    const draw = (t) => {
      const { ctx, w, h } = S; const tt = (t || 0) * 0.00055;
      mx += (tmx - mx) * 0.05;
      ctx.clearRect(0, 0, w, h);
      const horizon = h * 0.18, focal = h * 1.25, camH = 1.15;
      for (let j = ROWS - 1; j >= 0; j--) {            // far rows first
        const z = 1.4 + j * 0.42;
        const sc = focal / z;
        const depth = j / (ROWS - 1);
        for (let i = 0; i < COLS; i++) {
          const u = i / (COLS - 1), x = (u - 0.5) * 9;
          // terrain: travelling swells + a hill that follows the cursor
          const hx = (mx - 0.5) * 9;
          const y = 0.28 * Math.sin(x * 0.9 + tt * 2 + z * 0.55)
                  + 0.16 * Math.sin(x * 1.9 - tt * 1.4 + z * 1.1)
                  + 0.55 * Math.exp(-((x - hx) ** 2) / 1.6 - ((z - 4) ** 2) / 6);
          const sx = w / 2 + x * sc * 0.7;
          const sy = horizon + (camH - y) * sc * 0.7;
          if (sx < -4 || sx > w + 4 || sy > h + 4) continue;
          const edge = Math.min(1, u * 5, (1 - u) * 5);         // fade at sides
          const lift = Math.max(0, Math.min(1, (y + 0.3) / 1.1));
          const a = edge * (0.25 + 0.75 * (1 - depth)) * (0.55 + 0.45 * lift);
          const r = (0.6 + 1.6 * (1 - depth)) * (small ? 0.9 : 1);
          ctx.fillStyle = `rgba(${150 + lift * 90 | 0},${130 + lift * 100 | 0},255,${a})`;
          ctx.beginPath(); ctx.arc(sx, sy, r, 0, 6.283); ctx.fill();
        }
      }
    };
    draw(0); animOnView(c, draw);
  });

  /* ---------- 3D extruded logo (built from the brand mark) ---------- */
  const l3 = $('#logo3d');
  if (l3) {
    const P1 = 'M0 0H113L166 53H78L58 91L0 37Z', P2 = 'M166 181H53L0 128H88L108 90L166 144Z';
    const LAYERS = 26, GAP = 1.6;
    let html = '';
    for (let i = LAYERS; i >= 0; i--) {
      const front = i === 0;
      const shade = Math.round(40 + (1 - i / LAYERS) * 40);   // darker toward the back
      const fill = front ? 'url(#l3front)' : `rgb(${shade - 10},${shade - 20},${shade + 120})`;
      const stroke = front ? 'stroke="rgba(230,220,255,.9)" stroke-width="1.2"' : (i === 1 ? 'stroke="rgba(180,160,255,.6)" stroke-width="1.5"' : '');
      html += `<svg viewBox="-4 -4 174 189" style="transform:translateZ(${-i * GAP}px)">${front ? `<defs><linearGradient id="l3front" x1="0" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#b9a0ff"/><stop offset=".45" stop-color="#7c4dff"/><stop offset="1" stop-color="#4b2bd6"/></linearGradient></defs>` : ''}<path d="${P1}" fill="${fill}" ${stroke}/><path d="${P2}" fill="${fill}" ${stroke}/></svg>`;
    }
    l3.innerHTML = html;
    if (fine && !reduce) {
      const wrap = l3.parentElement, sec = wrap.closest('section');
      sec.addEventListener('pointermove', e => {
        const r = wrap.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) / innerWidth, y = (e.clientY - (r.top + r.height / 2)) / innerHeight;
        wrap.classList.add('live');
        l3.style.transform = `rotateX(${14 - y * 30}deg) rotateY(${-22 + x * 50}deg)`;
      });
      sec.addEventListener('pointerleave', () => { wrap.classList.remove('live'); l3.style.transform = ''; });
    }
  }

  /* ---------- how-we-work timeline progress ---------- */
  const tl = $('#timeline'), pct = $('#howPct');
  if (tl) {
    const steps = $$(':scope > li', tl);
    const onT = () => {
      const r = tl.getBoundingClientRect(), mid = innerHeight * 0.55;
      const p = Math.max(0, Math.min(1, (mid - r.top) / r.height));
      tl.style.setProperty('--fill', (p * 100).toFixed(1) + '%');
      if (pct) pct.textContent = Math.round(p * 100) + '%';
      steps.forEach(s => s.classList.toggle('on', s.getBoundingClientRect().top < mid));
    };
    addEventListener('scroll', onT, { passive: true }); addEventListener('resize', onT); onT();
  }

  /* ---------- contact form -> thank-you page ---------- */
  const form = $('#leadForm');
  if (form) {
    const msg = $('.form-msg', form);
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      let ok = true;
      $$('[required]', form).forEach(f => { const bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value)); f.classList.toggle('invalid', bad); if (bad) ok = false; });
      if (!ok) { msg.className = 'form-msg err'; msg.textContent = 'Please fill in the highlighted fields.'; return; }
      const data = Object.fromEntries(new FormData(form));
      data._subject = 'STERANIUM website enquiry — ' + (data.service || 'General') + ' (' + data.name + ')';
      const endpoint = form.dataset.endpoint;
      const btn = $('button[type=submit]', form); btn.disabled = true;
      msg.className = 'form-msg'; msg.textContent = 'Sending…';
      try {
        if (endpoint) {
          const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
          if (!r.ok) throw new Error();
        } else {
          console.warn('Steranium form: no data-endpoint set — enquiry was NOT sent anywhere.');
        }
        try { sessionStorage.setItem('fx-name', (data.name || '').split(' ')[0]); } catch {}
        location.href = form.dataset.thanks || 'thank-you.html';
      } catch {
        msg.className = 'form-msg err'; msg.textContent = 'Something went wrong. Please email us directly.';
        btn.disabled = false;
      }
    });
    $$('input,select,textarea', form).forEach(f => f.addEventListener('input', () => f.classList.remove('invalid')));
  }
})();
