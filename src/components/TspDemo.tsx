import { useEffect, useRef, useState } from "react";
import { TSP_ALGORITHMS, TSP_FAMILIES } from "../data/labData";
import type { TspAlgorithm, TspFamily, TspSpeed } from "../types/lab";

const ALGO_NAME: Record<TspAlgorithm, string> = {
  nn: "nearest_neighbor",
  "2opt": "two_opt",
  sa: "simulated_annealing",
};

const FAMILY_COLOR: Record<TspFamily, string> = {
  uniform: "#3b82ff",
  clustered: "#a78bfa",
  ring: "#35e0ff",
};

const TICK_INTERVAL: Record<TspAlgorithm, number> = {
  nn: 3,
  "2opt": 9,
  sa: 1,
};

const SPEEDS: readonly TspSpeed[] = [1, 2, 4];

export function TspDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const [family, setFamily] = useState<TspFamily>("uniform");
  const [algorithm, setAlgorithm] = useState<TspAlgorithm>("nn");
  const [speed, setSpeed] = useState<TspSpeed>(1);
  const [runKey, setRunKey] = useState(0);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const c = cv.getContext("2d");
    if (!c) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const Wd = 720;
    const Ht = 380;
    const N = 42;
    cv.width = Wd * 2;
    cv.height = Ht * 2;
    c.setTransform(2, 0, 0, 2, 0, 0);

    let sd = 11;
    const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    const pts: Array<[number, number]> = [];
    const centers: ReadonlyArray<readonly [number, number]> = [
      [170, 120],
      [520, 110],
      [330, 290],
      [600, 290],
    ];

    for (let i = 0; i < N; i++) {
      if (family === "uniform") {
        pts.push([40 + rnd() * 640, 30 + rnd() * 320]);
      } else if (family === "clustered") {
        const k = centers[i % centers.length] ?? [170, 120];
        pts.push([
          k[0] + (rnd() + rnd() + rnd() - 1.5) * 90,
          k[1] + (rnd() + rnd() + rnd() - 1.5) * 70,
        ]);
      } else {
        const a = (i / N) * 6.283 + rnd() * 0.1;
        const r = 1 + (rnd() - 0.5) * 0.08;
        pts.push([360 + Math.cos(a) * r * 250, 190 + Math.sin(a) * r * 140]);
      }
    }

    const dist = (a: number, b: number) => {
      const pa = pts[a];
      const pb = pts[b];
      if (!pa || !pb) return 0;
      return Math.hypot(pa[0] - pb[0], pa[1] - pb[1]);
    };

    const tourLength = (t: readonly number[]) => {
      let sum = 0;
      for (let i = 0; i < t.length - 1; i++) {
        const u = t[i];
        const v = t[i + 1];
        if (u !== undefined && v !== undefined) sum += dist(u, v);
      }
      if (t.length === N) {
        const last = t[N - 1];
        const first = t[0];
        if (last !== undefined && first !== undefined) sum += dist(last, first);
      }
      return sum;
    };

    let tour: number[] = [];
    let unvisited = new Set<number>();
    let step = 0;
    let frameCount = 0;
    let hold = 0;
    let done = false;
    let temp = 60;
    let raf = 0;
    let visible = false;

    const rev = (a: number, b: number) => {
      let lo = a;
      let hi = b;
      while (lo < hi) {
        const va = tour[lo];
        const vb = tour[hi];
        if (va !== undefined && vb !== undefined) {
          tour[lo] = vb;
          tour[hi] = va;
        }
        lo++;
        hi--;
      }
    };

    const buildNearestNeighbor = () => {
      const t: number[] = [0];
      const u = new Set<number>(Array.from({ length: N - 1 }, (_, idx) => idx + 1));
      while (u.size > 0) {
        let best = -1;
        let min = 1e9;
        const curr = t[t.length - 1] ?? 0;
        for (const j of u) {
          const dVal = dist(curr, j);
          if (dVal < min) {
            min = dVal;
            best = j;
          }
        }
        t.push(best);
        u.delete(best);
      }
      return t;
    };

    const initRun = () => {
      step = 0;
      frameCount = 0;
      hold = 0;
      done = false;
      temp = 60;
      if (algorithm === "nn") {
        tour = [0];
        unvisited = new Set<number>(Array.from({ length: N - 1 }, (_, idx) => idx + 1));
      } else if (algorithm === "2opt") {
        tour = buildNearestNeighbor();
      } else {
        tour = Array.from({ length: N }, (_, idx) => idx);
        for (let i = N - 1; i > 0; i--) {
          const j = Math.floor(rnd() * (i + 1));
          const ti = tour[i];
          const tj = tour[j];
          if (ti !== undefined && tj !== undefined) {
            tour[i] = tj;
            tour[j] = ti;
          }
        }
      }
    };

    const tick = () => {
      if (algorithm === "nn") {
        if (unvisited.size === 0) {
          done = true;
          return;
        }
        let best = -1;
        let min = 1e9;
        const curr = tour[tour.length - 1] ?? 0;
        for (const j of unvisited) {
          const dVal = dist(curr, j);
          if (dVal < min) {
            min = dVal;
            best = j;
          }
        }
        tour.push(best);
        unvisited.delete(best);
        step++;
      } else if (algorithm === "2opt") {
        let improved = false;
        for (let i = 0; i < N - 1 && !improved; i++) {
          for (let j = i + 2; j < N; j++) {
            if (i === 0 && j === N - 1) continue;
            const a = tour[i] ?? 0;
            const b = tour[i + 1] ?? 0;
            const e = tour[j] ?? 0;
            const g = tour[(j + 1) % N] ?? 0;
            if (dist(a, e) + dist(b, g) < dist(a, b) + dist(e, g) - 1e-9) {
              rev(i + 1, j);
              improved = true;
              step++;
              break;
            }
          }
        }
        if (!improved) done = true;
      } else {
        for (let k = 0; k < 70; k++) {
          const i = Math.floor(rnd() * (N - 2));
          const j = i + 2 + Math.floor(rnd() * (N - i - 2));
          const a = tour[i] ?? 0;
          const b = tour[i + 1] ?? 0;
          const e = tour[j] ?? 0;
          const g = tour[(j + 1) % N] ?? 0;
          const delta = dist(a, e) + dist(b, g) - dist(a, b) - dist(e, g);
          if (delta < 0 || rnd() < Math.exp(-delta / temp)) {
            rev(i + 1, j);
          }
        }
        temp *= 0.992;
        if (++step > 430) done = true;
      }
    };

    const draw = () => {
      c.clearRect(0, 0, Wd, Ht);
      c.lineJoin = "round";
      c.strokeStyle = "rgba(53,224,255,.85)";
      c.lineWidth = 1.6;
      c.shadowColor = "#35e0ff";
      c.shadowBlur = 8;
      c.beginPath();
      tour.forEach((v, idx) => {
        const pt = pts[v];
        if (!pt) return;
        if (idx === 0) c.moveTo(pt[0], pt[1]);
        else c.lineTo(pt[0], pt[1]);
      });
      if (tour.length === N) c.closePath();
      c.stroke();
      c.shadowBlur = 0;

      const lastTourNode = tour[tour.length - 1];
      pts.forEach((q, idx) => {
        c.fillStyle = idx === lastTourNode && algorithm === "nn" && !done ? "#fff" : FAMILY_COLOR[family];
        c.beginPath();
        c.arc(q[0], q[1], 3.4, 0, Math.PI * 2);
        c.fill();
      });

      const info = `${ALGO_NAME[algorithm]} · comprimento ${Math.round(tourLength(tour))} u.a.${
        algorithm === "sa" ? ` · T=${temp.toFixed(1)}` : ""
      }${done ? " · concluído" : ""}`;
      if (statusRef.current && statusRef.current.textContent !== info) {
        statusRef.current.textContent = info;
      }
    };

    const loop = () => {
      if (!visible || document.hidden) {
        raf = 0;
        return;
      }
      for (let s = 0; s < speed; s++) {
        if (!done) {
          if (++frameCount % TICK_INTERVAL[algorithm] === 0) tick();
        } else if (++hold > 170) {
          initRun();
        }
      }
      draw();
      raf = requestAnimationFrame(loop);
    };

    const kick = () => {
      if (!raf && visible && !document.hidden && !still) {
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
    io.observe(cv);
    document.addEventListener("visibilitychange", kick);

    initRun();
    if (still) {
      let guard = 0;
      while (!done && guard++ < 5000) tick();
    }
    draw();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", kick);
    };
  }, [family, algorithm, speed, runKey]);

  return (
    <div className="panel" style={{ marginTop: 28 }}>
      <div className="tsphead">
        <h3>TSP · demonstração didática</h3>
        <span className="badge">ilustrativo · não são execuções do laboratório</span>
      </div>
      <p className="mut" style={{ margin: "8px 0 0" }}>
        Escolha uma estrutura de instância, o algoritmo e a velocidade. Os pontos são gerados no navegador e o algoritmo roda ao vivo.
      </p>
      <div className="pills" role="group" aria-label="Estrutura da instância">
        {TSP_FAMILIES.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={family === item.id}
            onClick={() => setFamily(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="pills" role="group" aria-label="Algoritmo">
        {TSP_ALGORITHMS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={algorithm === item.id}
            onClick={() => setAlgorithm(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="pills" role="group" aria-label="Controles de execução">
        {SPEEDS.map((sp) => (
          <button
            key={sp}
            type="button"
            aria-pressed={speed === sp}
            onClick={() => setSpeed(sp)}
          >
            {`${sp}x`}
          </button>
        ))}
        <button type="button" aria-pressed={false} onClick={() => setRunKey((k) => k + 1)}>
          Reiniciar
        </button>
      </div>
      <canvas
        ref={canvasRef}
        id="tsp"
        role="img"
        aria-label="Rota de um algoritmo de TSP sendo construída sobre pontos gerados no navegador"
      />
      <div ref={statusRef} className="mono" id="tspinfo" style={{ fontSize: 13, color: "var(--mut)", minHeight: 22, marginTop: 8 }} />
      <p className="mut" style={{ fontSize: 13.5, margin: "8px 0 0" }}>
        Estruturas distintas (uniforme, clusters, anel) mudam a dificuldade da instância e podem favorecer estratégias diferentes, o que motiva a seleção por instância. São 3 algoritmos demonstrativos entre os 6 solvers do benchmark (os outros são three_opt, tabu_search e genetic_algorithm), com mecanismos distintos: construção gulosa, busca local e busca estocástica. Não é uma comparação completa dos solvers do laboratório, não reproduz as 240 instâncias nem seus resultados, e o comprimento é em unidades arbitrárias.
      </p>
    </div>
  );
}
