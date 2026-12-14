// Supplemental activities join the relevant lesson in the path.
// Lesson groups remain authoritative for main lessons, projects and assessments.
const pairings = {
  Decisions:
    "Classify a viewport|Allow comments|Choose a title|Limit an excerpt|Quote delivery|Translate roles|Choose a layout|Check edit access|Set a default opacity|Limit a slider|Price a ticket|Map a status|Breakpoint switch",
  "Text & functions":
    "Clean a handle|Read initials|Build a slug|Validate a label|Format an invoice ID|Compose a greeting|Extract a domain|Count words|Mask a card|Check file format|Pad a clock|Pluralise tasks|Avatar maker",
  "Loops & collections":
    "Generate a sequence|Total an invoice|Find the largest width|Remove duplicate tags|Make a scale|Average scores|Find the minimum|Shared tags|Remove a row|Select a range|Menu flattener",
  "Objects & arrays":
    "Lookup a price|Merge filters|Pick active IDs|Count distinct cities|Apply a discount",
  "Data pipelines": "Paginator",
  "State & storage": "Persistent task manager|Visit tracker|Expense tracker",
  "Async & modules": "People API|Price module",
  "DOM & events": "Menu builder|Pressed state|Portfolio starter",
  "Forms & requests": "Name form|Network states",
  "JSX & components": "Article shell|Role badge",
  "Props & composition":
    "Hardcoded title|Wrong byline|Incorrect tone|Missing role|Zero price|Guest fallback|Repeated profile field|Subtotal mismatch|UI kit",
  "State & events":
    "Frozen counter|Stuck toggle|Negative quantity|Carousel end|Wrong step|Reset drift|Click counter|Size switch",
  "Lists & decisions":
    "Reversed filter|Unsorted titles|Missing empty state|Inverted badge|Item picker",
  "Controlled forms":
    "Read-only field|Backwards count|Email check|Stale draft|Lost zero|Unresponsive pin|Note form",
  "Effects & requests": "Async view",
  "Hooks & architecture": "Reducer|Theme provider|Split view",
  "TypeScript contracts": "Generic helper",
  "Routing & resilience": "Screen switcher",
  "Production patterns": "Metrics dashboard",
};
const topicByTitle = new Map(
  Object.entries(pairings).flatMap(([topic, titles]) =>
    titles.split("|").map((title) => [title, topic]),
  ),
);
const defaults = {
  "React practice · Controls": "State & events",
  "React practice · Inputs": "Controlled forms",
  "React practice · Collections": "Lists & decisions",
  "TypeScript practice": "TypeScript contracts",
};
export function section(a, subject, units) {
  if (units.includes(a.group)) return a.group;
  if (subject === "Foundations") return units[a.unit] || units[0];
  return (
    topicByTitle.get(a.title.replace(/^Fix · /, "")) ||
    defaults[a.group] ||
    (subject === "JavaScript" ? "Values & expressions" : units[0])
  );
}
