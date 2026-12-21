import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const context = vm.createContext({});
const data = readFileSync(new URL("../data.js", import.meta.url), "utf8");
const script = readFileSync(new URL("../script.js", import.meta.url), "utf8");
vm.runInContext(data, context);
vm.runInContext(script.replace(/\ninit\(\);\s*$/, ""), context);

test("Links keeps all blog friends and opens each site in a new tab", () => {
  const html = vm.runInContext("renderLinks(siteData.links)", context);
  const urls = [...html.matchAll(/href="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(urls, [
    "https://lsqkk.github.io",
    "https://auto2506.github.io",
    "https://kumomayu.pages.dev/",
    "https://axi404.top",
    "https://kevynf.github.io",
    "https://lhxzns.pages.dev",
    "https://www.jackyhu.top/",
    "https://edwinjing-blog.com",
    "https://dreamlifter.cc/",
    "https://brianwang2007.com",
    "https://jiaxuanzou0714.github.io/",
    "https://thezsc.com",
    "https://whynot-yr.github.io/lyr-homepage/blog/",
    "https://yuhengna.github.io/",
    "https://www.shiiyu.xyz/",
    "https://hzmsailor.github.io/",
    "https://yimingzeng.top/",
    "https://blackkingahah.github.io/Jianyu-Zhao.github.io/",
  ]);
  assert.equal(html.match(/target="_blank" rel="noopener noreferrer"/g).length, urls.length);
  assert.ok(html.includes("Still falling."));
  assert.ok(html.includes("Be global. Be Active."));
  assert.ok(html.includes('src="./assets/chen-jing.jpg"'));
  assert.ok(html.includes('src="https://jiaxuanzou0714.github.io/assets/img/favicon.png"'));
  assert.ok(html.includes('src="./assets/yiran-li.svg"'));
  assert.ok(html.includes('src="./assets/yuheng-na.jpg"'));
  assert.match(html, /无穷的远方，无数的人们，都和我有关。/);
});

test("friend cards escape text and keep an initial when the avatar is unavailable", () => {
  const html = vm.runInContext('renderLinks([{name: "abc & def", description: "<hi>", url: "/", avatar: "missing.jpg"}])', context);
  assert.match(html, /abc &amp; def/);
  assert.match(html, /&lt;hi&gt;/);
  assert.match(html, />\s*A\s*<img/);
});

test("each card uses its own avatar for the decorative backdrop", () => {
  for (const item of vm.runInContext("siteData.links", context)) {
    const html = vm.runInContext("renderLinks", context)([item]);
    assert.ok(html.includes(`class="friend-backdrop" src="${item.avatar}" alt=""`));
    assert.equal(html.split(`src="${item.avatar}"`).length - 1, 2);
  }
});
