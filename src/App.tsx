import { useEffect, useState } from "react";
import { ArchitectureSection } from "./components/ArchitectureSection";
import { EvidenceSection } from "./components/EvidenceSection";
import { HeroSelectorSvg } from "./components/HeroSelectorSvg";
import { Navbar } from "./components/Navbar";
import { SatMatrixCanvas } from "./components/SatMatrixCanvas";
import { ScrollProgressBar } from "./components/ScrollProgressBar";
import { SpaceBackgroundVideo } from "./components/SpaceBackgroundVideo";
import { TspDemo } from "./components/TspDemo";
import { DOC_ITEMS, ROADMAP_STAGES } from "./data/labData";

export function App() {
  const [toastVisible, setToastVisible] = useState(false);

  useEffect(() => {
    if (!toastVisible) return;
    const timer = window.setTimeout(() => setToastVisible(false), 6500);
    return () => window.clearTimeout(timer);
  }, [toastVisible]);

  return (
    <>
      <ScrollProgressBar />
      <SpaceBackgroundVideo />
      <Navbar />

      <header className="hero">
        <div className="wrap grid">
          <div>
            <span className="eyebrow">Independent research lab · in development</span>
            <h1>TAI Lab</h1>
            <p className="sub mono">Trustworthy Algorithmic Intelligence Lab</p>
            <p className="lead">Investigating intelligent algorithm selection under distribution shift.</p>
            <p className="mut" style={{ maxWidth: 600 }}>
              Pesquisa experimental em seleção automática de algoritmos, inteligência artificial confiável e métodos de decisão computacional, investigando a complementaridade entre aprendizado de máquina, modelos de linguagem e métodos clássicos.
            </p>
            <div className="btns">
              <a className="btn p" href="#research">Research Overview</a>
              <a className="btn" href="#evidence">Explore Experiments</a>
              <a className="btn" href="#docs">Documentação</a>
            </div>
            <span className="badge">Laboratório independente de pesquisa em desenvolvimento</span>
          </div>
          <HeroSelectorSvg />
        </div>
      </header>

      <main>
        <section id="research">
          <div className="wrap">
            <span className="eyebrow">Scientific research</span>
            <h2>A pergunta central</h2>
            <p className="quote">
              Em que condições as representações e decisões produzidas por Large Language Models oferecem informação complementar aos seletores clássicos na seleção de algoritmos para problemas combinatórios, sob mudança de distribuição e restrições de orçamento computacional, considerando a qualidade da solução e o custo total da decisão?
            </p>
            <div className="axes">
              <div>
                <div className="k">A</div>
                <h3>Generalization under Distribution Shift</h3>
                <p className="mut">
                  Como o desempenho do seletor se degrada quando a instância pertence a uma família nunca vista no treino. Avaliado com Leave-One-Group-Out por família semântica.
                </p>
              </div>
              <div>
                <div className="k">B</div>
                <h3>Complementarity: Classical × LLMs</h3>
                <p className="mut">
                  Se LLMs trazem informação que os seletores clássicos não capturam, isoladamente ou em estratégias híbridas.
                </p>
              </div>
              <div>
                <div className="k">C</div>
                <h3>Operational Viability &amp; Decision Cost</h3>
                <p className="mut">
                  Seleção só vale se o tempo de features, de decisão e de resolução, somados, vencem a alternativa mais simples (PAR10 total).
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="domains">
          <div className="wrap">
            <span className="eyebrow">Experimental domains</span>
            <h2>Dois domínios, mantidos separados</h2>
            <div className="two">
              <div className="panel">
                <h3>TSP — Traveling Salesperson Problem</h3>
                <p className="mut">Otimização combinatória clássica, usada como domínio de fundação da plataforma.</p>
                <div className="stats" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
                  <div><b>240</b><span>instâncias (v2b)</span></div>
                  <div><b>4</b><span>famílias</span></div>
                  <div><b>6</b><span>solvers</span></div>
                </div>
                <ul>
                  <li>Avaliação LOFO (leave-one-family-out) por família de instâncias</li>
                  <li>Baselines RF/GBDT, SBS e seletores baseados em LLM</li>
                  <li>Limitação: apenas um piloto pequeno com Gemini (n=4); a comparação completa com LLMs reais não foi feita</li>
                </ul>
              </div>
              <div className="panel">
                <h3>SAT12-ALL — ASlib benchmark</h3>
                <p className="mut">Seleção de algoritmos para SAT, com dados oficiais do ASlib congelados com manifesto SHA-256.</p>
                <div className="stats">
                  <div><b>1.614</b><span>instâncias</span></div>
                  <div><b>50.034</b><span>execuções</span></div>
                  <div><b>31</b><span>solvers</span></div>
                  <div><b>115</b><span>features</span></div>
                </div>
                <ul>
                  <li>18 famílias semânticas elegíveis (1.469 instâncias) na avaliação principal</li>
                  <li>Baselines clássicos, generalização OOD e custo total da decisão (PAR10)</li>
                  <li>Cutoff de 1.200 s; PAR10 = 12.000 s em censura</li>
                </ul>
              </div>
            </div>

            <TspDemo />
            <SatMatrixCanvas />

            <p className="mut" style={{ marginTop: 20 }}>
              Os resultados de um domínio nunca são apresentados como resultados do outro. A seção de evidências abaixo refere-se exclusivamente ao SAT12-ALL.
            </p>
          </div>
        </section>

        <ArchitectureSection />
        <EvidenceSection />

        <section id="roadmap">
          <div className="wrap">
            <span className="eyebrow">Research roadmap</span>
            <h2>Três etapas</h2>
            <div className="tl">
              {ROADMAP_STAGES.map((stage) => {
                const cls = stage.status === "done" ? "done" : stage.status === "future" ? "fut" : undefined;
                const tagColor =
                  stage.status === "done"
                    ? "var(--grn)"
                    : stage.status === "planned"
                      ? "var(--cy)"
                      : "var(--mut)";
                return (
                  <div key={stage.title} className={cls}>
                    <span className="tag" style={{ color: tagColor }}>{stage.tag}</span>
                    <h3 style={{ marginTop: 10 }}>{stage.title}</h3>
                    <p className="mut">
                      {stage.summary}
                      {stage.emphasis ? (
                        <>
                          {" "}
                          <b>{stage.emphasis}</b>
                        </>
                      ) : null}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="quantum" className="q">
          <div className="wrap">
            <span className="eyebrow" style={{ color: "#a78bfa" }}>Research direction · future research</span>
            <h2>Perspectiva quântica</h2>
            <p className="quote" style={{ borderColor: "#a78bfa" }}>
              Can intelligent algorithm selection identify when classical, quantum, or hybrid approaches are most suitable for combinatorial optimization problems?
            </p>
            <div className="cats" style={{ marginTop: 28 }}>
              <div style={{ borderColor: "#a78bfa" }}>Formulações QUBO / Ising</div>
              <div style={{ borderColor: "#a78bfa" }}>Simulação quântica</div>
              <div style={{ borderColor: "#a78bfa" }}>Comparação com métodos clássicos</div>
              <div style={{ borderColor: "#a78bfa" }}>Algoritmos híbridos clássico-quânticos</div>
              <div style={{ borderColor: "#a78bfa" }}>Restrições de hardware</div>
              <div style={{ borderColor: "#a78bfa" }}>Avaliação de custo total</div>
            </div>
            <div className="note" style={{ marginTop: 22 }}>
              Esta é uma hipótese de pesquisa. Nenhum experimento quântico foi executado, não há acesso a hardware quântico e não se declara vantagem quântica. Há interesse em investigar colaboração e uso de infraestrutura quântica associada ao ITA, sem qualquer acesso confirmado.
            </div>
          </div>
        </section>

        <section id="docs">
          <div className="wrap">
            <span className="eyebrow">Documentation &amp; open research</span>
            <h2>Documentação técnica</h2>
            <p className="mut">
              O repositório do projeto é privado. Os documentos abaixo existem no repositório e podem ser disponibilizados mediante solicitação.
            </p>
            <div className="links" id="links">
              {DOC_ITEMS.map((doc) => (
                <div key={doc.path}>
                  <b>{doc.title}</b>
                  <small>{doc.summary}</small>
                  <code>{doc.path}</code>
                </div>
              ))}
            </div>
            <h3 style={{ marginTop: 44 }}>Referências</h3>
            <ol className="mut" style={{ paddingLeft: 20, fontSize: 14.5 }}>
              <li>
                Bischl, B. et al. <i>ASlib: A Benchmark Library for Algorithm Selection.</i> Artificial Intelligence, 237, 41–58, 2016.{" "}
                <a href="https://arxiv.org/abs/1506.02465" target="_blank" rel="noopener noreferrer">arXiv:1506.02465 ↗</a>
              </li>
              <li>
                Kerschke, P., Hoos, H. H., Neumann, F., Trautmann, H. <i>Automated Algorithm Selection: Survey and Perspectives.</i> Evolutionary Computation, 27(1), 3–45, 2019.{" "}
                <a href="https://arxiv.org/abs/1811.11597" target="_blank" rel="noopener noreferrer">arXiv:1811.11597 ↗</a>
              </li>
              <li>
                Rice, J. R. <i>The Algorithm Selection Problem.</i> Advances in Computers, 15, 65–118, 1976.
              </li>
              <li>
                ASlib: <a href="https://github.com/coseal/aslib_data" target="_blank" rel="noopener noreferrer">github.com/coseal/aslib_data ↗</a>
              </li>
            </ol>
          </div>
        </section>

        <section id="collab">
          <div className="wrap">
            <span className="eyebrow">Academic collaboration</span>
            <h2>Research is stronger through collaboration.</h2>
            <p className="lead" style={{ fontSize: 20 }}>
              The TAI Lab seeks academic collaboration to investigate trustworthy algorithm selection, machine learning, combinatorial optimization, and emerging classical-quantum computing approaches.
            </p>
            <p className="mut">
              O TAI Lab busca colaboração acadêmica para aprofundar investigações em seleção inteligente de algoritmos, aprendizado de máquina, otimização combinatória e abordagens emergentes de computação clássica e quântica.
            </p>
            <p>
              <span className="badge">Iniciativa independente. Não é um laboratório oficialmente vinculado ao ITA.</span>
            </p>
            <p className="mut">Contato, protocolos e materiais técnicos podem ser disponibilizados mediante solicitação.</p>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div>
            TAI Lab · Trustworthy Algorithmic Intelligence Lab · Celso Naemen, 2026
            <button
              id="cmf"
              type="button"
              aria-label="Uma estrela escondida"
              onClick={() => setToastVisible(true)}
            >
              ✦
            </button>
          </div>
          <p style={{ marginTop: 8, fontSize: 12.5 }}>
            Privacidade (LGPD): página estática informativa. Não utiliza cookies, não coleta dados pessoais e não executa rastreamento no navegador; apenas os logs padrão de acesso HTTP da hospedagem (Vercel) são processados para entrega da página.
          </p>
        </div>
      </footer>
      <div id="toast" role="status" className={toastVisible ? "on" : undefined}>
        {toastVisible
          ? "Marechal-do-Ar Casimiro Montenegro Filho (1904–2000), idealizador do ITA. Quem sonhou um instituto no cerro de São José dos Campos ensinou que o céu é só o começo. ✦"
          : ""}
      </div>
    </>
  );
}
