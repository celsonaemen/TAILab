import { useEffect, useRef, useState } from "react";
import { filterEvidenceResults, formatPtBr } from "../data/evidenceUtils";
import { E01_RESULTS } from "../data/labData";
import type { EvidenceFilter, EvidenceMetric } from "../types/lab";
import mathVideo from "./vecteezy_close-up-of-a-pen-writing-mathematical-equations-on-paper-a_71222765.mp4";

const MAX_PAR10 = 5787.24;

const FILTER_OPTIONS: ReadonlyArray<{ readonly id: EvidenceFilter; readonly label: string }> = [
  { id: "all", label: "Todos" },
  { id: "ml_vs_sbs", label: "ML vs SBS" },
  { id: "epm", label: "EPMs" },
  { id: "classifier", label: "Classificadores" },
];

const METRIC_OPTIONS: ReadonlyArray<{ readonly id: EvidenceMetric; readonly label: string }> = [
  { id: "both", label: "PAR10 + Closed Gap" },
  { id: "par10", label: "PAR10" },
  { id: "closedGap", label: "Closed Gap" },
];

export function EvidenceSection() {
  const [filter, setFilter] = useState<EvidenceFilter>("all");
  const [metric, setMetric] = useState<EvidenceMetric>("both");
  const mathVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = mathVideoRef.current;
    if (!el) return;
    el.defaultMuted = true;
    el.muted = true;
    void el.play().catch(() => {});
  }, []);

  const visibleResults = filterEvidenceResults(E01_RESULTS, filter);
  const showPar10 = metric === "both" || metric === "par10";
  const showClosedGap = metric === "both" || metric === "closedGap";

  return (
    <section id="evidence">
      <div className="wrap">
        <span className="eyebrow">Experimental evidence · SAT12-ALL</span>
        <h2>O que foi observado</h2>
        <p>
          Resultados dos baselines clássicos na execução de referência atualizada.{" "}
          <b>Nenhum resultado de LLM é apresentado:</b> a Etapa 5 não foi iniciada.
        </p>

        <div className="toolbar" aria-label="Controles da visualização de evidências">
          <div className="pills" style={{ margin: 0 }} role="group" aria-label="Filtrar seletores">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={filter === opt.id}
                onClick={() => setFilter(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <div className="pills" style={{ margin: 0 }} role="group" aria-label="Métrica exibida">
            {METRIC_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={metric === opt.id}
                onClick={() => setMetric(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {showPar10 ? (
          <>
            <h3 style={{ marginTop: 28 }}>E01 · 18 famílias, Leave-One-Group-Out (experimento primário)</h3>
            <p className="mut">
              PAR10 total macro, em segundos. Menor é melhor. VBS é o oráculo retrospectivo; SBS é o melhor solver único do treino.
            </p>
            <div className="chart" id="c1" role="img" aria-label="Gráfico de barras do PAR10 por seletor no experimento E01">
              {visibleResults.map((item) => (
                <div className="row" key={item.id}>
                  <span>{item.chartLabel}</span>
                  <div className="bar">
                    <i style={{ width: `${(item.par10Seconds / MAX_PAR10) * 100}%`, background: item.color }} />
                  </div>
                  <em>{`${formatPtBr(item.par10Seconds, 2)} s`}</em>
                </div>
              ))}
            </div>
          </>
        ) : null}

        {showClosedGap ? (
          <>
            <h3 style={{ marginTop: 28 }}>Closed Gap macro · E01</h3>
            <p className="mut">
              0% = SBS, +100% = VBS. Barras à esquerda do eixo indicam desempenho <b>pior que o SBS</b>.
            </p>
            <div className="chart">
              <div className="gap" id="c2" role="img" aria-label="Closed Gap por experimento e seletor">
                {visibleResults.map((item) => {
                  const style =
                    item.closedGapPct < 0
                      ? { right: "50%", width: `${Math.abs(item.closedGapPct) / 2}%`, background: item.color }
                      : { left: "50%", width: `${Math.abs(item.closedGapPct) / 2}%`, background: item.color };
                  return (
                    <div className="row" key={item.id} style={{ gridTemplateColumns: "130px 1fr 80px", margin: "5px 0" }}>
                      <span>{item.label}</span>
                      <div className="dv">
                        <i style={style} />
                      </div>
                      <em>{`${item.closedGapPct > 0 ? "+" : ""}${formatPtBr(item.closedGapPct, 2)}%`}</em>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        ) : null}

        <h3 style={{ marginTop: 40 }}>Por família</h3>
        <p className="mut">
          Na execução de referência atualizada, o RF-EPM tem PAR10 pior que o SBS em 14 das 18 famílias e melhor nas 4 restantes. A figura por família será publicada após a verificação dos valores brutos desta execução; os valores da execução anterior foram retirados para não misturar execuções.
        </p>

        <div className="math-stage">
          <video
            ref={mathVideoRef}
            className="math-stage-video"
            src={mathVideo}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
          />
          <div className="math-stage-scrim" aria-hidden="true" />
          <div className="math-stage-content">
            <h3>Fundamentos formais</h3>
            <p className="mut">
              Formulação padrão do problema de seleção de algoritmos por instância, conforme a Definição 1 do ASlib (Bischl et al., 2016) e o survey de Kerschke et al. (2019).
            </p>
        <div className="eq">
          <math display="block">
            <mrow>
              <msup><mi>s</mi><mo>*</mo></msup>
              <mo>=</mo>
              <munder><mo movablelimits="true">arg&#x2009;min</mo><mrow><mi>s</mi><mo>:</mo><mi>&#x2110;</mi><mo>&#x2192;</mo><mi>&#x1D49C;</mi></mrow></munder>
              <msub><mi>&#x1D53C;</mi><mrow><mi>i</mi><mo>&#x223C;</mo><mi>&#x1D49F;</mi></mrow></msub>
              <mo>[</mo><mi>m</mi><mo>(</mo><mi>i</mi><mo>,</mo><mi>s</mi><mo>(</mo><mi>i</mi><mo>)</mo><mo>)</mo><mo>]</mo>
            </mrow>
          </math>
          <div className="cap">
            &#x2110;: instâncias, &#x1D49C;: algoritmos (solvers), &#x1D49F;: distribuição das instâncias, m: métrica de desempenho (aqui, PAR10 total). Sob mudança de distribuição, a avaliação ocorre em &#x1D49F;&#x2032; &#x2260; &#x1D49F;.
          </div>
        </div>

        <div className="eq">
          <math display="block">
            <mrow>
              <msub><mi>a</mi><mtext>SBS</mtext></msub>
              <mo>=</mo>
              <munder><mo movablelimits="true">arg&#x2009;min</mo><mrow><mi>a</mi><mo>&#x2208;</mo><mi>&#x1D49C;</mi></mrow></munder>
              <munder><mo>&#x2211;</mo><mrow><mi>i</mi><mo>&#x2208;</mo><msub><mi>&#x2110;</mi><mtext>treino</mtext></msub></mrow></munder>
              <mi>m</mi><mo>(</mo><mi>i</mi><mo>,</mo><mi>a</mi><mo>)</mo>
              <mo>,</mo>
              <mspace width="2em" />
              <msub><mi>m</mi><mtext>VBS</mtext></msub><mo>(</mo><mi>i</mi><mo>)</mo>
              <mo>=</mo>
              <munder><mo movablelimits="true">min</mo><mrow><mi>a</mi><mo>&#x2208;</mo><mi>&#x1D49C;</mi></mrow></munder>
              <mi>m</mi><mo>(</mo><mi>i</mi><mo>,</mo><mi>a</mi><mo>)</mo>
            </mrow>
          </math>
          <div className="cap">
            SBS: melhor solver único no treino. VBS: oráculo por instância, limite inferior não implementável.
          </div>
        </div>

        <div className="eq">
          <math display="block">
            <mrow>
              <msub><mi>s</mi><mtext>EPM</mtext></msub><mo>(</mo><mi>i</mi><mo>)</mo>
              <mo>=</mo>
              <munder><mo movablelimits="true">arg&#x2009;min</mo><mrow><mi>a</mi><mo>&#x2208;</mo><mi>&#x1D49C;</mi></mrow></munder>
              <msub><mover><mi>m</mi><mo>&#x5E;</mo></mover><mi>a</mi></msub>
              <mo>(</mo><mi>&#x3D5;</mi><mo>(</mo><mi>i</mi><mo>)</mo><mo>)</mo>
            </mrow>
          </math>
          <div className="cap">
            Empirical Performance Model: um regressor m&#x0302;<sub>a</sub> por solver, sobre as 115 features &#x3D5;(i). RF-EPM e GBDT-EPM seguem esta forma.
          </div>
        </div>

        <h3 style={{ marginTop: 40 }}>Métricas</h3>
        <div className="eq">
          <math display="block">
            <mrow>
              <msub><mi>PAR10</mi><mtext>total</mtext></msub><mo>(</mo><mi>s</mi><mo>,</mo><mi>I</mi><mo>)</mo>
              <mo>=</mo>
              <mo>&#x7B;</mo>
              <mtable columnalign="left left">
                <mtr>
                  <mtd><msub><mi>t</mi><mtext>features</mtext></msub><mo>+</mo><msub><mi>t</mi><mtext>decision</mtext></msub><mo>+</mo><msub><mi>t</mi><mtext>solver</mtext></msub></mtd>
                  <mtd><mtext>se </mtext><mo>&#x2264;</mo><mtext> 1.200 s</mtext></mtd>
                </mtr>
                <mtr>
                  <mtd><mn>12.000</mn><mtext> s</mtext></mtd>
                  <mtd><mtext>caso contrário (censura, </mtext><mn>10</mn><mo>&#xD7;</mo><mtext> cutoff)</mtext></mtd>
                </mtr>
              </mtable>
            </mrow>
          </math>
          <div className="cap">
            Custo total da decisão: extração de features, inferência do seletor e execução do solver escolhido.
          </div>
        </div>

        <div className="eq">
          <math display="block">
            <mrow>
              <mi>CG</mi>
              <mo>=</mo>
              <mfrac>
                <mrow><msub><mi>PAR10</mi><mtext>SBS</mtext></msub><mo>&#x2212;</mo><msub><mi>PAR10</mi><mtext>seletor</mtext></msub></mrow>
                <mrow><msub><mi>PAR10</mi><mtext>SBS</mtext></msub><mo>&#x2212;</mo><msub><mi>PAR10</mi><mtext>VBS</mtext></msub></mrow>
              </mfrac>
              <mo>&#xD7;</mo><mn>100</mn><mo>%</mo>
            </mrow>
          </math>
          <div className="cap">
            Closed Gap: 0% equivale ao SBS e +100% ao VBS. Valores negativos indicam desempenho pior que o SBS. O PAR10 de cada seletor é a média macro entre os G grupos (famílias), e o Closed Gap é calculado sobre esses valores agregados.
          </div>
        </div>
          </div>
        </div>

        <div className="chart">
          <table>
            <thead>
              <tr>
                <th>Seletor</th>
                <th>O que faz</th>
                <th className="n">PAR10 (s)</th>
                <th className="n">Closed Gap</th>
              </tr>
            </thead>
            <tbody>
              {E01_RESULTS.map((row) => (
                <tr key={row.id}>
                  <td>{row.label}</td>
                  <td>{row.description}</td>
                  <td className="n">{formatPtBr(row.par10Seconds, 2)}</td>
                  <td className="n">{`${row.closedGapPct > 0 ? "+" : ""}${formatPtBr(row.closedGapPct, 2)}%`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p>
          <b>Achado observado (E01):</b> sob mudança de distribuição por família, nenhum seletor de ML supera o SBS. O Closed Gap fica entre −29,86% (RF-EPM) e −32,59% (GBDT-EPM), e o seletor aleatório chega a −86,42%. São baselines clássicos: não há resultados de LLM.
        </p>
        <div className="note">
          <b>Limitações.</b> Os folds de LOGO/CV não são estatisticamente independentes; p-valores (Wilcoxon, Holm) e Cliff’s δ são evidência complementar, não inferência definitiva. Estes números não dizem nada sobre LLMs: apenas estabelecem uma linha de base não trivial.
        </div>
      </div>
    </section>
  );
}
