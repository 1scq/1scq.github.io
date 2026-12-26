import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const context = vm.createContext({});
const data = readFileSync(new URL("../data.js", import.meta.url), "utf8");
const script = readFileSync(new URL("../script.js", import.meta.url), "utf8");
vm.runInContext(data, context);
vm.runInContext(script.replace(/\ninit\(\);\s*$/, ""), context);

test("LimX Dynamics renders the supplied logo for each theme", () => {
  const html = vm.runInContext(
    'renderExperience(siteData.workExperience.filter(({ institution }) => institution === "LimX Dynamics"))',
    context
  );
  assert.match(html, /experience-logo--light" src="\.\/assets\/limx-dynamics-light\.png" alt="LimX Dynamics logo"/);
  assert.match(html, /experience-logo--dark" src="\.\/assets\/limx-dynamics\.png" alt="LimX Dynamics logo"/);
  assert.equal((html.match(/<img /g) || []).length, 2);
});

test("an experience with one logo renders it without a theme modifier", () => {
  const html = vm.runInContext(
    'renderExperience([{ institution: "Example", role: "Intern", period: "2026", logo: "./logo.png" }])',
    context
  );
  assert.match(html, /class="experience-logo"\s+src="\.\/logo\.png" alt="Example"/);
  assert.equal((html.match(/<img /g) || []).length, 1);
});

test("the bio and SJTU internship link to the School of Computer Science", () => {
  const { about, workExperience } = vm.runInContext("siteData", context);
  const bio = about.paragraphs.join(" ");
  const internship = workExperience.find(
    ({ institution }) => institution === "Shanghai Jiao Tong University"
  );
  assert.equal(internship.period, "February 2026 - December 2026");
  assert.doesNotMatch(bio, /especially vision-language-action|I'm a research intern/);
  assert.equal(internship.url, "https://www.cs.sjtu.edu.cn/en/");
  assert.equal(internship.role, "Research Intern, School of Computer Science");
  assert.ok(bio.includes('href="' + internship.url + '"'));
  assert.match(bio, /School of Computer Science, Shanghai Jiao Tong University/);
  assert.doesNotMatch(bio, /Yao Mu|yaomarkmu|ScaleLab/i);
});
