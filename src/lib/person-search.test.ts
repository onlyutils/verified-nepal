import assert from "node:assert/strict";
import { test } from "node:test";
import { createPersonSearch } from "./person-search.ts";

test("matches either script when the source supplies only the other spelling", () => {
  const spellings = [
    ["आशा", "Asha"],
    ["राम", "Ram", "Raam", "Rām"],
    ["रसुवा", "Rasuwa", "Rasuva"],
    ["पोखरा", "Pokhara"],
    ["सीता", "Sita", "Seeta"],
    ["दीपक", "Dipak", "Deepak"],
    ["प्रकाश", "Prakash"],
    ["तामाङ", "Tamang"],
    ["अञ्जली", "Anjali"],
    ["शंकर", "Shankar"],
    ["सिंह", "Singh"],
    ["ज्ञानेन्द्र", "Gyanendra"],
    ["श्रेष्ठ", "Shrestha"],
    ["कृष्ण", "Krishna"],
    ["चन्द्र", "Chandra"],
    ["कान्छा", "Kanchha"],
    ["लक्ष्मी", "Lakshmi", "Laxmi"],
    ["निर्‍मला", "Nirmala"],
  ];
  for (const [nepali, ...variants] of spellings) {
    for (const latin of variants) {
      const ne = { person: Object.freeze({ name_ne: nepali }) };
      const en = { person: Object.freeze({ name: latin }) };
      assert.deepEqual(createPersonSearch([ne])(latin), [ne], latin);
      assert.deepEqual(createPersonSearch([en])(nepali), [en], nepali);
    }
  }
});

test("preserves the source spelling, accepts mixed scripts, and requires every word", () => {
  const row = { person: { name_ne: "आशा थापा", display_name: "Asha (Sanu) Thapa" } };
  const search = createPersonSearch([row, { person: { name_ne: "आशा शर्मा" } }]);
  for (const query of [" THĀPA  आशा ", "thapa आश", "सानु", "Sanu Thapa"]) {
    assert.deepEqual(search(query), [row], query);
  }
  assert.deepEqual(search("Sanu Sharma"), []);
  assert.equal(row.person.display_name, "Asha (Sanu) Thapa");
});

test("accepts Latin diacritics, partial searches, and alternate names", () => {
  const row = { person: { name: "José", name_ne: "", display_name: "Pepe" } };
  const search = createPersonSearch([row, { person: {} }]);
  for (const query of ["Jose", "JOSE\u0301", "Jos", "Pepe"]) assert.deepEqual(search(query), [row]);
  for (const query of ["", " ", "a", '""', "()", "\u200c\u200d", "\u0301\u0301"]) assert.deepEqual(search(query), []);
});

test("a doubled vowel alone cannot broaden a search to a single letter", () => {
  const meera = { person: { name: "Meera" } };
  const sita = { person: { name: "Sita" } };
  const search = createPersonSearch([meera, sita, { person: { name: "I Rai" } }]);
  assert.deepEqual(search("ee"), [meera]);
  assert.deepEqual(search("aa"), []);
  assert.deepEqual(search("eet"), [sita]);
});

test("applies the 50-result cap after ranking, keeping both sources and the original order for ties", () => {
  const partials = Array.from({ length: 50 }, (_, id) => ({ kind: "missing", person: { name: "Niraj", id } }));
  const equivalent = { kind: "missing", person: { name: "नीरा", id: 50 } };
  const exact = { kind: "rescued", person: { name: "Nira", id: 0 } };
  const wholeWord = { kind: "rescued", person: { name: "Nira Thapa", id: 1 } };
  const search = createPersonSearch([...partials, wholeWord, equivalent, exact]);
  assert.deepEqual(search("NIRA"), [exact, equivalent, wholeWord, ...partials.slice(0, 47)]);
  assert.deepEqual(search("नीरा").slice(0, 3), [equivalent, exact, wholeWord]);
});
