import assert from "node:assert/strict";
import { test } from "node:test";
import { enrichWithDupCandidates } from "../src/models/moderation.js";

function need(id, name, overrides = {}) {
  return {
    type: "NEED",
    incidentId: "demo",
    id,
    beneficiary: { name, district: "Gorkha", municipalityId: 36001, ward: 2, ...overrides },
  };
}

test("a cross-script suggestion is masked and leaves both records intact", () => {
  const first = need("a", "  Raam   Thapa ");
  const second = need("b", "राम थापा");
  const inbox = [first, second];
  const before = structuredClone(inbox);
  const [a, b] = enrichWithDupCandidates(inbox, inbox);

  assert.deepEqual(a.dupCandidates, [{ id: "b", maskedName: "राम था.", ward: 2 }]);
  assert.deepEqual(b.dupCandidates, [{ id: "a", maskedName: "Raam T.", ward: 2 }]);
  assert.deepEqual(inbox, before);
  assert.deepEqual(Object.keys(a), [...Object.keys(first), "dupCandidates"]);
});

test("only suggest full names in the same incident, district, municipality and ward", () => {
  const first = need("a", "Asha Thapa");
  const others = [
    first,
    need("partial", "आशा"),
    need("nickname", "Asha (Sanu) Thapa"),
    need("district", "आशा थापा", { district: "Rasuwa" }),
    need("municipality", "आशा थापा", { municipalityId: 36002 }),
    need("ward", "आशा थापा", { ward: 3 }),
    { ...need("incident", "आशा थापा"), incidentId: "another" },
    need("same", "ASHA THAPA"),
  ];
  const [row, offer] = enrichWithDupCandidates([first, { ...first, type: "OFFER" }], others);
  assert.deepEqual(row.dupCandidates, [{ id: "same", maskedName: "ASHA T.", ward: 2 }]);
  assert.deepEqual(offer.dupCandidates, []);
});

test("blank names and incomplete addresses cannot group unrelated records", () => {
  for (const overrides of [{ name: "  " }, { municipalityId: undefined }, { ward: undefined }, { ward: 0 }, { district: "" }]) {
    const [row] = enrichWithDupCandidates([need("a", "Sita", overrides)], [need("b", "सीता", overrides)]);
    assert.deepEqual(row.dupCandidates, []);
  }
  const missingIncident = [need("a", "Sita"), need("b", "सीता")].map((item) => ({ ...item, incidentId: undefined }));
  assert.deepEqual(enrichWithDupCandidates(missingIncident, missingIncident)[0].dupCandidates, []);
});

test("lossy transliteration cannot override distinct spellings in the same script", () => {
  for (const [first, second] of [
    ["कला थापा", "काला थापा"],
    ["Lee", "Li"],
  ]) {
    const [row] = enrichWithDupCandidates([need("a", first)], [need("b", second)]);
    assert.deepEqual(row.dupCandidates, []);
  }
});
