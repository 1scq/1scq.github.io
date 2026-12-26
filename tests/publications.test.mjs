import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const context = vm.createContext({});
const data = readFileSync(new URL("../data.js", import.meta.url), "utf8");
const script = readFileSync(new URL("../script.js", import.meta.url), "utf8");
vm.runInContext(data, context);
vm.runInContext(script.replace(/\ninit\(\);\s*$/, ""), context);

test("individual author lists underline only Chengqi Shi, preserving author markers", () => {
  const styles = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
  assert.match(styles, /\.highlight-author\s*\{[^}]*text-decoration:\s*underline;/);
  const renderAuthors = vm.runInContext("renderAuthors", context);
  for (const { title, authors } of vm.runInContext("siteData.publications", context)) {
    const html = renderAuthors(authors);
    if (title.startsWith("FluxVLA Engine:")) {
      assert.equal(html, "Flux Team");
      continue;
    }
    const highlighted = [...html.matchAll(/<span class="highlight-author">([^<]+)<\/span>/g)];
    assert.equal(highlighted.length, 1);
    assert.match(highlighted[0][1], /^Chengqi Shi\*?$/);
    assert.ok(authors.some(author => author.name === highlighted[0][1]));
  }
});

test("EgoLoAF has a Video link to the project film", () => {
  const html = vm.runInContext(
    'renderPublications(siteData.publications.filter(({ title }) => title.startsWith("EgoLoAF:")))',
    context
  );
  assert.match(html, /<a href="https:\/\/egoloaf\.github\.io\/#film">\s*<i[^>]*><\/i>\s*<span>Video<\/span>/);
});

test("publications without a video URL omit the Video link", () => {
  const html = vm.runInContext(
    "renderPublications(siteData.publications.filter(({ videoUrl }) => !videoUrl))",
    context
  );
  assert.doesNotMatch(html, /<span>Video<\/span>/);
});

test("EgoLoAF and SP-HLM are listed as In Submission", () => {
  const papers = vm.runInContext("siteData.publications", context);
  for (const prefix of ["EgoLoAF:", "SP-HLM:"]) {
    const paper = papers.find(({ title }) => title.startsWith(prefix));
    assert.match(paper.venue, /In Submission/);
  }
});
