import type { EvidenceFilter, SelectorResult } from "../types/lab";

export function matchesEvidenceFilter(item: SelectorResult, filter: EvidenceFilter): boolean {
  switch (filter) {
    case "all":
      return true;
    case "ml_vs_sbs":
      return item.id === "sbs" || item.category === "epm" || item.category === "classifier";
    case "epm":
      return item.id === "sbs" || item.category === "epm";
    case "classifier":
      return item.id === "sbs" || item.category === "classifier";
    default: {
      const _exhaustive: never = filter;
      return _exhaustive;
    }
  }
}

export function filterEvidenceResults(
  results: readonly SelectorResult[],
  filter: EvidenceFilter
): readonly SelectorResult[] {
  return results.filter((item) => matchesEvidenceFilter(item, filter));
}

export function formatPtBr(value: number, decimals = 2): string {
  return value.toLocaleString("pt-BR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}
