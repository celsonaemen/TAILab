export type TspFamily = "uniform" | "clustered" | "ring";

export type TspAlgorithm = "nn" | "2opt" | "sa";

export type TspSpeed = 1 | 2 | 4;

export type SelectorCategory = "oracle" | "baseline" | "epm" | "classifier";

export type EvidenceFilter = "all" | "ml_vs_sbs" | "epm" | "classifier";

export type EvidenceMetric = "both" | "par10" | "closedGap";

export interface SelectorResult {
  readonly id: string;
  readonly label: string;
  readonly chartLabel: string;
  readonly category: SelectorCategory;
  readonly par10Seconds: number;
  readonly closedGapPct: number;
  readonly color: string;
  readonly description: string;
}

export interface PipelineStep {
  readonly id: string;
  readonly title: string;
  readonly detail: string;
}

export interface DocItem {
  readonly title: string;
  readonly path: string;
  readonly summary: string;
}

export interface SatFamily {
  readonly name: string;
  readonly count: number;
  readonly eligible: boolean;
}

export interface RoadmapStage {
  readonly status: "done" | "planned" | "future";
  readonly tag: string;
  readonly title: string;
  readonly summary: string;
  readonly emphasis?: string;
}
