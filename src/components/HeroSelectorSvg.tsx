import { useEffect, useRef } from "react";

const SOLVER_YS = [60, 140, 220, 300] as const;
const GRAPH_POINTS: ReadonlyArray<readonly [number, number]> = [
  [30, 150],
  [56, 128],
  [72, 168],
  [42, 198],
  [78, 214],
  [24, 224],
];
const GRAPH_EDGES: ReadonlyArray<readonly [number, number]> = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [3, 5],
  [0, 3],
  [1, 3],
];
const PICK = [1, 3, 0, 2] as const;
const BAR_RATIOS = [0.5, 0.9, 0.6, 0.8, 0.4] as const;
const CYCLE_SEC = 6.4;

export function HeroSelectorSvg() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pa = svg.querySelector<SVGPathElement>("#pa");
    const pk = svg.querySelector<SVGCircleElement>("#pk");
    const hub = svg.querySelector<SVGCircleElement>("#hubc");
    const ck = svg.querySelector<SVGTextElement>("#ck");
    const tag = svg.querySelector<SVGTextElement>("#tag");
    const ig = svg.querySelector<SVGGElement>("#ig");
    const oo = svg.querySelector<SVGEllipseElement>("#oo");
    const bars = [...svg.querySelectorAll<SVGRectElement>(".fb")];
    const solvers = [...svg.querySelectorAll<SVGCircleElement>(".sn")];
    const pb = [...svg.querySelectorAll<SVGPathElement>(".pb")];

    const draw = (elapsed: number) => {
      const c = Math.floor(elapsed / CYCLE_SEC);
      const t = elapsed % CYCLE_SEC;
      const ood = c % 2 === 1;
      const sel = PICK[c % PICK.length] ?? 0;
      const col = ood ? "#a78bfa" : "#3b82ff";

      ig?.setAttribute("stroke", col);
      ig?.setAttribute("fill", col);
      oo?.setAttribute("opacity", ood ? "1" : "0");
      oo?.setAttribute("stroke", col);

      if (tag) {
        tag.textContent = ood ? "família nova (OOD)" : "família vista";
        tag.setAttribute("fill", col);
      }

      const f = Math.min(1, Math.max(0, (t - 0.6) / 0.9));
      bars.forEach((b, i) => {
        const ratio = BAR_RATIOS[(i + c) % BAR_RATIOS.length] ?? 0.5;
        const v = (8 + 54 * ratio) * f;
        b.setAttribute("height", String(v));
        b.setAttribute("y", String(210 - v));
      });

      let x = -99;
      let y = 0;
      let o = 0;
      if (t < 2.1 && pa) {
        const len = pa.getTotalLength();
        const pt = pa.getPointAtLength(Math.min(1, t / 2) * len);
        x = pt.x;
        y = pt.y;
        o = Math.min(1, t / 0.15);
      } else if (t < 3.3) {
        const path = pb[sel];
        if (path) {
          const pt = path.getPointAtLength(Math.min(1, (t - 2.1) / 1.1) * path.getTotalLength());
          x = pt.x;
          y = pt.y;
          o = 1;
        }
      }

      pk?.setAttribute("cx", String(x));
      pk?.setAttribute("cy", String(y));
      pk?.setAttribute("opacity", String(o));
      hub?.setAttribute("stroke-width", t > 1.9 && t < 2.6 ? "3.5" : "1.5");

      solvers.forEach((node, i) => {
        const on = i === sel && t > 3.2;
        node.setAttribute("fill", on ? "#35e0ff" : "#0a1020");
        node.setAttribute("stroke", on ? "#35e0ff" : "#3b82ff");
      });

      pb.forEach((w, i) => {
        w.setAttribute("stroke", i === sel && t > 2.1 ? "#35e0ff" : "#26365a");
      });

      if (ck) {
        const sy = SOLVER_YS[sel] ?? 60;
        ck.setAttribute("y", String(sy - 16));
        ck.setAttribute("opacity", t > 3.6 && t < 5.8 ? "1" : "0");
      }
    };

    let raf = 0;
    let elapsed = 0;
    let last = 0;
    let visible = true;

    const loop = (now: number) => {
      if (document.hidden || !visible) {
        raf = 0;
        last = 0;
        return;
      }
      if (!last) last = now;
      elapsed += Math.min(0.05, (now - last) / 1000);
      last = now;
      draw(elapsed);
      raf = requestAnimationFrame(loop);
    };

    const kick = () => {
      if (!raf && !still && visible && !document.hidden) {
        raf = requestAnimationFrame(loop);
      }
    };

    const io = new IntersectionObserver((entries) => {
      const first = entries[0];
      if (first) {
        visible = first.isIntersecting;
        kick();
      }
    });
    io.observe(svg);
    document.addEventListener("visibilitychange", kick);

    if (still) draw(4);
    else kick();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", kick);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      id="sel"
      viewBox="0 0 460 360"
      role="img"
      aria-label="Ilustração conceitual: uma instância passa pela extração de features e por um seletor, que escolhe um solver entre vários; o resultado é verificado"
    >
      <path id="pa" d="M92 180H216" stroke="#26365a" strokeWidth="1.5" strokeDasharray="3 5" fill="none" />
      {SOLVER_YS.map((y) => (
        <path
          key={y}
          className="pb"
          d={`M284 180C335 180 335 ${y} 385 ${y}`}
          stroke="#26365a"
          strokeWidth="1.5"
          fill="none"
        />
      ))}
      <g id="ig" strokeWidth="1.2">
        {GRAPH_EDGES.map(([a, b], idx) => {
          const pa = GRAPH_POINTS[a];
          const pb = GRAPH_POINTS[b];
          if (!pa || !pb) return null;
          return <line key={idx} x1={pa[0]} y1={pa[1]} x2={pb[0]} y2={pb[1]} />;
        })}
        {GRAPH_POINTS.map(([x, y], idx) => (
          <circle key={idx} cx={x} cy={y} r="4.5" />
        ))}
        <ellipse id="oo" cx="50" cy="176" rx="46" ry="60" fill="none" strokeDasharray="3 4" />
      </g>
      <text x="50" y="250" textAnchor="middle" fill="#8397b8" fontSize="10">instância</text>
      <text id="tag" x="50" y="265" textAnchor="middle" fontSize="9" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} className="fb" x={130 + i * 14} y="210" width="8" height="0" rx="2" fill="#35e0ff" opacity=".85" />
      ))}
      <text x="164" y="232" textAnchor="middle" fill="#8397b8" fontSize="10">features φ(x)</text>
      <g>
        <circle id="hubc" cx="250" cy="180" r="34" fill="#0a1020" stroke="#35e0ff" strokeWidth="1.5" />
        <circle cx="250" cy="180" r="48" fill="none" stroke="#35e0ff" strokeOpacity=".25" strokeDasharray="3 6">
          <animateTransform attributeName="transform" type="rotate" from="0 250 180" to="360 250 180" dur="30s" repeatCount="indefinite" />
        </circle>
        <text x="250" y="178" textAnchor="middle" fill="#dbe6f7" fontSize="11">seletor</text>
        <text x="250" y="193" textAnchor="middle" fill="#8397b8" fontSize="10">π(φ(x))</text>
      </g>
      <text x="395" y="28" textAnchor="middle" fill="#8397b8" fontSize="10">solvers</text>
      {SOLVER_YS.map((y, i) => (
        <g key={y}>
          <circle className="sn" cx="395" cy={y} r="10" fill="#0a1020" stroke="#3b82ff" strokeWidth="1.5" />
          <text x="412" y={y + 4} textAnchor="start" fill="#8397b8" fontSize="10">{`s${i + 1}`}</text>
        </g>
      ))}
      <text id="ck" x="395" y="0" textAnchor="middle" fill="#4ade9c" fontSize="11" opacity="0">✓ verificado</text>
      <text x="230" y="350" textAnchor="middle" fill="#5d6f94" fontSize="9">ilustração conceitual · não representa uma execução real</text>
      <circle id="pk" r="4.5" fill="#fff" opacity="0" style={{ filter: "drop-shadow(0 0 6px #35e0ff)" }} />
    </svg>
  );
}
