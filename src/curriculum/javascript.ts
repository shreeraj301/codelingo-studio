import type { Activity } from "./types"
export const javascriptActivities: Activity[] = [
  {
    "title": "Scale a spacing token",
    "group": "Values & expressions",
    "mode": 0,
    "engine": "logic",
    "task": "Double the spacing value.",
    "goal": "export default function solve(size) {\n  return size * 2\n}",
    "start": "export default function solve(size) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          4
        ],
        "want": 8,
        "data": [],
        "fail": false
      },
      {
        "args": [
          0
        ],
        "want": 0,
        "data": [],
        "fail": false
      },
      {
        "args": [
          -3
        ],
        "want": -6,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [4] first. Expected 8. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-scale-a-spacing-token",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Fix · Scale a spacing token",
    "group": "JS debug · Logic",
    "mode": 2,
    "engine": "logic",
    "task": "Double the spacing value.",
    "goal": "export default function solve(size) {\n  return size * 2\n}",
    "start": "export default function solve(size) {\n  return size + 2\n}",
    "cases": [
      {
        "args": [
          4
        ],
        "want": 8,
        "data": [],
        "fail": false
      },
      {
        "args": [
          0
        ],
        "want": 0,
        "data": [],
        "fail": false
      },
      {
        "args": [
          -3
        ],
        "want": -6,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [4] first. Expected 8. Trace the faulty expression against the boundary cases.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-2-fix-scale-a-spacing-token",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Convert minutes",
    "group": "Values & expressions",
    "mode": 0,
    "engine": "logic",
    "task": "Return minutes as hours, including fractions.",
    "goal": "export default function solve(minutes) {\n  return minutes / 60\n}",
    "start": "export default function solve(minutes) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          90
        ],
        "want": 1.5,
        "data": [],
        "fail": false
      },
      {
        "args": [
          0
        ],
        "want": 0,
        "data": [],
        "fail": false
      },
      {
        "args": [
          15
        ],
        "want": 0.25,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [90] first. Expected 1.5. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-convert-minutes",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Fix · Convert minutes",
    "group": "JS debug · Logic",
    "mode": 2,
    "engine": "logic",
    "task": "Return minutes as hours, including fractions.",
    "goal": "export default function solve(minutes) {\n  return minutes / 60\n}",
    "start": "export default function solve(minutes) {\n  return Math.floor(minutes / 60)\n}",
    "cases": [
      {
        "args": [
          90
        ],
        "want": 1.5,
        "data": [],
        "fail": false
      },
      {
        "args": [
          0
        ],
        "want": 0,
        "data": [],
        "fail": false
      },
      {
        "args": [
          15
        ],
        "want": 0.25,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [90] first. Expected 1.5. Trace the faulty expression against the boundary cases.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-2-fix-convert-minutes",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Find the remaining seats",
    "group": "Values & expressions",
    "mode": 0,
    "engine": "logic",
    "task": "Subtract occupied seats from capacity.",
    "goal": "export default function solve(capacity, taken) {\n  return capacity - taken\n}",
    "start": "export default function solve(capacity, taken) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          20,
          4
        ],
        "want": 16,
        "data": [],
        "fail": false
      },
      {
        "args": [
          5,
          5
        ],
        "want": 0,
        "data": [],
        "fail": false
      },
      {
        "args": [
          10,
          0
        ],
        "want": 10,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [20,4] first. Expected 16. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-find-the-remaining-seats",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Fix · Find the remaining seats",
    "group": "JS debug · Logic",
    "mode": 2,
    "engine": "logic",
    "task": "Subtract occupied seats from capacity.",
    "goal": "export default function solve(capacity, taken) {\n  return capacity - taken\n}",
    "start": "export default function solve(capacity, taken) {\n  return taken - capacity\n}",
    "cases": [
      {
        "args": [
          20,
          4
        ],
        "want": 16,
        "data": [],
        "fail": false
      },
      {
        "args": [
          5,
          5
        ],
        "want": 0,
        "data": [],
        "fail": false
      },
      {
        "args": [
          10,
          0
        ],
        "want": 10,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [20,4] first. Expected 16. Trace the faulty expression against the boundary cases.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-2-fix-find-the-remaining-seats",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Round a quote",
    "group": "Values & expressions",
    "mode": 0,
    "engine": "logic",
    "task": "Round to the nearest whole rupee.",
    "goal": "export default function solve(price) {\n  return Math.round(price)\n}",
    "start": "export default function solve(price) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          2.1
        ],
        "want": 2,
        "data": [],
        "fail": false
      },
      {
        "args": [
          8.8
        ],
        "want": 9,
        "data": [],
        "fail": false
      },
      {
        "args": [
          3.5
        ],
        "want": 4,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [2.1] first. Expected 2. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-round-a-quote",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Fix · Round a quote",
    "group": "JS debug · Logic",
    "mode": 2,
    "engine": "logic",
    "task": "Round to the nearest whole rupee.",
    "goal": "export default function solve(price) {\n  return Math.round(price)\n}",
    "start": "export default function solve(price) {\n  return Math.floor(price)\n}",
    "cases": [
      {
        "args": [
          2.1
        ],
        "want": 2,
        "data": [],
        "fail": false
      },
      {
        "args": [
          8.8
        ],
        "want": 9,
        "data": [],
        "fail": false
      },
      {
        "args": [
          3.5
        ],
        "want": 4,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [2.1] first. Expected 2. Trace the faulty expression against the boundary cases.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-2-fix-round-a-quote",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Format a measurement",
    "group": "Values & expressions",
    "mode": 0,
    "engine": "logic",
    "task": "Append px without a space.",
    "goal": "export default function solve(width) {\n  return width + 'px'\n}",
    "start": "export default function solve(width) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          16
        ],
        "want": "16px",
        "data": [],
        "fail": false
      },
      {
        "args": [
          0
        ],
        "want": "0px",
        "data": [],
        "fail": false
      },
      {
        "args": [
          1.5
        ],
        "want": "1.5px",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [16] first. Expected \"16px\". Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-format-a-measurement",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Fix · Format a measurement",
    "group": "JS debug · Logic",
    "mode": 2,
    "engine": "logic",
    "task": "Append px without a space.",
    "goal": "export default function solve(width) {\n  return width + 'px'\n}",
    "start": "export default function solve(width) {\n  return width + ' px'\n}",
    "cases": [
      {
        "args": [
          16
        ],
        "want": "16px",
        "data": [],
        "fail": false
      },
      {
        "args": [
          0
        ],
        "want": "0px",
        "data": [],
        "fail": false
      },
      {
        "args": [
          1.5
        ],
        "want": "1.5px",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [16] first. Expected \"16px\". Trace the faulty expression against the boundary cases.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-2-fix-format-a-measurement",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Detect an even column",
    "group": "Values & expressions",
    "mode": 0,
    "engine": "logic",
    "task": "Return true for even numbers.",
    "goal": "export default function solve(column) {\n  return column % 2 === 0\n}",
    "start": "export default function solve(column) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          2
        ],
        "want": true,
        "data": [],
        "fail": false
      },
      {
        "args": [
          3
        ],
        "want": false,
        "data": [],
        "fail": false
      },
      {
        "args": [
          0
        ],
        "want": true,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [2] first. Expected true. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-detect-an-even-column",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Fix · Detect an even column",
    "group": "JS debug · Logic",
    "mode": 2,
    "engine": "logic",
    "task": "Return true for even numbers.",
    "goal": "export default function solve(column) {\n  return column % 2 === 0\n}",
    "start": "export default function solve(column) {\n  return column % 2 === 1\n}",
    "cases": [
      {
        "args": [
          2
        ],
        "want": true,
        "data": [],
        "fail": false
      },
      {
        "args": [
          3
        ],
        "want": false,
        "data": [],
        "fail": false
      },
      {
        "args": [
          0
        ],
        "want": true,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [2] first. Expected true. Trace the faulty expression against the boundary cases.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-2-fix-detect-an-even-column",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Choose a layout",
    "group": "Decisions",
    "mode": 0,
    "engine": "logic",
    "task": "Return wide from 768px upwards, otherwise compact.",
    "goal": "export default function solve(width) {\n  return width >= 768 ? 'wide' : 'compact'\n}",
    "start": "export default function solve(width) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          768
        ],
        "want": "wide",
        "data": [],
        "fail": false
      },
      {
        "args": [
          400
        ],
        "want": "compact",
        "data": [],
        "fail": false
      },
      {
        "args": [
          980
        ],
        "want": "wide",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [768] first. Expected \"wide\". Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-choose-a-layout",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Fix · Choose a layout",
    "group": "JS debug · Logic",
    "mode": 2,
    "engine": "logic",
    "task": "Return wide from 768px upwards, otherwise compact.",
    "goal": "export default function solve(width) {\n  return width >= 768 ? 'wide' : 'compact'\n}",
    "start": "export default function solve(width) {\n  return width > 768 ? 'wide' : 'compact'\n}",
    "cases": [
      {
        "args": [
          768
        ],
        "want": "wide",
        "data": [],
        "fail": false
      },
      {
        "args": [
          400
        ],
        "want": "compact",
        "data": [],
        "fail": false
      },
      {
        "args": [
          980
        ],
        "want": "wide",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [768] first. Expected \"wide\". Trace the faulty expression against the boundary cases.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-2-fix-choose-a-layout",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Check edit access",
    "group": "Decisions",
    "mode": 0,
    "engine": "logic",
    "task": "Only an owner of an unlocked file may edit.",
    "goal": "export default function solve(owner, locked) {\n  return owner && !locked\n}",
    "start": "export default function solve(owner, locked) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          true,
          true
        ],
        "want": false,
        "data": [],
        "fail": false
      },
      {
        "args": [
          true,
          false
        ],
        "want": true,
        "data": [],
        "fail": false
      },
      {
        "args": [
          false,
          false
        ],
        "want": false,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [true,true] first. Expected false. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-check-edit-access",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Fix · Check edit access",
    "group": "JS debug · Logic",
    "mode": 2,
    "engine": "logic",
    "task": "Only an owner of an unlocked file may edit.",
    "goal": "export default function solve(owner, locked) {\n  return owner && !locked\n}",
    "start": "export default function solve(owner, locked) {\n  return owner || !locked\n}",
    "cases": [
      {
        "args": [
          true,
          true
        ],
        "want": false,
        "data": [],
        "fail": false
      },
      {
        "args": [
          true,
          false
        ],
        "want": true,
        "data": [],
        "fail": false
      },
      {
        "args": [
          false,
          false
        ],
        "want": false,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [true,true] first. Expected false. Trace the faulty expression against the boundary cases.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-2-fix-check-edit-access",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Set a default opacity",
    "group": "Decisions",
    "mode": 0,
    "engine": "logic",
    "task": "Use 1 only for null or undefined. Keep zero.",
    "goal": "export default function solve(value) {\n  return value ?? 1\n}",
    "start": "export default function solve(value) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          0
        ],
        "want": 0,
        "data": [],
        "fail": false
      },
      {
        "args": [
          null
        ],
        "want": 1,
        "data": [],
        "fail": false
      },
      {
        "args": [
          0.2
        ],
        "want": 0.2,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [0] first. Expected 0. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-set-a-default-opacity",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Fix · Set a default opacity",
    "group": "JS debug · Logic",
    "mode": 2,
    "engine": "logic",
    "task": "Use 1 only for null or undefined. Keep zero.",
    "goal": "export default function solve(value) {\n  return value ?? 1\n}",
    "start": "export default function solve(value) {\n  return value || 1\n}",
    "cases": [
      {
        "args": [
          0
        ],
        "want": 0,
        "data": [],
        "fail": false
      },
      {
        "args": [
          null
        ],
        "want": 1,
        "data": [],
        "fail": false
      },
      {
        "args": [
          0.2
        ],
        "want": 0.2,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [0] first. Expected 0. Trace the faulty expression against the boundary cases.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-2-fix-set-a-default-opacity",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Limit a slider",
    "group": "Decisions",
    "mode": 0,
    "engine": "logic",
    "task": "Clamp a value to the inclusive range 0 to 100.",
    "goal": "export default function solve(value) {\n  return Math.min(100, Math.max(0, value))\n}",
    "start": "export default function solve(value) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          125
        ],
        "want": 100,
        "data": [],
        "fail": false
      },
      {
        "args": [
          -2
        ],
        "want": 0,
        "data": [],
        "fail": false
      },
      {
        "args": [
          58
        ],
        "want": 58,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [125] first. Expected 100. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-limit-a-slider",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Fix · Limit a slider",
    "group": "JS debug · Logic",
    "mode": 2,
    "engine": "logic",
    "task": "Clamp a value to the inclusive range 0 to 100.",
    "goal": "export default function solve(value) {\n  return Math.min(100, Math.max(0, value))\n}",
    "start": "export default function solve(value) {\n  return Math.min(100, value)\n}",
    "cases": [
      {
        "args": [
          125
        ],
        "want": 100,
        "data": [],
        "fail": false
      },
      {
        "args": [
          -2
        ],
        "want": 0,
        "data": [],
        "fail": false
      },
      {
        "args": [
          58
        ],
        "want": 58,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [125] first. Expected 100. Trace the faulty expression against the boundary cases.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-2-fix-limit-a-slider",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Price a ticket",
    "group": "Decisions",
    "mode": 0,
    "engine": "logic",
    "task": "Under 6 costs 0, under 18 costs 50, adults pay 100.",
    "goal": "export default function solve(age) {\n  return age < 6 ? 0 : age < 18 ? 50 : 100\n}",
    "start": "export default function solve(age) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          5
        ],
        "want": 0,
        "data": [],
        "fail": false
      },
      {
        "args": [
          6
        ],
        "want": 50,
        "data": [],
        "fail": false
      },
      {
        "args": [
          18
        ],
        "want": 100,
        "data": [],
        "fail": false
      },
      {
        "args": [
          14
        ],
        "want": 50,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [5] first. Expected 0. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-price-a-ticket",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Fix · Price a ticket",
    "group": "JS debug · Logic",
    "mode": 2,
    "engine": "logic",
    "task": "Under 6 costs 0, under 18 costs 50, adults pay 100.",
    "goal": "export default function solve(age) {\n  return age < 6 ? 0 : age < 18 ? 50 : 100\n}",
    "start": "export default function solve(age) {\n  return age <= 6 ? 0 : age <= 18 ? 50 : 100\n}",
    "cases": [
      {
        "args": [
          5
        ],
        "want": 0,
        "data": [],
        "fail": false
      },
      {
        "args": [
          6
        ],
        "want": 50,
        "data": [],
        "fail": false
      },
      {
        "args": [
          18
        ],
        "want": 100,
        "data": [],
        "fail": false
      },
      {
        "args": [
          14
        ],
        "want": 50,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [5] first. Expected 0. Trace the faulty expression against the boundary cases.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-2-fix-price-a-ticket",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Map a status",
    "group": "Decisions",
    "mode": 0,
    "engine": "logic",
    "task": "Map 200 to Ready, 404 to Missing and everything else to Retry.",
    "goal": "export default function solve(code) {\n  return ({200:'Ready',404:'Missing'})[code] ?? 'Retry'\n}",
    "start": "export default function solve(code) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          200
        ],
        "want": "Ready",
        "data": [],
        "fail": false
      },
      {
        "args": [
          404
        ],
        "want": "Missing",
        "data": [],
        "fail": false
      },
      {
        "args": [
          503
        ],
        "want": "Retry",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [200] first. Expected \"Ready\". Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-map-a-status",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Fix · Map a status",
    "group": "JS debug · Logic",
    "mode": 2,
    "engine": "logic",
    "task": "Map 200 to Ready, 404 to Missing and everything else to Retry.",
    "goal": "export default function solve(code) {\n  return ({200:'Ready',404:'Missing'})[code] ?? 'Retry'\n}",
    "start": "export default function solve(code) {\n  return code === 200 ? 'Ready' : 'Missing'\n}",
    "cases": [
      {
        "args": [
          200
        ],
        "want": "Ready",
        "data": [],
        "fail": false
      },
      {
        "args": [
          404
        ],
        "want": "Missing",
        "data": [],
        "fail": false
      },
      {
        "args": [
          503
        ],
        "want": "Retry",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [200] first. Expected \"Ready\". Trace the faulty expression against the boundary cases.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-2-fix-map-a-status",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Clean a handle",
    "group": "Text & functions",
    "mode": 0,
    "engine": "logic",
    "task": "Trim both ends and convert to lowercase.",
    "goal": "export default function solve(name) {\n  return name.trim().toLowerCase()\n}",
    "start": "export default function solve(name) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          " Mira "
        ],
        "want": "mira",
        "data": [],
        "fail": false
      },
      {
        "args": [
          "AB"
        ],
        "want": "ab",
        "data": [],
        "fail": false
      },
      {
        "args": [
          " "
        ],
        "want": "",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [\" Mira \"] first. Expected \"mira\". Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-clean-a-handle",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Fix · Clean a handle",
    "group": "JS debug · Collections",
    "mode": 2,
    "engine": "logic",
    "task": "Trim both ends and convert to lowercase.",
    "goal": "export default function solve(name) {\n  return name.trim().toLowerCase()\n}",
    "start": "export default function solve(name) {\n  return name.toLowerCase()\n}",
    "cases": [
      {
        "args": [
          " Mira "
        ],
        "want": "mira",
        "data": [],
        "fail": false
      },
      {
        "args": [
          "AB"
        ],
        "want": "ab",
        "data": [],
        "fail": false
      },
      {
        "args": [
          " "
        ],
        "want": "",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [\" Mira \"] first. Expected \"mira\". Trace the faulty expression against the boundary cases.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-2-fix-clean-a-handle",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Read initials",
    "group": "Text & functions",
    "mode": 0,
    "engine": "logic",
    "task": "Return the first letter of each space-separated word in uppercase. Ignore extra spaces.",
    "goal": "export default function solve(name) {\n  return name.split(' ').filter(Boolean).map(s => s[0].toUpperCase()).join('')\n}",
    "start": "export default function solve(name) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          "mira shah"
        ],
        "want": "MS",
        "data": [],
        "fail": false
      },
      {
        "args": [
          "  new  york "
        ],
        "want": "NY",
        "data": [],
        "fail": false
      },
      {
        "args": [
          ""
        ],
        "want": "",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [\"mira shah\"] first. Expected \"MS\". Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-read-initials",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Fix · Read initials",
    "group": "JS debug · Collections",
    "mode": 2,
    "engine": "logic",
    "task": "Return the first letter of each space-separated word in uppercase. Ignore extra spaces.",
    "goal": "export default function solve(name) {\n  return name.split(' ').filter(Boolean).map(s => s[0].toUpperCase()).join('')\n}",
    "start": "export default function solve(name) {\n  return name.slice(0,2).toUpperCase()\n}",
    "cases": [
      {
        "args": [
          "mira shah"
        ],
        "want": "MS",
        "data": [],
        "fail": false
      },
      {
        "args": [
          "  new  york "
        ],
        "want": "NY",
        "data": [],
        "fail": false
      },
      {
        "args": [
          ""
        ],
        "want": "",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [\"mira shah\"] first. Expected \"MS\". Trace the faulty expression against the boundary cases.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-2-fix-read-initials",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Build a slug",
    "group": "Text & functions",
    "mode": 0,
    "engine": "logic",
    "task": "Lowercase the title and join words with a single hyphen.",
    "goal": "export default function solve(title) {\n  return title.trim().toLowerCase().split(/\\s+/).join('-')\n}",
    "start": "export default function solve(title) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          " My First Post "
        ],
        "want": "my-first-post",
        "data": [],
        "fail": false
      },
      {
        "args": [
          "A  B"
        ],
        "want": "a-b",
        "data": [],
        "fail": false
      },
      {
        "args": [
          "Go"
        ],
        "want": "go",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [\" My First Post \"] first. Expected \"my-first-post\". Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-build-a-slug",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Fix · Build a slug",
    "group": "JS debug · Collections",
    "mode": 2,
    "engine": "logic",
    "task": "Lowercase the title and join words with a single hyphen.",
    "goal": "export default function solve(title) {\n  return title.trim().toLowerCase().split(/\\s+/).join('-')\n}",
    "start": "export default function solve(title) {\n  return title.toLowerCase().replace(' ','-')\n}",
    "cases": [
      {
        "args": [
          " My First Post "
        ],
        "want": "my-first-post",
        "data": [],
        "fail": false
      },
      {
        "args": [
          "A  B"
        ],
        "want": "a-b",
        "data": [],
        "fail": false
      },
      {
        "args": [
          "Go"
        ],
        "want": "go",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [\" My First Post \"] first. Expected \"my-first-post\". Trace the faulty expression against the boundary cases.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-2-fix-build-a-slug",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Validate a label",
    "group": "Text & functions",
    "mode": 0,
    "engine": "logic",
    "task": "Return true when the trimmed text has 1 to 20 characters.",
    "goal": "export default function solve(label) {\n  return label.trim().length > 0 && label.trim().length <= 20\n}",
    "start": "export default function solve(label) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          " "
        ],
        "want": false,
        "data": [],
        "fail": false
      },
      {
        "args": [
          "Go"
        ],
        "want": true,
        "data": [],
        "fail": false
      },
      {
        "args": [
          "A very very long label"
        ],
        "want": false,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [\" \"] first. Expected false. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-validate-a-label",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Fix · Validate a label",
    "group": "JS debug · Collections",
    "mode": 2,
    "engine": "logic",
    "task": "Return true when the trimmed text has 1 to 20 characters.",
    "goal": "export default function solve(label) {\n  return label.trim().length > 0 && label.trim().length <= 20\n}",
    "start": "export default function solve(label) {\n  return label.length >= 1\n}",
    "cases": [
      {
        "args": [
          " "
        ],
        "want": false,
        "data": [],
        "fail": false
      },
      {
        "args": [
          "Go"
        ],
        "want": true,
        "data": [],
        "fail": false
      },
      {
        "args": [
          "A very very long label"
        ],
        "want": false,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [\" \"] first. Expected false. Trace the faulty expression against the boundary cases.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-2-fix-validate-a-label",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Format an invoice ID",
    "group": "Text & functions",
    "mode": 0,
    "engine": "logic",
    "task": "Prefix INV- and pad the number to at least four digits.",
    "goal": "export default function solve(id) {\n  return 'INV-' + String(id).padStart(4, '0')\n}",
    "start": "export default function solve(id) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          8
        ],
        "want": "INV-0008",
        "data": [],
        "fail": false
      },
      {
        "args": [
          12345
        ],
        "want": "INV-12345",
        "data": [],
        "fail": false
      },
      {
        "args": [
          0
        ],
        "want": "INV-0000",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [8] first. Expected \"INV-0008\". Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-format-an-invoice-id",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Fix · Format an invoice ID",
    "group": "JS debug · Collections",
    "mode": 2,
    "engine": "logic",
    "task": "Prefix INV- and pad the number to at least four digits.",
    "goal": "export default function solve(id) {\n  return 'INV-' + String(id).padStart(4, '0')\n}",
    "start": "export default function solve(id) {\n  return  'INV-000' + id\n}",
    "cases": [
      {
        "args": [
          8
        ],
        "want": "INV-0008",
        "data": [],
        "fail": false
      },
      {
        "args": [
          12345
        ],
        "want": "INV-12345",
        "data": [],
        "fail": false
      },
      {
        "args": [
          0
        ],
        "want": "INV-0000",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [8] first. Expected \"INV-0008\". Trace the faulty expression against the boundary cases.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-2-fix-format-an-invoice-id",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Compose a greeting",
    "group": "Text & functions",
    "mode": 0,
    "engine": "logic",
    "task": "Before noon use Morning, otherwise Hello. Add a comma, a space and the name.",
    "goal": "export default function solve(name, hour) {\n  return (hour < 12 ? 'Morning' : 'Hello') + ', ' + name\n}",
    "start": "export default function solve(name, hour) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          "Ari",
          11
        ],
        "want": "Morning, Ari",
        "data": [],
        "fail": false
      },
      {
        "args": [
          "Uma",
          12
        ],
        "want": "Hello, Uma",
        "data": [],
        "fail": false
      },
      {
        "args": [
          "Dev",
          20
        ],
        "want": "Hello, Dev",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [\"Ari\",11] first. Expected \"Morning, Ari\". Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-compose-a-greeting",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Fix · Compose a greeting",
    "group": "JS debug · Collections",
    "mode": 2,
    "engine": "logic",
    "task": "Before noon use Morning, otherwise Hello. Add a comma, a space and the name.",
    "goal": "export default function solve(name, hour) {\n  return (hour < 12 ? 'Morning' : 'Hello') + ', ' + name\n}",
    "start": "export default function solve(name, hour) {\n  return  'Hello, ' + name\n}",
    "cases": [
      {
        "args": [
          "Ari",
          11
        ],
        "want": "Morning, Ari",
        "data": [],
        "fail": false
      },
      {
        "args": [
          "Uma",
          12
        ],
        "want": "Hello, Uma",
        "data": [],
        "fail": false
      },
      {
        "args": [
          "Dev",
          20
        ],
        "want": "Hello, Dev",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [\"Ari\",11] first. Expected \"Morning, Ari\". Trace the faulty expression against the boundary cases.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-2-fix-compose-a-greeting",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Generate a sequence",
    "group": "Loops & collections",
    "mode": 0,
    "engine": "logic",
    "task": "Return the integers from 1 through count in order.",
    "goal": "export default function solve(count) {\n  return Array.from({length: count}, (_, i) => i + 1)\n}",
    "start": "export default function solve(count) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          3
        ],
        "want": [
          1,
          2,
          3
        ],
        "data": [],
        "fail": false
      },
      {
        "args": [
          0
        ],
        "want": [],
        "data": [],
        "fail": false
      },
      {
        "args": [
          1
        ],
        "want": [
          1
        ],
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [3] first. Expected [1,2,3]. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-generate-a-sequence",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Fix · Generate a sequence",
    "group": "JS debug · Collections",
    "mode": 2,
    "engine": "logic",
    "task": "Return the integers from 1 through count in order.",
    "goal": "export default function solve(count) {\n  return Array.from({length: count}, (_, i) => i + 1)\n}",
    "start": "export default function solve(count) {\n  return Array.from({length:count},(_,i)=>i)\n}",
    "cases": [
      {
        "args": [
          3
        ],
        "want": [
          1,
          2,
          3
        ],
        "data": [],
        "fail": false
      },
      {
        "args": [
          0
        ],
        "want": [],
        "data": [],
        "fail": false
      },
      {
        "args": [
          1
        ],
        "want": [
          1
        ],
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [3] first. Expected [1,2,3]. Trace the faulty expression against the boundary cases.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-2-fix-generate-a-sequence",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Total an invoice",
    "group": "Loops & collections",
    "mode": 0,
    "engine": "logic",
    "task": "Sum every price. An empty invoice is zero.",
    "goal": "export default function solve(prices) {\n  return prices.reduce((total,n) => total + n, 0)\n}",
    "start": "export default function solve(prices) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          [
            4,
            2,
            7
          ]
        ],
        "want": 13,
        "data": [],
        "fail": false
      },
      {
        "args": [
          []
        ],
        "want": 0,
        "data": [],
        "fail": false
      },
      {
        "args": [
          [
            8
          ]
        ],
        "want": 8,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[4,2,7]] first. Expected 13. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-total-an-invoice",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Fix · Total an invoice",
    "group": "JS debug · Collections",
    "mode": 2,
    "engine": "logic",
    "task": "Sum every price. An empty invoice is zero.",
    "goal": "export default function solve(prices) {\n  return prices.reduce((total,n) => total + n, 0)\n}",
    "start": "export default function solve(prices) {\n  return prices.reduce((a,b)=>a+b,1)\n}",
    "cases": [
      {
        "args": [
          [
            4,
            2,
            7
          ]
        ],
        "want": 13,
        "data": [],
        "fail": false
      },
      {
        "args": [
          []
        ],
        "want": 0,
        "data": [],
        "fail": false
      },
      {
        "args": [
          [
            8
          ]
        ],
        "want": 8,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[4,2,7]] first. Expected 13. Trace the faulty expression against the boundary cases.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-2-fix-total-an-invoice",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Find the largest width",
    "group": "Loops & collections",
    "mode": 0,
    "engine": "logic",
    "task": "Return the largest width or null for an empty list.",
    "goal": "export default function solve(widths) {\n  return widths.length ? Math.max(...widths) : null\n}",
    "start": "export default function solve(widths) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          [
            20,
            80,
            40
          ]
        ],
        "want": 80,
        "data": [],
        "fail": false
      },
      {
        "args": [
          []
        ],
        "want": null,
        "data": [],
        "fail": false
      },
      {
        "args": [
          [
            0
          ]
        ],
        "want": 0,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[20,80,40]] first. Expected 80. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-find-the-largest-width",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Fix · Find the largest width",
    "group": "JS debug · Collections",
    "mode": 2,
    "engine": "logic",
    "task": "Return the largest width or null for an empty list.",
    "goal": "export default function solve(widths) {\n  return widths.length ? Math.max(...widths) : null\n}",
    "start": "export default function solve(widths) {\n  return Math.max(0,...widths)\n}",
    "cases": [
      {
        "args": [
          [
            20,
            80,
            40
          ]
        ],
        "want": 80,
        "data": [],
        "fail": false
      },
      {
        "args": [
          []
        ],
        "want": null,
        "data": [],
        "fail": false
      },
      {
        "args": [
          [
            0
          ]
        ],
        "want": 0,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[20,80,40]] first. Expected 80. Trace the faulty expression against the boundary cases.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-2-fix-find-the-largest-width",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Remove duplicate tags",
    "group": "Loops & collections",
    "mode": 0,
    "engine": "logic",
    "task": "Keep each tag once, in first-seen order.",
    "goal": "export default function solve(tags) {\n  return [...new Set(tags)]\n}",
    "start": "export default function solve(tags) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          [
            "b",
            "a",
            "b"
          ]
        ],
        "want": [
          "b",
          "a"
        ],
        "data": [],
        "fail": false
      },
      {
        "args": [
          []
        ],
        "want": [],
        "data": [],
        "fail": false
      },
      {
        "args": [
          [
            "a",
            "a"
          ]
        ],
        "want": [
          "a"
        ],
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[\"b\",\"a\",\"b\"]] first. Expected [\"b\",\"a\"]. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-remove-duplicate-tags",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Fix · Remove duplicate tags",
    "group": "JS debug · Collections",
    "mode": 2,
    "engine": "logic",
    "task": "Keep each tag once, in first-seen order.",
    "goal": "export default function solve(tags) {\n  return [...new Set(tags)]\n}",
    "start": "export default function solve(tags) {\n  return tags.filter((tag,i)=>tag!==tags[i-1])\n}",
    "cases": [
      {
        "args": [
          [
            "b",
            "a",
            "b"
          ]
        ],
        "want": [
          "b",
          "a"
        ],
        "data": [],
        "fail": false
      },
      {
        "args": [
          []
        ],
        "want": [],
        "data": [],
        "fail": false
      },
      {
        "args": [
          [
            "a",
            "a"
          ]
        ],
        "want": [
          "a"
        ],
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[\"b\",\"a\",\"b\"]] first. Expected [\"b\",\"a\"]. Trace the faulty expression against the boundary cases.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-2-fix-remove-duplicate-tags",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Reverse the order",
    "group": "Loops & collections",
    "mode": 0,
    "engine": "logic",
    "task": "Return the list in reverse order.",
    "goal": "export default function solve(items) {\n  return [...items].reverse()\n}",
    "start": "export default function solve(items) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          [
            1,
            3,
            2
          ]
        ],
        "want": [
          2,
          3,
          1
        ],
        "data": [],
        "fail": false
      },
      {
        "args": [
          []
        ],
        "want": [],
        "data": [],
        "fail": false
      },
      {
        "args": [
          [
            4
          ]
        ],
        "want": [
          4
        ],
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[1,3,2]] first. Expected [2,3,1]. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-reverse-the-order",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Split into pairs",
    "group": "Loops & collections",
    "mode": 0,
    "engine": "logic",
    "task": "Group consecutive items into pairs. Keep a final odd item in its own array.",
    "goal": "export default function solve(items) {\n  return Array.from({length:Math.ceil(items.length/2)},(_,i)=>items.slice(i*2,i*2+2))\n}",
    "start": "export default function solve(items) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          [
            1,
            2,
            3
          ]
        ],
        "want": [
          [
            1,
            2
          ],
          [
            3
          ]
        ],
        "data": [],
        "fail": false
      },
      {
        "args": [
          []
        ],
        "want": [],
        "data": [],
        "fail": false
      },
      {
        "args": [
          [
            1,
            2,
            3,
            4
          ]
        ],
        "want": [
          [
            1,
            2
          ],
          [
            3,
            4
          ]
        ],
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[1,2,3]] first. Expected [[1,2],[3]]. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-split-into-pairs",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Read the city",
    "group": "Objects & arrays",
    "mode": 0,
    "engine": "logic",
    "task": "Return user.address.city or Unknown when missing.",
    "goal": "export default function solve(user) {\n  return user.address?.city ?? 'Unknown'\n}",
    "start": "export default function solve(user) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          {
            "address": {
              "city": "Pune"
            }
          }
        ],
        "want": "Pune",
        "data": [],
        "fail": false
      },
      {
        "args": [
          {}
        ],
        "want": "Unknown",
        "data": [],
        "fail": false
      },
      {
        "args": [
          {
            "address": null
          }
        ],
        "want": "Unknown",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [{\"address\":{\"city\":\"Pune\"}}] first. Expected \"Pune\". Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-read-the-city",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Rename a project",
    "group": "Objects & arrays",
    "mode": 0,
    "engine": "logic",
    "task": "Return a copy with the new name. Keep every other property.",
    "goal": "export default function solve(project, name) {\n  return ({...project, name})\n}",
    "start": "export default function solve(project, name) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          {
            "id": 1,
            "name": "Old"
          },
          "New"
        ],
        "want": {
          "id": 1,
          "name": "New"
        },
        "data": [],
        "fail": false
      },
      {
        "args": [
          {},
          "A"
        ],
        "want": {
          "name": "A"
        },
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [{\"id\":1,\"name\":\"Old\"},\"New\"] first. Expected {\"id\":1,\"name\":\"New\"}. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-rename-a-project",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "List project titles",
    "group": "Objects & arrays",
    "mode": 0,
    "engine": "logic",
    "task": "Extract each title in order.",
    "goal": "export default function solve(rows) {\n  return rows.map(row=>row.title)\n}",
    "start": "export default function solve(rows) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          [
            {
              "title": "Tea"
            },
            {
              "title": "Ink"
            }
          ]
        ],
        "want": [
          "Tea",
          "Ink"
        ],
        "data": [],
        "fail": false
      },
      {
        "args": [
          []
        ],
        "want": [],
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[{\"title\":\"Tea\"},{\"title\":\"Ink\"}]] first. Expected [\"Tea\",\"Ink\"]. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-list-project-titles",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Find by ID",
    "group": "Objects & arrays",
    "mode": 0,
    "engine": "logic",
    "task": "Return the matching row or null.",
    "goal": "export default function solve(rows, id) {\n  return rows.find(row=>row.id===id) ?? null\n}",
    "start": "export default function solve(rows, id) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          [
            {
              "id": 3
            },
            {
              "id": 4
            }
          ],
          4
        ],
        "want": {
          "id": 4
        },
        "data": [],
        "fail": false
      },
      {
        "args": [
          [
            {
              "id": 2
            }
          ],
          5
        ],
        "want": null,
        "data": [],
        "fail": false
      },
      {
        "args": [
          [],
          2
        ],
        "want": null,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[{\"id\":3},{\"id\":4}],4] first. Expected {\"id\":4}. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-find-by-id",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Count active tasks",
    "group": "Objects & arrays",
    "mode": 0,
    "engine": "logic",
    "task": "Count tasks with done set to false.",
    "goal": "export default function solve(tasks) {\n  return tasks.filter(t=>!t.done).length\n}",
    "start": "export default function solve(tasks) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          [
            {
              "done": true
            },
            {
              "done": false
            }
          ]
        ],
        "want": 1,
        "data": [],
        "fail": false
      },
      {
        "args": [
          []
        ],
        "want": 0,
        "data": [],
        "fail": false
      },
      {
        "args": [
          [
            {
              "done": false
            },
            {
              "done": false
            }
          ]
        ],
        "want": 2,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[{\"done\":true},{\"done\":false}]] first. Expected 1. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-count-active-tasks",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Sort by price",
    "group": "Objects & arrays",
    "mode": 0,
    "engine": "logic",
    "task": "Return rows in ascending numeric price order.",
    "goal": "export default function solve(rows) {\n  return [...rows].sort((a,b)=>a.price-b.price)\n}",
    "start": "export default function solve(rows) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          [
            {
              "price": 20
            },
            {
              "price": 3
            }
          ]
        ],
        "want": [
          {
            "price": 3
          },
          {
            "price": 20
          }
        ],
        "data": [],
        "fail": false
      },
      {
        "args": [
          []
        ],
        "want": [],
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[{\"price\":20},{\"price\":3}]] first. Expected [{\"price\":3},{\"price\":20}]. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-sort-by-price",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Calculate a basket",
    "group": "Data pipelines",
    "mode": 0,
    "engine": "logic",
    "task": "Sum price times quantity for every row.",
    "goal": "export default function solve(rows) {\n  return rows.reduce((sum,r)=>sum+r.price*r.qty,0)\n}",
    "start": "export default function solve(rows) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          [
            {
              "price": 5,
              "qty": 3
            },
            {
              "price": 4,
              "qty": 1
            }
          ]
        ],
        "want": 19,
        "data": [],
        "fail": false
      },
      {
        "args": [
          []
        ],
        "want": 0,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[{\"price\":5,\"qty\":3},{\"price\":4,\"qty\":1}]] first. Expected 19. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-calculate-a-basket",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Group by status",
    "group": "Data pipelines",
    "mode": 0,
    "engine": "logic",
    "task": "Return an object mapping each status to its count.",
    "goal": "export default function solve(rows) {\n  return rows.reduce((map,r)=>({...map,[r.status]:(map[r.status]??0)+1}),{})\n}",
    "start": "export default function solve(rows) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          [
            {
              "status": "open"
            },
            {
              "status": "open"
            },
            {
              "status": "new"
            }
          ]
        ],
        "want": {
          "open": 2,
          "new": 1
        },
        "data": [],
        "fail": false
      },
      {
        "args": [
          []
        ],
        "want": {},
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[{\"status\":\"open\"},{\"status\":\"open\"},{\"status\":\"new\"}]] first. Expected {\"open\":2,\"new\":1}. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-group-by-status",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Flatten navigation",
    "group": "Data pipelines",
    "mode": 0,
    "engine": "logic",
    "task": "Collect all items from each group into one array.",
    "goal": "export default function solve(groups) {\n  return groups.flatMap(group=>group.items)\n}",
    "start": "export default function solve(groups) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          [
            {
              "items": [
                1,
                2
              ]
            },
            {
              "items": [
                3
              ]
            }
          ]
        ],
        "want": [
          1,
          2,
          3
        ],
        "data": [],
        "fail": false
      },
      {
        "args": [
          []
        ],
        "want": [],
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[{\"items\":[1,2]},{\"items\":[3]}]] first. Expected [1,2,3]. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-flatten-navigation",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Check availability",
    "group": "Data pipelines",
    "mode": 0,
    "engine": "logic",
    "task": "Return true if any item has stock above zero.",
    "goal": "export default function solve(items) {\n  return items.some(item=>item.stock>0)\n}",
    "start": "export default function solve(items) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          [
            {
              "stock": 0
            },
            {
              "stock": 2
            }
          ]
        ],
        "want": true,
        "data": [],
        "fail": false
      },
      {
        "args": [
          []
        ],
        "want": false,
        "data": [],
        "fail": false
      },
      {
        "args": [
          [
            {
              "stock": 0
            }
          ]
        ],
        "want": false,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[{\"stock\":0},{\"stock\":2}]] first. Expected true. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-check-availability",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Approve a batch",
    "group": "Data pipelines",
    "mode": 0,
    "engine": "logic",
    "task": "Require a nonempty list with every value positive.",
    "goal": "export default function solve(values) {\n  return values.length > 0 && values.every(n=>n>0)\n}",
    "start": "export default function solve(values) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          []
        ],
        "want": false,
        "data": [],
        "fail": false
      },
      {
        "args": [
          [
            2,
            3
          ]
        ],
        "want": true,
        "data": [],
        "fail": false
      },
      {
        "args": [
          [
            1,
            0
          ]
        ],
        "want": false,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[]] first. Expected false. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-approve-a-batch",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Paginate results",
    "group": "Data pipelines",
    "mode": 0,
    "engine": "logic",
    "task": "Return one page of rows. Page numbering starts at 1.",
    "goal": "export default function solve(rows, page, size) {\n  return rows.slice((page-1)*size,page*size)\n}",
    "start": "export default function solve(rows, page, size) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          [
            1,
            2,
            3
          ],
          2,
          2
        ],
        "want": [
          3
        ],
        "data": [],
        "fail": false
      },
      {
        "args": [
          [
            4,
            5
          ],
          1,
          1
        ],
        "want": [
          4
        ],
        "data": [],
        "fail": false
      },
      {
        "args": [
          [],
          2,
          3
        ],
        "want": [],
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[1,2,3],2,2] first. Expected [3]. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-paginate-results",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Toggle membership",
    "group": "State & storage",
    "mode": 0,
    "engine": "logic",
    "task": "Remove an existing ID or append a missing ID.",
    "goal": "export default function solve(ids, id) {\n  return ids.includes(id)?ids.filter(n=>n!==id):[...ids,id]\n}",
    "start": "export default function solve(ids, id) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          [
            1,
            2
          ],
          2
        ],
        "want": [
          1
        ],
        "data": [],
        "fail": false
      },
      {
        "args": [
          [
            1
          ],
          2
        ],
        "want": [
          1,
          2
        ],
        "data": [],
        "fail": false
      },
      {
        "args": [
          [],
          1
        ],
        "want": [
          1
        ],
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[1,2],2] first. Expected [1]. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-toggle-membership",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Apply a counter event",
    "group": "State & storage",
    "mode": 0,
    "engine": "logic",
    "task": "Handle add and reset. Ignore other events.",
    "goal": "export default function solve(count, event) {\n  return event==='add'?count+1:event==='reset'?0:count\n}",
    "start": "export default function solve(count, event) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          2,
          "add"
        ],
        "want": 3,
        "data": [],
        "fail": false
      },
      {
        "args": [
          9,
          "reset"
        ],
        "want": 0,
        "data": [],
        "fail": false
      },
      {
        "args": [
          3,
          "skip"
        ],
        "want": 3,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [2,\"add\"] first. Expected 3. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-apply-a-counter-event",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Encode preferences",
    "group": "State & storage",
    "mode": 0,
    "engine": "logic",
    "task": "Return compact JSON text for the object.",
    "goal": "export default function solve(settings) {\n  return JSON.stringify(settings)\n}",
    "start": "export default function solve(settings) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          {
            "dark": true
          }
        ],
        "want": "{\"dark\":true}",
        "data": [],
        "fail": false
      },
      {
        "args": [
          {}
        ],
        "want": "{}",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [{\"dark\":true}] first. Expected \"{\\\"dark\\\":true}\". Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-encode-preferences",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Recover a draft",
    "group": "State & storage",
    "mode": 0,
    "engine": "logic",
    "task": "Parse valid JSON. Return null when parsing fails.",
    "goal": "export default function solve(text) {\n  return (()=>{try{return JSON.parse(text)}catch{return null}})()\n}",
    "start": "export default function solve(text) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          "[1,2]"
        ],
        "want": [
          1,
          2
        ],
        "data": [],
        "fail": false
      },
      {
        "args": [
          "bad"
        ],
        "want": null,
        "data": [],
        "fail": false
      },
      {
        "args": [
          "false"
        ],
        "want": false,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [\"[1,2]\"] first. Expected [1,2]. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-recover-a-draft",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Remember the theme",
    "group": "State & storage",
    "mode": 0,
    "engine": "logic",
    "task": "Write theme to localStorage under theme and return the stored string.",
    "goal": "export default function solve(theme) {\n  return (localStorage.setItem('theme',theme),localStorage.getItem('theme'))\n}",
    "start": "export default function solve(theme) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          "dark"
        ],
        "want": "dark",
        "data": [],
        "fail": false,
        "storage": {
          "theme": "dark"
        }
      },
      {
        "args": [
          3
        ],
        "want": "3",
        "data": [],
        "fail": false,
        "storage": {
          "theme": "3"
        }
      }
    ],
    "why": "Try [\"dark\"] first. Expected \"dark\". Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-remember-the-theme",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Count visits",
    "group": "State & storage",
    "mode": 0,
    "engine": "logic",
    "task": "Save one more visit under visits in localStorage and return the numeric count.",
    "goal": "export default function solve(visits) {\n  return (localStorage.setItem('visits',visits+1),Number(localStorage.getItem('visits')))\n}",
    "start": "export default function solve(visits) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          0
        ],
        "want": 1,
        "data": [],
        "fail": false,
        "storage": {
          "visits": "1"
        }
      },
      {
        "args": [
          5
        ],
        "want": 6,
        "data": [],
        "fail": false,
        "storage": {
          "visits": "6"
        }
      }
    ],
    "why": "Try [0] first. Expected 1. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-count-visits",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Resolve a value",
    "group": "Async & modules",
    "mode": 0,
    "engine": "logic",
    "task": "Await Promise.resolve(value) and return its double.",
    "goal": "export default async function solve(value) {\n  return (await Promise.resolve(value))*2\n}",
    "start": "export default async function solve(value) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          3
        ],
        "want": 6,
        "data": [],
        "fail": false
      },
      {
        "args": [
          0
        ],
        "want": 0,
        "data": [],
        "fail": false
      },
      {
        "args": [
          -2
        ],
        "want": -4,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [3] first. Expected 6. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-resolve-a-value",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Load names",
    "group": "Async & modules",
    "mode": 0,
    "engine": "logic",
    "task": "Fetch the supplied URL and return the name of each JSON row.",
    "goal": "export default async function solve(url) {\n  return (await (await fetch(url)).json()).map(row=>row.name)\n}",
    "start": "export default async function solve(url) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          "/people"
        ],
        "want": [
          "Ari",
          "Bo"
        ],
        "data": [
          {
            "name": "Ari"
          },
          {
            "name": "Bo"
          }
        ],
        "fail": false
      },
      {
        "args": [
          "/empty"
        ],
        "want": [],
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [\"/people\"] first. Expected [\"Ari\",\"Bo\"]. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-load-names",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Request a count",
    "group": "Async & modules",
    "mode": 0,
    "engine": "logic",
    "task": "Return the length of the JSON array from fetch(url).",
    "goal": "export default async function solve(url) {\n  return (await (await fetch(url)).json()).length\n}",
    "start": "export default async function solve(url) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          "/people"
        ],
        "want": 2,
        "data": [
          {
            "name": "Ari"
          },
          {
            "name": "Bo"
          }
        ],
        "fail": false
      },
      {
        "args": [
          "/empty"
        ],
        "want": 0,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [\"/people\"] first. Expected 2. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-request-a-count",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Handle offline data",
    "group": "Async & modules",
    "mode": 0,
    "engine": "logic",
    "task": "Return the fetched JSON or an empty array if the request fails.",
    "goal": "export default async function solve(url) {\n  return await fetch(url).then(r=>r.json()).catch(()=>[])\n}",
    "start": "export default async function solve(url) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          "/offline"
        ],
        "want": [],
        "data": [],
        "fail": true
      },
      {
        "args": [
          "/people"
        ],
        "want": [
          {
            "name": "Ari"
          },
          {
            "name": "Bo"
          }
        ],
        "data": [
          {
            "name": "Ari"
          },
          {
            "name": "Bo"
          }
        ],
        "fail": false
      }
    ],
    "why": "Try [\"/offline\"] first. Expected []. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-handle-offline-data",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Combine promises",
    "group": "Async & modules",
    "mode": 0,
    "engine": "logic",
    "task": "Resolve each value plus one in parallel, preserving order.",
    "goal": "export default async function solve(values) {\n  return await Promise.all(values.map(async n=>n+1))\n}",
    "start": "export default async function solve(values) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          [
            3,
            1
          ]
        ],
        "want": [
          4,
          2
        ],
        "data": [],
        "fail": false
      },
      {
        "args": [
          []
        ],
        "want": [],
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[3,1]] first. Expected [4,2]. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-0-combine-promises",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Import a tax rate",
    "group": "Async & modules",
    "mode": 0,
    "engine": "logic",
    "task": "Use rate from data.js to calculate the total including tax. Round to a whole number.",
    "goal": "import { rate } from \"./data\"\n\nexport default async function solve(amount) {\n  return Math.round(amount*(1+rate))\n}",
    "start": "import { rate } from \"./data\"\n\nexport default async function solve(amount) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          100
        ],
        "want": 118,
        "data": [],
        "fail": false
      },
      {
        "args": [
          0
        ],
        "want": 0,
        "data": [],
        "fail": false
      },
      {
        "args": [
          50
        ],
        "want": 59,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [100] first. Expected 118. Compare each value before and after the transformation.",
    "extra": {
      "data.js": "export const rate = 0.18"
    },
    "track": "JavaScript",
    "id": "js-0-import-a-tax-rate",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Calculate area",
    "group": "JS practice · Values",
    "mode": 1,
    "engine": "logic",
    "task": "Multiply width by height.",
    "goal": "export default function solve(w, h) {\n  return w*h\n}",
    "start": "export default function solve(w, h) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          4,
          6
        ],
        "want": 24,
        "data": [],
        "fail": false
      },
      {
        "args": [
          0,
          4
        ],
        "want": 0,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [4,6] first. Expected 24. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-calculate-area",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Convert to rem",
    "group": "JS practice · Values",
    "mode": 1,
    "engine": "logic",
    "task": "Divide by 16 and append rem.",
    "goal": "export default function solve(px) {\n  return px/16+'rem'\n}",
    "start": "export default function solve(px) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          24
        ],
        "want": "1.5rem",
        "data": [],
        "fail": false
      },
      {
        "args": [
          0
        ],
        "want": "0rem",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [24] first. Expected \"1.5rem\". Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-convert-to-rem",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Balance a budget",
    "group": "JS practice · Values",
    "mode": 1,
    "engine": "logic",
    "task": "Subtract the sum of all costs from the limit.",
    "goal": "export default function solve(limit, costs) {\n  return limit-costs.reduce((a,b)=>a+b,0)\n}",
    "start": "export default function solve(limit, costs) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          20,
          [
            2,
            4
          ]
        ],
        "want": 14,
        "data": [],
        "fail": false
      },
      {
        "args": [
          10,
          []
        ],
        "want": 10,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [20,[2,4]] first. Expected 14. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-balance-a-budget",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Round up pages",
    "group": "JS practice · Values",
    "mode": 1,
    "engine": "logic",
    "task": "Return the number of pages including a partial page.",
    "goal": "export default function solve(total, size) {\n  return Math.ceil(total/size)\n}",
    "start": "export default function solve(total, size) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          21,
          10
        ],
        "want": 3,
        "data": [],
        "fail": false
      },
      {
        "args": [
          20,
          10
        ],
        "want": 2,
        "data": [],
        "fail": false
      },
      {
        "args": [
          0,
          2
        ],
        "want": 0,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [21,10] first. Expected 3. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-round-up-pages",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Format percentages",
    "group": "JS practice · Values",
    "mode": 1,
    "engine": "logic",
    "task": "Multiply by 100, round and append %.",
    "goal": "export default function solve(ratio) {\n  return Math.round(ratio*100)+'%'\n}",
    "start": "export default function solve(ratio) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          0.123
        ],
        "want": "12%",
        "data": [],
        "fail": false
      },
      {
        "args": [
          1
        ],
        "want": "100%",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [0.123] first. Expected \"12%\". Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-format-percentages",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Alternate rows",
    "group": "JS practice · Values",
    "mode": 1,
    "engine": "logic",
    "task": "Return odd or even for the index.",
    "goal": "export default function solve(index) {\n  return index%2?'odd':'even'\n}",
    "start": "export default function solve(index) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          3
        ],
        "want": "odd",
        "data": [],
        "fail": false
      },
      {
        "args": [
          0
        ],
        "want": "even",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [3] first. Expected \"odd\". Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-alternate-rows",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Classify a viewport",
    "group": "JS practice · Values",
    "mode": 1,
    "engine": "logic",
    "task": "Return S below 600, M below 960 and L otherwise.",
    "goal": "export default function solve(width) {\n  return width<600?'S':width<960?'M':'L'\n}",
    "start": "export default function solve(width) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          599
        ],
        "want": "S",
        "data": [],
        "fail": false
      },
      {
        "args": [
          600
        ],
        "want": "M",
        "data": [],
        "fail": false
      },
      {
        "args": [
          960
        ],
        "want": "L",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [599] first. Expected \"S\". Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-classify-a-viewport",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Allow comments",
    "group": "JS practice · Values",
    "mode": 1,
    "engine": "logic",
    "task": "Allow members or a public post.",
    "goal": "export default function solve(member, publicPost) {\n  return member||publicPost\n}",
    "start": "export default function solve(member, publicPost) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          false,
          false
        ],
        "want": false,
        "data": [],
        "fail": false
      },
      {
        "args": [
          true,
          false
        ],
        "want": true,
        "data": [],
        "fail": false
      },
      {
        "args": [
          false,
          true
        ],
        "want": true,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [false,false] first. Expected false. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-allow-comments",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Choose a title",
    "group": "JS practice · Values",
    "mode": 1,
    "engine": "logic",
    "task": "Replace blank or whitespace text with Untitled. Trim valid titles.",
    "goal": "export default function solve(title) {\n  return title.trim()||'Untitled'\n}",
    "start": "export default function solve(title) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          " "
        ],
        "want": "Untitled",
        "data": [],
        "fail": false
      },
      {
        "args": [
          " Go "
        ],
        "want": "Go",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [\" \"] first. Expected \"Untitled\". Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-choose-a-title",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Limit an excerpt",
    "group": "JS practice · Values",
    "mode": 1,
    "engine": "logic",
    "task": "Keep the first n characters.",
    "goal": "export default function solve(text, n) {\n  return text.slice(0,n)\n}",
    "start": "export default function solve(text, n) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          "Design",
          3
        ],
        "want": "Des",
        "data": [],
        "fail": false
      },
      {
        "args": [
          "Hi",
          5
        ],
        "want": "Hi",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [\"Design\",3] first. Expected \"Des\". Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-limit-an-excerpt",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Quote delivery",
    "group": "JS practice · Values",
    "mode": 1,
    "engine": "logic",
    "task": "Delivery costs 25 below 500 and zero otherwise.",
    "goal": "export default function solve(cost) {\n  return cost<500?25:0\n}",
    "start": "export default function solve(cost) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          499
        ],
        "want": 25,
        "data": [],
        "fail": false
      },
      {
        "args": [
          500
        ],
        "want": 0,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [499] first. Expected 25. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-quote-delivery",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Translate roles",
    "group": "JS practice · Values",
    "mode": 1,
    "engine": "logic",
    "task": "Return Editor for true and Reader for false.",
    "goal": "export default function solve(admin) {\n  return admin?'Editor':'Reader'\n}",
    "start": "export default function solve(admin) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          true
        ],
        "want": "Editor",
        "data": [],
        "fail": false
      },
      {
        "args": [
          false
        ],
        "want": "Reader",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [true] first. Expected \"Editor\". Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-translate-roles",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Extract a domain",
    "group": "JS practice · Text",
    "mode": 1,
    "engine": "logic",
    "task": "Return everything after @.",
    "goal": "export default function solve(email) {\n  return email.split('@')[1]\n}",
    "start": "export default function solve(email) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          "a@b.com"
        ],
        "want": "b.com",
        "data": [],
        "fail": false
      },
      {
        "args": [
          "test@go.in"
        ],
        "want": "go.in",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [\"a@b.com\"] first. Expected \"b.com\". Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-extract-a-domain",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Count words",
    "group": "JS practice · Text",
    "mode": 1,
    "engine": "logic",
    "task": "Count nonempty words separated by whitespace.",
    "goal": "export default function solve(text) {\n  return text.trim()?text.trim().split(/\\s+/).length:0\n}",
    "start": "export default function solve(text) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          " one  two "
        ],
        "want": 2,
        "data": [],
        "fail": false
      },
      {
        "args": [
          " "
        ],
        "want": 0,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [\" one  two \"] first. Expected 2. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-count-words",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Mask a card",
    "group": "JS practice · Text",
    "mode": 1,
    "engine": "logic",
    "task": "Replace all but the last four characters with *.",
    "goal": "export default function solve(code) {\n  return code.slice(-4).padStart(code.length,'*')\n}",
    "start": "export default function solve(code) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          "123456"
        ],
        "want": "**3456",
        "data": [],
        "fail": false
      },
      {
        "args": [
          "12"
        ],
        "want": "12",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [\"123456\"] first. Expected \"**3456\". Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-mask-a-card",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Check file format",
    "group": "JS practice · Text",
    "mode": 1,
    "engine": "logic",
    "task": "Accept .svg files regardless of case.",
    "goal": "export default function solve(name) {\n  return name.toLowerCase().endsWith('.svg')\n}",
    "start": "export default function solve(name) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          "LOGO.SVG"
        ],
        "want": true,
        "data": [],
        "fail": false
      },
      {
        "args": [
          "svg"
        ],
        "want": false,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [\"LOGO.SVG\"] first. Expected true. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-check-file-format",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Pad a clock",
    "group": "JS practice · Text",
    "mode": 1,
    "engine": "logic",
    "task": "Return HH:MM with leading zeroes.",
    "goal": "export default function solve(hour, min) {\n  return [hour,min].map(n=>String(n).padStart(2,'0')).join(':')\n}",
    "start": "export default function solve(hour, min) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          9,
          4
        ],
        "want": "09:04",
        "data": [],
        "fail": false
      },
      {
        "args": [
          12,
          30
        ],
        "want": "12:30",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [9,4] first. Expected \"09:04\". Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-pad-a-clock",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Pluralise tasks",
    "group": "JS practice · Text",
    "mode": 1,
    "engine": "logic",
    "task": "Use 1 task and N tasks otherwise.",
    "goal": "export default function solve(n) {\n  return n+' task'+(n===1?'':'s')\n}",
    "start": "export default function solve(n) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          1
        ],
        "want": "1 task",
        "data": [],
        "fail": false
      },
      {
        "args": [
          0
        ],
        "want": "0 tasks",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [1] first. Expected \"1 task\". Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-pluralise-tasks",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Make a scale",
    "group": "JS practice · Data",
    "mode": 1,
    "engine": "logic",
    "task": "Return the first n multiples of eight, starting with eight.",
    "goal": "export default function solve(n) {\n  return Array.from({length:n},(_,i)=>8*(i+1))\n}",
    "start": "export default function solve(n) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          2
        ],
        "want": [
          8,
          16
        ],
        "data": [],
        "fail": false
      },
      {
        "args": [
          0
        ],
        "want": [],
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [2] first. Expected [8,16]. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-make-a-scale",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Average scores",
    "group": "JS practice · Data",
    "mode": 1,
    "engine": "logic",
    "task": "Return the mean or zero if empty.",
    "goal": "export default function solve(scores) {\n  return scores.length?scores.reduce((a,b)=>a+b,0)/scores.length:0\n}",
    "start": "export default function solve(scores) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          [
            2,
            4
          ]
        ],
        "want": 3,
        "data": [],
        "fail": false
      },
      {
        "args": [
          []
        ],
        "want": 0,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[2,4]] first. Expected 3. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-average-scores",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Find the minimum",
    "group": "JS practice · Data",
    "mode": 1,
    "engine": "logic",
    "task": "Return the minimum or null for empty input.",
    "goal": "export default function solve(nums) {\n  return nums.length?Math.min(...nums):null\n}",
    "start": "export default function solve(nums) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          [
            4,
            1
          ]
        ],
        "want": 1,
        "data": [],
        "fail": false
      },
      {
        "args": [
          []
        ],
        "want": null,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[4,1]] first. Expected 1. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-find-the-minimum",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Shared tags",
    "group": "JS practice · Data",
    "mode": 1,
    "engine": "logic",
    "task": "Keep tags from a that also occur in b.",
    "goal": "export default function solve(a, b) {\n  return a.filter(v=>b.includes(v))\n}",
    "start": "export default function solve(a, b) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          [
            "a",
            "b"
          ],
          [
            "b"
          ]
        ],
        "want": [
          "b"
        ],
        "data": [],
        "fail": false
      },
      {
        "args": [
          [],
          []
        ],
        "want": [],
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[\"a\",\"b\"],[\"b\"]] first. Expected [\"b\"]. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-shared-tags",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Remove a row",
    "group": "JS practice · Data",
    "mode": 1,
    "engine": "logic",
    "task": "Remove the row with this ID.",
    "goal": "export default function solve(rows, id) {\n  return rows.filter(r=>r.id!==id)\n}",
    "start": "export default function solve(rows, id) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          [
            {
              "id": 1
            },
            {
              "id": 2
            }
          ],
          1
        ],
        "want": [
          {
            "id": 2
          }
        ],
        "data": [],
        "fail": false
      },
      {
        "args": [
          [],
          4
        ],
        "want": [],
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[{\"id\":1},{\"id\":2}],1] first. Expected [{\"id\":2}]. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-remove-a-row",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Select a range",
    "group": "JS practice · Data",
    "mode": 1,
    "engine": "logic",
    "task": "Slice from start through end inclusive.",
    "goal": "export default function solve(items, start, end) {\n  return items.slice(start,end+1)\n}",
    "start": "export default function solve(items, start, end) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          [
            1,
            2,
            3
          ],
          0,
          1
        ],
        "want": [
          1,
          2
        ],
        "data": [],
        "fail": false
      },
      {
        "args": [
          [],
          1,
          2
        ],
        "want": [],
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[1,2,3],0,1] first. Expected [1,2]. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-select-a-range",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Lookup a price",
    "group": "JS practice · Data",
    "mode": 1,
    "engine": "logic",
    "task": "Return the named price or 0.",
    "goal": "export default function solve(prices, key) {\n  return prices[key]??0\n}",
    "start": "export default function solve(prices, key) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          {
            "tea": 20
          },
          "tea"
        ],
        "want": 20,
        "data": [],
        "fail": false
      },
      {
        "args": [
          {},
          "milk"
        ],
        "want": 0,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [{\"tea\":20},\"tea\"] first. Expected 20. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-lookup-a-price",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Merge filters",
    "group": "JS practice · Data",
    "mode": 1,
    "engine": "logic",
    "task": "Merge objects with patch taking precedence.",
    "goal": "export default function solve(base, patch) {\n  return ({...base,...patch})\n}",
    "start": "export default function solve(base, patch) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          {
            "a": 1
          },
          {
            "a": 2
          }
        ],
        "want": {
          "a": 2
        },
        "data": [],
        "fail": false
      },
      {
        "args": [
          {},
          {
            "b": 2
          }
        ],
        "want": {
          "b": 2
        },
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [{\"a\":1},{\"a\":2}] first. Expected {\"a\":2}. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-merge-filters",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Pick active IDs",
    "group": "JS practice · Data",
    "mode": 1,
    "engine": "logic",
    "task": "Return IDs of active rows.",
    "goal": "export default function solve(rows) {\n  return rows.filter(r=>r.active).map(r=>r.id)\n}",
    "start": "export default function solve(rows) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          [
            {
              "id": 1,
              "active": true
            },
            {
              "id": 2,
              "active": false
            }
          ]
        ],
        "want": [
          1
        ],
        "data": [],
        "fail": false
      },
      {
        "args": [
          []
        ],
        "want": [],
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[{\"id\":1,\"active\":true},{\"id\":2,\"active\":false}]] first. Expected [1]. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-pick-active-ids",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Count distinct cities",
    "group": "JS practice · Data",
    "mode": 1,
    "engine": "logic",
    "task": "Return the number of unique cities.",
    "goal": "export default function solve(cities) {\n  return new Set(cities).size\n}",
    "start": "export default function solve(cities) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          [
            "Goa",
            "Goa"
          ]
        ],
        "want": 1,
        "data": [],
        "fail": false
      },
      {
        "args": [
          []
        ],
        "want": 0,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[\"Goa\",\"Goa\"]] first. Expected 1. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-count-distinct-cities",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Apply a discount",
    "group": "JS practice · Data",
    "mode": 1,
    "engine": "logic",
    "task": "Subtract the percentage discount from amount.",
    "goal": "export default function solve(amount, percent) {\n  return amount*(100-percent)/100\n}",
    "start": "export default function solve(amount, percent) {\n  return undefined\n}",
    "cases": [
      {
        "args": [
          200,
          20
        ],
        "want": 160,
        "data": [],
        "fail": false
      },
      {
        "args": [
          50,
          0
        ],
        "want": 50,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [200,20] first. Expected 160. Compare each value before and after the transformation.",
    "extra": {},
    "track": "JavaScript",
    "id": "js-1-apply-a-discount",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Create a heading",
    "task": "Display props.title inside an h2.",
    "group": "DOM & events",
    "mode": 0,
    "engine": "dom",
    "start": "export default function mount(root, props) {\n  root.innerHTML = `<section></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  // Add the interaction here\n}",
    "goal": "export default function mount(root, props) {\n  root.innerHTML = `<section></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  const heading = document.createElement(\"h2\")\n  heading.textContent = props.title\n  root.append(heading)\n}",
    "why": "Create nodes with document.createElement and set textContent for user data.",
    "cases": [
      {
        "props": {
          "title": "New work"
        },
        "steps": [
          [
            "text",
            "h2",
            "New work"
          ]
        ],
        "data": [
          {
            "name": "Ira"
          }
        ]
      }
    ],
    "track": "JavaScript",
    "id": "js-0-create-a-heading",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Update a status",
    "task": "Write Ready to the output element.",
    "group": "DOM & events",
    "mode": 0,
    "engine": "dom",
    "start": "export default function mount(root, props) {\n  root.innerHTML = `<section><output></output></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  // Add the interaction here\n}",
    "goal": "export default function mount(root, props) {\n  root.innerHTML = `<section><output></output></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  output.textContent = \"Ready\"\n}",
    "why": "Create nodes with document.createElement and set textContent for user data.",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "output",
            "Ready"
          ]
        ],
        "data": [
          {
            "name": "Ira"
          }
        ]
      }
    ],
    "track": "JavaScript",
    "id": "js-0-update-a-status",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Build a list",
    "task": "Append one li per entry in props.items to the list.",
    "group": "DOM & events",
    "mode": 0,
    "engine": "dom",
    "start": "export default function mount(root, props) {\n  root.innerHTML = `<section><ul></ul></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  // Add the interaction here\n}",
    "goal": "export default function mount(root, props) {\n  root.innerHTML = `<section><ul></ul></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  for (const item of props.items) {\n    const li = document.createElement(\"li\")\n    li.textContent = item\n    root.querySelector(\"ul\").append(li)\n  }\n}",
    "why": "Create nodes with document.createElement and set textContent for user data.",
    "cases": [
      {
        "props": {
          "items": [
            "Water",
            "Milk",
            "Tea"
          ]
        },
        "steps": [
          [
            "count",
            "li",
            3
          ],
          [
            "text",
            "li:last-child",
            "Tea"
          ]
        ],
        "data": [
          {
            "name": "Ira"
          }
        ]
      }
    ],
    "track": "JavaScript",
    "id": "js-0-build-a-list",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Respond to a click",
    "task": "Write Saved to output when the button is clicked.",
    "group": "DOM & events",
    "mode": 0,
    "engine": "dom",
    "start": "export default function mount(root, props) {\n  root.innerHTML = `<section><button>Confirm</button><output></output></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  // Add the interaction here\n}",
    "goal": "export default function mount(root, props) {\n  root.innerHTML = `<section><button>Confirm</button><output></output></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  button.onclick = () => output.textContent = \"Saved\"\n}",
    "why": "Attach the handler once. Read the current value inside the handler when the event fires.",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "output",
            ""
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Saved"
          ]
        ],
        "data": [
          {
            "name": "Ira"
          }
        ]
      }
    ],
    "track": "JavaScript",
    "id": "js-0-respond-to-a-click",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Count interactions",
    "task": "Start at 0 and increment output on each click.",
    "group": "DOM & events",
    "mode": 0,
    "engine": "dom",
    "start": "export default function mount(root, props) {\n  root.innerHTML = `<section><button>Confirm</button><output></output></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  // Add the interaction here\n}",
    "goal": "export default function mount(root, props) {\n  root.innerHTML = `<section><button>Confirm</button><output></output></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  let taps = 0\n  output.textContent = taps\n  button.onclick = () => output.textContent = ++taps\n}",
    "why": "Attach the handler once. Read the current value inside the handler when the event fires.",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "output",
            "0"
          ],
          [
            "click",
            "button"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "2"
          ]
        ],
        "data": [
          {
            "name": "Ira"
          }
        ]
      }
    ],
    "track": "JavaScript",
    "id": "js-0-count-interactions",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Toggle a button",
    "task": "Toggle aria-pressed between false and true on each click.",
    "group": "DOM & events",
    "mode": 0,
    "engine": "dom",
    "start": "export default function mount(root, props) {\n  root.innerHTML = `<section><button>Confirm</button><output></output></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  // Add the interaction here\n}",
    "goal": "export default function mount(root, props) {\n  root.innerHTML = `<section><button>Confirm</button><output></output></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  button.setAttribute(\"aria-pressed\",\"false\")\n  button.onclick = () => button.setAttribute(\"aria-pressed\",button.getAttribute(\"aria-pressed\") !== \"true\")\n}",
    "why": "Attach the handler once. Read the current value inside the handler when the event fires.",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "@aria-pressed",
            "button",
            "false"
          ],
          [
            "click",
            "button"
          ],
          [
            "@aria-pressed",
            "button",
            "true"
          ],
          [
            "click",
            "button"
          ],
          [
            "@aria-pressed",
            "button",
            "false"
          ]
        ],
        "data": [
          {
            "name": "Ira"
          }
        ]
      }
    ],
    "track": "JavaScript",
    "id": "js-0-toggle-a-button",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Measure input",
    "task": "Display the current character count on every input event.",
    "group": "Forms & requests",
    "mode": 0,
    "engine": "dom",
    "start": "export default function mount(root, props) {\n  root.innerHTML = `<section><input aria-label=\"Name\" placeholder=\"Name\"><output></output></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  // Add the interaction here\n}",
    "goal": "export default function mount(root, props) {\n  root.innerHTML = `<section><input aria-label=\"Name\" placeholder=\"Name\"><output></output></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  field.oninput = () => output.textContent = field.value.length\n}",
    "why": "Attach the handler once. Read the current value inside the handler when the event fires.",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            "Studio"
          ],
          [
            "text",
            "output",
            "6"
          ],
          [
            "input",
            "input",
            ""
          ],
          [
            "text",
            "output",
            "0"
          ]
        ],
        "data": [
          {
            "name": "Ira"
          }
        ]
      }
    ],
    "track": "JavaScript",
    "id": "js-0-measure-input",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Guard a form",
    "task": "Disable the button until the field contains non-whitespace text.",
    "group": "Forms & requests",
    "mode": 0,
    "engine": "dom",
    "start": "export default function mount(root, props) {\n  root.innerHTML = `<section><input aria-label=\"Name\" placeholder=\"Name\"><button>Confirm</button><output></output></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  // Add the interaction here\n}",
    "goal": "export default function mount(root, props) {\n  root.innerHTML = `<section><input aria-label=\"Name\" placeholder=\"Name\"><button>Confirm</button><output></output></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  button.disabled = true\n  field.oninput = () => button.disabled = !field.value.trim()\n}",
    "why": "Attach the handler once. Read the current value inside the handler when the event fires.",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "disabled",
            "button",
            true
          ],
          [
            "input",
            "input",
            "a"
          ],
          [
            "disabled",
            "button",
            false
          ],
          [
            "input",
            "input",
            " "
          ],
          [
            "disabled",
            "button",
            true
          ]
        ],
        "data": [
          {
            "name": "Ira"
          }
        ]
      }
    ],
    "track": "JavaScript",
    "id": "js-0-guard-a-form",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Submit a name",
    "task": "On submit prevent navigation, trim the name into output and clear the field.",
    "group": "Forms & requests",
    "mode": 0,
    "engine": "dom",
    "start": "export default function mount(root, props) {\n  root.innerHTML = `<section><form><input aria-label=\"Name\" placeholder=\"Name\"><button>Confirm</button><output></output></form></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  // Add the interaction here\n}",
    "goal": "export default function mount(root, props) {\n  root.innerHTML = `<section><form><input aria-label=\"Name\" placeholder=\"Name\"><button>Confirm</button><output></output></form></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  root.querySelector(\"form\").onsubmit = event => {\n    event.preventDefault()\n    output.textContent = field.value.trim()\n    field.value = \"\"\n  }\n}",
    "why": "Attach the handler once. Read the current value inside the handler when the event fires.",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            " Mira "
          ],
          [
            "submit",
            "form"
          ],
          [
            "text",
            "output",
            "Mira"
          ],
          [
            "value",
            "input",
            ""
          ]
        ],
        "data": [
          {
            "name": "Ira"
          }
        ]
      }
    ],
    "track": "JavaScript",
    "id": "js-0-submit-a-name",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Keep a draft",
    "task": "Save the latest field value as draft in localStorage on input.",
    "group": "Forms & requests",
    "mode": 0,
    "engine": "dom",
    "start": "export default function mount(root, props) {\n  root.innerHTML = `<section><input aria-label=\"Name\" placeholder=\"Name\"><button>Confirm</button><output></output></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  // Add the interaction here\n}",
    "goal": "export default function mount(root, props) {\n  root.innerHTML = `<section><input aria-label=\"Name\" placeholder=\"Name\"><button>Confirm</button><output></output></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  field.oninput = () => localStorage.setItem(\"draft\",field.value)\n}",
    "why": "Attach the handler once. Read the current value inside the handler when the event fires.",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            "One"
          ],
          [
            "storage",
            "draft",
            "One"
          ],
          [
            "input",
            "input",
            "Two"
          ],
          [
            "storage",
            "draft",
            "Two"
          ]
        ],
        "data": [
          {
            "name": "Ira"
          }
        ]
      }
    ],
    "track": "JavaScript",
    "id": "js-0-keep-a-draft",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Render remote data",
    "task": "On click fetch /people and show the first name in output. Show Offline on failure.",
    "group": "Forms & requests",
    "mode": 0,
    "engine": "dom",
    "start": "export default function mount(root, props) {\n  root.innerHTML = `<section><button>Confirm</button><output></output></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  // Add the interaction here\n}",
    "goal": "export default function mount(root, props) {\n  root.innerHTML = `<section><button>Confirm</button><output></output></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  button.onclick = async () => {\n    try {\n      const rows = await (await fetch(\"/people\")).json()\n      output.textContent = rows[0].name\n    } catch { output.textContent = \"Offline\" }\n  }\n}",
    "why": "Attach the handler once. Read the current value inside the handler when the event fires.",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Ira"
          ]
        ],
        "data": [
          {
            "name": "Ira"
          }
        ]
      },
      {
        "fail": true,
        "steps": [
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Offline"
          ]
        ]
      }
    ],
    "track": "JavaScript",
    "id": "js-0-render-remote-data",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Persistent task manager",
    "group": "JavaScript templates",
    "mode": 3,
    "engine": "dom",
    "task": "Add tasks, reload the preview and remove a row. Extend the saved list with a completed state.",
    "why": "Read the saved array once, then update storage after each mutation. Use textContent for names.",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            "Review"
          ],
          [
            "click",
            "button"
          ],
          [
            "count",
            "li",
            1
          ],
          [
            "storage",
            "tasks",
            "[\"Review\"]"
          ],
          [
            "click",
            "li button"
          ],
          [
            "count",
            "li",
            0
          ]
        ]
      }
    ],
    "goal": "export default function mount(root) {\n  const tasks = JSON.parse(localStorage.getItem(\"tasks\") || \"[]\")\n  root.innerHTML = '<section><h1>Today</h1><input aria-label=\"Task\" placeholder=\"New task\"><button>Add</button><ul></ul></section>'\n  const field = root.querySelector(\"input\")\n  function render() {\n    const list = root.querySelector(\"ul\")\n    list.replaceChildren()\n    tasks.forEach((name, i) => {\n      const row = document.createElement(\"li\")\n      row.textContent = name + \" \"\n      const remove = document.createElement(\"button\")\n      remove.textContent = \"Remove\"\n      remove.onclick = () => {\n        tasks.splice(i, 1)\n        render()\n      }\n      row.append(remove)\n      list.append(row)\n    })\n    localStorage.setItem(\"tasks\", JSON.stringify(tasks))\n  }\n  root.querySelector(\"button\").onclick = () => {\n    if (field.value.trim()) tasks.push(field.value.trim())\n    field.value = \"\"\n    render()\n  }\n  render()\n}",
    "start": "export default function mount(root) {\n  const tasks = JSON.parse(localStorage.getItem(\"tasks\") || \"[]\")\n  root.innerHTML = '<section><h1>Today</h1><input aria-label=\"Task\" placeholder=\"New task\"><button>Add</button><ul></ul></section>'\n  const field = root.querySelector(\"input\")\n  function render() {\n    const list = root.querySelector(\"ul\")\n    list.replaceChildren()\n    tasks.forEach((name, i) => {\n      const row = document.createElement(\"li\")\n      row.textContent = name + \" \"\n      const remove = document.createElement(\"button\")\n      remove.textContent = \"Remove\"\n      remove.onclick = () => {\n        tasks.splice(i, 1)\n        render()\n      }\n      row.append(remove)\n      list.append(row)\n    })\n    localStorage.setItem(\"tasks\", JSON.stringify(tasks))\n  }\n  root.querySelector(\"button\").onclick = () => {\n    if (field.value.trim()) tasks.push(field.value.trim())\n    field.value = \"\"\n    render()\n  }\n  render()\n}",
    "track": "JavaScript",
    "id": "js-3-persistent-task-manager",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": true,
    "unit": 11,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Breakpoint switch",
    "group": "JavaScript templates",
    "mode": 3,
    "engine": "logic",
    "task": "Remix this working example. Return wide from 768px upwards, otherwise compact.",
    "goal": "export default function solve(width) {\n  return width >= 768 ? 'wide' : 'compact'\n}",
    "start": "export default function solve(width) {\n  return width >= 768 ? 'wide' : 'compact'\n}",
    "cases": [
      {
        "args": [
          768
        ],
        "want": "wide",
        "data": [],
        "fail": false
      },
      {
        "args": [
          400
        ],
        "want": "compact",
        "data": [],
        "fail": false
      },
      {
        "args": [
          980
        ],
        "want": "wide",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [768] first. Expected \"wide\". Compare each value before and after the transformation.",
    "extra": {},
    "special": false,
    "track": "JavaScript",
    "id": "js-3-breakpoint-switch",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": true,
    "unit": 11,
    "responsive": false,
    "states": false
  },
  {
    "title": "Avatar maker",
    "group": "JavaScript templates",
    "mode": 3,
    "engine": "logic",
    "task": "Remix this working example. Return the first letter of each space-separated word in uppercase. Ignore extra spaces.",
    "goal": "export default function solve(name) {\n  return name.split(' ').filter(Boolean).map(s => s[0].toUpperCase()).join('')\n}",
    "start": "export default function solve(name) {\n  return name.split(' ').filter(Boolean).map(s => s[0].toUpperCase()).join('')\n}",
    "cases": [
      {
        "args": [
          "mira shah"
        ],
        "want": "MS",
        "data": [],
        "fail": false
      },
      {
        "args": [
          "  new  york "
        ],
        "want": "NY",
        "data": [],
        "fail": false
      },
      {
        "args": [
          ""
        ],
        "want": "",
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [\"mira shah\"] first. Expected \"MS\". Compare each value before and after the transformation.",
    "extra": {},
    "special": false,
    "track": "JavaScript",
    "id": "js-3-avatar-maker",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": true,
    "unit": 11,
    "responsive": false,
    "states": false
  },
  {
    "title": "Menu flattener",
    "group": "JavaScript templates",
    "mode": 3,
    "engine": "logic",
    "task": "Remix this working example. Collect all items from each group into one array.",
    "goal": "export default function solve(groups) {\n  return groups.flatMap(group=>group.items)\n}",
    "start": "export default function solve(groups) {\n  return groups.flatMap(group=>group.items)\n}",
    "cases": [
      {
        "args": [
          [
            {
              "items": [
                1,
                2
              ]
            },
            {
              "items": [
                3
              ]
            }
          ]
        ],
        "want": [
          1,
          2,
          3
        ],
        "data": [],
        "fail": false
      },
      {
        "args": [
          []
        ],
        "want": [],
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[{\"items\":[1,2]},{\"items\":[3]}]] first. Expected [1,2,3]. Compare each value before and after the transformation.",
    "extra": {},
    "special": false,
    "track": "JavaScript",
    "id": "js-3-menu-flattener",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": true,
    "unit": 11,
    "responsive": false,
    "states": false
  },
  {
    "title": "Paginator",
    "group": "JavaScript templates",
    "mode": 3,
    "engine": "logic",
    "task": "Remix this working example. Return one page of rows. Page numbering starts at 1.",
    "goal": "export default function solve(rows, page, size) {\n  return rows.slice((page-1)*size,page*size)\n}",
    "start": "export default function solve(rows, page, size) {\n  return rows.slice((page-1)*size,page*size)\n}",
    "cases": [
      {
        "args": [
          [
            1,
            2,
            3
          ],
          2,
          2
        ],
        "want": [
          3
        ],
        "data": [],
        "fail": false
      },
      {
        "args": [
          [
            4,
            5
          ],
          1,
          1
        ],
        "want": [
          4
        ],
        "data": [],
        "fail": false
      },
      {
        "args": [
          [],
          2,
          3
        ],
        "want": [],
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [[1,2,3],2,2] first. Expected [3]. Compare each value before and after the transformation.",
    "extra": {},
    "special": false,
    "track": "JavaScript",
    "id": "js-3-paginator",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": true,
    "unit": 11,
    "responsive": false,
    "states": false
  },
  {
    "title": "Visit tracker",
    "group": "JavaScript templates",
    "mode": 3,
    "engine": "logic",
    "task": "Remix this working example. Save one more visit under visits in localStorage and return the numeric count.",
    "goal": "export default function solve(visits) {\n  return (localStorage.setItem('visits',visits+1),Number(localStorage.getItem('visits')))\n}",
    "start": "export default function solve(visits) {\n  return (localStorage.setItem('visits',visits+1),Number(localStorage.getItem('visits')))\n}",
    "cases": [
      {
        "args": [
          0
        ],
        "want": 1,
        "data": [],
        "fail": false,
        "storage": {
          "visits": "1"
        }
      },
      {
        "args": [
          5
        ],
        "want": 6,
        "data": [],
        "fail": false,
        "storage": {
          "visits": "6"
        }
      }
    ],
    "why": "Try [0] first. Expected 1. Compare each value before and after the transformation.",
    "extra": {},
    "special": false,
    "track": "JavaScript",
    "id": "js-3-visit-tracker",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": true,
    "unit": 11,
    "responsive": false,
    "states": false
  },
  {
    "title": "People API",
    "group": "JavaScript templates",
    "mode": 3,
    "engine": "logic",
    "task": "Remix this working example. Fetch the supplied URL and return the name of each JSON row.",
    "goal": "export default async function solve(url) {\n  return (await (await fetch(url)).json()).map(row=>row.name)\n}",
    "start": "export default async function solve(url) {\n  return (await (await fetch(url)).json()).map(row=>row.name)\n}",
    "cases": [
      {
        "args": [
          "/people"
        ],
        "want": [
          "Ari",
          "Bo"
        ],
        "data": [
          {
            "name": "Ari"
          },
          {
            "name": "Bo"
          }
        ],
        "fail": false
      },
      {
        "args": [
          "/empty"
        ],
        "want": [],
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [\"/people\"] first. Expected [\"Ari\",\"Bo\"]. Compare each value before and after the transformation.",
    "extra": {},
    "special": false,
    "track": "JavaScript",
    "id": "js-3-people-api",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": true,
    "unit": 11,
    "responsive": false,
    "states": false
  },
  {
    "title": "Price module",
    "group": "JavaScript templates",
    "mode": 3,
    "engine": "logic",
    "task": "Remix this working example. Use rate from data.js to calculate the total including tax. Round to a whole number.",
    "goal": "import { rate } from \"./data\"\n\nexport default async function solve(amount) {\n  return Math.round(amount*(1+rate))\n}",
    "start": "import { rate } from \"./data\"\n\nexport default async function solve(amount) {\n  return Math.round(amount*(1+rate))\n}",
    "cases": [
      {
        "args": [
          100
        ],
        "want": 118,
        "data": [],
        "fail": false
      },
      {
        "args": [
          0
        ],
        "want": 0,
        "data": [],
        "fail": false
      },
      {
        "args": [
          50
        ],
        "want": 59,
        "data": [],
        "fail": false
      }
    ],
    "why": "Try [100] first. Expected 118. Compare each value before and after the transformation.",
    "extra": {
      "data.js": "export const rate = 0.18"
    },
    "special": false,
    "track": "JavaScript",
    "id": "js-3-price-module",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": true,
    "unit": 11,
    "responsive": false,
    "states": false
  },
  {
    "title": "Menu builder",
    "task": "Remix this working example. Append one li per entry in props.items to the list.",
    "group": "JavaScript templates",
    "mode": 3,
    "engine": "dom",
    "start": "export default function mount(root, props) {\n  root.innerHTML = `<section><ul></ul></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  for (const item of props.items) {\n    const li = document.createElement(\"li\")\n    li.textContent = item\n    root.querySelector(\"ul\").append(li)\n  }\n}",
    "goal": "export default function mount(root, props) {\n  root.innerHTML = `<section><ul></ul></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  for (const item of props.items) {\n    const li = document.createElement(\"li\")\n    li.textContent = item\n    root.querySelector(\"ul\").append(li)\n  }\n}",
    "why": "Create nodes with document.createElement and set textContent for user data.",
    "cases": [
      {
        "props": {
          "items": [
            "Water",
            "Milk",
            "Tea"
          ]
        },
        "steps": [
          [
            "count",
            "li",
            3
          ],
          [
            "text",
            "li:last-child",
            "Tea"
          ]
        ],
        "data": [
          {
            "name": "Ira"
          }
        ]
      }
    ],
    "special": false,
    "track": "JavaScript",
    "id": "js-3-menu-builder",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": true,
    "unit": 11,
    "responsive": false,
    "states": false
  },
  {
    "title": "Pressed state",
    "task": "Remix this working example. Toggle aria-pressed between false and true on each click.",
    "group": "JavaScript templates",
    "mode": 3,
    "engine": "dom",
    "start": "export default function mount(root, props) {\n  root.innerHTML = `<section><button>Confirm</button><output></output></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  button.setAttribute(\"aria-pressed\",\"false\")\n  button.onclick = () => button.setAttribute(\"aria-pressed\",button.getAttribute(\"aria-pressed\") !== \"true\")\n}",
    "goal": "export default function mount(root, props) {\n  root.innerHTML = `<section><button>Confirm</button><output></output></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  button.setAttribute(\"aria-pressed\",\"false\")\n  button.onclick = () => button.setAttribute(\"aria-pressed\",button.getAttribute(\"aria-pressed\") !== \"true\")\n}",
    "why": "Attach the handler once. Read the current value inside the handler when the event fires.",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "@aria-pressed",
            "button",
            "false"
          ],
          [
            "click",
            "button"
          ],
          [
            "@aria-pressed",
            "button",
            "true"
          ],
          [
            "click",
            "button"
          ],
          [
            "@aria-pressed",
            "button",
            "false"
          ]
        ],
        "data": [
          {
            "name": "Ira"
          }
        ]
      }
    ],
    "special": false,
    "track": "JavaScript",
    "id": "js-3-pressed-state",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": true,
    "unit": 11,
    "responsive": false,
    "states": false
  },
  {
    "title": "Name form",
    "task": "Remix this working example. On submit prevent navigation, trim the name into output and clear the field.",
    "group": "JavaScript templates",
    "mode": 3,
    "engine": "dom",
    "start": "export default function mount(root, props) {\n  root.innerHTML = `<section><form><input aria-label=\"Name\" placeholder=\"Name\"><button>Confirm</button><output></output></form></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  root.querySelector(\"form\").onsubmit = event => {\n    event.preventDefault()\n    output.textContent = field.value.trim()\n    field.value = \"\"\n  }\n}",
    "goal": "export default function mount(root, props) {\n  root.innerHTML = `<section><form><input aria-label=\"Name\" placeholder=\"Name\"><button>Confirm</button><output></output></form></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  root.querySelector(\"form\").onsubmit = event => {\n    event.preventDefault()\n    output.textContent = field.value.trim()\n    field.value = \"\"\n  }\n}",
    "why": "Attach the handler once. Read the current value inside the handler when the event fires.",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            " Mira "
          ],
          [
            "submit",
            "form"
          ],
          [
            "text",
            "output",
            "Mira"
          ],
          [
            "value",
            "input",
            ""
          ]
        ],
        "data": [
          {
            "name": "Ira"
          }
        ]
      }
    ],
    "special": false,
    "track": "JavaScript",
    "id": "js-3-name-form",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": true,
    "unit": 11,
    "responsive": false,
    "states": false
  },
  {
    "title": "Network states",
    "task": "Remix this working example. On click fetch /people and show the first name in output. Show Offline on failure.",
    "group": "JavaScript templates",
    "mode": 3,
    "engine": "dom",
    "start": "export default function mount(root, props) {\n  root.innerHTML = `<section><button>Confirm</button><output></output></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  button.onclick = async () => {\n    try {\n      const rows = await (await fetch(\"/people\")).json()\n      output.textContent = rows[0].name\n    } catch { output.textContent = \"Offline\" }\n  }\n}",
    "goal": "export default function mount(root, props) {\n  root.innerHTML = `<section><button>Confirm</button><output></output></section>`\n  const output = root.querySelector(\"output\")\n  const field = root.querySelector(\"input\")\n  const button = root.querySelector(\"button\")\n\n  button.onclick = async () => {\n    try {\n      const rows = await (await fetch(\"/people\")).json()\n      output.textContent = rows[0].name\n    } catch { output.textContent = \"Offline\" }\n  }\n}",
    "why": "Attach the handler once. Read the current value inside the handler when the event fires.",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Ira"
          ]
        ],
        "data": [
          {
            "name": "Ira"
          }
        ]
      },
      {
        "fail": true,
        "steps": [
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Offline"
          ]
        ]
      }
    ],
    "special": false,
    "track": "JavaScript",
    "id": "js-3-network-states",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": true,
    "unit": 11,
    "responsive": false,
    "states": false
  },
  {
    "title": "Portfolio starter",
    "task": "Remix this working example. List props.projects by name. Combine case-insensitive, trimmed search with a Homes toggle (home is true). Keep the result count in output.",
    "goal": "export default function mount(root, props) {\n  root.innerHTML = `<section><h1>Studio Catalogue</h1><input aria-label=\"Search\" placeholder=\"Search work\"><button>Homes</button><ul></ul><output></output></section>`\n  const find = selector => root.querySelector(selector)\n  let homes = false\n  function render() {\n    const query = find('input').value.trim().toLowerCase()\n    const rows = props.projects.filter(p =>\n      (!homes || p.home) && p.name.toLowerCase().includes(query))\n    find('ul').replaceChildren(...rows.map(p => {\n      const item = document.createElement('li')\n      item.textContent = p.name\n      return item\n    }))\n    find('output').textContent = rows.length\n  }\n  find('input').oninput = render\n  find('button').onclick = () => { homes = !homes; render() }\n  render()\n}",
    "start": "export default function mount(root, props) {\n  root.innerHTML = `<section><h1>Studio Catalogue</h1><input aria-label=\"Search\" placeholder=\"Search work\"><button>Homes</button><ul></ul><output></output></section>`\n  const find = selector => root.querySelector(selector)\n  let homes = false\n  function render() {\n    const query = find('input').value.trim().toLowerCase()\n    const rows = props.projects.filter(p =>\n      (!homes || p.home) && p.name.toLowerCase().includes(query))\n    find('ul').replaceChildren(...rows.map(p => {\n      const item = document.createElement('li')\n      item.textContent = p.name\n      return item\n    }))\n    find('output').textContent = rows.length\n  }\n  find('input').oninput = render\n  find('button').onclick = () => { homes = !homes; render() }\n  render()\n}",
    "cases": [
      {
        "props": {
          "projects": [
            {
              "name": "Studio North",
              "home": false
            },
            {
              "name": "Studio Lake",
              "home": true
            },
            {
              "name": "Courtyard",
              "home": true
            }
          ]
        },
        "steps": [
          [
            "count",
            "li",
            3
          ],
          [
            "text",
            "li",
            "Studio North"
          ],
          [
            "input",
            "input",
            " STUDIO "
          ],
          [
            "text",
            "output",
            "2"
          ],
          [
            "click",
            "button"
          ],
          [
            "count",
            "li",
            1
          ],
          [
            "text",
            "li",
            "Studio Lake"
          ],
          [
            "input",
            "input",
            "zzz"
          ],
          [
            "text",
            "output",
            "0"
          ],
          [
            "input",
            "input",
            ""
          ],
          [
            "text",
            "output",
            "2"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "3"
          ]
        ]
      },
      {
        "props": {
          "projects": []
        },
        "steps": [
          [
            "count",
            "li",
            0
          ],
          [
            "text",
            "output",
            "0"
          ]
        ]
      }
    ],
    "milestones": [
      "Render the supplied collection",
      "Combine search and category",
      "Recover from an empty result"
    ],
    "engine": "dom",
    "group": "JavaScript templates",
    "mode": 3,
    "special": false,
    "extra": {
      "style.css": "section { border-top: 4px solid var(--pop); }\nh1 { margin-bottom: 20px; }\noutput { font-size: 18px; font-weight: 550; color: var(--ink); }"
    },
    "why": "Use the reference to inspect the intended interactions. Make every control keyboard accessible and check the narrow layout before exporting.",
    "track": "JavaScript",
    "id": "js-3-portfolio-starter",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": true,
    "unit": 11,
    "responsive": false,
    "states": false
  },
  {
    "title": "Expense tracker",
    "task": "Remix this working example. Add positive expenses as list rows with remove buttons. Total them in output. Persist the number array as JSON under ledger and restore on load.",
    "goal": "export default function mount(root, props) {\n  root.innerHTML = `<section><h1>Ledger Lite</h1><input aria-label=\"Amount\" type=\"number\" placeholder=\"Amount\"><button>Add expense</button><ul></ul><output></output></section>`\n  const find = selector => root.querySelector(selector)\n  const entries = JSON.parse(localStorage.getItem('ledger') || '[]')\n  function render() {\n    find('ul').replaceChildren(...entries.map((n,i) => {\n      const row=document.createElement('li')\n      const remove=document.createElement('button')\n      remove.textContent='Remove'\n      remove.onclick=()=>{entries.splice(i,1); render()}\n      row.textContent=n+' '\n      row.append(remove)\n      return row\n    }))\n    find('output').textContent=entries.reduce((a,b)=>a+b,0)\n    localStorage.setItem('ledger',JSON.stringify(entries))\n  }\n  find('button').onclick=()=>{\n    const field=find('input')\n    if(Number(field.value)>0) entries.push(Number(field.value))\n    field.value=''\n    render()\n  }\n  render()\n}",
    "start": "export default function mount(root, props) {\n  root.innerHTML = `<section><h1>Ledger Lite</h1><input aria-label=\"Amount\" type=\"number\" placeholder=\"Amount\"><button>Add expense</button><ul></ul><output></output></section>`\n  const find = selector => root.querySelector(selector)\n  const entries = JSON.parse(localStorage.getItem('ledger') || '[]')\n  function render() {\n    find('ul').replaceChildren(...entries.map((n,i) => {\n      const row=document.createElement('li')\n      const remove=document.createElement('button')\n      remove.textContent='Remove'\n      remove.onclick=()=>{entries.splice(i,1); render()}\n      row.textContent=n+' '\n      row.append(remove)\n      return row\n    }))\n    find('output').textContent=entries.reduce((a,b)=>a+b,0)\n    localStorage.setItem('ledger',JSON.stringify(entries))\n  }\n  find('button').onclick=()=>{\n    const field=find('input')\n    if(Number(field.value)>0) entries.push(Number(field.value))\n    field.value=''\n    render()\n  }\n  render()\n}",
    "cases": [
      {
        "steps": [
          [
            "text",
            "output",
            "0"
          ],
          [
            "input",
            "input",
            "-2"
          ],
          [
            "click",
            "button"
          ],
          [
            "count",
            "li",
            0
          ],
          [
            "input",
            "input",
            "12"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "12"
          ],
          [
            "input",
            "input",
            "8"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "20"
          ],
          [
            "count",
            "li",
            2
          ],
          [
            "storage",
            "ledger",
            "[12,8]"
          ],
          [
            "click",
            "li button"
          ],
          [
            "text",
            "output",
            "8"
          ],
          [
            "storage",
            "ledger",
            "[8]"
          ]
        ]
      }
    ],
    "milestones": [
      "Reject invalid amounts",
      "Total and remove entries",
      "Persist the ledger"
    ],
    "engine": "dom",
    "group": "JavaScript templates",
    "mode": 3,
    "special": false,
    "extra": {
      "style.css": "section { border-top: 4px solid var(--pop); }\nh1 { margin-bottom: 20px; }\noutput { font-size: 18px; font-weight: 550; color: var(--ink); }"
    },
    "why": "Use the reference to inspect the intended interactions. Make every control keyboard accessible and check the narrow layout before exporting.",
    "track": "JavaScript",
    "id": "js-3-expense-tracker",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": true,
    "unit": 11,
    "responsive": false,
    "states": false
  },
  {
    "title": "Studio Catalogue",
    "task": "List props.projects by name. Combine case-insensitive, trimmed search with a Homes toggle (home is true). Keep the result count in output.",
    "goal": "export default function mount(root, props) {\n  root.innerHTML = `<section><h1>Studio Catalogue</h1><input aria-label=\"Search\" placeholder=\"Search work\"><button>Homes</button><ul></ul><output></output></section>`\n  const find = selector => root.querySelector(selector)\n  let homes = false\n  function render() {\n    const query = find('input').value.trim().toLowerCase()\n    const rows = props.projects.filter(p =>\n      (!homes || p.home) && p.name.toLowerCase().includes(query))\n    find('ul').replaceChildren(...rows.map(p => {\n      const item = document.createElement('li')\n      item.textContent = p.name\n      return item\n    }))\n    find('output').textContent = rows.length\n  }\n  find('input').oninput = render\n  find('button').onclick = () => { homes = !homes; render() }\n  render()\n}",
    "start": "export default function mount(root, props) {\n  root.innerHTML = `<section><h1>Studio Catalogue</h1><input aria-label=\"Search\" placeholder=\"Search work\"><button>Homes</button><ul></ul><output></output></section>`\n  const find = selector => root.querySelector(selector)\n  // Wire the controls here\n}",
    "cases": [
      {
        "props": {
          "projects": [
            {
              "name": "Studio North",
              "home": false
            },
            {
              "name": "Studio Lake",
              "home": true
            },
            {
              "name": "Courtyard",
              "home": true
            }
          ]
        },
        "steps": [
          [
            "count",
            "li",
            3
          ],
          [
            "text",
            "li",
            "Studio North"
          ],
          [
            "input",
            "input",
            " STUDIO "
          ],
          [
            "text",
            "output",
            "2"
          ],
          [
            "click",
            "button"
          ],
          [
            "count",
            "li",
            1
          ],
          [
            "text",
            "li",
            "Studio Lake"
          ],
          [
            "input",
            "input",
            "zzz"
          ],
          [
            "text",
            "output",
            "0"
          ],
          [
            "input",
            "input",
            ""
          ],
          [
            "text",
            "output",
            "2"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "3"
          ]
        ]
      },
      {
        "props": {
          "projects": []
        },
        "steps": [
          [
            "count",
            "li",
            0
          ],
          [
            "text",
            "output",
            "0"
          ]
        ]
      }
    ],
    "milestones": [
      "Render the supplied collection",
      "Combine search and category",
      "Recover from an empty result"
    ],
    "engine": "dom",
    "group": "Projects",
    "mode": 0,
    "special": true,
    "extra": {
      "style.css": "section { border-top: 4px solid var(--pop); }\nh1 { margin-bottom: 20px; }\noutput { font-size: 18px; font-weight: 550; color: var(--ink); }"
    },
    "why": "Use the reference to inspect the intended interactions. Make every control keyboard accessible and check the narrow layout before exporting.",
    "track": "JavaScript",
    "id": "js-0-studio-catalogue",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "responsive": false,
    "states": false
  },
  {
    "title": "Ledger Lite",
    "task": "Add positive expenses as list rows with remove buttons. Total them in output. Persist the number array as JSON under ledger and restore on load.",
    "goal": "export default function mount(root, props) {\n  root.innerHTML = `<section><h1>Ledger Lite</h1><input aria-label=\"Amount\" type=\"number\" placeholder=\"Amount\"><button>Add expense</button><ul></ul><output></output></section>`\n  const find = selector => root.querySelector(selector)\n  const entries = JSON.parse(localStorage.getItem('ledger') || '[]')\n  function render() {\n    find('ul').replaceChildren(...entries.map((n,i) => {\n      const row=document.createElement('li')\n      const remove=document.createElement('button')\n      remove.textContent='Remove'\n      remove.onclick=()=>{entries.splice(i,1); render()}\n      row.textContent=n+' '\n      row.append(remove)\n      return row\n    }))\n    find('output').textContent=entries.reduce((a,b)=>a+b,0)\n    localStorage.setItem('ledger',JSON.stringify(entries))\n  }\n  find('button').onclick=()=>{\n    const field=find('input')\n    if(Number(field.value)>0) entries.push(Number(field.value))\n    field.value=''\n    render()\n  }\n  render()\n}",
    "start": "export default function mount(root, props) {\n  root.innerHTML = `<section><h1>Ledger Lite</h1><input aria-label=\"Amount\" type=\"number\" placeholder=\"Amount\"><button>Add expense</button><ul></ul><output></output></section>`\n  const find = selector => root.querySelector(selector)\n  // Wire the controls here\n}",
    "cases": [
      {
        "steps": [
          [
            "text",
            "output",
            "0"
          ],
          [
            "input",
            "input",
            "-2"
          ],
          [
            "click",
            "button"
          ],
          [
            "count",
            "li",
            0
          ],
          [
            "input",
            "input",
            "12"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "12"
          ],
          [
            "input",
            "input",
            "8"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "20"
          ],
          [
            "count",
            "li",
            2
          ],
          [
            "storage",
            "ledger",
            "[12,8]"
          ],
          [
            "click",
            "li button"
          ],
          [
            "text",
            "output",
            "8"
          ],
          [
            "storage",
            "ledger",
            "[8]"
          ]
        ]
      }
    ],
    "milestones": [
      "Reject invalid amounts",
      "Total and remove entries",
      "Persist the ledger"
    ],
    "engine": "dom",
    "group": "Projects",
    "mode": 0,
    "special": true,
    "extra": {
      "style.css": "section { border-top: 4px solid var(--pop); }\nh1 { margin-bottom: 20px; }\noutput { font-size: 18px; font-weight: 550; color: var(--ink); }"
    },
    "why": "Use the reference to inspect the intended interactions. Make every control keyboard accessible and check the narrow layout before exporting.",
    "track": "JavaScript",
    "id": "js-0-ledger-lite",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "responsive": false,
    "states": false
  },
  {
    "title": "Booking Studio",
    "task": "Reject blank names and slots in props.taken. Confirm a trimmed name and time separated by ·, then prevent double bookings.",
    "goal": "export default function mount(root, props) {\n  root.innerHTML = `<section><h1>Booking Studio</h1><form><input aria-label=\"Name\" placeholder=\"Your name\"><fieldset><legend>Time</legend><label><input type=\"radio\" name=\"slot\" checked value=\"10:00\">10:00</label><label><input type=\"radio\" name=\"slot\" value=\"14:00\">14:00</label></fieldset><button>Book</button></form><output></output></section>`\n  const find = selector => root.querySelector(selector)\n  const slots = new Set(props.taken)\n  find('form').onsubmit=e=>{\n    e.preventDefault()\n    const name=find('input').value.trim()\n    const slot=find('[name=slot]:checked').value\n    const status=find('output')\n    if(!name) status.textContent='Name required'\n    else if(slots.has(slot)) status.textContent='Unavailable'\n    else {\n      slots.add(slot)\n      status.textContent=name+' · '+slot\n    }\n  }\n}",
    "start": "export default function mount(root, props) {\n  root.innerHTML = `<section><h1>Booking Studio</h1><form><input aria-label=\"Name\" placeholder=\"Your name\"><fieldset><legend>Time</legend><label><input type=\"radio\" name=\"slot\" checked value=\"10:00\">10:00</label><label><input type=\"radio\" name=\"slot\" value=\"14:00\">14:00</label></fieldset><button>Book</button></form><output></output></section>`\n  const find = selector => root.querySelector(selector)\n  // Wire the controls here\n}",
    "cases": [
      {
        "props": {
          "taken": [
            "14:00"
          ]
        },
        "steps": [
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Name required"
          ],
          [
            "input",
            "input",
            " Ira "
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Ira · 10:00"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Unavailable"
          ],
          [
            "click",
            "[value=\"14:00\"]"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Unavailable"
          ]
        ]
      },
      {
        "props": {
          "taken": []
        },
        "steps": [
          [
            "click",
            "[value=\"14:00\"]"
          ],
          [
            "input",
            "input",
            "Lee"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Lee · 14:00"
          ]
        ]
      }
    ],
    "milestones": [
      "Validate a booking",
      "Confirm available slots",
      "Handle duplicates and prebooked times"
    ],
    "engine": "dom",
    "group": "Projects",
    "mode": 0,
    "special": true,
    "extra": {
      "style.css": "section { border-top: 4px solid var(--pop); }\nh1 { margin-bottom: 20px; }\noutput { font-size: 18px; font-weight: 550; color: var(--ink); }"
    },
    "why": "Use the reference to inspect the intended interactions. Make every control keyboard accessible and check the narrow layout before exporting.",
    "track": "JavaScript",
    "id": "js-0-booking-studio",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "responsive": false,
    "states": false
  },
  {
    "title": "04 · Data transformations",
    "task": "Return the total of positive numbers in the array, ignoring zero and negatives.",
    "engine": "logic",
    "start": "export default function total(values){\n  return 0\n}",
    "goal": "export default function total(values){return values.filter(n=>n>0).reduce((a,b)=>a+b,0)}",
    "cases": [
      {
        "args": [
          [
            2,
            -4,
            6
          ]
        ],
        "want": 8
      },
      {
        "args": [
          [
            10,
            1,
            -1
          ]
        ],
        "want": 11
      },
      {
        "args": [
          []
        ],
        "want": 0
      },
      {
        "args": [
          [
            -9,
            0
          ]
        ],
        "want": 0
      },
      {
        "args": [
          [
            2.5,
            1
          ]
        ],
        "want": 3.5
      },
      {
        "args": [
          [
            -1,
            3,
            9
          ]
        ],
        "want": 12
      }
    ],
    "tsx": false,
    "group": "Assessments",
    "special": true,
    "exam": true,
    "mode": 0,
    "why": "Review the failed cases before starting another attempt.",
    "track": "JavaScript",
    "id": "js-0-04-data-transformations",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "responsive": false,
    "states": false
  },
  {
    "title": "05 · Events and forms",
    "task": "On submit compare the trimmed input with props.code. Show Welcome or Invalid in output.",
    "engine": "dom",
    "start": "export default function mount(root, props) {\n  root.innerHTML = `<section><h1>Join</h1><form><input aria-label=\"Code\"><button>Join</button></form><output></output></section>`\n  const find = selector => root.querySelector(selector)\n  // Wire the controls here\n}",
    "goal": "export default function mount(root, props) {\n  root.innerHTML = `<section><h1>Join</h1><form><input aria-label=\"Code\"><button>Join</button></form><output></output></section>`\n  const find = selector => root.querySelector(selector)\n  find('form').onsubmit=e=>{e.preventDefault();find('output').textContent=find('input').value.trim()===props.code?'Welcome':'Invalid'}\n}",
    "cases": [
      {
        "props": {
          "code": "A7"
        },
        "steps": [
          [
            "input",
            "input",
            "bad"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Invalid"
          ],
          [
            "input",
            "input",
            " A7 "
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Welcome"
          ]
        ]
      },
      {
        "props": {
          "code": "B4"
        },
        "steps": [
          [
            "input",
            "input",
            "bad"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Invalid"
          ],
          [
            "input",
            "input",
            " B4 "
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Welcome"
          ]
        ]
      },
      {
        "props": {
          "code": "G8"
        },
        "steps": [
          [
            "input",
            "input",
            "bad"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Invalid"
          ],
          [
            "input",
            "input",
            " G8 "
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Welcome"
          ]
        ]
      },
      {
        "props": {
          "code": "M9"
        },
        "steps": [
          [
            "input",
            "input",
            "bad"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Invalid"
          ],
          [
            "input",
            "input",
            " M9 "
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Welcome"
          ]
        ]
      }
    ],
    "tsx": false,
    "group": "Assessments",
    "special": true,
    "exam": true,
    "mode": 0,
    "why": "Review the failed cases before starting another attempt.",
    "track": "JavaScript",
    "id": "js-0-05-events-and-forms",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "responsive": false,
    "states": false
  },
  {
    "title": "06 · Inventory app",
    "task": "Show props.stock in output. Take reduces it to a minimum of zero. Reset restores it. Save every count under stock.",
    "engine": "dom",
    "start": "export default function mount(root, props) {\n  root.innerHTML = `<section><h1>Stock</h1><button>Take</button><button>Reset</button><output></output></section>`\n  const find = selector => root.querySelector(selector)\n  // Wire the controls here\n}",
    "goal": "export default function mount(root, props) {\n  root.innerHTML = `<section><h1>Stock</h1><button>Take</button><button>Reset</button><output></output></section>`\n  const find = selector => root.querySelector(selector)\n  let stock=props.stock\n  const show=()=>{find('output').textContent=stock;localStorage.setItem('stock',stock)}\n  find('button').onclick=()=>{stock=Math.max(0,stock-1);show()}\n  find('button:last-of-type').onclick=()=>{stock=props.stock;show()}\n  show()\n}",
    "cases": [
      {
        "props": {
          "stock": 0
        },
        "steps": [
          [
            "text",
            "output",
            "0"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "0"
          ],
          [
            "storage",
            "stock",
            "0"
          ],
          [
            "click",
            "button:last-of-type"
          ],
          [
            "text",
            "output",
            "0"
          ]
        ]
      },
      {
        "props": {
          "stock": 1
        },
        "steps": [
          [
            "text",
            "output",
            "1"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "0"
          ],
          [
            "storage",
            "stock",
            "0"
          ],
          [
            "click",
            "button:last-of-type"
          ],
          [
            "text",
            "output",
            "1"
          ]
        ]
      },
      {
        "props": {
          "stock": 4
        },
        "steps": [
          [
            "text",
            "output",
            "4"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "3"
          ],
          [
            "storage",
            "stock",
            "3"
          ],
          [
            "click",
            "button:last-of-type"
          ],
          [
            "text",
            "output",
            "4"
          ]
        ]
      },
      {
        "props": {
          "stock": 8
        },
        "steps": [
          [
            "text",
            "output",
            "8"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "7"
          ],
          [
            "storage",
            "stock",
            "7"
          ],
          [
            "click",
            "button:last-of-type"
          ],
          [
            "text",
            "output",
            "8"
          ]
        ]
      }
    ],
    "tsx": false,
    "group": "Assessments",
    "special": true,
    "exam": true,
    "mode": 0,
    "why": "Review the failed cases before starting another attempt.",
    "track": "JavaScript",
    "id": "js-0-06-inventory-app",
    "entry": "index.js",
    "kind": "JavaScript",
    "scene": "studio",
    "lab": false,
    "unit": 11,
    "responsive": false,
    "states": false
  }
]
