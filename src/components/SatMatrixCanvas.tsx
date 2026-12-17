import { useEffect, useRef } from "react";
import { SAT_FAMILIES } from "../data/labData";

export function SatMatrixCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const c = cv.getContext("2d");
    if (!c) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const Wd = 720;
    const Ht = 430;
    cv.width = Wd * 2;
    cv.height = Ht * 2;
    c.setTransform(2, 0, 0, 2, 0, 0);

    const X0 = 96;
    const CW = 8;
    const Y0 = 44;
    const HM = 350;
    const K = (HM - 19) / 1614;
    const T = 5.6;
    const FX = 410;
    const FY = 72;
    const hx = 496;
    const hy = 235;
    const MX = X0 + 31 * CW;

    let yy = Y0;
    const blocks = SAT_FAMILIES.map((fam) => {
      const row = { ...fam, y: yy, h: fam.count * K };
      yy += row.h + 1;
      return row;
    });

    const ease = (x: number) => 1 - Math.pow(1 - x, 3);
    const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
    const yTarget = (n: number) => {
      const b = blocks[(n * 7) % 18];
      return b ? b.y + b.h / 2 : Y0 + 10;
    };

    const draw = (elapsed: number) => {
      const n = Math.floor(elapsed / T);
      const t = elapsed % T;
      const b = blocks[(n * 7) % 18] ?? blocks[0];
      if (!b) return;
      const col = (n * 11 + 5) % 31;
      const y1 = yTarget(n);
      const y0 = n > 0 ? yTarget(n - 1) : Y0 + 10;
      const yr = t < 1 ? y0 + (y1 - y0) * ease(t) : y1;
      const nf = Math.floor(115 * clamp((t - 1) / 1.4));
      const pk = clamp((t - 2.4) / 0.7);
      const ln = clamp((t - 3.1) / 0.6);

      c.clearRect(0, 0, Wd, Ht);
      c.font = "10px 'JetBrains Mono', monospace";

      blocks.forEach((r, i) => {
        c.fillStyle = !r.eligible
          ? "rgba(131,151,184,.22)"
          : `hsla(${200 + i * 4},75%,60%,${r === b && t > 0.8 ? 0.6 : 0.34})`;
        c.fillRect(X0, r.y, 31 * CW, r.h);
      });

      c.strokeStyle = "rgba(5,8,15,.55)";
      c.lineWidth = 1;
      c.beginPath();
      for (let i = 0; i <= 31; i++) {
        c.moveTo(X0 + i * CW, Y0);
        c.lineTo(X0 + i * CW, Y0 + HM);
      }
      c.stroke();

      for (let i = 0; i < 31; i++) {
        c.fillStyle = i === col && t > 3.1 ? "#35e0ff" : "#26365a";
        c.fillRect(X0 + i * CW + 1, Y0 - 12, CW - 2, 6);
      }

      c.fillStyle = "#8397b8";
      c.textAlign = "center";
      c.fillText("31 solvers", X0 + 124, Y0 - 20);
      c.fillText("ASlib · dados históricos (pré-computados)", X0 + 124, Y0 + HM + 18);

      c.save();
      c.translate(18, Y0 + HM / 2);
      c.rotate(-Math.PI / 2);
      c.fillText("1.614 instâncias", 0, 0);
      c.restore();

      c.fillStyle = "rgba(255,255,255,.9)";
      c.fillRect(X0 - 6, yr - 0.75, 31 * CW + 12, 1.5);

      c.fillStyle = "#35e0ff";
      c.textAlign = "left";
      c.fillText("115 features · φ(x)", FX, FY - 10);
      for (let i = 0; i < 115; i++) {
        c.fillStyle = i < nf ? "#35e0ff" : "#16233f";
        c.fillRect(FX + (i % 23) * 7.5, FY + Math.floor(i / 23) * 7.5, 6, 6);
      }

      c.lineWidth = 1.4;
      if (t >= 1) {
        c.strokeStyle = `rgba(53,224,255,${0.2 + 0.5 * clamp(t - 1)})`;
        c.beginPath();
        c.moveTo(MX + 6, yr);
        c.bezierCurveTo(380, yr, 380, FY + 15, FX - 2, FY + 15);
        c.stroke();
      }

      c.strokeStyle = "rgba(53,224,255,.3)";
      c.setLineDash([3, 5]);
      c.beginPath();
      c.moveTo(hx, FY + 42);
      c.lineTo(hx, hy - 30);
      c.stroke();
      c.setLineDash([]);

      if (t > 2.4 && t < 3.1) {
        c.fillStyle = "#fff";
        c.beginPath();
        c.arc(hx, FY + 42 + (hy - 30 - FY - 42) * pk, 4, 0, Math.PI * 2);
        c.fill();
      }

      c.fillStyle = "#0a1020";
      c.strokeStyle = "#35e0ff";
      c.lineWidth = t > 2.7 && t < 3.3 ? 3.5 : 1.5;
      c.beginPath();
      c.arc(hx, hy, 30, 0, Math.PI * 2);
      c.fill();
      c.stroke();

      c.textAlign = "center";
      c.fillStyle = "#dbe6f7";
      c.fillText("seletor", hx, hy + 3);
      c.fillStyle = "#35e0ff";
      c.fillText("TAI Lab · seletor", hx, hy + 50);

      if (ln > 0) {
        c.strokeStyle = `rgba(53,224,255,${0.8 * ln})`;
        c.lineWidth = 1.6;
        c.beginPath();
        c.moveTo(hx - 30, hy);
        c.bezierCurveTo(420, hy, 400, yr, MX + 2, yr);
        c.stroke();
      }

      if (t > 3.4) {
        c.shadowColor = "#35e0ff";
        c.shadowBlur = 10;
        c.fillStyle = "#35e0ff";
        c.fillRect(X0 + col * CW + 0.5, yr - 2.5, CW - 1, 5);
        c.shadowBlur = 0;
      }

      c.fillStyle = "#5d6f94";
      c.font = "9px 'JetBrains Mono', monospace";
      c.fillText("estrutura do benchmark · sem tempos reais · nenhum solver é executado", Wd / 2, Ht - 6);

      const nextInfo =
        t < 1
          ? "selecionando uma instância"
          : t < 2.4
            ? `família ${b.name} (${b.count} instâncias) · extração de features`
            : t < 3.1
              ? "o seletor decide"
              : `escolha ilustrativa: solver ${col + 1} de 31 (sem valor real)`;
      if (infoRef.current && infoRef.current.textContent !== nextInfo) {
        infoRef.current.textContent = nextInfo;
      }
    };

    let raf = 0;
    let elapsed = 0;
    let last = 0;
    let visible = false;

    const loop = (now: number) => {
      if (!visible || document.hidden) {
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

    if (still) draw(4.5);
    else draw(0.5);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", kick);
    };
  }, []);

  return (
    <div className="panel" style={{ marginTop: 28 }}>
      <div className="tsphead">
        <h3>SAT12-ALL · estrutura do benchmark</h3>
        <span className="badge">dados históricos do ASlib · nenhum solver é executado aqui</span>
      </div>
      <p className="mut" style={{ margin: "8px 0 0" }}>
        A matriz tem 1.614 instâncias × 31 solvers = 50.034 medições históricas pré-computadas do ASlib. O TAI Lab não reexecuta os solvers SAT: treina e avalia seletores sobre essa matriz e mede ao vivo o tempo de decisão. Cada faixa colorida é uma das 18 famílias elegíveis (1.469 instâncias, avaliação LOGO); a faixa cinza reúne as 145 instâncias não elegíveis.
      </p>
      <canvas
        ref={canvasRef}
        id="sat"
        role="img"
        aria-label="Estrutura do benchmark SAT12-ALL: matriz de 1.614 instâncias por 31 solvers, com uma instância sendo percorrida, 115 features extraídas e um seletor escolhendo um solver"
      />
      <div ref={infoRef} className="mono" id="satinfo" style={{ fontSize: 13, color: "var(--mut)", minHeight: 22, marginTop: 8 }}>
        selecionando uma instância
      </div>
      <p className="mut" style={{ fontSize: 13.5, margin: "8px 0 0" }}>
        Por design, a matriz não exibe tempos: a figura mostra a estrutura dos dados, e a célula destacada ilustra, sem valor real, a escolha de um solver para uma instância. Nada desta ilustração entra nas métricas da seção de evidências.
      </p>
    </div>
  );
}
