import type {
  DocItem,
  PipelineStep,
  RoadmapStage,
  SatFamily,
  SelectorResult,
  TspAlgorithm,
  TspFamily,
} from "../types/lab";

export const NAV_ITEMS: ReadonlyArray<{ readonly href: string; readonly label: string }> = [
  { href: "#research", label: "Research" },
  { href: "#domains", label: "Domains" },
  { href: "#architecture", label: "Architecture" },
  { href: "#evidence", label: "Evidence" },
  { href: "#roadmap", label: "Roadmap" },
  { href: "#docs", label: "Docs" },
  { href: "#collab", label: "Collaborate" },
];

export const TSP_FAMILIES: ReadonlyArray<{ readonly id: TspFamily; readonly label: string; readonly color: string }> = [
  { id: "uniform", label: "Uniforme", color: "#3b82ff" },
  { id: "clustered", label: "Clusters", color: "#a78bfa" },
  { id: "ring", label: "Anel", color: "#35e0ff" },
];

export const TSP_ALGORITHMS: ReadonlyArray<{ readonly id: TspAlgorithm; readonly label: string }> = [
  { id: "nn", label: "nearest_neighbor" },
  { id: "2opt", label: "two_opt" },
  { id: "sa", label: "simulated_annealing" },
];

export const SAT_FAMILIES: readonly SatFamily[] = [
  { name: "ai_planning", count: 76, eligible: true },
  { name: "battleship_puzzle", count: 21, eligible: true },
  { name: "bioinformatics_haplotyping", count: 22, eligible: true },
  { name: "cryptography_hash_cipher", count: 88, eligible: true },
  { name: "diagnosis_abduction", count: 22, eligible: true },
  { name: "hardware_bmc_verification", count: 157, eligible: true },
  { name: "hardware_equivalence_checking", count: 38, eligible: true },
  { name: "parity_games", count: 25, eligible: true },
  { name: "pebbling_pigeonhole_ordering", count: 51, eligible: true },
  { name: "quasigroup_latin_square", count: 62, eligible: true },
  { name: "ramsey_vanderwaerden_coloring", count: 73, eligible: true },
  { name: "random_2plusp_sat", count: 36, eligible: true },
  { name: "random_uniform_ksat", count: 508, eligible: true },
  { name: "rbsat_random_csp", count: 40, eligible: true },
  { name: "sgen_crafted_hard", count: 37, eligible: true },
  { name: "software_verification_termination", count: 62, eligible: true },
  { name: "subgraph_isomorphism_sgi", count: 60, eligible: true },
  { name: "xor_mod2_tseitin_urquhart", count: 91, eligible: true },
  { name: "não elegíveis", count: 145, eligible: false },
];

export const PIPELINE_STEPS: readonly PipelineStep[] = [
  {
    id: "instances",
    title: "Problem Instances",
    detail: "Instâncias SAT (ASlib) e TSP 2D, agrupadas por família semântica para a avaliação OOD.",
  },
  {
    id: "features",
    title: "Feature Extraction",
    detail: "115 features do SAT12-ALL, com custo de extração cobrado (default_steps). Política explícita de dados ausentes.",
  },
  {
    id: "selection",
    title: "Algorithm Selection",
    detail: "SBS, Random, RF, GBDT e EPMs. Seletores com LLM e híbridos fazem parte da Etapa 5, ainda não iniciada.",
  },
  {
    id: "execution",
    title: "Solver Execution",
    detail: "31 solvers SAT com tempos pré-computados do ASlib; no TSP, 6 solvers executados.",
  },
  {
    id: "verification",
    title: "Verification",
    detail: "Auditoria de vazamento por fold, integridade do banco e testes automatizados.",
  },
  {
    id: "metrics",
    title: "Metrics & Evidence",
    detail: "PAR10 total (features + decisão + solver), Closed Gap e JSON bruto versionado.",
  },
];

export const E01_RESULTS: readonly SelectorResult[] = [
  {
    id: "vbs",
    label: "VBS",
    chartLabel: "VBS (oráculo)",
    category: "oracle",
    par10Seconds: 296.8,
    closedGapPct: 100,
    color: "#4ade9c",
    description: "Virtual Best Solver: escolha perfeita a posteriori. Limite inferior teórico, não implementável.",
  },
  {
    id: "sbs",
    label: "SBS",
    chartLabel: "SBS",
    category: "baseline",
    par10Seconds: 3242.06,
    closedGapPct: 0,
    color: "#3b82ff",
    description: "Single Best Solver: o melhor solver único no treino do fold. Custo de decisão zero.",
  },
  {
    id: "rf-epm",
    label: "RF-EPM",
    chartLabel: "RF-EPM",
    category: "epm",
    par10Seconds: 4121.44,
    closedGapPct: -29.86,
    color: "#ff6b81",
    description: "Empirical Performance Model com Random Forest: regride o tempo de cada solver e escolhe o menor previsto.",
  },
  {
    id: "rf-cls",
    label: "RF Classifier",
    chartLabel: "RF Classifier",
    category: "classifier",
    par10Seconds: 4158.65,
    closedGapPct: -31.12,
    color: "#ff6b81",
    description: "Classificador Random Forest: prevê diretamente qual solver escolher a partir das 115 features.",
  },
  {
    id: "gbdt-cls",
    label: "GBDT Classifier",
    chartLabel: "GBDT Classifier",
    category: "classifier",
    par10Seconds: 4196.31,
    closedGapPct: -32.4,
    color: "#ff6b81",
    description: "Classificador Gradient Boosted Decision Trees sobre as 115 features.",
  },
  {
    id: "gbdt-epm",
    label: "GBDT-EPM",
    chartLabel: "GBDT-EPM",
    category: "epm",
    par10Seconds: 4202.06,
    closedGapPct: -32.59,
    color: "#ff6b81",
    description: "Empirical Performance Model com GBDT: um regressor por solver sobre as 115 features.",
  },
  {
    id: "random",
    label: "Random",
    chartLabel: "Random",
    category: "baseline",
    par10Seconds: 5787.24,
    closedGapPct: -86.42,
    color: "#6b7a99",
    description: "Escolha uniforme. Referência de piso.",
  },
];

export const ROADMAP_STAGES: readonly RoadmapStage[] = [
  {
    status: "done",
    tag: "Concluída",
    title: "Stage 1 — Classical Algorithm Selection",
    summary: "Fundação experimental, TSP, SAT12-ALL, datasets, baselines e métricas.",
  },
  {
    status: "planned",
    tag: "Planejada",
    title: "Stage 2 — LLM-Augmented Selection",
    summary: "Seleção direta, ranking, representações semânticas, estratégias híbridas, generalização OOD e custo operacional.",
    emphasis: "A Etapa 5 do protocolo ainda não foi iniciada.",
  },
  {
    status: "future",
    tag: "Perspectiva",
    title: "Stage 3 — Quantum & Hybrid",
    summary: "Direção de pesquisa futura, descrita abaixo.",
  },
];

export const DOC_ITEMS: readonly DocItem[] = [
  { title: "README", path: "README.md", summary: "Visão geral e execução" },
  { title: "Protocolo experimental", path: "docs/14_experimental_protocol.md", summary: "SAT12-ALL v1.0 Rev. 1" },
  { title: "Pergunta e hipóteses", path: "docs/13_research_question_and_hypotheses.md", summary: "Formalização científica" },
  { title: "Relatório de baselines (v2)", path: "docs/19_sat12_baseline_alignment_report.md", summary: "Etapas 1 a 4 alinhadas" },
  { title: "Auditoria pós-execução", path: "docs/18_sat12_post_execution_scientific_audit.md", summary: "Revisão crítica dos resultados" },
  { title: "Protocolo Etapa 5 (LLM)", path: "docs/20_sat12_llm_experimental_protocol.md", summary: "Especificação v2.1-candidate" },
  { title: "Roadmap e perspectiva quântica", path: "docs/21_scientific_roadmap_and_quantum_perspective.md", summary: "Etapas 1 a 3" },
  { title: "Resultados brutos v2 (JSON)", path: "experiments/aslib_sat12_baselines_results_v2_aligned.json", summary: "Artefato oficial alinhado" },
];
