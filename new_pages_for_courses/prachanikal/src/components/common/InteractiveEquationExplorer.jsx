import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Sliders, RefreshCw, Calculator } from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

const W = 680, H = 460, PAD = 40;
const X_MIN = -10, X_MAX = 10, Y_MIN = -7, Y_MAX = 7;

function toPx(x, y) {
  return [
    PAD + ((x - X_MIN) / (X_MAX - X_MIN)) * (W - 2 * PAD),
    H - PAD - ((y - Y_MIN) / (Y_MAX - Y_MIN)) * (H - 2 * PAD),
  ];
}

function toMath(px, py) {
  return [
    X_MIN + ((px - PAD) / (W - 2 * PAD)) * (X_MAX - X_MIN),
    Y_MIN + ((H - PAD - py) / (H - 2 * PAD)) * (Y_MAX - Y_MIN),
  ];
}

function parseFn(raw) {
  let expr = raw.split("=").pop().trim();
  expr = expr.replace(/\^/g, "**");
  expr = expr.replace(/(\d)(x)/g, "$1*$2");
  expr = expr.replace(/(x)(\d)/g, "$1*$2");
  expr = expr.replace(/\)(x)/g, ")*$2");
  expr = expr.replace(/(x)\(/g, "$1*(");
  try {
    const fn = new Function("x", `with (Math) { return (${expr}); }`);
    fn(1);
    return fn;
  } catch (e) {
    return null;
  }
}

function sampleXY(fn) {
  const pts = [];
  for (let i = 0; i <= 60; i++) {
    const x = X_MIN + (i / 60) * (X_MAX - X_MIN);
    let y;
    try {
      y = fn(x);
    } catch (e) {
      y = null;
    }
    if (y !== null && isFinite(y)) pts.push([x, y]);
  }
  return pts;
}

function linFit(fn) {
  const pts = sampleXY(fn);
  const n = pts.length;
  let sx = 0, sy = 0, sxx = 0, sxy = 0;
  pts.forEach(([x, y]) => { sx += x; sy += y; sxx += x * x; sxy += x * y; });
  const m = (n * sxy - sx * sy) / (n * sxx - sx * sx);
  const b = (sy - m * sx) / n;
  let ssRes = 0, ssTot = 0;
  const meanY = sy / n;
  pts.forEach(([x, y]) => {
    const pred = m * x + b;
    ssRes += (y - pred) ** 2;
    ssTot += (y - meanY) ** 2;
  });
  return { m, b, r2: ssTot > 0 ? 1 - ssRes / ssTot : 1 };
}

function solve3(A, B) {
  const det3 = (m) =>
    m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
    m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
    m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
  const D = det3(A);
  const repl = (m, col, vec) =>
    m.map((row, i) => row.map((v, j) => (j === col ? vec[i] : v)));
  return [det3(repl(A, 0, B)) / D, det3(repl(A, 1, B)) / D, det3(repl(A, 2, B)) / D];
}

function quadFit(fn) {
  const pts = sampleXY(fn);
  let s0 = pts.length, s1 = 0, s2 = 0, s3 = 0, s4 = 0, t0 = 0, t1 = 0, t2 = 0;
  pts.forEach(([x, y]) => {
    const x2 = x * x, x3 = x2 * x, x4 = x2 * x2;
    s1 += x; s2 += x2; s3 += x3; s4 += x4;
    t0 += y; t1 += x * y; t2 += x2 * y;
  });
  const [a, b, c] = solve3([[s4, s3, s2], [s3, s2, s1], [s2, s1, s0]], [t2, t1, t0]);
  return { a, b, c };
}

function parseConic(lower) {
  let m = lower.match(/^x\^2\/([\d.]+)\+y\^2\/([\d.]+)=1$/);
  if (m) return { type: "ellipse", a: Math.sqrt(parseFloat(m[1])), b: Math.sqrt(parseFloat(m[2])) };
  m = lower.match(/^y\^2\/([\d.]+)\+x\^2\/([\d.]+)=1$/);
  if (m) return { type: "ellipse", a: Math.sqrt(parseFloat(m[2])), b: Math.sqrt(parseFloat(m[1])) };
  m = lower.match(/^x\^2\+y\^2=([\d.]+)$/);
  if (m) { const r = Math.sqrt(parseFloat(m[1])); return { type: "ellipse", a: r, b: r }; }
  m = lower.match(/^x\^2\/([\d.]+)-y\^2\/([\d.]+)=1$/);
  if (m) return { type: "hyperbola", orientation: "horizontal", a: Math.sqrt(parseFloat(m[1])), b: Math.sqrt(parseFloat(m[2])) };
  m = lower.match(/^y\^2\/([\d.]+)-x\^2\/([\d.]+)=1$/);
  if (m) return { type: "hyperbola", orientation: "vertical", a: Math.sqrt(parseFloat(m[2])), b: Math.sqrt(parseFloat(m[1])) };
  return null;
}

function detectAndParse(raw) {
  const compact = raw.replace(/\s+/g, "");
  const lower = compact.toLowerCase();
  const hasX2 = /x\^2|x\*\*2/.test(lower);
  const hasY2 = /y\^2|y\*\*2/.test(lower);
  if (hasX2 && hasY2 && lower.includes("=")) {
    const conic = parseConic(lower);
    if (conic) return conic;
  }
  const fn = parseFn(raw);
  if (!fn) return { type: "error" };
  if (/sin\(|cos\(/.test(lower)) return { type: "trig", fn };
  if (hasX2) {
    const q = quadFit(fn);
    if (isFinite(q.a) && Math.abs(q.a) > 1e-4) {
      const h = -q.b / (2 * q.a), k = q.c - (q.b * q.b) / (4 * q.a);
      return { type: "parabola", a: q.a, h, k };
    }
  }
  const l = linFit(fn);
  if (l.r2 > 0.999) return { type: "line", m: l.m, b: l.b };
  return { type: "generic", fn };
}

function pathFromFn(fn) {
  let d = "";
  let started = false;
  for (let i = 0; i <= 300; i++) {
    const x = X_MIN + (i / 300) * (X_MAX - X_MIN);
    let y;
    try { y = fn(x); } catch (e) { y = null; }
    if (y === null || !isFinite(y) || y < Y_MIN - 3 || y > Y_MAX + 3) { started = false; continue; }
    const [px, py] = toPx(x, y);
    d += `${started ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)} `;
    started = true;
  }
  return d;
}

const EXAMPLES = [
  { label: "Line y=mx+c", value: "2x + 1" },
  { label: "Parabola y=ax²", value: "x^2 - 4" },
  { label: "Sine Wave", value: "2*sin(x)" },
  { label: "Cosine Wave", value: "cos(x)" },
  { label: "Ellipse", value: "x^2/9+y^2/4=1" },
  { label: "Circle Equation", value: "x^2+y^2=25" },
  { label: "Hyperbola", value: "x^2/4-y^2/4=1" },
];

export const InteractiveEquationExplorer = ({ initialEquation = "2x + 1" }) => {
  const svgRef = useRef(null);
  const curveRef = useRef(null);
  const curve2Ref = useRef(null);
  const handlesRef = useRef(null);
  const stateRef = useRef(null);

  const [equationText, setEquationText] = useState(initialEquation);
  const [typeTag, setTypeTag] = useState("");
  const [readout, setReadout] = useState("");

  function addHandle(mx, my, onDrag, lockX, lockY) {
    const svg = svgRef.current;
    const handlesG = handlesRef.current;
    if (!svg || !handlesG) return;
    const [px, py] = toPx(mx, my);
    const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    c.setAttribute("cx", String(px)); c.setAttribute("cy", String(py)); c.setAttribute("r", "8");
    c.setAttribute("fill", "#2563eb"); c.setAttribute("stroke", "#fff"); c.setAttribute("stroke-width", "2.5");
    c.style.cursor = "grab";
    handlesG.appendChild(c);

    let dragging = false;
    function move(ev) {
      if (!dragging) return;
      const rect = svg.getBoundingClientRect();
      const clientX = "touches" in ev ? ev.touches[0].clientX : ev.clientX;
      const clientY = "touches" in ev ? ev.touches[0].clientY : ev.clientY;
      const px2 = ((clientX - rect.left) / rect.width) * W;
      const py2 = ((clientY - rect.top) / rect.height) * H;
      let [nx, ny] = toMath(px2, py2);
      if (lockX) nx = mx;
      if (lockY) ny = my;
      onDrag(nx, ny);
    }
    function up() {
      dragging = false;
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
      window.removeEventListener("touchmove", move);
      window.removeEventListener("touchend", up);
    }
    c.addEventListener("mousedown", () => { dragging = true; window.addEventListener("mousemove", move); window.addEventListener("mouseup", up); });
    c.addEventListener("touchstart", () => { dragging = true; window.addEventListener("touchmove", move); window.addEventListener("touchend", up); });
  }

  function render() {
    const curveEl = curveRef.current;
    const curve2El = curve2Ref.current;
    const handlesG = handlesRef.current;
    if (!curveEl || !curve2El || !handlesG) return;
    curveEl.setAttribute("d", "");
    curve2El.setAttribute("d", "");
    handlesG.innerHTML = "";
    setReadout("");
    setTypeTag("");

    const state = stateRef.current;
    if (!state || state.type === "error") { setTypeTag("Could not parse equation"); return; }

    if (state.type === "line") {
      setTypeTag("Detected: Straight Line Equation (y = mx + c)");
      const { m: mVal, b: bVal } = state;
      const fn = (x) => mVal * x + bVal;
      curveEl.setAttribute("d", pathFromFn(fn));
      addHandle(-4, fn(-4), (nx, ny) => {
        const other = 4, oy = fn(other);
        const m = (ny - oy) / (nx - other), b = oy - m * other;
        stateRef.current = { type: "line", m, b };
        setEquationText(`${m.toFixed(2)}x + ${b.toFixed(2)}`);
        render();
      });
      addHandle(4, fn(4), (nx, ny) => {
        const other = -4, oy = fn(other);
        const m = (ny - oy) / (nx - other), b = oy - m * other;
        stateRef.current = { type: "line", m, b };
        setEquationText(`${m.toFixed(2)}x + ${b.toFixed(2)}`);
        render();
      });
    } else if (state.type === "parabola") {
      setTypeTag("Detected: Parabola Quadratic Equation (y = a(x-h)² + k)");
      const { a, h, k } = state;
      const fn = (x) => a * (x - h) * (x - h) + k;
      curveEl.setAttribute("d", pathFromFn(fn));
      addHandle(h, k, (nx, ny) => {
        stateRef.current = { type: "parabola", a: state.a, h: nx, k: ny };
        setEquationText(`${state.a.toFixed(2)}(x - ${nx.toFixed(2)})^2 + ${ny.toFixed(2)}`);
        render();
      });
      const wx = h + 2;
      addHandle(wx, fn(wx), (nx, ny) => {
        const newA = (ny - k) / 4;
        stateRef.current = { type: "parabola", a: newA, h, k };
        setEquationText(`${newA.toFixed(2)}(x - ${h.toFixed(2)})^2 + ${k.toFixed(2)}`);
        render();
      }, true);
    } else if (state.type === "trig") {
      setTypeTag("Detected: Trigonometric Wave Equation (y = A·sin(x) + D)");
      const fn = state.fn;
      curveEl.setAttribute("d", pathFromFn(fn));
      const pts = sampleXY(fn);
      let maxY = -Infinity, minY = Infinity, peakX = 0;
      pts.forEach(([x, y]) => { if (y > maxY) { maxY = y; peakX = x; } if (y < minY) minY = y; });
      const D = (maxY + minY) / 2, A = (maxY - minY) / 2;
      setReadout(`Amplitude ~ ${A.toFixed(2)}, vertical shift ~ ${D.toFixed(2)}`);
      addHandle(X_MIN + 1, D, (nx, ny) => {
        const shift = ny - D;
        const oldFn = state.fn;
        stateRef.current = { type: "trig", fn: (x) => oldFn(x) + shift };
        render();
      }, false, true);
      addHandle(peakX, maxY, (nx, ny) => {
        const newA = ny - D;
        const oldFn = state.fn;
        const ratio = A !== 0 ? newA / A : 1;
        stateRef.current = { type: "trig", fn: (x) => D + (oldFn(x) - D) * ratio };
        render();
      }, true);
    } else if (state.type === "ellipse") {
      setTypeTag("Detected: Circle / Ellipse Equation (x²/a² + y²/b² = 1)");
      const { a, b } = state;
      let d = "";
      for (let t = 0; t <= 64; t++) {
        const th = (t / 64) * 2 * Math.PI;
        const [px, py] = toPx(a * Math.cos(th), b * Math.sin(th));
        d += `${t === 0 ? "M" : "L"}${px.toFixed(1)},${py.toFixed(1)} `;
      }
      curveEl.setAttribute("d", d + "Z");
      addHandle(a, 0, (nx) => {
        const newA = Math.max(0.5, Math.abs(nx));
        stateRef.current = { type: "ellipse", a: newA, b: state.b };
        setEquationText(`x^2/${(newA * newA).toFixed(2)} + y^2/${(state.b * state.b).toFixed(2)} = 1`);
        render();
      }, false, true);
      addHandle(0, b, (nx, ny) => {
        const newB = Math.max(0.5, Math.abs(ny));
        stateRef.current = { type: "ellipse", a: state.a, b: newB };
        setEquationText(`x^2/${(state.a * state.a).toFixed(2)} + y^2/${(newB * newB).toFixed(2)} = 1`);
        render();
      }, true);
    } else if (state.type === "hyperbola") {
      setTypeTag("Detected: Hyperbola Equation (x²/a² - y²/b² = 1)");
      const { a, b } = state;
      const horiz = state.orientation !== "vertical";
      const branch = (sign) => {
        let d = "", started = false;
        for (let t = -3; t <= 3; t += 0.05) {
          let x, y;
          if (horiz) { x = sign * a * Math.cosh(t); y = b * Math.sinh(t); }
          else { y = sign * b * Math.cosh(t); x = a * Math.sinh(t); }
          if (x < X_MIN - 2 || x > X_MAX + 2 || y < Y_MIN - 2 || y > Y_MAX + 2) { started = false; continue; }
          const [px, py] = toPx(x, y);
          d += `${started ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)} `;
          started = true;
        }
        return d;
      };
      curveEl.setAttribute("d", branch(1));
      curve2El.setAttribute("d", branch(-1));
      const vx = horiz ? a : 0, vy = horiz ? 0 : b;
      addHandle(vx, vy, (nx, ny) => {
        let next;
        if (horiz) next = { type: "hyperbola", orientation: "horizontal", a: Math.max(0.5, Math.abs(nx)), b: state.b };
        else next = { type: "hyperbola", orientation: "vertical", a: state.a, b: Math.max(0.5, Math.abs(ny)) };
        stateRef.current = next;
        if (next.type === "hyperbola") {
          setEquationText(horiz
            ? `x^2/${(next.a * next.a).toFixed(2)} - y^2/${(next.b * next.b).toFixed(2)} = 1`
            : `y^2/${(next.b * next.b).toFixed(2)} - x^2/${(next.a * next.a).toFixed(2)} = 1`);
        }
        render();
      }, false, true);
      const cx = horiz ? 0 : a, cy = horiz ? b : 0;
      addHandle(cx, cy, (nx, ny) => {
        let next;
        if (horiz) next = { type: "hyperbola", orientation: "horizontal", a: state.a, b: Math.max(0.5, Math.abs(ny)) };
        else next = { type: "hyperbola", orientation: "vertical", a: Math.max(0.5, Math.abs(nx)), b: state.b };
        stateRef.current = next;
        if (next.type === "hyperbola") {
          setEquationText(horiz
            ? `x^2/${(next.a * next.a).toFixed(2)} - y^2/${(next.b * next.b).toFixed(2)} = 1`
            : `y^2/${(next.b * next.b).toFixed(2)} - x^2/${(next.a * next.a).toFixed(2)} = 1`);
        }
        render();
      });
    } else {
      setTypeTag("Plotted Function Curve");
      curveEl.setAttribute("d", pathFromFn(state.fn));
    }
  }

  function plot(text) {
    stateRef.current = detectAndParse(text);
    render();
  }

  useEffect(() => {
    plot(initialEquation);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    plot(equationText);
    audioSynth.playClick();
  };

  // Static grid + axes
  const gridLines = [];
  for (let gx = Math.ceil(X_MIN); gx <= X_MAX; gx++) {
    const [px] = toPx(gx, 0);
    gridLines.push(<line key={`gx${gx}`} x1={px} y1={PAD} x2={px} y2={H - PAD} stroke="#e2e8f0" strokeWidth={1} />);
  }
  for (let gy = Math.ceil(Y_MIN); gy <= Y_MAX; gy++) {
    const [, py] = toPx(0, gy);
    gridLines.push(<line key={`gy${gy}`} x1={PAD} y1={py} x2={W - PAD} y2={py} stroke="#e2e8f0" strokeWidth={1} />);
  }
  const [px0, py0] = toPx(0, 0);
  const axisLabelsX = [];
  for (let gx = Math.ceil(X_MIN); gx <= X_MAX; gx += 5) {
    if (gx === 0) continue;
    const [px] = toPx(gx, 0);
    axisLabelsX.push(<text key={`lx${gx}`} x={px} y={py0 + 18} textAnchor="middle" fontSize={12} fontWeight="bold" fill="#475569">{gx}</text>);
  }
  const axisLabelsY = [];
  for (let gy = Math.ceil(Y_MIN); gy <= Y_MAX; gy += 2) {
    if (gy === 0) continue;
    const [, py] = toPx(0, gy);
    axisLabelsY.push(<text key={`ly${gy}`} x={px0 - 12} y={py + 4} textAnchor="end" fontSize={12} fontWeight="bold" fill="#475569">{gy}</text>);
  }

  return (
    <div className="w-full bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100 space-y-6">
      
      {/* Header */}
      <div className="pb-3 border-b border-slate-100">
        <div className="inline-flex items-center space-x-2 bg-indigo-100 text-indigo-900 px-3.5 py-1 rounded-full text-xs font-extrabold mb-2">
          <Calculator className="w-4 h-4 text-indigo-700 animate-pulse" />
          <span>Standalone Equation Explorer</span>
        </div>
        <h3 className="text-2xl font-extrabold text-slate-900">
          Interactive Equation Explorer
        </h3>
        <p className="text-xs text-slate-500 font-medium">
          Drag blue handles on the graph or edit equations live to observe real-time mathematical curve transformations!
        </p>
      </div>

      {/* Input Form & Presets */}
      <div className="space-y-4">
        <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-3">
          <label className="text-xs font-black uppercase text-slate-700">Equation Input:</label>
          <input
            type="text"
            value={equationText}
            onChange={(e) => setEquationText(e.target.value)}
            className="flex-1 min-w-[200px] px-4 py-2.5 bg-slate-50 border-2 border-slate-200 focus:border-brand-500 rounded-2xl text-sm font-mono font-bold text-slate-900 outline-none"
          />
          <button
            type="submit"
            className="px-6 py-2.5 bg-brand-600 hover:bg-brand-500 text-white text-xs font-extrabold rounded-2xl shadow-md transition cursor-pointer"
          >
            Plot Equation
          </button>
        </form>

        {/* Quick Example Presets */}
        <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar py-1">
          <span className="text-[10px] font-black uppercase text-slate-400 whitespace-nowrap">Presets:</span>
          {EXAMPLES.map((ex) => (
            <button
              key={ex.label}
              type="button"
              onClick={() => { setEquationText(ex.value); plot(ex.value); audioSynth.playClick(); }}
              className="px-3.5 py-1.5 bg-slate-100 hover:bg-brand-100 hover:text-brand-800 text-slate-700 text-xs font-extrabold rounded-xl transition cursor-pointer whitespace-nowrap border border-slate-200/80"
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>

      {/* Type Tag Overlay */}
      {typeTag && (
        <div className="p-3 bg-indigo-500/10 border border-indigo-500/30 text-indigo-900 rounded-2xl text-xs font-bold flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>{typeTag}</span>
        </div>
      )}

      {/* High-Definition SVG Graph Canvas */}
      <div className="relative aspect-[16/10] w-full max-w-3xl mx-auto rounded-3xl overflow-hidden border-2 border-slate-300 bg-white shadow-xl">
        <svg ref={svgRef} width="100%" viewBox={`0 0 ${W} ${H}`} className="w-full h-full">
          <g>{gridLines}</g>
          <line x1={PAD} y1={py0} x2={W - PAD} y2={py0} stroke="#334155" strokeWidth={2.5} />
          <line x1={px0} y1={PAD} x2={px0} y2={H - PAD} stroke="#334155" strokeWidth={2.5} />
          <g>{axisLabelsX}</g>
          <g>{axisLabelsY}</g>
          <text x={W - PAD + 14} y={py0 + 4} fontSize={13} fontWeight="bold" fill="#1e293b">X</text>
          <text x={px0 - 4} y={PAD - 12} fontSize={13} fontWeight="bold" fill="#1e293b">Y</text>
          <path ref={curveRef} fill="none" stroke="#2563eb" strokeWidth={3.5} />
          <path ref={curve2Ref} fill="none" stroke="#2563eb" strokeWidth={3.5} />
          <g ref={handlesRef}></g>
        </svg>
      </div>

      {readout && (
        <p className="text-xs text-slate-500 font-mono font-bold text-center">{readout}</p>
      )}

    </div>
  );
};

export default InteractiveEquationExplorer;
