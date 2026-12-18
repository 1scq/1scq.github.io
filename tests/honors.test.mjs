import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const context = vm.createContext({});
const data = readFileSync(new URL("../data.js", import.meta.url), "utf8");
const script = readFileSync(new URL("../script.js", import.meta.url), "utf8");
vm.runInContext(data, context);
vm.runInContext(script.replace(/\ninit\(\);\s*$/, ""), context);

test("LingBot opens the award photo directly while other certificates retain their labels", () => {
  const html = vm.runInContext('renderHonors(siteData.honors.filter(item => item.competition.includes("LingBot")))', context);
  assert.match(html, /src="\.\/assets\/lingbot-2026-award\.jpg"/);
  assert.match(html, /View photo/);
  assert.doesNotMatch(html, /certificate/i);
  assert.match(vm.runInContext('renderHonors([{ image: "award.jpg", date: "2026/10", competition: "Example", award: "Prize" }])', context), /View certificate/);
});
