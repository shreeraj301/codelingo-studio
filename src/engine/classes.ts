export type StyleMap = Record<string, string>;

const BG: Record<string, string> = {
  "bg-blue-600": "#2563eb",
  "bg-blue-500": "#3b82f6",
  "bg-slate-900": "#0f172a",
  "bg-slate-800": "#1e293b",
  "bg-slate-700": "#334155",
  "bg-white": "#ffffff",
  "bg-black": "#000000",
  "bg-rose-500": "#f43f5e",
  "bg-emerald-500": "#10b981",
  "bg-amber-400": "#fbbf24",
  "bg-indigo-500": "#6366f1",
  "bg-fuchsia-500": "#d946ef",
  "bg-transparent": "transparent",
};

const TEXT: Record<string, string> = {
  "text-white": "#ffffff",
  "text-black": "#000000",
  "text-slate-200": "#e2e8f0",
  "text-slate-300": "#cbd5e1",
  "text-slate-600": "#475569",
  "text-slate-900": "#0f172a",
  "text-blue-600": "#2563eb",
};

const PX: Record<string, string> = {
  "px-0": "0px",
  "px-1": "0.25rem",
  "px-2": "0.5rem",
  "px-3": "0.75rem",
  "px-4": "1rem",
  "px-6": "1.5rem",
  "px-8": "2rem",
};

const PY: Record<string, string> = {
  "py-0": "0px",
  "py-1": "0.25rem",
  "py-2": "0.5rem",
  "py-3": "0.75rem",
  "py-4": "1rem",
  "py-6": "1.5rem",
  "py-8": "2rem",
};

const P: Record<string, string> = {
  "p-0": "0px",
  "p-2": "0.5rem",
  "p-4": "1rem",
  "p-6": "1.5rem",
  "p-8": "2rem",
};

const ROUNDED: Record<string, string> = {
  "rounded-none": "0px",
  rounded: "0.25rem",
  "rounded-md": "0.375rem",
  "rounded-lg": "0.5rem",
  "rounded-xl": "0.75rem",
  "rounded-2xl": "1rem",
  "rounded-full": "9999px",
};

const WEIGHT: Record<string, string> = {
  "font-normal": "400",
  "font-medium": "500",
  "font-semibold": "600",
  "font-bold": "700",
};

const SIZE: Record<string, string> = {
  "text-sm": "0.875rem",
  "text-base": "1rem",
  "text-lg": "1.125rem",
  "text-xl": "1.25rem",
  "text-2xl": "1.5rem",
};

const SHADOW: Record<string, string> = {
  "shadow-none": "none",
  shadow: "0 1px 2px rgba(0,0,0,0.4)",
  "shadow-md": "0 6px 16px rgba(0,0,0,0.35)",
  "shadow-lg": "0 16px 40px rgba(15,23,42,0.35)",
};

const GAP: Record<string, string> = {
  "gap-0": "0px",
  "gap-2": "0.5rem",
  "gap-3": "0.75rem",
  "gap-4": "1rem",
  "gap-6": "1.5rem",
};

const TRACKING: Record<string, string> = {
  "tracking-normal": "0em",
  "tracking-wide": "0.05em",
  "tracking-wider": "0.08em",
};

const FAMILY = new Map<string, string>();

function indexFamily(table: Record<string, string>, family: string) {
  for (const key of Object.keys(table)) FAMILY.set(key, family);
}

indexFamily(BG, "bg");
indexFamily(TEXT, "text");
indexFamily(PX, "px");
indexFamily(PY, "py");
indexFamily(P, "p");
indexFamily(ROUNDED, "rounded");
indexFamily(WEIGHT, "weight");
indexFamily(SIZE, "size");
indexFamily(SHADOW, "shadow");
indexFamily(GAP, "gap");
indexFamily(TRACKING, "tracking");

for (const key of ["flex"]) FAMILY.set(key, "display");
for (const key of ["flex-col", "flex-row"]) FAMILY.set(key, "direction");
for (const key of ["items-center"]) FAMILY.set(key, "items");
for (const key of ["justify-center", "justify-between"])
  FAMILY.set(key, "justify");
for (const key of ["w-full"]) FAMILY.set(key, "width");
for (const key of ["uppercase", "normal-case"]) FAMILY.set(key, "transform");

function tokenize(input: string): string[] {
  return input.trim().split(/\s+/).filter(Boolean);
}

function paint(style: StyleMap, token: string): boolean {
  if (Object.hasOwn(BG, token)) {
    style.backgroundColor = BG[token];
    return true;
  }
  if (Object.hasOwn(TEXT, token)) {
    style.color = TEXT[token];
    return true;
  }
  if (Object.hasOwn(PX, token)) {
    style.paddingLeft = PX[token];
    style.paddingRight = PX[token];
    return true;
  }
  if (Object.hasOwn(PY, token)) {
    style.paddingTop = PY[token];
    style.paddingBottom = PY[token];
    return true;
  }
  if (Object.hasOwn(P, token)) {
    style.paddingTop = P[token];
    style.paddingRight = P[token];
    style.paddingBottom = P[token];
    style.paddingLeft = P[token];
    return true;
  }
  if (Object.hasOwn(ROUNDED, token)) {
    style.borderRadius = ROUNDED[token];
    return true;
  }
  if (Object.hasOwn(WEIGHT, token)) {
    style.fontWeight = WEIGHT[token];
    return true;
  }
  if (Object.hasOwn(SIZE, token)) {
    style.fontSize = SIZE[token];
    return true;
  }
  if (Object.hasOwn(SHADOW, token)) {
    style.boxShadow = SHADOW[token];
    return true;
  }
  if (Object.hasOwn(GAP, token)) {
    style.gap = GAP[token];
    return true;
  }
  if (Object.hasOwn(TRACKING, token)) {
    style.letterSpacing = TRACKING[token];
    return true;
  }
  if (token === "flex") {
    style.display = "flex";
    return true;
  }
  if (token === "flex-col") {
    style.flexDirection = "column";
    return true;
  }
  if (token === "flex-row") {
    style.flexDirection = "row";
    return true;
  }
  if (token === "items-center") {
    style.alignItems = "center";
    return true;
  }
  if (token === "justify-center") {
    style.justifyContent = "center";
    return true;
  }
  if (token === "justify-between") {
    style.justifyContent = "space-between";
    return true;
  }
  if (token === "w-full") {
    style.width = "100%";
    return true;
  }
  if (token === "uppercase") {
    style.textTransform = "uppercase";
    return true;
  }
  if (token === "normal-case") {
    style.textTransform = "none";
    return true;
  }
  return false;
}

export function interpret(input: string): {
  style: StyleMap;
  unknown: string[];
} {
  const style: StyleMap = {};
  const unknown: string[] = [];
  for (const token of tokenize(input)) {
    if (!paint(style, token)) unknown.push(token);
  }
  return { style, unknown };
}

export const supportedClasses = Array.from(FAMILY.keys());
