function parseLink(value) {
  const match = /^\[([^\]]+)\]\((https?:\/\/[^\s]+)\)$/.exec(value);
  return match ? { label: match[1], url: match[2] } : null;
}

export function parseCatalog(markdown) {
  const resources = [];
  let group = "";
  for (const rawLine of markdown.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (line.startsWith("## ")) {
      group = line.slice(3);
    } else if (group && line.startsWith("|") && line.endsWith("|")) {
      const columns = line.slice(1, -1).split(/(?<!\\)\|/).map(
        (column) => column.trim().replaceAll("\\|", "|"),
      );
      if (columns[0] === "资源" || /^:?-+:?$/.test(columns[0])) continue;
      if (columns.length !== 9 || !columns[7] || !columns[8]) {
        throw new Error(`目录条目的筛选字段不完整：${columns[0]}`);
      }
      const [name, scene, task, paper, data, code, note, damageTags, taskTags] = columns;
      resources.push({
        name, scene, task, note, group,
        damages: damageTags.split("、").map((tag) => tag.trim()).filter(Boolean),
        tasks: taskTags.split("、").map((tag) => tag.trim()).filter(Boolean),
        links: [paper, data, code].map(parseLink).filter(Boolean),
      });
    }
  }
  return resources;
}

const normalize = (value) => value.normalize("NFKC").toLowerCase();

export function filterCatalog(resources, { query = "", damage = "", task = "" } = {}) {
  const keywords = normalize(query).trim().split(/\s+/).filter(Boolean);
  return resources.filter((resource) => {
    if (damage && !resource.damages.includes(damage)) return false;
    if (task && !resource.tasks.includes(task)) return false;
    const searchable = normalize([
      resource.name, resource.scene, resource.task, resource.note, resource.group,
      ...resource.damages, ...resource.tasks, ...resource.links.map(({ url }) => url),
    ].join(" "));
    return keywords.every((keyword) => searchable.includes(keyword));
  });
}
