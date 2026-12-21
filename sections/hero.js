// Section: Hero Section (Mq)
// Contains CSS, JS, and HTML/JSX for this section.
(function () {
  var s = document.createElement('style');
  s.setAttribute('data-section', 'hero');
  s.textContent = `
    #hero.mk-scroller {
      position: relative;
      height: 430vh;
      background: var(--bg);
    }
    #hero .mk-stage {
      position: sticky;
      top: 0;
      height: 100vh;
      height: 100svh;
      overflow: hidden;
      isolation: isolate;
    }
    #hero .mk-bgw {
      position: absolute;
      inset: -5%;
      z-index: -5;
      will-change: transform;
    }
    #hero .mk-bg {
      position: absolute;
      inset: 0;
      background: url('assets/monkode-hero.webp') 72% center / cover no-repeat,
        radial-gradient(circle at 70% 40%, #3a1a08, #000 70%);
      filter: blur(20px) brightness(0.6);
      transform: scale(1.16);
      will-change: transform, filter;
    }
    #hero .mk-shade {
      position: absolute;
      inset: 0;
      z-index: -4;
      background:
        linear-gradient(90deg, rgba(10, 10, 10, 0.92), rgba(10, 10, 10, 0.5) 58%, rgba(10, 10, 10, 0.28)),
        linear-gradient(0deg, var(--bg), transparent 30%),
        linear-gradient(180deg, rgba(10, 10, 10, 0.72), transparent 22%);
    }
    #hero .mk-bg-rblur {
      position: absolute;
      inset: 0;
      z-index: -2;
      pointer-events: none;
      backdrop-filter: blur(56px);
      -webkit-backdrop-filter: blur(56px);
      background: radial-gradient(ellipse at 74% 52%, rgba(10, 10, 10, 0.78) 0%, rgba(10, 10, 10, 0.45) 62%, transparent 100%);
      -webkit-mask-image: linear-gradient(90deg, transparent 30%, rgba(0, 0, 0, 0.9) 48%, #000 100%);
      mask-image: linear-gradient(90deg, transparent 30%, rgba(0, 0, 0, 0.9) 48%, #000 100%);
    }


    /* Panels */
    #hero .mk-panel {
      position: absolute;
      left: clamp(22px, 8vw, 140px);
      right: clamp(22px, 8vw, 140px);
      top: 50%;
      --base: -50%;
      --ty: 0px;
      transform: translateY(calc(var(--base) + var(--ty)));
      z-index: 6;
      opacity: 0;
      visibility: hidden;
    }
    #hero #mk-pA {
      opacity: 1;
      visibility: visible;
    }
    #hero .mk-col {
      max-width: min(40vw, 580px);
    }
    #hero .mk-col.wide {
      max-width: 1180px;
    }
    #hero .mk-ln {
      display: block;
      overflow: hidden;
      padding-bottom: 0.06em;
    }
    #hero .mk-ln > span {
      display: block;
      transform: translateY(110%);
      animation: mk-rise 1.1s cubic-bezier(0.2, 0.8, 0.2, 1) 0.35s forwards;
    }
    #hero .mk-ln:nth-child(2) > span {
      animation-delay: 0.52s;
    }
    @keyframes mk-rise {
      to { transform: none; }
    }
    #hero .mk-sq {
      display: inline-block;
      width: 0.14em;
      height: 0.14em;
      background: var(--orange);
      margin-left: 0.06em;
    }
    #hero .mk-lead {
      font-size: clamp(1rem, 1.35vw, 1.22rem);
      line-height: 1.75;
      color: var(--text2);
      max-width: 34em;
      margin-top: 2.6vh;
    }
    #hero .mk-cta {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 14px;
      margin-top: 4vh;
    }
    #hero .mk-cue {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-top: 5.5vh;
      color: var(--text2);
      font-size: 0.9rem;
    }
    #hero .mk-cue::before {
      content: "";
      width: 2px;
      height: 44px;
      background: linear-gradient(var(--orange) 50%, rgba(255, 255, 255, 0.2) 50%);
      background-size: 100% 200%;
      animation: mk-drip 2s linear infinite;
    }
    @keyframes mk-drip {
      to { background-position: 0 -200%; }
    }
    #hero .mk-steps {
      list-style: none;
      margin-top: 3.5vh;
      border-top: 1px solid var(--border2);
    }
    #hero .mk-steps li {
      display: flex;
      justify-content: space-between;
      gap: 24px;
      padding: 16px 0;
      border-bottom: 1px solid var(--border2);
    }
    #hero .mk-steps b {
      font-size: 1.05rem;
      color: var(--white);
    }
    #hero .mk-steps span {
      color: var(--text2);
      text-align: right;
      font-size: 0.95rem;
    }
    #hero .mk-facts {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 26px 24px;
      margin-top: 3.5vh;
    }
    #hero .mk-fact b {
      display: block;
      font-weight: 800;
      font-size: clamp(1.9rem, 3.2vw, 3rem);
      line-height: 1;
      letter-spacing: -0.03em;
      color: var(--white);
    }
    #hero .mk-fact span {
      display: block;
      margin-top: 8px;
      font-size: 0.88rem;
      color: var(--text2);
      line-height: 1.4;
    }

    /* Hero Graph (crisp vector + line-by-line draw + 2-stage data reveal) - now rendered on the laptop screen */
    #hero .mk-bp {
      position: absolute;
      z-index: 4;
      right: clamp(20px, 4vw, 72px);
      top: 50%;
      width: min(46vw, 680px);
      opacity: 0;
      pointer-events: none;
      --px: 0px;
      --py: 0px;
      transform: translate3d(var(--px), var(--py), 0) translateY(-46%);
    }
    #hero .mk-bp svg {
      display: block;
      width: 100%;
      height: auto;
      overflow: visible;
      shape-rendering: geometricPrecision;
      text-rendering: geometricPrecision;
    }
    #hero #mk-g-draw,
    #hero #mk-g2-draw {
      --d: 1;
      fill: none;
      stroke: rgba(255, 255, 255, 0.55);
      stroke-width: 1.25;
      stroke-dasharray: 1;
      stroke-dashoffset: var(--d);
    }
    #hero #mk-g2-draw .o {
      stroke: var(--orange);
      stroke-width: 2;
    }
    #hero #mk-g2-draw .c {
      stroke: #06b6d4;
      stroke-width: 1.8;
    }
    #hero #mk-g2-draw .dim {
      stroke: rgba(255, 255, 255, 0.14);
      stroke-width: 1;
    }
    #hero #mk-g2-fill {
      opacity: 0;
      will-change: opacity;
    }
    #hero #mk-g-draw .o {
      stroke: var(--orange);
      stroke-width: 1.8;
    }
    #hero #mk-g-draw .c {
      stroke: #06b6d4;
      stroke-width: 1.5;
    }
    #hero #mk-g-draw .dim {
      stroke: rgba(255, 255, 255, 0.14);
      stroke-width: 1;
    }
    #hero #mk-g-half,
    #hero #mk-g-full,
    #hero #mk-g-ann {
      opacity: 0;
      will-change: opacity;
    }
    #hero #mk-g-ann text {
      font: 600 11px Inter, sans-serif;
      fill: var(--orange);
    }
    #hero #mk-g-ann line {
      stroke: var(--orange);
      stroke-width: 1;
    }

    /* ===== 3D LAPTOP ===== */
    #hero .mk-lap {
      position: absolute;
      z-index: 4;
      right: clamp(10px, 3vw, 56px);
      top: 50%;
      width: min(48vw, 740px);
      opacity: 1;
      visibility: visible;
      pointer-events: none;
      perspective: 2200px;
      --tx: 1.6vw;
      --rise: 6.5vh;
      transform: translate3d(var(--tx), calc(-54% + var(--rise)), 0);
    }
    #hero .mk-rig {
      position: relative;
      transform-style: preserve-3d;
      transform-origin: 50% 100%;
      --rx: 6deg;
      --ry: -18deg;
      --rz: -2.2deg;
      --tz: -220px;
      --sc: 1.06;
      transform: translateZ(var(--tz)) rotateX(var(--rx)) rotateY(var(--ry)) rotateZ(var(--rz)) scale(var(--sc));
    }
    #hero .mk-glow {
      position: absolute;
      inset: -12% -8%;
      background: radial-gradient(ellipse at 50% 45%, rgba(249, 115, 22, 0.28), transparent 62%);
      filter: blur(30px);
      opacity: 0;
    }
    #hero .mk-shadow {
      position: absolute;
      left: 4%;
      right: 4%;
      top: 100%;
      margin-top: calc(min(48vw, 740px) * 0.08);
      height: 40px;
      filter: blur(14px);
      background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.8), transparent 70%);
    }

    /* Lid (hinges at its bottom edge) */
    #hero .mk-lid {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 10.4;
      transform-style: preserve-3d;
      transform-origin: 50% 100%;
      --open: -90deg;
      transform: rotateX(var(--open));
    }
    #hero .mk-scrn,
    #hero .mk-back {
      position: absolute;
      inset: 0;
      box-sizing: border-box;
      border-radius: 16px 16px 5px 5px;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
    }
    #hero .mk-scrn {
      background: #030303;
      padding: 2.4% 2.2% 3.6%;
      box-shadow: 0 0 0 1.5px #3a3a3f, 0 0 0 3px #17171a, inset 0 0 0 1px rgba(255, 255, 255, 0.08);
    }
    #hero .mk-scrn::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      pointer-events: none;
      background: linear-gradient(115deg, rgba(255, 255, 255, 0.09), transparent 32%, transparent 70%, rgba(249, 115, 22, 0.06));
    }
    #hero .mk-cam {
      position: absolute;
      top: 1.1%;
      left: 50%;
      width: 5px;
      height: 5px;
      margin-left: -2.5px;
      border-radius: 50%;
      background: #14141c;
      z-index: 2;
      box-shadow: 0 0 0 1px #000, inset 0 0 2px #3b82f6;
    }
    #hero .mk-scr {
      position: relative;
      width: 100%;
      height: 100%;
      border-radius: 6px;
      overflow: hidden;
      background: #0b0b0c;
    }
    #hero #mk-scr-logo {
      position: absolute;
      inset: 0;
      z-index: 3;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background:
        radial-gradient(ellipse at 50% 60%, rgba(249, 115, 22, 0.24), transparent 65%),
        linear-gradient(160deg, #0c0704 0%, #050505 60%, #120904 100%);
      pointer-events: none;
    }
    #hero #mk-scr-logo .mk-logo-row {
      display: flex;
      align-items: center;
      gap: 14px;
    }
    #hero #mk-scr-logo .mk-logo-word {
      font-size: clamp(1.35rem, 2.6vw, 2.2rem);
      font-weight: 800;
      letter-spacing: -0.02em;
      color: #f4f4f4;
    }
    #hero #mk-scr-logo .mk-logo-word em {
      font-style: normal;
      color: var(--orange);
    }
    #hero #mk-scr-logo .mk-logo-sub {
      margin-top: 8px;
      font-size: clamp(0.55rem, 0.8vw, 0.72rem);
      font-weight: 600;
      letter-spacing: 0.24em;
      color: rgba(255, 255, 255, 0.65);
    }
    #hero .mk-back {
      transform: rotateY(180deg);
      background: linear-gradient(135deg, #d9dbe0, #8e9199 45%, #c5c8ce);
      box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.45);
    }
    #hero .mk-back::after {
      content: "";
      position: absolute;
      left: 50%;
      top: 50%;
      width: 7%;
      aspect-ratio: 1;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      background: var(--orange);
      box-shadow: 0 0 24px rgba(249, 115, 22, 0.8);
    }

    /* Graphs now live inside the screen */
    #hero .mk-scr .mk-bp {
      position: absolute;
      inset: 0;
      right: auto;
      top: 0;
      width: 100%;
      height: 100%;
      padding: 4px 6px;
      transform: none !important;
    }
    #hero .mk-scr .mk-bp svg {
      width: 100%;
      height: 100%;
    }

    /* Base (lies flat, extends toward the viewer) */
    #hero .mk-base {
      position: absolute;
      left: -2%;
      top: 100%;
      width: 104%;
      aspect-ratio: 1 / 0.6;
      transform-origin: 50% 0;
      --fold: 0deg;
      --ksc: 1;
      transform: rotateX(calc(90deg + var(--fold))) scaleY(var(--ksc));
      transform-style: preserve-3d;
      border-radius: 4px 4px 10px 10px;
      background: linear-gradient(180deg, #9a9da5 0%, #c9ccd2 18%, #b3b6bd 100%);
      box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.35);
    }
    #hero .mk-base::before {
      content: "";
      position: absolute;
      left: 8%;
      right: 8%;
      top: 0;
      height: 3.5%;
      background: linear-gradient(#050505, #2a2a2e);
      border-radius: 0 0 6px 6px;
    }
    #hero .mk-deck {
      position: absolute;
      left: 5%;
      right: 5%;
      top: 7%;
      height: 56%;
      border-radius: 8px;
      background: #0a0a0c;
      box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.6), 0 0 30px rgba(249, 115, 22, 0.12);
    }
    #hero .mk-keys {
      position: absolute;
      left: 6%;
      right: 6%;
      top: 9.5%;
      height: 51%;
      border-radius: 4px;
      background-color: #202026;
      background-image:
        linear-gradient(90deg, #0a0a0c 2.5px, transparent 2.5px),
        linear-gradient(#0a0a0c 3px, transparent 3px);
      background-size: 7.14% 100%, 100% 16.66%;
      box-shadow: inset 0 0 22px rgba(249, 115, 22, 0.12);
    }
    #hero .mk-pad {
      position: absolute;
      left: 33%;
      width: 34%;
      bottom: 7%;
      height: 24%;
      border-radius: 8px;
      background: linear-gradient(#b8bbc2, #a2a5ad);
      box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.5);
    }
    #hero .mk-edge {
      position: absolute;
      left: 8px;
      right: 8px;
      top: 100%;
      height: 12px;
      transform-origin: 50% 0;
      transform: rotateX(-90deg);
      background: linear-gradient(#8d9098, #55575e);
      border-radius: 0 0 8px 8px;
    }

    /* Bottom Progress Rail */
    #hero .mk-rail {
      position: absolute;
      z-index: 8;
      left: clamp(22px, 8vw, 140px);
      right: clamp(22px, 8vw, 140px);
      bottom: clamp(18px, 4vh, 40px);
      display: grid;
      grid-template-columns: repeat(3, 1fr);
    }
    #hero .mk-rail::before,
    #hero .mk-rail-fill {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      height: 2px;
    }
    #hero .mk-rail::before {
      right: 0;
      background: var(--border2);
    }
    #hero .mk-rail-fill {
      background: var(--orange);
      width: 0;
    }
    #hero .mk-rail button {
      background: none;
      border: 0;
      text-align: left;
      cursor: pointer;
      padding: 14px 8px 0 0;
      color: #777;
      transition: color 0.3s;
      font-family: inherit;
    }
    #hero .mk-rail button b {
      display: block;
      font-size: 1.02rem;
      font-weight: 700;
    }
    #hero .mk-rail button span {
      display: block;
      margin-top: 3px;
      font-size: 0.84rem;
    }
    #hero .mk-rail button.on,
    #hero .mk-rail button:hover {
      color: var(--white);
    }

    @media (max-width: 900px) {
      #hero .mk-panel {
        top: 108px;
        --base: 0px;
      }
      #hero .mk-col,
      #hero .mk-col.wide {
        max-width: 100%;
      }
      #hero .mk-bp {
        right: 4vw;
        left: 4vw;
        width: auto;
        top: auto;
        bottom: 92px;
        transform: translate3d(var(--px), var(--py), 0);
      }
      #hero .mk-lap {
        right: 6vw;
        left: 6vw;
        width: auto;
        top: auto;
        bottom: 130px;
        transform: translateY(var(--rise));
      }
      #hero .mk-rail button span {
        display: none;
      }
      #hero .mk-facts {
        gap: 18px 14px;
      }
    }
    @media (max-height: 620px) {
      #hero .mk-cue { display: none; }
      #hero .mk-lead { margin-top: 2vh; }
    }
    @media (prefers-reduced-motion: reduce) {
      #hero * {
        animation: none !important;
        transition: none !important;
      }
      #hero .mk-ln > span {
        transform: none;
      }
    }
  `;
  document.head.appendChild(s);
})();

var jq = (e = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay: e, ease: [0.22, 1, 0.36, 1] }
});

/* Bar geometry for the 12-bar chart (left 6 = Think stage, right 6 = Build stage) */
var MK_BARS_LEFT = [
  { x: 64, h: 66 },
  { x: 108, h: 66 },
  { x: 152, h: 88 },
  { x: 196, h: 74 },
  { x: 240, h: 106 },
  { x: 284, h: 32 }
];
var MK_BARS_RIGHT = [
  { x: 328, h: 58 },
  { x: 372, h: 30 },
  { x: 416, h: 64 },
  { x: 460, h: 40 },
  { x: 504, h: 36 },
  { x: 548, h: 82 }
];

function Mq() {
  var scrollerRef = (0, w.useRef)(null);
  var bgRef = (0, w.useRef)(null);
  var bgwRef = (0, w.useRef)(null);
  var bpRef = (0, w.useRef)(null);
  var drawRef = (0, w.useRef)(null);
  var halfRef = (0, w.useRef)(null);
  var fullRef = (0, w.useRef)(null);
  var annRef = (0, w.useRef)(null);
  var bp2Ref = (0, w.useRef)(null);
  var draw2Ref = (0, w.useRef)(null);
  var fill2Ref = (0, w.useRef)(null);
  var pARef = (0, w.useRef)(null);
  var pBRef = (0, w.useRef)(null);
  var pCRef = (0, w.useRef)(null);
  var fillRef = (0, w.useRef)(null);
  var railRef = (0, w.useRef)(null);
  var lapRef = (0, w.useRef)(null);
  var rigRef = (0, w.useRef)(null);
  var lidRef = (0, w.useRef)(null);
  var glowRef = (0, w.useRef)(null);
  var logoScrRef = (0, w.useRef)(null);
  var baseRef = (0, w.useRef)(null);

  (0, w.useEffect)(() => {
    var scroller = scrollerRef.current;
    if (!scroller) return;

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var cl = x => (x < 0 ? 0 : x > 1 ? 1 : x);
    var sm = (x, a, b) => {
      var t = cl((x - a) / (b - a));
      return t * t * (3 - 2 * t);
    };

    var p = 0, s = 0, mx = 0, my = 0, tx = 0, ty = 0;
    var t0 = performance.now();
    var counted = false;
    var rafId = 0;

    var read = () => {
      var r = scroller.offsetHeight - window.innerHeight;
      p = r > 0 ? cl(-scroller.getBoundingClientRect().top / r) : 0;
    };

    var onMouse = e => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
    };

    window.addEventListener('scroll', read, { passive: true });
    window.addEventListener('resize', read, { passive: true });
    window.addEventListener('mousemove', onMouse, { passive: true });
    read();

    var setP = (el, o, y) => {
      if (!el) return;
      el.style.opacity = o.toFixed(3);
      el.style.setProperty('--ty', y.toFixed(1) + 'px');
      el.style.pointerEvents = o > 0.4 ? 'auto' : 'none';
      el.style.visibility = o < 0.01 ? 'hidden' : 'visible';
    };

    var countFacts = () => {
      var els = scroller.querySelectorAll('[data-n]');
      els.forEach(el => {
        var end = parseFloat(el.dataset.n);
        var d = +el.dataset.d || 0;
        var pre = el.dataset.pre || '';
        var suf = el.dataset.suf || '';
        if (reduce) {
          el.textContent = pre + end.toFixed(d) + suf;
          return;
        }
        var st = null;
        var step = t => {
          if (!st) st = t;
          var q = Math.min((t - st) / 1500, 1);
          var ease = 1 - Math.pow(1 - q, 4);
          el.textContent = pre + (end * ease).toFixed(d) + suf;
          if (q < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    };

    var frame = now => {
      s += (p - s) * (reduce ? 1 : 0.1);
      mx += (tx - mx) * 0.06;
      my += (ty - my) * 0.06;

      var load = reduce ? 0 : 20 * Math.pow(1 - cl((now - t0) / 1800), 3);
      var blur = load + 4.5 * sm(s, 0.2, 0.4) - 4.5 * sm(s, 0.66, 0.82);
      var br = 0.64 - 0.34 * sm(s, 0.2, 0.4) + 0.22 * sm(s, 0.66, 0.85);
      var sc = 1.16 - 0.14 * sm(s, 0, 0.95);

      if (bgRef.current) {
        bgRef.current.style.transform = 'scale(' + sc.toFixed(4) + ')';
        bgRef.current.style.filter = 'blur(' + blur.toFixed(2) + 'px) brightness(' + br.toFixed(3) + ') saturate(1.05)';
      }
      if (bgwRef.current) {
        bgwRef.current.style.transform = 'translate3d(0,0,0)';
      }

      var a = 1 - sm(s, 0.15, 0.27);
      var bi = sm(s, 0.27, 0.38);
      var bo = sm(s, 0.55, 0.66);
      var b = bi * (1 - bo);
      var c = sm(s, 0.66, 0.77);

      setP(pARef.current, a, -(1 - a) * 80);
      setP(pBRef.current, b, (1 - bi) * 80 - bo * 80);
      setP(pCRef.current, c, (1 - c) * 80);

      var mob = window.innerWidth <= 900;
      var cap = mob ? 0.38 : 1;

      /* 3D LAPTOP: stable, overlaps bg laptop at s=0, straightens cleanly beside text while keyboard folds down & disappears */
      var straight = sm(s, 0.14, 0.44);
      var tilt = 1 - straight;
      var kHide = sm(s, 0.16, 0.38);
      if (lapRef.current) {
        var lo = mob ? sm(s, 0.12, 0.24) * cap : 1;
        lapRef.current.style.opacity = lo.toFixed(3);
        lapRef.current.style.visibility = lo < 0.01 ? 'hidden' : 'visible';
        lapRef.current.style.setProperty('--tx', (tilt * 1.6).toFixed(2) + 'vw');
        lapRef.current.style.setProperty('--rise', (tilt * 6.5 + straight * 1.5).toFixed(2) + 'vh');
      }
      if (lidRef.current) {
        lidRef.current.style.setProperty('--open', (6 * tilt).toFixed(2) + 'deg');
      }
      if (rigRef.current) {
        rigRef.current.style.setProperty('--rx', (6 * tilt).toFixed(2) + 'deg');
        rigRef.current.style.setProperty('--ry', (-18 * tilt).toFixed(2) + 'deg');
        rigRef.current.style.setProperty('--rz', (-2.2 * tilt).toFixed(2) + 'deg');
        rigRef.current.style.setProperty('--tz', (-220 * tilt).toFixed(1) + 'px');
        rigRef.current.style.setProperty('--sc', (1.06 - 0.06 * straight).toFixed(4));
      }
      if (baseRef.current) {
        var bOp = 1 - kHide;
        baseRef.current.style.setProperty('--fold', (-32 * kHide).toFixed(2) + 'deg');
        baseRef.current.style.setProperty('--ksc', (1 - 0.55 * kHide).toFixed(3));
        baseRef.current.style.opacity = bOp.toFixed(3);
        baseRef.current.style.visibility = bOp < 0.02 ? 'hidden' : 'visible';
      }
      if (glowRef.current) {
        glowRef.current.style.opacity = (0.9 * sm(s, 0.18, 0.36)).toFixed(3);
      }
      if (logoScrRef.current) {
        var logoOp = 1 - sm(s, 0.18, 0.30);
        logoScrRef.current.style.opacity = logoOp.toFixed(3);
        logoScrRef.current.style.visibility = logoOp < 0.01 ? 'hidden' : 'visible';
      }

      /* GRAPH 1 (THINK STAGE): draws & loads up to Think, then exits cleanly before Build */
      var g1In = sm(s, 0.2, 0.3);
      var g1Out = sm(s, 0.54, 0.66);
      var g1Op = g1In * (1 - g1Out);
      if (bpRef.current) {
        bpRef.current.style.opacity = g1Op.toFixed(3);
        bpRef.current.style.visibility = g1Op < 0.01 ? 'hidden' : 'visible';
        bpRef.current.style.setProperty('--px', '0px');
        bpRef.current.style.setProperty('--py', (-g1Out * 28).toFixed(1) + 'px');
      }
      if (drawRef.current) {
        drawRef.current.style.setProperty('--d', (1 - sm(s, 0.18, 0.42)).toFixed(3));
        drawRef.current.style.opacity = (1 - 0.82 * sm(s, 0.38, 0.54)).toFixed(3);
      }
      if (annRef.current) {
        annRef.current.style.opacity = sm(s, 0.24, 0.38).toFixed(3);
      }
      if (halfRef.current) {
        halfRef.current.style.opacity = sm(s, 0.28, 0.46).toFixed(3);
      }
      if (fullRef.current) {
        fullRef.current.style.opacity = sm(s, 0.42, 0.55).toFixed(3);
      }

      /* GRAPH 2 (BUILD STAGE): completely new Revenue & Production Growth Graph */
      var g2In = sm(s, 0.62, 0.74);
      var g2Op = g2In;
      if (bp2Ref.current) {
        bp2Ref.current.style.opacity = g2Op.toFixed(3);
        bp2Ref.current.style.visibility = g2Op < 0.01 ? 'hidden' : 'visible';
        bp2Ref.current.style.setProperty('--px', '0px');
        bp2Ref.current.style.setProperty('--py', ((1 - g2In) * 32).toFixed(1) + 'px');
      }
      if (draw2Ref.current) {
        draw2Ref.current.style.setProperty('--d', (1 - sm(s, 0.64, 0.82)).toFixed(3));
        draw2Ref.current.style.opacity = (1 - 0.78 * sm(s, 0.80, 0.92)).toFixed(3);
      }
      if (fill2Ref.current) {
        fill2Ref.current.style.opacity = sm(s, 0.72, 0.88).toFixed(3);
      }


      if (fillRef.current) {
        fillRef.current.style.width = (s * 100).toFixed(2) + '%';
      }
      if (railRef.current) {
        var btns = railRef.current.querySelectorAll('button');
        var act = s < 0.27 ? 0 : s < 0.65 ? 1 : 2;
        for (var i = 0; i < btns.length; i++) {
          btns[i].classList.toggle('on', i === act);
        }
      }
      if (!counted && c > 0.55) {
        counted = true;
        countFacts();
      }
      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', read);
      window.removeEventListener('resize', read);
      window.removeEventListener('mousemove', onMouse);
    };
  }, []);

  var jumpTo = frac => {
    var scroller = scrollerRef.current;
    if (!scroller) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: scroller.offsetTop + frac * (scroller.offsetHeight - window.innerHeight),
      behavior: reduce ? 'auto' : 'smooth'
    });
  };

  return (0, B.jsx)('section', {
    id: 'hero',
    ref: scrollerRef,
    className: 'mk-scroller',
    children: (0, B.jsxs)('div', {
      className: 'mk-stage',
      'aria-label': 'MONKode introduction',
      children: [
        (0, B.jsx)('div', {
          className: 'mk-bgw',
          ref: bgwRef,
          children: (0, B.jsx)('div', { className: 'mk-bg', ref: bgRef })
        }),
        (0, B.jsx)('div', { className: 'mk-shade' }),
        (0, B.jsx)('div', { className: 'mk-bg-rblur' }),

        /* ============ 3D LAPTOP (graphs render on its screen) ============ */
        (0, B.jsxs)('div', {
          className: 'mk-lap',
          ref: lapRef,
          'aria-hidden': 'true',
          children: [
            (0, B.jsx)('div', { className: 'mk-shadow' }),
            (0, B.jsx)('div', { className: 'mk-glow', ref: glowRef }),
            (0, B.jsxs)('div', {
              className: 'mk-rig',
              ref: rigRef,
              children: [
                (0, B.jsxs)('div', {
                  className: 'mk-lid',
                  ref: lidRef,
                  children: [
                    (0, B.jsx)('div', { className: 'mk-back' }),
                    (0, B.jsxs)('div', {
                      className: 'mk-scrn',
                      children: [
                        (0, B.jsx)('i', { className: 'mk-cam' }),
                        (0, B.jsxs)('div', {
                          className: 'mk-scr',
                          children: [
                            /* Initial MONKode Logo Screen (matches bg laptop before graph draws) */
                            (0, B.jsxs)('div', {
                              id: 'mk-scr-logo',
                              ref: logoScrRef,
                              children: [
                                (0, B.jsxs)('div', {
                                  className: 'mk-logo-row',
                                  children: [
                                    (0, B.jsxs)('svg', {
                                      width: 44,
                                      height: 44,
                                      viewBox: '0 0 40 40',
                                      fill: 'none',
                                      children: [
                                        (0, B.jsx)('path', { d: 'M4 32V12l9 9 7-13 7 13 9-9v20h-6V24l-3 3-7-12-7 12-3-3v8z', fill: '#ff6b12' }),
                                        (0, B.jsx)('path', { d: 'M20 4c6 0 11 3 14 8-4-2-9-2-14 0-5-2-10-2-14 0 3-5 8-8 14-8z', fill: '#f4f4f4' })
                                      ]
                                    }),
                                    (0, B.jsxs)('div', {
                                      className: 'mk-logo-word',
                                      children: ['MON', (0, B.jsx)('em', { children: 'Kode' })]
                                    })
                                  ]
                                }),
                                (0, B.jsx)('div', {
                                  className: 'mk-logo-sub',
                                  children: 'FOCUSED · INNOVATIVE · RELIABLE'
                                })
                              ]
                            }),

        /* Hero Analytics Graph: line-by-line SVG draw -> half data (Think) -> full data (Build) */
        (0, B.jsx)('div', {
          className: 'mk-bp',
          ref: bpRef,
          'aria-hidden': 'true',
          children: (0, B.jsxs)('svg', {
            viewBox: '14 6 612 452',
            preserveAspectRatio: 'none',
            children: [
              (0, B.jsxs)('defs', {
                children: [
                  (0, B.jsxs)('linearGradient', {
                    id: 'mkBounceGrad',
                    x1: '0',
                    y1: '0',
                    x2: '0',
                    y2: '1',
                    children: [
                      (0, B.jsx)('stop', { offset: '0%', stopColor: '#F97316', stopOpacity: 0.34 }),
                      (0, B.jsx)('stop', { offset: '100%', stopColor: '#F97316', stopOpacity: 0 })
                    ]
                  }),
                  (0, B.jsxs)('linearGradient', {
                    id: 'mkCyanGrad',
                    x1: '0',
                    y1: '0',
                    x2: '0',
                    y2: '1',
                    children: [
                      (0, B.jsx)('stop', { offset: '0%', stopColor: '#06B6D4', stopOpacity: 0.32 }),
                      (0, B.jsx)('stop', { offset: '100%', stopColor: '#06B6D4', stopOpacity: 0 })
                    ]
                  }),
                  (0, B.jsxs)('linearGradient', {
                    id: 'mkBarGrad',
                    x1: '0',
                    y1: '0',
                    x2: '0',
                    y2: '1',
                    children: [
                      (0, B.jsx)('stop', { offset: '0%', stopColor: '#06B6D4', stopOpacity: 0.9 }),
                      (0, B.jsx)('stop', { offset: '100%', stopColor: '#0891B2', stopOpacity: 0.45 })
                    ]
                  }),
                  (0, B.jsxs)('linearGradient', {
                    id: 'mkGlassSheen',
                    x1: '0',
                    y1: '0',
                    x2: '1',
                    y2: '1',
                    children: [
                      (0, B.jsx)('stop', { offset: '0%', stopColor: '#FFFFFF', stopOpacity: 0.06 }),
                      (0, B.jsx)('stop', { offset: '45%', stopColor: '#FFFFFF', stopOpacity: 0.01 }),
                      (0, B.jsx)('stop', { offset: '100%', stopColor: '#F97316', stopOpacity: 0.04 })
                    ]
                  }),
                  (0, B.jsxs)('filter', {
                    id: 'mkOrangeGlow',
                    x: '-20%',
                    y: '-20%',
                    width: '140%',
                    height: '140%',
                    children: [
                      (0, B.jsx)('feGaussianBlur', { stdDeviation: '3.5', result: 'blur' }),
                      (0, B.jsxs)('feMerge', {
                        children: [
                          (0, B.jsx)('feMergeNode', { in: 'blur' }),
                          (0, B.jsx)('feMergeNode', { in: 'SourceGraphic' })
                        ]
                      })
                    ]
                  })
                ]
              }),



              /* STAGE A (THINK): Half Data Loaded (KPIs 1-2 + Left 6 Bars + First Half Curve) */
              (0, B.jsxs)('g', {
                id: 'mk-g-half',
                ref: halfRef,
                children: [
                  /* 3D Card Depth Backplate + Crisp Main Surface */
                  (0, B.jsx)('rect', { x: 30, y: 22, width: 600, height: 438, rx: 18, fill: '#050505', stroke: 'rgba(249,115,22,0.18)', strokeWidth: 1 }),
                  (0, B.jsx)('rect', { x: 20, y: 12, width: 600, height: 438, rx: 16, fill: '#0B0B0C', stroke: 'rgba(255,255,255,0.12)', strokeWidth: 1 }),
                  /* 3D Chart Floor Platform */
                  (0, B.jsx)('polygon', { points: '44,330 68,314 600,314 584,330', fill: 'rgba(255,255,255,0.03)' }),
                  /* Top Bar Labels */
                  (0, B.jsx)('circle', { cx: 42, cy: 36, r: 4.5, fill: '#EF4444', opacity: 0.8 }),
                  (0, B.jsx)('circle', { cx: 58, cy: 36, r: 4.5, fill: '#F59E0B', opacity: 0.8 }),
                  (0, B.jsx)('circle', { cx: 74, cy: 36, r: 4.5, fill: '#22C55E', opacity: 0.8 }),
                  (0, B.jsx)('text', { x: 96, y: 40, fill: '#A3A3A3', fontSize: 11, fontWeight: 600, children: 'MONKode Analytics' }),

                  /* KPI 1 & 2 */
                  (0, B.jsx)('text', { x: 40, y: 84, fill: '#737373', fontSize: 9.5, fontWeight: 700, letterSpacing: '0.08em', children: 'REVENUE GROWTH' }),
                  (0, B.jsx)('text', { x: 40, y: 114, fill: '#FFFFFF', fontSize: 26, fontWeight: 800, children: '+340%' }),
                  (0, B.jsx)('text', { x: 40, y: 132, fill: '#22C55E', fontSize: 10.5, fontWeight: 600, children: '↑ vs last quarter' }),

                  (0, B.jsx)('text', { x: 236, y: 84, fill: '#737373', fontSize: 9.5, fontWeight: 700, letterSpacing: '0.08em', children: 'PRODUCTS DELIVERED' }),
                  (0, B.jsx)('text', { x: 236, y: 114, fill: '#FFFFFF', fontSize: 26, fontWeight: 800, children: '200+' }),
                  (0, B.jsx)('text', { x: 236, y: 132, fill: '#22C55E', fontSize: 10.5, fontWeight: 600, children: '↑ on time delivery' }),

                  /* Chart Title */
                  (0, B.jsx)('text', { x: 44, y: 184, fill: '#FFFFFF', fontSize: 14, fontWeight: 700, children: 'Load Time vs Bounce Rate' }),
                  (0, B.jsx)('circle', { cx: 48, cy: 201, r: 3, fill: '#F97316' }),
                  (0, B.jsx)('text', { x: 57, y: 205, fill: '#F97316', fontSize: 10.5, fontWeight: 600, children: 'Median Page Load (LUX): 2.068s' }),

                  /* Glass sheen over card */
                  (0, B.jsx)('rect', { x: 20, y: 12, width: 600, height: 438, rx: 16, fill: 'url(#mkGlassSheen)' }),
                  /* Left 6 3D Isometric Bars */
                  MK_BARS_LEFT.map((b, idx) => {
                    var y0 = 330 - b.h;
                    return (0, B.jsxs)('g', {
                      children: [
                        (0, B.jsx)('polygon', {
                          points: `${b.x + 24},${y0} ${b.x + 34},${y0 - 8} ${b.x + 34},${322} ${b.x + 24},330`,
                          fill: '#083344'
                        }),
                        (0, B.jsx)('polygon', {
                          points: `${b.x},${y0} ${b.x + 10},${y0 - 8} ${b.x + 34},${y0 - 8} ${b.x + 24},${y0}`,
                          fill: '#67E8F9'
                        }),
                        (0, B.jsx)('rect', {
                          x: b.x,
                          y: y0,
                          width: 24,
                          height: b.h,
                          fill: 'url(#mkBarGrad)'
                        }),
                        (0, B.jsx)('line', {
                          x1: b.x, y1: y0, x2: b.x + 24, y2: y0,
                          stroke: '#A5F3FC', strokeWidth: 1, opacity: 0.7
                        })
                      ]
                    }, 'bl' + idx);
                  }),

                  /* Left Half of Bounce Rate Curve */
                  (0, B.jsx)('path', {
                    d: 'M 78 232 C 130 235, 180 246, 224 258 C 260 268, 286 274, 312 278',
                    fill: 'none',
                    stroke: '#F97316',
                    strokeWidth: 2.6,
                    strokeLinecap: 'round'
                  }),

                  /* Left Axis Ticks */
                  (0, B.jsx)('text', { x: 74, y: 342, fill: '#525252', fontSize: 9.5, children: '0.0' }),
                  (0, B.jsx)('text', { x: 186, y: 342, fill: '#525252', fontSize: 9.5, children: '3.0' }),
                  (0, B.jsx)('text', { x: 294, y: 342, fill: '#525252', fontSize: 9.5, children: '6.0' })
                ]
              }),

              /* STAGE B (BUILD): Remaining Data Loaded (KPI 3 + Right 6 Bars + Full Glow Curve + Tooltip + Live Bar) */
              (0, B.jsxs)('g', {
                id: 'mk-g-full',
                ref: fullRef,
                children: [
                  /* KPI 3 */
                  (0, B.jsx)('text', { x: 432, y: 84, fill: '#737373', fontSize: 9.5, fontWeight: 700, letterSpacing: '0.08em', children: 'CLIENT RATING' }),
                  (0, B.jsx)('text', { x: 432, y: 114, fill: '#FFFFFF', fontSize: 26, fontWeight: 800, children: '4.9/5' }),
                  (0, B.jsx)('text', { x: 432, y: 132, fill: '#22C55E', fontSize: 10.5, fontWeight: 600, children: '↑ 98% retention' }),

                  /* Improved Badge */
                  (0, B.jsx)('rect', { x: 492, y: 170, width: 106, height: 24, rx: 6, fill: 'rgba(34,197,94,0.12)', stroke: 'rgba(34,197,94,0.3)' }),
                  (0, B.jsx)('text', { x: 545, y: 186, textAnchor: 'middle', fill: '#22C55E', fontSize: 10.5, fontWeight: 700, children: '↓ 23% improved' }),

                  /* Right 6 3D Isometric Bars */
                  MK_BARS_RIGHT.map((b, idx) => {
                    var y0 = 330 - b.h;
                    return (0, B.jsxs)('g', {
                      children: [
                        (0, B.jsx)('polygon', {
                          points: `${b.x + 24},${y0} ${b.x + 34},${y0 - 8} ${b.x + 34},${322} ${b.x + 24},330`,
                          fill: '#083344'
                        }),
                        (0, B.jsx)('polygon', {
                          points: `${b.x},${y0} ${b.x + 10},${y0 - 8} ${b.x + 34},${y0 - 8} ${b.x + 24},${y0}`,
                          fill: '#67E8F9'
                        }),
                        (0, B.jsx)('rect', {
                          x: b.x,
                          y: y0,
                          width: 24,
                          height: b.h,
                          fill: 'url(#mkBarGrad)'
                        }),
                        (0, B.jsx)('line', {
                          x1: b.x, y1: y0, x2: b.x + 24, y2: y0,
                          stroke: '#A5F3FC', strokeWidth: 1, opacity: 0.7
                        })
                      ]
                    }, 'br' + idx);
                  }),

                  /* Full Area Fill & Glowing Right Half Curve */
                  (0, B.jsx)('path', {
                    d: 'M 78 232 C 130 235, 180 246, 224 258 C 260 268, 286 274, 312 278 C 370 286, 440 292, 504 302 C 538 308, 560 314, 578 320 L 578 330 L 78 330 Z',
                    fill: 'url(#mkBounceGrad)'
                  }),
                  (0, B.jsx)('path', {
                    d: 'M 78 232 C 130 235, 180 246, 224 258 C 260 268, 286 274, 312 278 C 370 286, 440 292, 504 302 C 538 308, 560 314, 578 320',
                    fill: 'none',
                    stroke: '#F97316',
                    strokeWidth: 2.8,
                    strokeLinecap: 'round',
                    filter: 'url(#mkOrangeGlow)'
                  }),

                  /* Right Axis Ticks */
                  (0, B.jsx)('text', { x: 422, y: 342, fill: '#525252', fontSize: 9.5, children: '9.0' }),
                  (0, B.jsx)('text', { x: 544, y: 342, fill: '#525252', fontSize: 9.5, children: '12.0' }),

                  /* BUILD STAGE EXTRA: 2-Column Live Telemetry Strip (Start Render Sparkline + Lighthouse Vitals) */
                  /* Left Mini-Graph: Start Render Sparkline */
                  (0, B.jsx)('rect', { x: 40, y: 350, width: 272, height: 64, rx: 8, fill: 'rgba(255,255,255,0.02)', stroke: 'rgba(255,255,255,0.07)' }),
                  (0, B.jsx)('text', { x: 52, y: 366, fill: '#A3A3A3', fontSize: 9.5, fontWeight: 700, children: 'START RENDER' }),
                  (0, B.jsx)('text', { x: 140, y: 366, fill: '#06B6D4', fontSize: 9.5, fontWeight: 700, children: '0.8s' }),
                  (0, B.jsx)('text', { x: 298, y: 366, textAnchor: 'end', fill: '#22C55E', fontSize: 9, fontWeight: 700, children: '↓ 42% faster' }),
                  (0, B.jsx)('path', {
                    d: 'M 52 402 C 84 400, 108 390, 138 392 C 168 394, 198 380, 232 378 C 258 376, 280 372, 298 370 L 298 406 L 52 406 Z',
                    fill: 'url(#mkCyanGrad)'
                  }),
                  (0, B.jsx)('path', {
                    d: 'M 52 402 C 84 400, 108 390, 138 392 C 168 394, 198 380, 232 378 C 258 376, 280 372, 298 370',
                    fill: 'none',
                    stroke: '#06B6D4',
                    strokeWidth: 2,
                    strokeLinecap: 'round'
                  }),

                  /* Right Mini-Graph: Core Web Vitals Bars */
                  (0, B.jsx)('rect', { x: 328, y: 350, width: 272, height: 64, rx: 8, fill: 'rgba(255,255,255,0.02)', stroke: 'rgba(255,255,255,0.07)' }),
                  (0, B.jsx)('text', { x: 340, y: 366, fill: '#A3A3A3', fontSize: 9.5, fontWeight: 700, children: 'LIGHTHOUSE VITALS' }),
                  (0, B.jsx)('text', { x: 586, y: 366, textAnchor: 'end', fill: '#F97316', fontSize: 9.5, fontWeight: 700, children: '99 / 100' }),

                  (0, B.jsx)('text', { x: 340, y: 382, fill: '#737373', fontSize: 8.5, children: 'Perf' }),
                  (0, B.jsx)('rect', { x: 374, y: 376, width: 176, height: 5, rx: 2.5, fill: 'rgba(255,255,255,0.06)' }),
                  (0, B.jsx)('rect', { x: 374, y: 376, width: 172, height: 5, rx: 2.5, fill: '#22C55E' }),
                  (0, B.jsx)('text', { x: 586, y: 382, textAnchor: 'end', fill: '#D4D4D4', fontSize: 8.5, fontWeight: 700, children: '99%' }),

                  (0, B.jsx)('text', { x: 340, y: 394, fill: '#737373', fontSize: 8.5, children: 'SEO' }),
                  (0, B.jsx)('rect', { x: 374, y: 388, width: 176, height: 5, rx: 2.5, fill: 'rgba(255,255,255,0.06)' }),
                  (0, B.jsx)('rect', { x: 374, y: 388, width: 176, height: 5, rx: 2.5, fill: '#06B6D4' }),
                  (0, B.jsx)('text', { x: 586, y: 394, textAnchor: 'end', fill: '#D4D4D4', fontSize: 8.5, fontWeight: 700, children: '100%' }),

                  (0, B.jsx)('text', { x: 340, y: 406, fill: '#737373', fontSize: 8.5, children: 'Uptime' }),
                  (0, B.jsx)('rect', { x: 374, y: 400, width: 176, height: 5, rx: 2.5, fill: 'rgba(255,255,255,0.06)' }),
                  (0, B.jsx)('rect', { x: 374, y: 400, width: 174, height: 5, rx: 2.5, fill: '#F97316' }),
                  (0, B.jsx)('text', { x: 586, y: 406, textAnchor: 'end', fill: '#D4D4D4', fontSize: 8.5, fontWeight: 700, children: '99.9%' }),

                  /* Live Footer */
                  (0, B.jsx)('circle', { cx: 46, cy: 434, r: 3.5, fill: '#22C55E' }),
                  (0, B.jsx)('text', { x: 56, y: 438, fill: '#22C55E', fontSize: 10, fontWeight: 700, children: 'Live' }),
                  (0, B.jsx)('text', { x: 86, y: 438, fill: '#525252', fontSize: 10, children: '· Real-time performance data' }),
                  (0, B.jsx)('text', { x: 596, y: 438, textAnchor: 'end', fill: '#404040', fontSize: 9.5, children: 'Powered by MONKode' })
                ]
              }),

              /* LINE-BY-LINE SVG WIREFRAME DRAW LAYER */
              (0, B.jsxs)('g', {
                id: 'mk-g-draw',
                ref: drawRef,
                children: [
                  /* Outer Dashboard Card & Header Divider */
                  (0, B.jsx)('rect', { pathLength: 1, x: 20, y: 12, width: 600, height: 438, rx: 16 }),
                  (0, B.jsx)('line', { className: 'dim', pathLength: 1, x1: 20, y1: 56, x2: 620, y2: 56 }),

                  /* KPI Card Dividers & Outlines */
                  (0, B.jsx)('line', { className: 'dim', pathLength: 1, x1: 216, y1: 56, x2: 216, y2: 152 }),
                  (0, B.jsx)('line', { className: 'dim', pathLength: 1, x1: 412, y1: 56, x2: 412, y2: 152 }),
                  (0, B.jsx)('line', { className: 'dim', pathLength: 1, x1: 20, y1: 152, x2: 620, y2: 152 }),

                  /* Main Chart Container & Gridlines */
                  (0, B.jsx)('rect', { pathLength: 1, x: 40, y: 214, width: 560, height: 118, rx: 8 }),
                  (0, B.jsx)('line', { className: 'dim', pathLength: 1, x1: 40, y1: 246, x2: 600, y2: 246 }),
                  (0, B.jsx)('line', { className: 'dim', pathLength: 1, x1: 40, y1: 278, x2: 600, y2: 278 }),
                  (0, B.jsx)('line', { className: 'dim', pathLength: 1, x1: 40, y1: 310, x2: 600, y2: 310 }),
                  /* Build Telemetry Strip Wireframes */
                  (0, B.jsx)('rect', { className: 'dim', pathLength: 1, x: 40, y: 350, width: 272, height: 64, rx: 8 }),
                  (0, B.jsx)('path', { className: 'c', pathLength: 1, d: 'M 52 402 C 84 400, 108 390, 138 392 C 168 394, 198 380, 232 378 C 258 376, 280 372, 298 370' }),
                  (0, B.jsx)('rect', { className: 'dim', pathLength: 1, x: 328, y: 350, width: 272, height: 64, rx: 8 }),

                  /* Bar Wireframes */
                  MK_BARS_LEFT.concat(MK_BARS_RIGHT).map((b, idx) => (0, B.jsx)('rect', {
                    className: 'c',
                    pathLength: 1,
                    x: b.x,
                    y: 330 - b.h,
                    width: 26,
                    height: b.h,
                    rx: 2
                  }, 'bd' + idx)),

                  /* Trend Curve Wireframe */
                  (0, B.jsx)('path', {
                    className: 'o',
                    pathLength: 1,
                    d: 'M 78 232 C 130 235, 180 246, 224 258 C 260 268, 286 274, 312 278 C 370 286, 440 292, 504 302 C 538 308, 560 314, 578 320'
                  }),

                  /* Footer Divider */
                  (0, B.jsx)('line', { className: 'dim', pathLength: 1, x1: 20, y1: 420, x2: 620, y2: 420 })
                ]
              })
            ]
          })
        }),

        /* BUILD STAGE GRAPH 2: Completely Separate Revenue & Production Growth Graph */
        (0, B.jsx)('div', {
          className: 'mk-bp',
          id: 'mk-bp-build',
          ref: bp2Ref,
          'aria-hidden': 'true',
          children: (0, B.jsxs)('svg', {
            viewBox: '14 6 612 452',
            preserveAspectRatio: 'none',
            children: [
              (0, B.jsxs)('defs', {
                children: [
                  (0, B.jsxs)('linearGradient', {
                    id: 'mkRevArea',
                    x1: '0', y1: '0', x2: '0', y2: '1',
                    children: [
                      (0, B.jsx)('stop', { offset: '0%', stopColor: '#F97316', stopOpacity: 0.36 }),
                      (0, B.jsx)('stop', { offset: '100%', stopColor: '#F97316', stopOpacity: 0 })
                    ]
                  }),
                  (0, B.jsxs)('linearGradient', {
                    id: 'mkTrafficArea',
                    x1: '0', y1: '0', x2: '0', y2: '1',
                    children: [
                      (0, B.jsx)('stop', { offset: '0%', stopColor: '#06B6D4', stopOpacity: 0.28 }),
                      (0, B.jsx)('stop', { offset: '100%', stopColor: '#06B6D4', stopOpacity: 0 })
                    ]
                  })
                ]
              }),

              /* Filled Data Layer for Build Graph */
              (0, B.jsxs)('g', {
                id: 'mk-g2-fill',
                ref: fill2Ref,
                children: [
                  /* 3D Backplate & Crisp Card */
                  (0, B.jsx)('rect', { x: 30, y: 22, width: 600, height: 438, rx: 18, fill: '#050505', stroke: 'rgba(6,182,212,0.2)', strokeWidth: 1 }),
                  (0, B.jsx)('rect', { x: 20, y: 12, width: 600, height: 438, rx: 16, fill: '#0B0B0C', stroke: 'rgba(255,255,255,0.12)', strokeWidth: 1 }),

                  /* Header */
                  (0, B.jsx)('circle', { cx: 44, cy: 36, r: 4.5, fill: '#22C55E' }),
                  (0, B.jsx)('text', { x: 56, y: 40, fill: '#FFFFFF', fontSize: 11.5, fontWeight: 700, children: 'MONKode Production Engine' }),
                  (0, B.jsx)('rect', { x: 474, y: 25, width: 126, height: 22, rx: 6, fill: 'rgba(249,115,22,0.14)', stroke: 'rgba(249,115,22,0.35)' }),
                  (0, B.jsx)('text', { x: 537, y: 40, textAnchor: 'middle', fill: '#F97316', fontSize: 10, fontWeight: 700, children: '+340% REVENUE' }),

                  /* Title */
                  (0, B.jsx)('text', { x: 42, y: 86, fill: '#FFFFFF', fontSize: 16, fontWeight: 800, children: 'Post-Launch Revenue & Organic Traffic' }),
                  (0, B.jsx)('text', { x: 42, y: 104, fill: '#A3A3A3', fontSize: 10.5, children: 'Real-time client growth trajectory after deployment' }),

                  /* Dual Area Fills */
                  (0, B.jsx)('path', {
                    d: 'M 54 318 C 120 310, 170 290, 230 264 C 290 238, 340 218, 405 186 C 465 156, 525 142, 586 126 L 586 322 L 54 322 Z',
                    fill: 'url(#mkRevArea)'
                  }),
                  (0, B.jsx)('path', {
                    d: 'M 54 318 C 125 314, 185 304, 240 288 C 300 270, 360 250, 425 228 C 485 208, 535 196, 586 184 L 586 322 L 54 322 Z',
                    fill: 'url(#mkTrafficArea)'
                  }),

                  /* Sharp Curves */
                  (0, B.jsx)('path', {
                    d: 'M 54 318 C 120 310, 170 290, 230 264 C 290 238, 340 218, 405 186 C 465 156, 525 142, 586 126',
                    fill: 'none', stroke: '#F97316', strokeWidth: 3, strokeLinecap: 'round'
                  }),
                  (0, B.jsx)('path', {
                    d: 'M 54 318 C 125 314, 185 304, 240 288 C 300 270, 360 250, 425 228 C 485 208, 535 196, 586 184',
                    fill: 'none', stroke: '#06B6D4', strokeWidth: 2.4, strokeLinecap: 'round'
                  }),

                  /* Milestone Nodes on Revenue Curve */
                  (0, B.jsx)('circle', { cx: 54, cy: 318, r: 4.5, fill: '#F97316', stroke: '#0B0B0C', strokeWidth: 2 }),
                  (0, B.jsx)('circle', { cx: 230, cy: 264, r: 4.5, fill: '#F97316', stroke: '#0B0B0C', strokeWidth: 2 }),
                  (0, B.jsx)('circle', { cx: 405, cy: 186, r: 5, fill: '#F97316', stroke: '#0B0B0C', strokeWidth: 2 }),
                  (0, B.jsx)('circle', { cx: 586, cy: 126, r: 6, fill: '#22C55E', stroke: '#0B0B0C', strokeWidth: 2 }),

                  /* Milestone Labels */
                  (0, B.jsx)('text', { x: 54, y: 340, fill: '#737373', fontSize: 9.5, children: 'Launch' }),
                  (0, B.jsx)('text', { x: 220, y: 340, fill: '#737373', fontSize: 9.5, children: 'Week 4' }),
                  (0, B.jsx)('text', { x: 396, y: 340, fill: '#737373', fontSize: 9.5, children: 'Month 3' }),
                  (0, B.jsx)('text', { x: 562, y: 340, fill: '#22C55E', fontSize: 9.5, fontWeight: 700, children: 'Scale' }),

                  /* Bottom 3 Telemetry Cards */
                  (0, B.jsx)('rect', { x: 40, y: 356, width: 176, height: 74, rx: 10, fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)' }),
                  (0, B.jsx)('text', { x: 54, y: 378, fill: '#737373', fontSize: 9, fontWeight: 700, children: 'EDGE RESPONSE' }),
                  (0, B.jsx)('text', { x: 54, y: 406, fill: '#06B6D4', fontSize: 22, fontWeight: 800, children: '42ms' }),
                  (0, B.jsx)('text', { x: 54, y: 421, fill: '#22C55E', fontSize: 9.5, children: 'Global CDN active' }),

                  (0, B.jsx)('rect', { x: 232, y: 356, width: 176, height: 74, rx: 10, fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)' }),
                  (0, B.jsx)('text', { x: 246, y: 378, fill: '#737373', fontSize: 9, fontWeight: 700, children: 'LIGHTHOUSE' }),
                  (0, B.jsx)('text', { x: 246, y: 406, fill: '#F97316', fontSize: 22, fontWeight: 800, children: '99/100' }),
                  (0, B.jsx)('text', { x: 246, y: 421, fill: '#A3A3A3', fontSize: 9.5, children: 'Core Web Vitals' }),

                  (0, B.jsx)('rect', { x: 424, y: 356, width: 176, height: 74, rx: 10, fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)' }),
                  (0, B.jsx)('text', { x: 438, y: 378, fill: '#737373', fontSize: 9, fontWeight: 700, children: 'UPTIME SLA' }),
                  (0, B.jsx)('text', { x: 438, y: 406, fill: '#22C55E', fontSize: 22, fontWeight: 800, children: '99.98%' }),
                  (0, B.jsx)('text', { x: 438, y: 421, fill: '#A3A3A3', fontSize: 9.5, children: 'Zero-downtime deploys' })
                ]
              }),

              /* Line-by-Line Wireframe Draw Layer for Build Graph */
              (0, B.jsxs)('g', {
                id: 'mk-g2-draw',
                ref: draw2Ref,
                children: [
                  (0, B.jsx)('rect', { pathLength: 1, x: 20, y: 12, width: 600, height: 438, rx: 16 }),
                  (0, B.jsx)('line', { className: 'dim', pathLength: 1, x1: 20, y1: 56, x2: 620, y2: 56 }),
                  (0, B.jsx)('rect', { className: 'dim', pathLength: 1, x: 40, y: 120, width: 560, height: 204, rx: 8 }),
                  (0, B.jsx)('line', { className: 'dim', pathLength: 1, x1: 40, y1: 170, x2: 600, y2: 170 }),
                  (0, B.jsx)('line', { className: 'dim', pathLength: 1, x1: 40, y1: 220, x2: 600, y2: 220 }),
                  (0, B.jsx)('line', { className: 'dim', pathLength: 1, x1: 40, y1: 270, x2: 600, y2: 270 }),
                  (0, B.jsx)('path', { className: 'o', pathLength: 1, d: 'M 54 318 C 120 310, 170 290, 230 264 C 290 238, 340 218, 405 186 C 465 156, 525 142, 586 126' }),
                  (0, B.jsx)('path', { className: 'c', pathLength: 1, d: 'M 54 318 C 125 314, 185 304, 240 288 C 300 270, 360 250, 425 228 C 485 208, 535 196, 586 184' }),
                  (0, B.jsx)('rect', { className: 'dim', pathLength: 1, x: 40, y: 356, width: 176, height: 74, rx: 10 }),
                  (0, B.jsx)('rect', { className: 'dim', pathLength: 1, x: 232, y: 356, width: 176, height: 74, rx: 10 }),
                  (0, B.jsx)('rect', { className: 'dim', pathLength: 1, x: 424, y: 356, width: 176, height: 74, rx: 10 })
                ]
              })
            ]
          })
        })

                          ]
                        })
                      ]
                    })
                  ]
                }),
                (0, B.jsxs)('div', {
                  className: 'mk-base',
                  ref: baseRef,
                  children: [
                    (0, B.jsx)('div', { className: 'mk-deck' }),
                    (0, B.jsx)('div', { className: 'mk-keys' }),
                    (0, B.jsx)('div', { className: 'mk-pad' }),
                    (0, B.jsx)('div', { className: 'mk-edge' })
                  ]
                })
              ]
            })
          ]
        }),

        /* Stage 1: FOCUS */
        (0, B.jsx)('div', {
          className: 'mk-panel',
          id: 'mk-pA',
          ref: pARef,
          children: (0, B.jsxs)('div', {
            className: 'mk-col wide',
            children: [
              (0, B.jsx)('div', {
                className: 'pill',
                style: { marginBottom: 24 },
                children: 'FOCUS. THINK. BUILD.'
              }),
              (0, B.jsxs)('h1', {
                'aria-label': 'Think Beyond. Build Beyond.',
                style: {
                  fontSize: 'clamp(3rem, 7vw, 5.8rem)',
                  lineHeight: 1.05,
                  color: 'white'
                },
                children: [
                  (0, B.jsx)('span', {
                    className: 'mk-ln',
                    children: (0, B.jsxs)('span', {
                      children: ['Think Beyond.', (0, B.jsx)('i', { className: 'mk-sq' })]
                    })
                  }),
                  (0, B.jsx)('span', {
                    className: 'mk-ln',
                    children: (0, B.jsxs)('span', {
                      style: { color: 'var(--text2)' },
                      children: ['Build Beyond.', (0, B.jsx)('i', { className: 'mk-sq' })]
                    })
                  })
                ]
              }),
              (0, B.jsx)('p', {
                className: 'mk-lead',
                children: 'From business websites and custom software to intelligent platforms, we transform ideas into technology that works.'
              }),
              (0, B.jsxs)('div', {
                className: 'mk-cta',
                children: [
                  (0, B.jsx)(Tq.Link, {
                    to: 'contact',
                    smooth: !0,
                    duration: 600,
                    offset: -68,
                    children: (0, B.jsx)(G.button, {
                      className: 'btn btn-orange',
                      whileHover: { scale: 1.04 },
                      whileTap: { scale: 0.96 },
                      style: { fontSize: 15, padding: '15px 36px' },
                      children: 'Start a Product'
                    })
                  }),
                  (0, B.jsx)(Tq.Link, {
                    to: 'portfolio',
                    smooth: !0,
                    duration: 600,
                    offset: -68,
                    children: (0, B.jsxs)(G.button, {
                      className: 'btn btn-dark',
                      whileHover: { scale: 1.04 },
                      whileTap: { scale: 0.96 },
                      style: { fontSize: 15, padding: '15px 32px' },
                      children: [(0, B.jsx)(Nd, { size: 14 }), ' Explore Our Work']
                    })
                  })
                ]
              }),
              (0, B.jsx)('div', {
                className: 'mk-cue',
                children: 'Scroll to see how we build'
              })
            ]
          })
        }),

        /* Stage 2: THINK */
        (0, B.jsx)('div', {
          className: 'mk-panel',
          id: 'mk-pB',
          ref: pBRef,
          children: (0, B.jsxs)('div', {
            className: 'mk-col',
            children: [
              (0, B.jsxs)('h2', {
                style: { fontSize: 'clamp(2.8rem, 6.5vw, 5.2rem)', lineHeight: 1.02, color: 'white' },
                children: ['Think', (0, B.jsx)('i', { className: 'mk-sq' })]
              }),
              (0, B.jsx)('p', {
                className: 'mk-lead',
                children: 'Every build starts on paper. Before any code, we map who will use it, what it must do and how it should feel. You approve the blueprint first.'
              }),
              (0, B.jsxs)('ul', {
                className: 'mk-steps',
                children: [
                  (0, B.jsxs)('li', {
                    children: [
                      (0, B.jsx)('b', { children: 'Scope the problem' }),
                      (0, B.jsx)('span', { children: 'One brief, one clear goal' })
                    ]
                  }),
                  (0, B.jsxs)('li', {
                    children: [
                      (0, B.jsx)('b', { children: 'Design the structure' }),
                      (0, B.jsx)('span', { children: 'Pages, flows, content' })
                    ]
                  }),
                  (0, B.jsxs)('li', {
                    children: [
                      (0, B.jsx)('b', { children: 'Choose the stack' }),
                      (0, B.jsx)('span', { children: 'Built to scale, not to impress' })
                    ]
                  })
                ]
              })
            ]
          })
        }),

        /* Stage 3: BUILD */
        (0, B.jsx)('div', {
          className: 'mk-panel',
          id: 'mk-pC',
          ref: pCRef,
          children: (0, B.jsxs)('div', {
            className: 'mk-col',
            children: [
              (0, B.jsxs)('h2', {
                style: { fontSize: 'clamp(2.8rem, 6.5vw, 5.2rem)', lineHeight: 1.02, color: 'white' },
                children: ['Build', (0, B.jsx)('i', { className: 'mk-sq' })]
              }),
              (0, B.jsx)('p', {
                className: 'mk-lead',
                children: 'Shipped fast, tested on real traffic and tuned after launch until the numbers move.'
              }),
              (0, B.jsxs)('div', {
                className: 'mk-facts',
                children: [
                  (0, B.jsxs)('div', {
                    className: 'mk-fact',
                    children: [
                      (0, B.jsx)('b', { 'data-n': '200', 'data-suf': '+', children: '0' }),
                      (0, B.jsx)('span', { children: 'products delivered on time' })
                    ]
                  }),
                  (0, B.jsxs)('div', {
                    className: 'mk-fact',
                    children: [
                      (0, B.jsx)('b', { 'data-n': '340', 'data-pre': '+', 'data-suf': '%', children: '0' }),
                      (0, B.jsx)('span', { children: 'revenue growth vs last quarter' })
                    ]
                  }),
                  (0, B.jsxs)('div', {
                    className: 'mk-fact',
                    children: [
                      (0, B.jsx)('b', { 'data-n': '0.8', 'data-suf': 's', 'data-d': '1', children: '0' }),
                      (0, B.jsx)('span', { children: 'average load time' })
                    ]
                  }),
                  (0, B.jsxs)('div', {
                    className: 'mk-fact',
                    children: [
                      (0, B.jsx)('b', { 'data-n': '4.9', 'data-suf': '/5', 'data-d': '1', children: '0' }),
                      (0, B.jsx)('span', { children: 'client rating, 98% retention' })
                    ]
                  })
                ]
              }),
              (0, B.jsxs)('div', {
                className: 'mk-cta',
                children: [
                  (0, B.jsx)(Tq.Link, {
                    to: 'contact',
                    smooth: !0,
                    duration: 600,
                    offset: -68,
                    children: (0, B.jsx)(G.button, {
                      className: 'btn btn-orange',
                      whileHover: { scale: 1.04 },
                      whileTap: { scale: 0.96 },
                      style: { fontSize: 15, padding: '15px 36px' },
                      children: 'Start a Product'
                    })
                  }),
                  (0, B.jsx)(Tq.Link, {
                    to: 'portfolio',
                    smooth: !0,
                    duration: 600,
                    offset: -68,
                    children: (0, B.jsxs)(G.button, {
                      className: 'btn btn-dark',
                      whileHover: { scale: 1.04 },
                      whileTap: { scale: 0.96 },
                      style: { fontSize: 15, padding: '15px 32px' },
                      children: [(0, B.jsx)(Nd, { size: 14 }), ' Explore Our Work']
                    })
                  })
                ]
              })
            ]
          })
        }),

        /* Bottom Progress Rail */
        (0, B.jsxs)('div', {
          className: 'mk-rail',
          ref: railRef,
          children: [
            (0, B.jsx)('div', { className: 'mk-rail-fill', ref: fillRef }),
            (0, B.jsxs)('button', {
              type: 'button',
              onClick: () => jumpTo(0),
              children: [
                (0, B.jsx)('b', { children: 'Focus' }),
                (0, B.jsx)('span', { children: 'Scope it' })
              ]
            }),
            (0, B.jsxs)('button', {
              type: 'button',
              onClick: () => jumpTo(0.46),
              children: [
                (0, B.jsx)('b', { children: 'Think' }),
                (0, B.jsx)('span', { children: 'Design it' })
              ]
            }),
            (0, B.jsxs)('button', {
              type: 'button',
              onClick: () => jumpTo(0.96),
              children: [
                (0, B.jsx)('b', { children: 'Build' }),
                (0, B.jsx)('span', { children: 'Ship it' })
              ]
            })
          ]
        })
      ]
    })
  });
}