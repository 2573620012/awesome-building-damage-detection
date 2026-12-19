import { filterCatalog, parseCatalog } from "./catalog.mjs";

const form = document.querySelector("#filters");
const query = document.querySelector("#query");
const damage = document.querySelector("#damage");
const task = document.querySelector("#task");
const status = document.querySelector("#status");
const results = document.querySelector("#results");

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function resourceCard(resource) {
  const card = element("article", "", "card");
  card.append(
    element("h3", resource.name),
    element("p", `${resource.scene} · ${resource.task}`),
  );
  const tags = element("div", "", "tags");
  for (const damageType of resource.damages) tags.append(element("span", damageType));
  card.append(tags, element("p", resource.note));
  const links = element("div", "", "links");
  for (const { label, url } of resource.links) {
    const link = element("a", `${label} ↗`);
    link.href = url;
    link.setAttribute("aria-label", `${resource.name}：${label}`);
    links.append(link);
  }
  card.append(links);
  return card;
}

function render(resources, total) {
  results.replaceChildren();
  status.textContent = `显示 ${resources.length} / ${total} 条资源`;
  if (resources.length === 0) {
    results.append(element("p", "没有匹配的资源。可以换个关键词或清空筛选。"));
    return;
  }
  const groups = new Map();
  for (const resource of resources) {
    if (!groups.has(resource.group)) groups.set(resource.group, []);
    groups.get(resource.group).push(resource);
  }
  for (const [name, entries] of groups) {
    const section = element("section");
    const cards = element("div", "", "cards");
    cards.append(...entries.map(resourceCard));
    section.append(element("h2", name), cards);
    results.append(section);
  }
}

try {
  const response = await fetch(new URL("./catalog/README.md", document.baseURI));
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const resources = parseCatalog(await response.text());
  if (!resources.length) throw new Error("目录没有条目");
  for (const [select, key] of [[damage, "damages"], [task, "tasks"]]) {
    const values = [...new Set(resources.flatMap((resource) => resource[key]))];
    for (const value of values) select.add(new Option(value, value));
  }
  function update() {
    render(filterCatalog(resources, { query: query.value, damage: damage.value, task: task.value }), resources.length);
  }
  form.addEventListener("submit", (event) => event.preventDefault());
  query.addEventListener("input", update);
  damage.addEventListener("change", update);
  task.addEventListener("change", update);
  form.addEventListener("reset", () => requestAnimationFrame(update));
  update();
} catch (error) {
  status.textContent = "暂时无法加载资源目录。请刷新页面，或打开原始目录。";
  console.error(error);
}
