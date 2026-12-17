import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { filterEvidenceResults } from "./evidenceUtils.ts";
import { E01_RESULTS, SAT_FAMILIES } from "./labData.ts";

describe("E01 evidence filtering", () => {
  it("returns all 7 selectors for 'all'", () => {
    const res = filterEvidenceResults(E01_RESULTS, "all");
    assert.equal(res.length, 7);
  });

  it("includes SBS and ML selectors for 'ml_vs_sbs'", () => {
    const res = filterEvidenceResults(E01_RESULTS, "ml_vs_sbs");
    assert.deepEqual(
      res.map((r) => r.id),
      ["sbs", "rf-epm", "rf-cls", "gbdt-cls", "gbdt-epm"]
    );
  });

  it("includes only SBS and EPMs for 'epm'", () => {
    const res = filterEvidenceResults(E01_RESULTS, "epm");
    assert.deepEqual(
      res.map((r) => r.id),
      ["sbs", "rf-epm", "gbdt-epm"]
    );
  });

  it("includes only SBS and classifiers for 'classifier'", () => {
    const res = filterEvidenceResults(E01_RESULTS, "classifier");
    assert.deepEqual(
      res.map((r) => r.id),
      ["sbs", "rf-cls", "gbdt-cls"]
    );
  });
});

describe("SAT12-ALL benchmark invariants", () => {
  it("sums to 1,614 total instances across 18 eligible families plus non-eligible", () => {
    const total = SAT_FAMILIES.reduce((acc, f) => acc + f.count, 0);
    const eligibleCount = SAT_FAMILIES.filter((f) => f.eligible).length;
    const eligibleInstances = SAT_FAMILIES.filter((f) => f.eligible).reduce((acc, f) => acc + f.count, 0);

    assert.equal(total, 1614);
    assert.equal(eligibleCount, 18);
    assert.equal(eligibleInstances, 1469);
  });
});
