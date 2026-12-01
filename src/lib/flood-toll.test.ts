import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { esaTrishuliPair, floodToll } from "./flood-toll.ts";

test("district deaths add up to the reported total", () => {
  assert.equal(floodToll.deadByDistrict.reduce((sum, d) => sum + d.count, 0), floodToll.dead);
});

test("the self-hosted ESA images exist", () => {
  for (const item of esaTrishuliPair("en")) assert.ok(existsSync(`public${item.src}`), item.src);
});
