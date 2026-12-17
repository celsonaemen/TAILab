import { useState } from "react";
import { PIPELINE_STEPS } from "../data/labData";

export function ArchitectureSection() {
  const [selectedId, setSelectedId] = useState<string>(PIPELINE_STEPS[0]?.id ?? "instances");
  const current = PIPELINE_STEPS.find((step) => step.id === selectedId) ?? PIPELINE_STEPS[0];

  return (
    <section id="architecture">
      <div className="wrap">
        <span className="eyebrow">Experimental architecture</span>
        <h2>Do problema à evidência</h2>
        <p className="mut">Clique em cada etapa do fluxo.</p>
        <div className="flow" id="flow" role="group" aria-label="Etapas do pipeline">
          {PIPELINE_STEPS.map((step) => (
            <button
              key={step.id}
              type="button"
              aria-pressed={step.id === selectedId}
              onClick={() => setSelectedId(step.id)}
            >
              {step.title}
            </button>
          ))}
        </div>
        <div id="flowinfo" aria-live="polite">
          {current?.detail}
        </div>
        <div className="cats">
          <div>
            Classical Algorithm Selectors
            <small>SBS, VBS, Random</small>
          </div>
          <div>
            Machine Learning
            <small>RF, GBDT (classificação e EPM)</small>
          </div>
          <div>
            Large Language Models
            <small>piloto TSP; SAT12 planejado</small>
          </div>
          <div>
            Hybrid Selection
            <small>em investigação, não implementado no SAT12</small>
          </div>
          <div>
            Evaluation Engine
            <small>aslib_evaluator.py</small>
          </div>
          <div>
            Reproducibility &amp; Evidence
            <small>manifesto SHA-256, seeds, JSON bruto</small>
          </div>
        </div>
      </div>
    </section>
  );
}
