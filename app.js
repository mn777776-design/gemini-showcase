/* ============================================================
   (GEMINI_AI) — Optical Fiber Light Bundle & Interactions
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initOpticalFiberHero();
  initAmbientParticles();
  initScrollAndReveal();
  initMagneticButtons();
  initMultimodalSignals();
  initAnimatedCode();
  initResearchTrace();
  initModelConsole();
  initSimulator();
  initFaq();
});

/* 1. Centerpiece Optical Fiber Light Bundle (Hero Canvas) */
function initOpticalFiberHero() {
  const canvas = document.getElementById('fiberCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const mouse = { x: -9999, y: -9999, active: false };
  const hero = document.getElementById('hero');

  function resize() {
    width = hero.clientWidth || window.innerWidth;
    height = hero.clientHeight || window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  window.addEventListener('resize', resize);

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
    mouse.active = true;
  });

  hero.addEventListener('mouseleave', () => {
    mouse.active = false;
  });

  // Create 34 organic optical fibers arranged in a sweeping diagonal cluster
  const fiberCount = 34;
  const fibers = Array.from({ length: fiberCount }, (_, i) => {
    const t = i / (fiberCount - 1);
    const layer = (i % 3) / 2; // depth factor 0..1
    const angleSpread = (Math.random() - 0.5) * 0.22;
    return {
      // Root near upper-left-center
      startXRatio: 0.22 + t * 0.28 + (Math.random() - 0.5) * 0.04,
      startYRatio: -0.08 - Math.random() * 0.08,
      // Endpoint clustered gracefully in center-right void
      endXRatio: 0.46 + t * 0.24 + angleSpread * 0.42,
      endYRatio: 0.40 + Math.sin(t * Math.PI) * 0.30 + (Math.random() - 0.5) * 0.12,
      ctrlOffsetX: (Math.random() - 0.5) * 0.16,
      ctrlOffsetY: 0.08 + Math.random() * 0.12,
      phase: Math.random() * Math.PI * 2,
      speed: 0.45 + Math.random() * 0.55,
      amp: 10 + Math.random() * 18,
      tipRadius: 7 + layer * 9 + Math.random() * 4,
      hollowRing: i % 5 === 0,
      brightness: 0.55 + layer * 0.45,
      // Spring displacement for cursor interaction
      dx: 0,
      dy: 0,
      vx: 0,
      vy: 0,
    };
  });

  // Floating luminous bokeh particles around the bundle
  const bokeh = Array.from({ length: 42 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1.2 + Math.random() * 3.4,
    speedY: -0.00012 - Math.random() * 0.00028,
    driftPhase: Math.random() * Math.PI * 2,
    alpha: 0.25 + Math.random() * 0.65,
  }));

  function render(now) {
    const time = now * 0.001;
    ctx.clearRect(0, 0, width, height);

    // Subtle deep blue volumetric glow behind cluster
    const bgGlow = ctx.createRadialGradient(
      width * 0.52,
      height * 0.48,
      10,
      width * 0.52,
      height * 0.48,
      Math.max(width, height) * 0.48
    );
    bgGlow.addColorStop(0, 'rgba(37, 99, 235, 0.24)');
    bgGlow.addColorStop(0.45, 'rgba(29, 78, 216, 0.09)');
    bgGlow.addColorStop(1, 'rgba(2, 4, 10, 0)');
    ctx.fillStyle = bgGlow;
    ctx.fillRect(0, 0, width, height);

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    for (let i = 0; i < fibers.length; i++) {
      const f = fibers[i];
      const sx = f.startXRatio * width;
      const sy = f.startYRatio * height;

      const swayX = Math.sin(time * f.speed + f.phase) * f.amp;
      const swayY = Math.cos(time * f.speed * 0.8 + f.phase) * (f.amp * 0.55);

      const baseEx = f.endXRatio * width + swayX;
      const baseEy = f.endYRatio * height + swayY;

      // Cursor magnetic/repel physics
      let targetDx = 0;
      let targetDy = 0;
      let proximityBoost = 0;

      if (mouse.active) {
        const distX = baseEx - mouse.x;
        const distY = baseEy - mouse.y;
        const dist = Math.hypot(distX, distY);
        const radius = 220;
        if (dist < radius && dist > 1) {
          const force = (1 - dist / radius) * 58;
          targetDx = (distX / dist) * force;
          targetDy = (distY / dist) * force;
          proximityBoost = 1 - dist / radius;
        }
      }

      f.vx = (f.vx + (targetDx - f.dx) * 0.08) * 0.82;
      f.vy = (f.vy + (targetDy - f.dy) * 0.08) * 0.82;
      f.dx += f.vx;
      f.dy += f.vy;

      const ex = baseEx + f.dx;
      const ey = baseEy + f.dy;

      // Smooth S-curve control points
      const c1x = sx + (ex - sx) * 0.32 + f.ctrlOffsetX * width + swayX * 0.4;
      const c1y = sy + (ey - sy) * 0.48 + f.ctrlOffsetY * height;
      const c2x = sx + (ex - sx) * 0.72 + f.dx * 0.55;
      const c2y = sy + (ey - sy) * 0.78 + f.dy * 0.55;

      // Strand gradient (fades softly from top into intense blue near tip)
      const strandGrad = ctx.createLinearGradient(sx, sy, ex, ey);
      strandGrad.addColorStop(0, 'rgba(29, 78, 216, 0.0)');
      strandGrad.addColorStop(0.28, `rgba(37, 99, 235, ${0.14 * f.brightness})`);
      strandGrad.addColorStop(0.78, `rgba(59, 130, 246, ${0.34 * f.brightness + proximityBoost * 0.18})`);
      strandGrad.addColorStop(1, `rgba(147, 197, 253, ${0.52 * f.brightness + proximityBoost * 0.25})`);

      // Pass 1: Wide soft bloom
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.bezierCurveTo(c1x, c1y, c2x, c2y, ex, ey);
      ctx.strokeStyle = strandGrad;
      ctx.lineWidth = f.tipRadius * 1.45;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Pass 2: Inner luminous core filament
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.bezierCurveTo(c1x, c1y, c2x, c2y, ex, ey);
      ctx.strokeStyle = `rgba(191, 219, 254, ${0.16 * f.brightness + proximityBoost * 0.2})`;
      ctx.lineWidth = Math.max(1.5, f.tipRadius * 0.26);
      ctx.stroke();

      // Pass 3: Glowing Orb Tip
      const r = f.tipRadius * (1.25 + proximityBoost * 0.35);
      const tipGrad = ctx.createRadialGradient(ex, ey, 0, ex, ey, r * 2.2);
      tipGrad.addColorStop(0, `rgba(255, 255, 255, ${0.88 * f.brightness + proximityBoost * 0.12})`);
      tipGrad.addColorStop(0.28, `rgba(191, 219, 254, ${0.72 * f.brightness})`);
      tipGrad.addColorStop(0.58, `rgba(59, 130, 246, ${0.34 * f.brightness})`);
      tipGrad.addColorStop(1, 'rgba(29, 78, 216, 0)');

      ctx.beginPath();
      ctx.arc(ex, ey, r * 2.2, 0, Math.PI * 2);
      ctx.fillStyle = tipGrad;
      ctx.fill();

      // Optional crisp translucent bokeh ring at tip (signature detail)
      if (f.hollowRing) {
        ctx.beginPath();
        ctx.arc(ex, ey, r * 0.72, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(219, 234, 254, ${0.5 * f.brightness})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
    }

    // Floating Bokeh Light Motes
    for (let i = 0; i < bokeh.length; i++) {
      const b = bokeh[i];
      b.y += b.speedY;
      if (b.y < -0.05) {
        b.y = 1.05;
        b.x = Math.random();
      }
      const bx = b.x * width + Math.sin(time * 0.8 + b.driftPhase) * 14;
      const by = b.y * height;

      const g = ctx.createRadialGradient(bx, by, 0, bx, by, b.r * 3.2);
      g.addColorStop(0, `rgba(255, 255, 255, ${b.alpha})`);
      g.addColorStop(0.45, `rgba(96, 165, 250, ${b.alpha * 0.55})`);
      g.addColorStop(1, 'rgba(37, 99, 235, 0)');

      ctx.beginPath();
      ctx.arc(bx, by, b.r * 3.2, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
    }

    ctx.restore();
    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
}

/* 2. Subtle Ambient Starfield (Full Page) */
function initAmbientParticles() {
  const canvas = document.getElementById('ambientCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const stars = Array.from({ length: 46 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.4 + 0.4,
    vy: -0.12 - Math.random() * 0.2,
    alpha: 0.2 + Math.random() * 0.5,
  }));

  function loop() {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      s.y += s.vy;
      if (s.y < -4) {
        s.y = h + 4;
        s.x = Math.random() * w;
      }
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(147, 197, 253, ${s.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(loop);
  }
  loop();
}

/* 3. Scroll Progress, Floating Nav & Safe Reveal */
function initScrollAndReveal() {
  const progressBar = document.getElementById('scrollProgress');
  const floatingNav = document.getElementById('floatingNav');
  const hero = document.getElementById('hero');
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.f-links a');

  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) progressBar.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;

    const heroH = hero ? hero.offsetHeight * 0.72 : 520;
    if (floatingNav) floatingNav.classList.toggle('visible', y > heroH);

    let activeId = '';
    sections.forEach((sec) => {
      if (sec.getBoundingClientRect().top <= window.innerHeight * 0.35) {
        activeId = sec.id;
      }
    });
    navLinks.forEach((a) => a.classList.toggle('active', a.dataset.sec === activeId));
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
}

/* 4. Subtle Magnetic Pill Buttons */
function initMagneticButtons() {
  document.querySelectorAll('.magnetic').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.14;
      const y = (e.clientY - r.top - r.height / 2) * 0.18;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });
}

/* 5. Interactive Multimodal Signal Matrix */
function initMultimodalSignals() {
  const buttons = document.querySelectorAll('#mmButtons .sig-btn');
  const nodes = document.querySelectorAll('.sig-node');
  const beams = document.querySelectorAll('.s-beam');
  const statusEl = document.getElementById('mmCoreStatus');
  const outputEl = document.getElementById('mmOutputText');

  const copy = {
    all: {
      status: 'UNIFIED FUSION',
      text: '5가지 모달리티의 신호를 하나의 신경망 공간에서 동시에 해석해 맥락 손실 없이 추론·요약·창작을 수행합니다.',
    },
    text: {
      status: 'TEXT_STREAM',
      text: '방대한 논문, 책, 보고서, 이메일을 깊이 있게 이해하고 핵심 요약, 다국어 번역, 논리적 글쓰기를 수행합니다.',
    },
    image: {
      status: 'VISION_MATRIX',
      text: '복잡한 차트·수학 손글씨·UI 스크린샷을 정밀 판독하고, 자연어 지시만으로 고해상도 이미지를 생성·편집합니다.',
    },
    audio: {
      status: 'AUDIO_LIVE',
      text: '음성의 내용뿐 아니라 억양과 맥락을 이해하며 Gemini Live를 통해 사람처럼 자연스러운 실시간 대화를 나눕니다.',
    },
    video: {
      status: 'VIDEO_TIMELINE',
      text: '긴 강의·회의 영상의 화면과 소리를 동시에 분석해 특정 타임스탬프를 찾아내고 새로운 영상 클립도 제작합니다.',
    },
    code: {
      status: 'CODE_ENGINE',
      text: '전체 코드베이스를 파악해 새로운 기능을 설계하고, 버그 원인을 추적하며 리팩토링과 테스트 코드까지 작성합니다.',
    },
  };

  function setMode(mode) {
    buttons.forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
    nodes.forEach((n) => n.classList.toggle('active', mode === 'all' || n.dataset.node === mode));
    beams.forEach((b) => b.classList.toggle('active', mode === 'all' || b.dataset.beam === mode));

    const item = copy[mode] || copy.all;
    if (statusEl) statusEl.textContent = item.status;
    if (outputEl) {
      outputEl.style.opacity = '0';
      setTimeout(() => {
        outputEl.textContent = item.text;
        outputEl.style.opacity = '1';
      }, 140);
    }
  }

  buttons.forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));
  nodes.forEach((n) => n.addEventListener('click', () => setMode(n.dataset.node)));
  setMode('all');
}

/* 6. Animated Code Snippet */
function initAnimatedCode() {
  const el = document.getElementById('animatedCode');
  if (!el) return;
  const code = `from google import genai\n\nclient = genai.Client()\nres = client.models.generate_content(\n  model="gemini-2.5-flash",\n  contents=["핵심 요약해줘", chart_img]\n)\nprint(res.text)`;
  let i = 0;
  function tick() {
    i++;
    el.textContent = code.slice(0, i) + (i < code.length ? '_' : '');
    if (i < code.length) setTimeout(tick, 32);
    else setTimeout(() => { i = 0; tick(); }, 3200);
  }
  tick();
}

/* 7. Deep Research Trace Cycle */
function initResearchTrace() {
  const items = document.querySelectorAll('.trace-viz .trace-item');
  if (!items.length) return;
  let idx = 0;
  setInterval(() => {
    items.forEach((el, i) => el.classList.toggle('active', i === idx));
    idx = (idx + 1) % items.length;
  }, 1600);
}

/* 8. Model Architecture Console */
function initModelConsole() {
  const tabs = document.querySelectorAll('#modelTabs .m-tab');
  const models = {
    pro: {
      badge: 'FLAGSHIP REASONING',
      title: 'Gemini Pro',
      desc: '가장 복잡한 추론, 대규모 코드베이스 분석, 심층 과학·수학 문제 해결, 고난도 멀티모달 이해에 최적화된 플래그십 모델입니다.',
      uses: [
        '대규모 소프트웨어 아키텍처 설계 및 정밀 디버깅',
        '수백 페이지 논문·계약서·장편 영상 종합 분석',
        '다단계 계획 수립이 필요한 자율 AI 에이전트',
      ],
      stats: [98, 82, 99, 76],
    },
    flash: {
      badge: 'SPEED & INTELLIGENCE',
      title: 'Gemini Flash',
      desc: '뛰어난 지능과 압도적인 응답 속도의 균형을 갖춘 만능 모델로, 실시간 대화부터 대규모 서비스 백엔드까지 폭넓게 활용됩니다.',
      uses: [
        '실시간 채팅, 문서 요약, 구조화된 데이터 추출',
        '빠른 응답이 필수인 코딩 보조 및 검색 에이전트',
        '고품질 멀티모달 처리를 합리적인 비용으로 운영',
      ],
      stats: [90, 96, 94, 93],
    },
    lite: {
      badge: 'ULTRA COST-EFFICIENT',
      title: 'Gemini Flash-Lite',
      desc: '초저지연과 초저비용에 특화된 경량 모델로, 대량의 텍스트 분류·번역·실시간 자동완성 등 고빈도 작업을 경제적으로 처리합니다.',
      uses: [
        '수백만 건의 리뷰 감정 분석 및 자동 분류',
        '실시간 다국어 번역 및 경량 UI 보조',
        '초고속 API 응답이 필요한 대규모 트래픽 서비스',
      ],
      stats: [78, 99, 84, 99],
    },
    nano: {
      badge: 'ON-DEVICE AI',
      title: 'Gemini Nano',
      desc: '클라우드 서버를 거치지 않고 스마트폰(Android/Pixel)이나 Chrome 브라우저 내부에서 직접 실행되는 온디바이스 모델입니다.',
      uses: [
        '오프라인 환경에서도 작동하는 스마트 답장 및 녹음 요약',
        '민감한 개인 데이터를 외부 전송 없이 기기 내부에서 처리',
        '네트워크 지연 없는 즉각적인 모바일 AI 경험',
      ],
      stats: [68, 95, 72, 100],
    },
  };

  const mBadge = document.getElementById('mBadge');
  const mTitle = document.getElementById('mTitle');
  const mDesc = document.getElementById('mDesc');
  const mUses = document.getElementById('mUses');
  const bars = [
    { val: document.getElementById('valReason'), fill: document.getElementById('barReason') },
    { val: document.getElementById('valSpeed'), fill: document.getElementById('barSpeed') },
    { val: document.getElementById('valMulti'), fill: document.getElementById('barMulti') },
    { val: document.getElementById('valEff'), fill: document.getElementById('barEff') },
  ];

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const m = models[tab.dataset.model];
      if (!m) return;
      tabs.forEach((t) => t.classList.toggle('active', t === tab));
      mBadge.textContent = m.badge;
      mTitle.textContent = m.title;
      mDesc.textContent = m.desc;
      mUses.innerHTML = m.uses.map((u) => `<li>${u}</li>`).join('');
      m.stats.forEach((s, i) => {
        bars[i].val.textContent = `${s}%`;
        bars[i].fill.style.width = `${s}%`;
      });
    });
  });
}

/* 9. Interactive Simulator */
function initSimulator() {
  const chat = document.getElementById('pgChat');
  const form = document.getElementById('pgForm');
  const input = document.getElementById('pgInput');
  const chips = document.querySelectorAll('#pgChips .sim-chip');
  if (!chat || !form) return;

  let busy = false;
  const presets = {
    quantum: {
      q: '양자컴퓨터를 쉽게 설명해줘',
      a: `일반 컴퓨터와 양자컴퓨터를 '미로 찾기'에 비유해 볼게요.\n\n1. 일반 컴퓨터는 갈림길이 나오면 한 번에 한 길씩 끝까지 가보고 막히면 돌아옵니다.\n2. 양자컴퓨터는 큐비트(Qubit)의 중첩 성질 덕분에 모든 경로를 동시에 탐색할 수 있습니다.\n\n그래서 신약 개발, 기상 시뮬레이션, 최적화처럼 경우의 수가 방대한 문제에서 압도적인 속도를 발휘합니다.`,
    },
    code: {
      q: '파이썬 비동기 API 호출 코드 짜줘',
      a: `asyncio와 httpx를 활용한 비동기 병렬 호출 예시입니다.\n\nimport asyncio, httpx\n\nasync def fetch_all(urls):\n    async with httpx.AsyncClient(timeout=10.0) as client:\n        tasks = [client.get(u) for u in urls]\n        results = await asyncio.gather(*tasks)\n        return [r.json() for r in results]`,
    },
    travel: {
      q: '도쿄 2박 3일 감성 여행 코스 추천해줘',
      a: `도쿄 2박 3일 미니멀 감성 코스입니다.\n\n• DAY 01 — 다이칸야마 츠타야 서점 → 나카메구로 운하 산책 → 시부야 스카이 야경\n• DAY 02 — 키요스미 시라카와 로스터리 카페 → 도쿄 현대미술관 → 긴자 디너\n• DAY 03 — 오모테산도 건축 산책 → 메이지 신궁 숲길 → 공항 이동`,
    },
    idea: {
      q: 'Gemini 멀티모달을 활용한 AI 스타트업 아이디어 3가지',
      a: `Gemini의 실시간 멀티모달 강점을 살린 3가지 아이디어입니다.\n\n01 // 실시간 피트니스 코치 — 카메라 영상으로 자세를 분석하고 Gemini Live 음성으로 즉시 교정\n02 // 영상 기반 제품 트러블슈팅 — 고장 난 기기를 비추면 원인과 해결 단계를 바로 안내\n03 // 초장문 리서치 애널리스트 — 실적 발표 영상·PDF 보고서·뉴스를 한 번에 통합 분석`,
    },
  };

  function addMsg(role, text) {
    const div = document.createElement('div');
    div.className = `sim-msg ${role}`;
    div.innerHTML = `<span class="sim-role">${role === 'user' ? 'USER' : 'GEMINI'}</span><div class="sim-body"></div>`;
    const body = div.querySelector('.sim-body');
    body.textContent = text;
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
    return body;
  }

  function run(q, a) {
    if (busy) return;
    busy = true;
    addMsg('user', q);
    const body = addMsg('ai', '// REASONING_IN_PROGRESS ...');

    setTimeout(() => {
      body.textContent = '';
      let i = 0;
      const timer = setInterval(() => {
        i += 2;
        body.textContent = a.slice(0, i);
        chat.scrollTop = chat.scrollHeight;
        if (i >= a.length) {
          clearInterval(timer);
          busy = false;
        }
      }, 16);
    }, 700);
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const p = presets[chip.dataset.prompt];
      if (p) run(p.q, p.a);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value.trim();
    if (!val || busy) return;
    input.value = '';
    run(
      val,
      `"${val}"에 대한 Gemini 시뮬레이션 응답입니다.\n\n실제 Google Gemini는 텍스트뿐만 아니라 이미지·오디오·영상·코드를 동시에 이해하고 Google 검색 및 Workspace와 연동해 최신 정보와 실행 가능한 해결책을 즉시 제공합니다.`
    );
  });
}

/* 10. FAQ Accordion */
function initFaq() {
  const items = document.querySelectorAll('#faqList .faq-item');
  items.forEach((item) => {
    item.querySelector('.faq-q').addEventListener('click', () => {
      const wasActive = item.classList.contains('active');
      items.forEach((i) => i.classList.remove('active'));
      if (!wasActive) item.classList.add('active');
    });
  });
}
