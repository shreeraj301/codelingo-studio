import type { Activity } from "./types"
export const reactActivities: Activity[] = [
  {
    "title": "Render a title",
    "task": "Show props.title inside an h1.",
    "mode": 0,
    "group": "JSX & components",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <h1>{props.title}</h1>\n}",
    "cases": [
      {
        "props": {
          "title": "Atelier"
        },
        "steps": [
          [
            "text",
            "h1",
            "Atelier"
          ]
        ]
      },
      {
        "props": {
          "title": "Monsoon"
        },
        "steps": [
          [
            "text",
            "h1",
            "Monsoon"
          ]
        ]
      }
    ],
    "why": "JSX expressions go inside braces. A capitalised tag renders another component.",
    "tsx": false,
    "track": "React",
    "id": "react-0-render-a-title",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Compose a byline",
    "task": "Show By followed by a space and props.author inside small.",
    "mode": 0,
    "group": "JSX & components",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <small>By {props.author}</small>\n}",
    "cases": [
      {
        "props": {
          "author": "Aditi"
        },
        "steps": [
          [
            "text",
            "small",
            "By Aditi"
          ]
        ]
      },
      {
        "props": {
          "author": "Zoe"
        },
        "steps": [
          [
            "text",
            "small",
            "By Zoe"
          ]
        ]
      }
    ],
    "why": "JSX expressions go inside braces. A capitalised tag renders another component.",
    "tsx": false,
    "track": "React",
    "id": "react-0-compose-a-byline",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Style a label",
    "task": "Set the span class to props.tone and show props.label.",
    "mode": 0,
    "group": "JSX & components",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <span className={props.tone}>{props.label}</span>\n}",
    "cases": [
      {
        "props": {
          "tone": "quiet",
          "label": "Live"
        },
        "steps": [
          [
            "text",
            "span",
            "Live"
          ],
          [
            "@class",
            "span",
            "quiet"
          ]
        ]
      },
      {
        "props": {
          "tone": "loud",
          "label": "Live"
        },
        "steps": [
          [
            "text",
            "span",
            "Live"
          ],
          [
            "@class",
            "span",
            "loud"
          ]
        ]
      }
    ],
    "why": "JSX expressions go inside braces. A capitalised tag renders another component.",
    "tsx": false,
    "track": "React",
    "id": "react-0-style-a-label",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Render siblings",
    "task": "Return h2 and p siblings with props.name and props.city.",
    "mode": 0,
    "group": "JSX & components",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <><h2>{props.name}</h2><p>{props.city}</p></>\n}",
    "cases": [
      {
        "props": {
          "name": "Uma",
          "city": "Pune"
        },
        "steps": [
          [
            "text",
            "h2",
            "Uma"
          ],
          [
            "text",
            "p",
            "Pune"
          ]
        ]
      }
    ],
    "why": "JSX expressions go inside braces. A capitalised tag renders another component.",
    "tsx": false,
    "track": "React",
    "id": "react-0-render-siblings",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Call a component",
    "task": "Use Badge to render props.role inside a strong element.",
    "mode": 0,
    "group": "JSX & components",
    "engine": "react",
    "start": "import React from \"react\"\n\nfunction Badge({label}) { return <strong>{label}</strong> }\n\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nfunction Badge({label}) { return <strong>{label}</strong> }\n\nexport default function App(props) {\n  return <Badge label={props.role}/>\n}",
    "cases": [
      {
        "props": {
          "role": "Editor"
        },
        "steps": [
          [
            "text",
            "strong",
            "Editor"
          ]
        ]
      },
      {
        "props": {
          "role": "Owner"
        },
        "steps": [
          [
            "text",
            "strong",
            "Owner"
          ]
        ]
      }
    ],
    "why": "JSX expressions go inside braces. A capitalised tag renders another component.",
    "tsx": false,
    "track": "React",
    "id": "react-0-call-a-component",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Read a local module",
    "task": "Use the imported brand as the h1 text.",
    "mode": 0,
    "group": "JSX & components",
    "engine": "react",
    "start": "import React from \"react\"\n\nimport { brand } from \"./data\"\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nimport { brand } from \"./data\"\nexport default function App(props) {\n  return <h1>{brand}</h1>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "h1",
            "Field Notes"
          ]
        ]
      }
    ],
    "extra": {
      "data.js": "export const brand = \"Field Notes\""
    },
    "why": "JSX expressions go inside braces. A capitalised tag renders another component.",
    "tsx": false,
    "track": "React",
    "id": "react-0-read-a-local-module",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Pass a price",
    "task": "Use Price to show ₹ followed by props.cost in output.",
    "mode": 0,
    "group": "Props & composition",
    "engine": "react",
    "start": "import React from \"react\"\n\nfunction Price({amount}) { return <output>₹{amount}</output> }\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nfunction Price({amount}) { return <output>₹{amount}</output> }\nexport default function App(props) {\n  return <Price amount={props.cost}/>\n}",
    "cases": [
      {
        "props": {
          "cost": 0
        },
        "steps": [
          [
            "text",
            "output",
            "₹0"
          ]
        ]
      },
      {
        "props": {
          "cost": 45
        },
        "steps": [
          [
            "text",
            "output",
            "₹45"
          ]
        ]
      }
    ],
    "why": "Read inputs from props. Pass data down and use children for nested content.",
    "tsx": false,
    "track": "React",
    "id": "react-0-pass-a-price",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Provide a fallback",
    "task": "Show the name in a paragraph, or Guest for missing names.",
    "mode": 0,
    "group": "Props & composition",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <p>{props.name ?? 'Guest'}</p>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "p",
            "Guest"
          ]
        ]
      },
      {
        "props": {
          "name": "Uma"
        },
        "steps": [
          [
            "text",
            "p",
            "Uma"
          ]
        ]
      }
    ],
    "why": "Read inputs from props. Pass data down and use children for nested content.",
    "tsx": false,
    "track": "React",
    "id": "react-0-provide-a-fallback",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Compose a panel",
    "task": "Nest an h2 with props.name inside Panel.",
    "mode": 0,
    "group": "Props & composition",
    "engine": "react",
    "start": "import React from \"react\"\n\nfunction Panel({children}) { return <article>{children}</article> }\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nfunction Panel({children}) { return <article>{children}</article> }\nexport default function App(props) {\n  return <Panel><h2>{props.name}</h2></Panel>\n}",
    "cases": [
      {
        "props": {
          "name": "Brief"
        },
        "steps": [
          [
            "text",
            "article h2",
            "Brief"
          ]
        ]
      },
      {
        "props": {
          "name": "Summary"
        },
        "steps": [
          [
            "text",
            "article h2",
            "Summary"
          ]
        ]
      }
    ],
    "why": "Read inputs from props. Pass data down and use children for nested content.",
    "tsx": false,
    "track": "React",
    "id": "react-0-compose-a-panel",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Build a profile",
    "task": "Show props.user.name in h2 and the city in small.",
    "mode": 0,
    "group": "Props & composition",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <article><h2>{props.user.name}</h2><small>{props.user.city}</small></article>\n}",
    "cases": [
      {
        "props": {
          "user": {
            "name": "Nia",
            "city": "Surat"
          }
        },
        "steps": [
          [
            "text",
            "h2",
            "Nia"
          ],
          [
            "text",
            "small",
            "Surat"
          ]
        ]
      }
    ],
    "why": "Read inputs from props. Pass data down and use children for nested content.",
    "tsx": false,
    "track": "React",
    "id": "react-0-build-a-profile",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Label a control",
    "task": "Give the button an aria-label equal to props.action.",
    "mode": 0,
    "group": "Props & composition",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <button aria-label={props.action}>+</button>\n}",
    "cases": [
      {
        "props": {
          "action": "Add"
        },
        "steps": [
          [
            "@aria-label",
            "button",
            "Add"
          ]
        ]
      },
      {
        "props": {
          "action": "Create"
        },
        "steps": [
          [
            "@aria-label",
            "button",
            "Create"
          ]
        ]
      }
    ],
    "why": "Read inputs from props. Pass data down and use children for nested content.",
    "tsx": false,
    "track": "React",
    "id": "react-0-label-a-control",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Calculate a subtotal",
    "task": "Show quantity times price inside output.",
    "mode": 0,
    "group": "Props & composition",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <output>{props.qty * props.price}</output>\n}",
    "cases": [
      {
        "props": {
          "qty": 2,
          "price": 45
        },
        "steps": [
          [
            "text",
            "output",
            "90"
          ]
        ]
      },
      {
        "props": {
          "qty": 0,
          "price": 45
        },
        "steps": [
          [
            "text",
            "output",
            "0"
          ]
        ]
      }
    ],
    "why": "Read inputs from props. Pass data down and use children for nested content.",
    "tsx": false,
    "track": "React",
    "id": "react-0-calculate-a-subtotal",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Count clicks",
    "task": "Start at 0 and add one per click. Use one button and show the value in output.",
    "mode": 0,
    "group": "State & events",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(0)\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(0)\n  return <section><button onClick={()=>setValue(v=>v+1)}>Update</button><output>{String(value)}</output></section>\n}",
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
            "2"
          ]
        ]
      }
    ],
    "why": "A setter schedules a new render. Use the updater form when the next value depends on the last one.",
    "tsx": false,
    "track": "React",
    "id": "react-0-count-clicks",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Toggle visibility",
    "task": "Alternate between Show and Hide. Use one button and show the value in output.",
    "mode": 0,
    "group": "State & events",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(\"Show\")\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(\"Show\")\n  return <section><button onClick={()=>setValue(value==='Show'?'Hide':'Show')}>Update</button><output>{String(value)}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "output",
            "Show"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Hide"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Show"
          ]
        ]
      }
    ],
    "why": "A setter schedules a new render. Use the updater form when the next value depends on the last one.",
    "tsx": false,
    "track": "React",
    "id": "react-0-toggle-visibility",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Apply a floor",
    "task": "Start at 2. Subtract one, stopping at zero. Use one button and show the value in output.",
    "mode": 0,
    "group": "State & events",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(2)\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(2)\n  return <section><button onClick={()=>setValue(Math.max(0,value-1))}>Update</button><output>{String(value)}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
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
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "0"
          ]
        ]
      }
    ],
    "why": "A setter schedules a new render. Use the updater form when the next value depends on the last one.",
    "tsx": false,
    "track": "React",
    "id": "react-0-apply-a-floor",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Cycle density",
    "task": "Cycle from S through M and L, then repeat. Use one button and show the value in output.",
    "mode": 0,
    "group": "State & events",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(\"S\")\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(\"S\")\n  return <section><button onClick={()=>setValue(({S:'M',M:'L',L:'S'})[value])}>Update</button><output>{String(value)}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "output",
            "S"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "M"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "L"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "S"
          ]
        ]
      }
    ],
    "why": "A setter schedules a new render. Use the updater form when the next value depends on the last one.",
    "tsx": false,
    "track": "React",
    "id": "react-0-cycle-density",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Lift a callback",
    "task": "Pass a callback to Action. Start at 0 and add 5 per click.",
    "mode": 0,
    "group": "State & events",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nfunction Action({onAdd}) { return <button onClick={onAdd}>Add</button> }\nexport default function App(props) {\n  const [value, setValue] = useState(0)\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nfunction Action({onAdd}) { return <button onClick={onAdd}>Add</button> }\nexport default function App(props) {\n  const [value, setValue] = useState(0)\n  return <section><Action onAdd={()=>setValue(v=>v+5)}/><output>{value}</output></section>\n}",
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
            "text",
            "output",
            "5"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "10"
          ]
        ]
      }
    ],
    "why": "A setter schedules a new render. Use the updater form when the next value depends on the last one.",
    "tsx": false,
    "track": "React",
    "id": "react-0-lift-a-callback",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Reset a counter",
    "task": "First button adds one, second resets to zero. Show output.",
    "mode": 0,
    "group": "State & events",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(0)\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(0)\n  return <section><button onClick={()=>setValue(value+1)}>Add</button><button onClick={()=>setValue(0)}>Reset</button><output>{value}</output></section>\n}",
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
            "1"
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
      }
    ],
    "why": "A setter schedules a new render. Use the updater form when the next value depends on the last one.",
    "tsx": false,
    "track": "React",
    "id": "react-0-reset-a-counter",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Map a collection",
    "task": "Keep the original order. Render one li per result from props.items.",
    "mode": 0,
    "group": "Lists & decisions",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <ul>{props.items.map(item=><li key={item}>{item}</li>)}</ul>\n}",
    "cases": [
      {
        "props": {
          "items": [
            "Tea",
            "Ink",
            "Tape"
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
            "li:nth-child(1)",
            "Tea"
          ],
          [
            "text",
            "li:nth-child(2)",
            "Ink"
          ],
          [
            "text",
            "li:nth-child(3)",
            "Tape"
          ]
        ]
      },
      {
        "props": {
          "items": []
        },
        "steps": [
          [
            "count",
            "li",
            0
          ]
        ]
      }
    ],
    "why": "Derive the visible rows from props. Use a stable item ID as the React key.",
    "tsx": false,
    "track": "React",
    "id": "react-0-map-a-collection",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Filter titles",
    "task": "Keep items beginning with T. Render one li per result from props.items.",
    "mode": 0,
    "group": "Lists & decisions",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <ul>{props.items.filter(item=>item.startsWith('T')).map(item=><li key={item}>{item}</li>)}</ul>\n}",
    "cases": [
      {
        "props": {
          "items": [
            "Tea",
            "Ink",
            "Tape"
          ]
        },
        "steps": [
          [
            "count",
            "li",
            2
          ],
          [
            "text",
            "li:nth-child(1)",
            "Tea"
          ],
          [
            "text",
            "li:nth-child(2)",
            "Tape"
          ]
        ]
      },
      {
        "props": {
          "items": []
        },
        "steps": [
          [
            "count",
            "li",
            0
          ]
        ]
      }
    ],
    "why": "Derive the visible rows from props. Use a stable item ID as the React key.",
    "tsx": false,
    "track": "React",
    "id": "react-0-filter-titles",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Sort titles",
    "task": "Order the titles alphabetically. Render one li per result from props.items.",
    "mode": 0,
    "group": "Lists & decisions",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <ul>{[...props.items].sort().map(item=><li key={item}>{item}</li>)}</ul>\n}",
    "cases": [
      {
        "props": {
          "items": [
            "Tea",
            "Ink",
            "Tape"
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
            "li:nth-child(1)",
            "Ink"
          ],
          [
            "text",
            "li:nth-child(2)",
            "Tape"
          ],
          [
            "text",
            "li:nth-child(3)",
            "Tea"
          ]
        ]
      },
      {
        "props": {
          "items": []
        },
        "steps": [
          [
            "count",
            "li",
            0
          ]
        ]
      }
    ],
    "why": "Derive the visible rows from props. Use a stable item ID as the React key.",
    "tsx": false,
    "track": "React",
    "id": "react-0-sort-titles",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Design an empty state",
    "task": "In output show the number of items or Empty.",
    "mode": 0,
    "group": "Lists & decisions",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <output>{props.items.length || 'Empty'}</output>\n}",
    "cases": [
      {
        "props": {
          "items": [
            "Tea",
            "Ink",
            "Tape"
          ]
        },
        "steps": [
          [
            "text",
            "output",
            "3"
          ]
        ]
      },
      {
        "props": {
          "items": []
        },
        "steps": [
          [
            "text",
            "output",
            "Empty"
          ]
        ]
      }
    ],
    "why": "Derive the visible rows from props. Use a stable item ID as the React key.",
    "tsx": false,
    "track": "React",
    "id": "react-0-design-an-empty-state",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Show a badge",
    "task": "Render a strong element containing New only when props.fresh is true.",
    "mode": 0,
    "group": "Lists & decisions",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return props.fresh ? <strong>New</strong> : null\n}",
    "cases": [
      {
        "props": {
          "fresh": true
        },
        "steps": [
          [
            "text",
            "strong",
            "New"
          ]
        ]
      },
      {
        "props": {
          "fresh": false
        },
        "steps": [
          [
            "count",
            "strong",
            0
          ]
        ]
      }
    ],
    "why": "Derive the visible rows from props. Use a stable item ID as the React key.",
    "tsx": false,
    "track": "React",
    "id": "react-0-show-a-badge",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Pick a row",
    "task": "Render one button per item. Show the clicked item in output.",
    "mode": 0,
    "group": "Lists & decisions",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section><div>{props.items.map(x=><button key={x} onClick={()=>setValue(x)}>{x}</button>)}</div><output>{value}</output></section>\n}",
    "cases": [
      {
        "props": {
          "items": [
            "Tea",
            "Ink",
            "Tape"
          ]
        },
        "steps": [
          [
            "count",
            "button",
            3
          ],
          [
            "click",
            "button:nth-child(2)"
          ],
          [
            "text",
            "output",
            "Ink"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Tea"
          ]
        ]
      }
    ],
    "why": "Derive the visible rows from props. Use a stable item ID as the React key.",
    "tsx": false,
    "track": "React",
    "id": "react-0-pick-a-row",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Mirror an input",
    "task": "Echo the exact text. Use an input and display the result in output.",
    "mode": 0,
    "group": "Controlled forms",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section><input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} /><output>{value}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            "Tea"
          ],
          [
            "text",
            "output",
            "Tea"
          ],
          [
            "input",
            "input",
            ""
          ],
          [
            "text",
            "output",
            ""
          ]
        ]
      }
    ],
    "why": "Pair value with onChange. Keep raw input while editing and normalise it on submit.",
    "tsx": false,
    "track": "React",
    "id": "react-0-mirror-an-input",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Track remaining characters",
    "task": "Start with 10 available characters. Show a negative number if over. Use an input and display the result in output.",
    "mode": 0,
    "group": "Controlled forms",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section><input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} /><output>{10-value.length}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            "ABC"
          ],
          [
            "text",
            "output",
            "7"
          ],
          [
            "input",
            "input",
            "01234567890"
          ],
          [
            "text",
            "output",
            "-1"
          ]
        ]
      }
    ],
    "why": "Pair value with onChange. Keep raw input while editing and normalise it on submit.",
    "tsx": false,
    "track": "React",
    "id": "react-0-track-remaining-characters",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Validate an email",
    "task": "Display Valid if @ is present, otherwise Invalid. Use an input and display the result in output.",
    "mode": 0,
    "group": "Controlled forms",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section><input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} /><output>{value.includes('@')?'Valid':'Invalid'}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            "abc"
          ],
          [
            "text",
            "output",
            "Invalid"
          ],
          [
            "input",
            "input",
            "a@b"
          ],
          [
            "text",
            "output",
            "Valid"
          ]
        ]
      }
    ],
    "why": "Pair value with onChange. Keep raw input while editing and normalise it on submit.",
    "tsx": false,
    "track": "React",
    "id": "react-0-validate-an-email",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Clear a search",
    "task": "Control an input and clear it on button click.",
    "mode": 0,
    "group": "Controlled forms",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section><input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} /><button onClick={()=>setValue('')}>Clear</button></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            "Work"
          ],
          [
            "value",
            "input",
            "Work"
          ],
          [
            "click",
            "button"
          ],
          [
            "value",
            "input",
            ""
          ]
        ]
      }
    ],
    "why": "Pair value with onChange. Keep raw input while editing and normalise it on submit.",
    "tsx": false,
    "track": "React",
    "id": "react-0-clear-a-search",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Enable submission",
    "task": "Keep the button disabled until the input contains nonblank text.",
    "mode": 0,
    "group": "Controlled forms",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section><input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} /><button disabled={!value.trim()}>Send</button></section>\n}",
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
        ]
      }
    ],
    "why": "Pair value with onChange. Keep raw input while editing and normalise it on submit.",
    "tsx": false,
    "track": "React",
    "id": "react-0-enable-submission",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Submit a note",
    "task": "On form submission prevent navigation, show the trimmed input in output and clear it.",
    "mode": 0,
    "group": "Controlled forms",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [note,setNote]=useState('')\n  const [value, setValue] = useState('')\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [note,setNote]=useState('')\n  const [value, setValue] = useState('')\n  return <section><form onSubmit={e=>{e.preventDefault();setNote(value.trim());setValue(\"\")}}><input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} /><button>Save</button></form><output>{note}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            " Hi "
          ],
          [
            "submit",
            "form"
          ],
          [
            "text",
            "output",
            "Hi"
          ],
          [
            "value",
            "input",
            ""
          ]
        ]
      }
    ],
    "why": "Pair value with onChange. Keep raw input while editing and normalise it on submit.",
    "tsx": false,
    "track": "React",
    "id": "react-0-submit-a-note",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Sync a draft",
    "task": "Save the input under draft in localStorage whenever it changes.",
    "mode": 0,
    "group": "Effects & requests",
    "engine": "react",
    "start": "import React, { useState, useEffect } from \"react\"\n\nexport default function App(props) {\n  const [value,setValue]=useState('')\n  useEffect(()=>{localStorage.setItem('draft',value)},[value])\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState, useEffect } from \"react\"\n\nexport default function App(props) {\n  const [value,setValue]=useState('')\n  useEffect(()=>{localStorage.setItem('draft',value)},[value])\n  return <input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} />\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            "Notes"
          ],
          [
            "storage",
            "draft",
            "Notes"
          ],
          [
            "input",
            "input",
            "New"
          ],
          [
            "storage",
            "draft",
            "New"
          ]
        ]
      }
    ],
    "why": "Synchronise external systems in an effect. Include changing inputs in its dependency list and clean up stale work.",
    "tsx": false,
    "track": "React",
    "id": "react-0-sync-a-draft",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Focus an input",
    "task": "Use a ref to focus the input when the button is clicked.",
    "mode": 0,
    "group": "Effects & requests",
    "engine": "react",
    "start": "import React, { useRef } from \"react\"\n\nexport default function App(props) {\n  const ref = useRef(null)\n  return <section>Start here</section>\n}",
    "goal": "import React, { useRef } from \"react\"\n\nexport default function App(props) {\n  const ref = useRef(null)\n  return <><input ref={ref}/><button onClick={()=>ref.current.focus()}>Focus</button></>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "click",
            "button"
          ],
          [
            "count",
            "input:focus",
            1
          ]
        ]
      }
    ],
    "why": "Synchronise external systems in an effect. Include changing inputs in its dependency list and clean up stale work.",
    "tsx": false,
    "track": "React",
    "id": "react-0-focus-an-input",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Request a count",
    "task": "Show the row count. Fetch /items and use output. Show Offline on failure.",
    "mode": 0,
    "group": "Effects & requests",
    "engine": "react",
    "start": "import React, { useState, useEffect } from \"react\"\n\nexport default function App(props) {\n  const [data,setData]=useState('Loading')\n  return <output>{data}</output>\n}",
    "goal": "import React, { useState, useEffect } from \"react\"\n\nexport default function App(props) {\n  const [data,setData]=useState('Loading')\n  useEffect(()=>{\n    let active=true\n    fetch('/items').then(r=>r.json()).then(rows=>{ if(active) setData(rows.length) }).catch(()=>{if(active)setData('Offline')})\n    return ()=>{active=false}\n  },[])\n  return <output>{data}</output>\n}",
    "cases": [
      {
        "data": [
          "Tea",
          "Ink",
          "Tape"
        ],
        "steps": [
          [
            "text",
            "output",
            "3"
          ]
        ]
      },
      {
        "fail": true,
        "steps": [
          [
            "text",
            "output",
            "Offline"
          ]
        ]
      }
    ],
    "why": "Synchronise external systems in an effect. Include changing inputs in its dependency list and clean up stale work.",
    "tsx": false,
    "track": "React",
    "id": "react-0-request-a-count",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Show the first result",
    "task": "Show the first item. Fetch /items and use output. Show Offline on failure.",
    "mode": 0,
    "group": "Effects & requests",
    "engine": "react",
    "start": "import React, { useState, useEffect } from \"react\"\n\nexport default function App(props) {\n  const [data,setData]=useState('Loading')\n  return <output>{data}</output>\n}",
    "goal": "import React, { useState, useEffect } from \"react\"\n\nexport default function App(props) {\n  const [data,setData]=useState('Loading')\n  useEffect(()=>{\n    let active=true\n    fetch('/items').then(r=>r.json()).then(rows=>{ if(active) setData(rows[0]) }).catch(()=>{if(active)setData('Offline')})\n    return ()=>{active=false}\n  },[])\n  return <output>{data}</output>\n}",
    "cases": [
      {
        "data": [
          "Tea",
          "Ink",
          "Tape"
        ],
        "steps": [
          [
            "text",
            "output",
            "Tea"
          ]
        ]
      },
      {
        "fail": true,
        "steps": [
          [
            "text",
            "output",
            "Offline"
          ]
        ]
      }
    ],
    "why": "Synchronise external systems in an effect. Include changing inputs in its dependency list and clean up stale work.",
    "tsx": false,
    "track": "React",
    "id": "react-0-show-the-first-result",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Combine remote results",
    "task": "Join the items with a comma and a space. Fetch /items and use output. Show Offline on failure.",
    "mode": 0,
    "group": "Effects & requests",
    "engine": "react",
    "start": "import React, { useState, useEffect } from \"react\"\n\nexport default function App(props) {\n  const [data,setData]=useState('Loading')\n  return <output>{data}</output>\n}",
    "goal": "import React, { useState, useEffect } from \"react\"\n\nexport default function App(props) {\n  const [data,setData]=useState('Loading')\n  useEffect(()=>{\n    let active=true\n    fetch('/items').then(r=>r.json()).then(rows=>{ if(active) setData(rows.join(', ')) }).catch(()=>{if(active)setData('Offline')})\n    return ()=>{active=false}\n  },[])\n  return <output>{data}</output>\n}",
    "cases": [
      {
        "data": [
          "Tea",
          "Ink",
          "Tape"
        ],
        "steps": [
          [
            "text",
            "output",
            "Tea, Ink, Tape"
          ]
        ]
      },
      {
        "fail": true,
        "steps": [
          [
            "text",
            "output",
            "Offline"
          ]
        ]
      }
    ],
    "why": "Synchronise external systems in an effect. Include changing inputs in its dependency list and clean up stale work.",
    "tsx": false,
    "track": "React",
    "id": "react-0-combine-remote-results",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Reflect prop changes",
    "task": "Store props.theme under theme on mount and render it in output.",
    "mode": 0,
    "group": "Effects & requests",
    "engine": "react",
    "start": "import React, { useEffect } from \"react\"\n\nexport default function App(props) {\n  return <output>{props.theme}</output>\n}",
    "goal": "import React, { useEffect } from \"react\"\n\nexport default function App(props) {\n  useEffect(()=>{localStorage.setItem('theme',props.theme)},[props.theme])\n  return <output>{props.theme}</output>\n}",
    "cases": [
      {
        "props": {
          "theme": "dark"
        },
        "steps": [
          [
            "storage",
            "theme",
            "dark"
          ],
          [
            "text",
            "output",
            "dark"
          ]
        ]
      },
      {
        "props": {
          "theme": "light"
        },
        "steps": [
          [
            "storage",
            "theme",
            "light"
          ],
          [
            "text",
            "output",
            "light"
          ]
        ]
      }
    ],
    "why": "Synchronise external systems in an effect. Include changing inputs in its dependency list and clean up stale work.",
    "tsx": false,
    "track": "React",
    "id": "react-0-reflect-prop-changes",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Use a reducer",
    "task": "Dispatch a step of 3 on each click. Show the total starting from zero.",
    "mode": 0,
    "group": "Hooks & architecture",
    "engine": "react",
    "start": "import React, { useReducer } from \"react\"\n\nexport default function App(props) {\n  const [total,dispatch]=useReducer((n,step)=>n+step,0)\n  return <section>Start here</section>\n}",
    "goal": "import React, { useReducer } from \"react\"\n\nexport default function App(props) {\n  const [total,dispatch]=useReducer((n,step)=>n+step,0)\n  return <><button onClick={()=>dispatch(3)}>Step</button><output>{total}</output></>\n}",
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
            "text",
            "output",
            "3"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "6"
          ]
        ]
      }
    ],
    "why": "Keep state with the closest common owner. Pass a callback down when a child needs to update it.",
    "tsx": false,
    "track": "React",
    "id": "react-0-use-a-reducer",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Memoise a total",
    "task": "Sum props.values with useMemo. Show the total in output.",
    "mode": 0,
    "group": "Hooks & architecture",
    "engine": "react",
    "start": "import React, { useMemo } from \"react\"\n\nexport default function App(props) {\n  const total=useMemo(()=>props.values.reduce((a,b)=>a+b,0),[props.values])\n  return <section>Start here</section>\n}",
    "goal": "import React, { useMemo } from \"react\"\n\nexport default function App(props) {\n  const total=useMemo(()=>props.values.reduce((a,b)=>a+b,0),[props.values])\n  return <output>{total}</output>\n}",
    "cases": [
      {
        "props": {
          "values": [
            2,
            4
          ]
        },
        "steps": [
          [
            "text",
            "output",
            "6"
          ]
        ]
      },
      {
        "props": {
          "values": []
        },
        "steps": [
          [
            "text",
            "output",
            "0"
          ]
        ]
      }
    ],
    "why": "Keep state with the closest common owner. Pass a callback down when a child needs to update it.",
    "tsx": false,
    "track": "React",
    "id": "react-0-memoise-a-total",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Share a theme",
    "task": "Provide props.theme through Theme to Swatch.",
    "mode": 0,
    "group": "Hooks & architecture",
    "engine": "react",
    "start": "import React, { useContext, createContext } from \"react\"\n\nconst Theme=createContext('Default')\nfunction Swatch(){return <output>{useContext(Theme)}</output>}\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React, { useContext, createContext } from \"react\"\n\nconst Theme=createContext('Default')\nfunction Swatch(){return <output>{useContext(Theme)}</output>}\nexport default function App(props) {\n  return <Theme.Provider value={props.theme}><Swatch/></Theme.Provider>\n}",
    "cases": [
      {
        "props": {
          "theme": "Ink"
        },
        "steps": [
          [
            "text",
            "output",
            "Ink"
          ]
        ]
      },
      {
        "props": {
          "theme": "Paper"
        },
        "steps": [
          [
            "text",
            "output",
            "Paper"
          ]
        ]
      }
    ],
    "why": "Keep state with the closest common owner. Pass a callback down when a child needs to update it.",
    "tsx": false,
    "track": "React",
    "id": "react-0-share-a-theme",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Reuse a toggle",
    "task": "Use the supplied hook to toggle output between Off and On.",
    "mode": 0,
    "group": "Hooks & architecture",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nfunction useToggle(){const [on,set]=useState(false);return [on,()=>set(v=>!v)]}\nexport default function App(props) {\n  const [on,toggle]=useToggle()\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nfunction useToggle(){const [on,set]=useState(false);return [on,()=>set(v=>!v)]}\nexport default function App(props) {\n  const [on,toggle]=useToggle()\n  return <><button onClick={toggle}>Switch</button><output>{on?'On':'Off'}</output></>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "output",
            "Off"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "On"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Off"
          ]
        ]
      }
    ],
    "why": "Keep state with the closest common owner. Pass a callback down when a child needs to update it.",
    "tsx": false,
    "track": "React",
    "id": "react-0-reuse-a-toggle",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Split a component",
    "task": "Import Row from Row.jsx and render props.title in a list item.",
    "mode": 0,
    "group": "Hooks & architecture",
    "engine": "react",
    "start": "import React from \"react\"\n\nimport Row from \"./Row\"\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nimport Row from \"./Row\"\nexport default function App(props) {\n  return <ul><Row title={props.title}/></ul>\n}",
    "cases": [
      {
        "props": {
          "title": "Lake"
        },
        "steps": [
          [
            "text",
            "ul li",
            "Lake"
          ]
        ]
      },
      {
        "props": {
          "title": "Hill"
        },
        "steps": [
          [
            "text",
            "ul li",
            "Hill"
          ]
        ]
      }
    ],
    "extra": {
      "Row.jsx": "export default function Row({title}) { return <li>{title}</li> }"
    },
    "why": "Keep state with the closest common owner. Pass a callback down when a child needs to update it.",
    "tsx": false,
    "track": "React",
    "id": "react-0-split-a-component",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Preserve selected IDs",
    "task": "Toggle 7 in an array on click and show its length in output.",
    "mode": 0,
    "group": "Hooks & architecture",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState([])\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState([])\n  return <section><button onClick={()=>setValue(value.includes(7)?[]:[7])}>Pin</button><output>{value.length}</output></section>\n}",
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
          ]
        ]
      }
    ],
    "why": "Keep state with the closest common owner. Pass a callback down when a child needs to update it.",
    "tsx": false,
    "track": "React",
    "id": "react-0-preserve-selected-ids",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Type a prop",
    "task": "Display the uppercase title. Render inside output.",
    "mode": 0,
    "group": "TypeScript contracts",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props: { title: string }) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props: { title: string }) {\n  return <output>{props.title.toUpperCase()}</output>\n}",
    "cases": [
      {
        "props": {
          "title": "Form"
        },
        "steps": [
          [
            "text",
            "output",
            "FORM"
          ]
        ]
      },
      {
        "props": {
          "title": "UI"
        },
        "steps": [
          [
            "text",
            "output",
            "UI"
          ]
        ]
      }
    ],
    "why": "Annotate props and narrow values before reading optional properties. The preview transpiles TSX and grades runtime behaviour.",
    "tsx": true,
    "track": "React",
    "id": "react-0-type-a-prop",
    "entry": "App.tsx",
    "kind": "TypeScript",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Narrow a union",
    "task": "Show a number doubled or keep text unchanged. Render inside output.",
    "mode": 0,
    "group": "TypeScript contracts",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props: { id: number | string }) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props: { id: number | string }) {\n  return <output>{typeof props.id==='number'?props.id*2:props.id}</output>\n}",
    "cases": [
      {
        "props": {
          "id": 3
        },
        "steps": [
          [
            "text",
            "output",
            "6"
          ]
        ]
      },
      {
        "props": {
          "id": "x"
        },
        "steps": [
          [
            "text",
            "output",
            "x"
          ]
        ]
      }
    ],
    "why": "Annotate props and narrow values before reading optional properties. The preview transpiles TSX and grades runtime behaviour.",
    "tsx": true,
    "track": "React",
    "id": "react-0-narrow-a-union",
    "entry": "App.tsx",
    "kind": "TypeScript",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Handle optional props",
    "task": "Default a missing size to 16. Preserve 0. Render inside output.",
    "mode": 0,
    "group": "TypeScript contracts",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props: { size?: number }) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props: { size?: number }) {\n  return <output>{props.size ?? 16}</output>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "output",
            "16"
          ]
        ]
      },
      {
        "props": {
          "size": 0
        },
        "steps": [
          [
            "text",
            "output",
            "0"
          ]
        ]
      }
    ],
    "why": "Annotate props and narrow values before reading optional properties. The preview transpiles TSX and grades runtime behaviour.",
    "tsx": true,
    "track": "React",
    "id": "react-0-handle-optional-props",
    "entry": "App.tsx",
    "kind": "TypeScript",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Type a collection",
    "task": "Count published posts. Render inside output.",
    "mode": 0,
    "group": "TypeScript contracts",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props: { posts: {published:boolean}[] }) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props: { posts: {published:boolean}[] }) {\n  return <output>{props.posts.filter(p=>p.published).length}</output>\n}",
    "cases": [
      {
        "props": {
          "posts": [
            {
              "published": false
            },
            {
              "published": true
            }
          ]
        },
        "steps": [
          [
            "text",
            "output",
            "1"
          ]
        ]
      },
      {
        "props": {
          "posts": []
        },
        "steps": [
          [
            "text",
            "output",
            "0"
          ]
        ]
      }
    ],
    "why": "Annotate props and narrow values before reading optional properties. The preview transpiles TSX and grades runtime behaviour.",
    "tsx": true,
    "track": "React",
    "id": "react-0-type-a-collection",
    "entry": "App.tsx",
    "kind": "TypeScript",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Model request states",
    "task": "Show the result or error according to ok. Render inside output.",
    "mode": 0,
    "group": "TypeScript contracts",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props: {ok:true;result:string}|{ok:false;error:string}) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props: {ok:true;result:string}|{ok:false;error:string}) {\n  return <output>{props.ok?props.result:props.error}</output>\n}",
    "cases": [
      {
        "props": {
          "ok": true,
          "result": "Done"
        },
        "steps": [
          [
            "text",
            "output",
            "Done"
          ]
        ]
      },
      {
        "props": {
          "ok": false,
          "error": "Retry"
        },
        "steps": [
          [
            "text",
            "output",
            "Retry"
          ]
        ]
      }
    ],
    "why": "Annotate props and narrow values before reading optional properties. The preview transpiles TSX and grades runtime behaviour.",
    "tsx": true,
    "track": "React",
    "id": "react-0-model-request-states",
    "entry": "App.tsx",
    "kind": "TypeScript",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Use a generic helper",
    "task": "Show the first name or None. Render inside output.",
    "mode": 0,
    "group": "TypeScript contracts",
    "engine": "react",
    "start": "import React from \"react\"\n\nfunction first<T,>(items:T[]): T | undefined {return items[0]}\nexport default function App(props: { names: string[] }) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nfunction first<T,>(items:T[]): T | undefined {return items[0]}\nexport default function App(props: { names: string[] }) {\n  return <output>{first(props.names) ?? 'None'}</output>\n}",
    "cases": [
      {
        "props": {
          "names": [
            "A",
            "B"
          ]
        },
        "steps": [
          [
            "text",
            "output",
            "A"
          ]
        ]
      },
      {
        "props": {
          "names": []
        },
        "steps": [
          [
            "text",
            "output",
            "None"
          ]
        ]
      }
    ],
    "why": "Annotate props and narrow values before reading optional properties. The preview transpiles TSX and grades runtime behaviour.",
    "tsx": true,
    "track": "React",
    "id": "react-0-use-a-generic-helper",
    "entry": "App.tsx",
    "kind": "TypeScript",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Switch screens",
    "task": "Show Work in h2. Use two buttons to switch between Work and About in that order.",
    "mode": 0,
    "group": "Routing & resilience",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(\"Work\")\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(\"Work\")\n  return <section><nav><button onClick={()=>setValue('Work')}>Work</button><button onClick={()=>setValue('About')}>About</button></nav><h2>{value}</h2></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "h2",
            "Work"
          ],
          [
            "click",
            "button:nth-child(2)"
          ],
          [
            "text",
            "h2",
            "About"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "h2",
            "Work"
          ]
        ]
      }
    ],
    "why": "Choose one active screen. Render meaningful empty and error states as well as the successful path.",
    "tsx": false,
    "track": "React",
    "id": "react-0-switch-screens",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Read a path",
    "task": "Show Settings for /settings, Home for / and Missing for unknown routes.",
    "mode": 0,
    "group": "Routing & resilience",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <h1>{({'/':'Home','/settings':'Settings'})[props.path] ?? 'Missing'}</h1>\n}",
    "cases": [
      {
        "props": {
          "path": "/"
        },
        "steps": [
          [
            "text",
            "h1",
            "Home"
          ]
        ]
      },
      {
        "props": {
          "path": "/settings"
        },
        "steps": [
          [
            "text",
            "h1",
            "Settings"
          ]
        ]
      },
      {
        "props": {
          "path": "/old"
        },
        "steps": [
          [
            "text",
            "h1",
            "Missing"
          ]
        ]
      }
    ],
    "why": "Choose one active screen. Render meaningful empty and error states as well as the successful path.",
    "tsx": false,
    "track": "React",
    "id": "react-0-read-a-path",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Parse a search URL",
    "task": "Read q from props.search. Show All when absent.",
    "mode": 0,
    "group": "Routing & resilience",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <output>{new URLSearchParams(props.search).get('q') ?? 'All'}</output>\n}",
    "cases": [
      {
        "props": {
          "search": "?q=New+York"
        },
        "steps": [
          [
            "text",
            "output",
            "New York"
          ]
        ]
      },
      {
        "props": {
          "search": ""
        },
        "steps": [
          [
            "text",
            "output",
            "All"
          ]
        ]
      }
    ],
    "why": "Choose one active screen. Render meaningful empty and error states as well as the successful path.",
    "tsx": false,
    "track": "React",
    "id": "react-0-parse-a-search-url",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Select a detail",
    "task": "Show the last path segment in h2.",
    "mode": 0,
    "group": "Routing & resilience",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <h2>{props.path.split('/').at(-1)}</h2>\n}",
    "cases": [
      {
        "props": {
          "path": "/projects/tea"
        },
        "steps": [
          [
            "text",
            "h2",
            "tea"
          ]
        ]
      },
      {
        "props": {
          "path": "/projects/ink"
        },
        "steps": [
          [
            "text",
            "h2",
            "ink"
          ]
        ]
      }
    ],
    "why": "Choose one active screen. Render meaningful empty and error states as well as the successful path.",
    "tsx": false,
    "track": "React",
    "id": "react-0-select-a-detail",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Guard a screen",
    "task": "Show Account to a signed-in user or Sign in otherwise.",
    "mode": 0,
    "group": "Routing & resilience",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <h1>{props.user?'Account':'Sign in'}</h1>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "h1",
            "Sign in"
          ]
        ]
      },
      {
        "props": {
          "user": "Ali"
        },
        "steps": [
          [
            "text",
            "h1",
            "Account"
          ]
        ]
      }
    ],
    "why": "Choose one active screen. Render meaningful empty and error states as well as the successful path.",
    "tsx": false,
    "track": "React",
    "id": "react-0-guard-a-screen",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Recover from an error",
    "task": "Show Retry in output and switch to Ready on click.",
    "mode": 0,
    "group": "Routing & resilience",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('Retry')\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('Retry')\n  return <section><button onClick={()=>setValue('Ready')}>Retry</button><output>{value}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "output",
            "Retry"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Ready"
          ]
        ]
      }
    ],
    "why": "Choose one active screen. Render meaningful empty and error states as well as the successful path.",
    "tsx": false,
    "track": "React",
    "id": "react-0-recover-from-an-error",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Announce changes",
    "task": "Set aria-live to polite on output. Change Idle to Saved on click.",
    "mode": 0,
    "group": "Production patterns",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('Idle')\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('Idle')\n  return <section><button onClick={()=>setValue('Saved')}>Save</button><output aria-live=\"polite\">{value}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "@aria-live",
            "output",
            "polite"
          ],
          [
            "text",
            "output",
            "Idle"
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
        ]
      }
    ],
    "why": "Test repeated actions and empty data. Keep computed values derived from one source of truth.",
    "tsx": false,
    "track": "React",
    "id": "react-0-announce-changes",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Prevent duplicates",
    "task": "Disable the button after a single click.",
    "mode": 0,
    "group": "Production patterns",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(false)\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(false)\n  return <section><button disabled={value} onClick={()=>setValue(true)}>Send</button></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "disabled",
            "button",
            false
          ],
          [
            "click",
            "button"
          ],
          [
            "disabled",
            "button",
            true
          ]
        ]
      }
    ],
    "why": "Test repeated actions and empty data. Keep computed values derived from one source of truth.",
    "tsx": false,
    "track": "React",
    "id": "react-0-prevent-duplicates",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Expose selection",
    "task": "Toggle aria-pressed on the button, starting false.",
    "mode": 0,
    "group": "Production patterns",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(false)\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(false)\n  return <section><button aria-pressed={value} onClick={()=>setValue(!value)}>Pin</button></section>\n}",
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
          ]
        ]
      }
    ],
    "why": "Test repeated actions and empty data. Keep computed values derived from one source of truth.",
    "tsx": false,
    "track": "React",
    "id": "react-0-expose-selection",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Normalise search",
    "task": "Show a trimmed lowercase query. Use an input and display the result in output.",
    "mode": 0,
    "group": "Production patterns",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section><input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} /><output>{value.trim().toLowerCase()}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            " Ink "
          ],
          [
            "text",
            "output",
            "ink"
          ],
          [
            "input",
            "input",
            "Tea"
          ],
          [
            "text",
            "output",
            "tea"
          ]
        ]
      }
    ],
    "why": "Test repeated actions and empty data. Keep computed values derived from one source of truth.",
    "tsx": false,
    "track": "React",
    "id": "react-0-normalise-search",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Build a task manager",
    "task": "Add trimmed tasks to a list. Ignore blank text, clear after adding, remove via the row button and save JSON under tasks.",
    "mode": 0,
    "group": "Production patterns",
    "engine": "react",
    "start": "import React, { useState, useEffect } from \"react\"\n\nexport default function App(props) {\n  return <section><input/><button>Add</button></section>\n}",
    "goal": "import React, { useState, useEffect } from \"react\"\n\nexport default function App(props) {\n  const [tasks,setTasks]=useState(()=>JSON.parse(localStorage.getItem('tasks')||'[]'))\n  useEffect(()=>{localStorage.setItem('tasks',JSON.stringify(tasks))},[tasks])\n  const [value, setValue] = useState('')\n  return <section><input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} /><button onClick={()=>{if(value.trim()) setTasks([...tasks,value.trim()]);setValue(\"\")}}>Add</button><ul>{tasks.map((t,i)=><li key={i}>{t}<button onClick={()=>setTasks(tasks.filter((_,j)=>i!==j))}>Remove</button></li>)}</ul></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            " Plan "
          ],
          [
            "click",
            "button"
          ],
          [
            "contains",
            "li",
            "Plan"
          ],
          [
            "storage",
            "tasks",
            "[\"Plan\"]"
          ],
          [
            "value",
            "input",
            ""
          ],
          [
            "input",
            "input",
            " "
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
            "click",
            "li button"
          ],
          [
            "count",
            "li",
            0
          ],
          [
            "storage",
            "tasks",
            "[]"
          ]
        ]
      }
    ],
    "why": "Test repeated actions and empty data. Keep computed values derived from one source of truth.",
    "tsx": false,
    "track": "React",
    "id": "react-0-build-a-task-manager",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Build a component library",
    "task": "Compose the imported Panel, Action and Status. Start at Draft and publish on click.",
    "mode": 0,
    "group": "Production patterns",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nimport {Panel,Action,Status} from \"./Kit\"\nexport default function App(props) {\n  const [value, setValue] = useState('Draft')\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nimport {Panel,Action,Status} from \"./Kit\"\nexport default function App(props) {\n  const [value, setValue] = useState('Draft')\n  return <section><Panel><Action onPress={()=>setValue(\"Published\")}/><Status value={value}/></Panel></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "article output",
            "Draft"
          ],
          [
            "click",
            "article button"
          ],
          [
            "text",
            "output",
            "Published"
          ]
        ]
      }
    ],
    "extra": {
      "Kit.jsx": "export function Panel({children}) { return <article>{children}</article> }\nexport function Action({onPress}) { return <button onClick={onPress}>Publish</button> }\nexport function Status({value}) { return <output>{value}</output> }"
    },
    "why": "Test repeated actions and empty data. Keep computed values derived from one source of truth.",
    "tsx": false,
    "track": "React",
    "id": "react-0-build-a-component-library",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Zoom by ten",
    "task": "Start at 100 and add 10. Use one button and show the value in output.",
    "mode": 1,
    "group": "React practice · Controls",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(100)\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(100)\n  return <section><button onClick={()=>setValue(value+10)}>Update</button><output>{String(value)}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "output",
            "100"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "110"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "120"
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": false,
    "track": "React",
    "id": "react-1-zoom-by-ten",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Double a scale",
    "task": "Start at 1 and double per click. Use one button and show the value in output.",
    "mode": 1,
    "group": "React practice · Controls",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(1)\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(1)\n  return <section><button onClick={()=>setValue(value*2)}>Update</button><output>{String(value)}</output></section>\n}",
    "cases": [
      {
        "props": {},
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
            "2"
          ],
          [
            "click",
            "button"
          ],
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
            "8"
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": false,
    "track": "React",
    "id": "react-1-double-a-scale",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Cap guest count",
    "task": "Begin at 3 and add one up to 5. Use one button and show the value in output.",
    "mode": 1,
    "group": "React practice · Controls",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(3)\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(3)\n  return <section><button onClick={()=>setValue(Math.min(5,value+1))}>Update</button><output>{String(value)}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "output",
            "3"
          ],
          [
            "click",
            "button"
          ],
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
            "5"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "5"
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": false,
    "track": "React",
    "id": "react-1-cap-guest-count",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Alternate units",
    "task": "Switch between px and rem. Use one button and show the value in output.",
    "mode": 1,
    "group": "React practice · Controls",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(\"px\")\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(\"px\")\n  return <section><button onClick={()=>setValue(value==='px'?'rem':'px')}>Update</button><output>{String(value)}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "output",
            "px"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "rem"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "px"
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": false,
    "track": "React",
    "id": "react-1-alternate-units",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Rotate a carousel",
    "task": "Cycle 0, 1, 2 and repeat. Use one button and show the value in output.",
    "mode": 1,
    "group": "React practice · Controls",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(0)\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(0)\n  return <section><button onClick={()=>setValue((value+1)%3)}>Update</button><output>{String(value)}</output></section>\n}",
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
            "2"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "0"
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": false,
    "track": "React",
    "id": "react-1-rotate-a-carousel",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Undo a deposit",
    "task": "Begin at 100 and subtract 25 each time. Use one button and show the value in output.",
    "mode": 1,
    "group": "React practice · Controls",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(100)\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(100)\n  return <section><button onClick={()=>setValue(value-25)}>Update</button><output>{String(value)}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "output",
            "100"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "75"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "50"
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": false,
    "track": "React",
    "id": "react-1-undo-a-deposit",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Toggle a favourite",
    "task": "Alternate Save and Saved. Use one button and show the value in output.",
    "mode": 1,
    "group": "React practice · Controls",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(\"Save\")\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(\"Save\")\n  return <section><button onClick={()=>setValue(value==='Save'?'Saved':'Save')}>Update</button><output>{String(value)}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "output",
            "Save"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Saved"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Save"
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": false,
    "track": "React",
    "id": "react-1-toggle-a-favourite",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Queue an upload",
    "task": "Advance through Idle, Busy and Done. Stay at Done. Use one button and show the value in output.",
    "mode": 1,
    "group": "React practice · Controls",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(\"Idle\")\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(\"Idle\")\n  return <section><button onClick={()=>setValue(value==='Idle'?'Busy':'Done')}>Update</button><output>{String(value)}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "output",
            "Idle"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Busy"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Done"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Done"
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": false,
    "track": "React",
    "id": "react-1-queue-an-upload",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Show a slug",
    "task": "Replace spaces with hyphens and lowercase. Use an input and display the result in output.",
    "mode": 1,
    "group": "React practice · Inputs",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section><input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} /><output>{value.toLowerCase().replaceAll(' ','-')}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            "Form UI"
          ],
          [
            "text",
            "output",
            "form-ui"
          ],
          [
            "input",
            "input",
            "A B C"
          ],
          [
            "text",
            "output",
            "a-b-c"
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": false,
    "track": "React",
    "id": "react-1-show-a-slug",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Preview an avatar",
    "task": "Show the first letter in uppercase. Use an input and display the result in output.",
    "mode": 1,
    "group": "React practice · Inputs",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section><input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} /><output>{value.slice(0,1).toUpperCase()}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            "mira"
          ],
          [
            "text",
            "output",
            "M"
          ],
          [
            "input",
            "input",
            ""
          ],
          [
            "text",
            "output",
            ""
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": false,
    "track": "React",
    "id": "react-1-preview-an-avatar",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Extract a username",
    "task": "Display everything before @. Use an input and display the result in output.",
    "mode": 1,
    "group": "React practice · Inputs",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section><input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} /><output>{value.split('@')[0]}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            "mira@site"
          ],
          [
            "text",
            "output",
            "mira"
          ],
          [
            "input",
            "input",
            "max"
          ],
          [
            "text",
            "output",
            "max"
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": false,
    "track": "React",
    "id": "react-1-extract-a-username",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Read a PIN",
    "task": "Display Ready for exactly four digits, otherwise Wait. Use an input and display the result in output.",
    "mode": 1,
    "group": "React practice · Inputs",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section><input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} /><output>{/^\\d{4}$/.test(value)?'Ready':'Wait'}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            "0024"
          ],
          [
            "text",
            "output",
            "Ready"
          ],
          [
            "input",
            "input",
            "abcd"
          ],
          [
            "text",
            "output",
            "Wait"
          ],
          [
            "input",
            "input",
            "32"
          ],
          [
            "text",
            "output",
            "Wait"
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": false,
    "track": "React",
    "id": "react-1-read-a-pin",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Mask input",
    "task": "Show a bullet • for each character. Use an input and display the result in output.",
    "mode": 1,
    "group": "React practice · Inputs",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section><input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} /><output>{'•'.repeat(value.length)}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            "ab"
          ],
          [
            "text",
            "output",
            "••"
          ],
          [
            "input",
            "input",
            "x"
          ],
          [
            "text",
            "output",
            "•"
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": false,
    "track": "React",
    "id": "react-1-mask-input",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Convert hours",
    "task": "Display minutes for the hours typed. Use an input and display the result in output.",
    "mode": 1,
    "group": "React practice · Inputs",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section><input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} /><output>{Number(value)*60}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            "2"
          ],
          [
            "text",
            "output",
            "120"
          ],
          [
            "input",
            "input",
            "1.5"
          ],
          [
            "text",
            "output",
            "90"
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": false,
    "track": "React",
    "id": "react-1-convert-hours",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Estimate reading time",
    "task": "One minute per 200 characters, rounded up. Use an input and display the result in output.",
    "mode": 1,
    "group": "React practice · Inputs",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section><input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} /><output>{Math.ceil(value.length/200)}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            "a"
          ],
          [
            "text",
            "output",
            "1"
          ],
          [
            "input",
            "input",
            "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
          ],
          [
            "text",
            "output",
            "2"
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": false,
    "track": "React",
    "id": "react-1-estimate-reading-time",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Preview a handle",
    "task": "Prefix @ and strip spaces. Use an input and display the result in output.",
    "mode": 1,
    "group": "React practice · Inputs",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section>Start here</section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section><input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} /><output>{'@'+value.replaceAll(' ','')}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            "A B"
          ],
          [
            "text",
            "output",
            "@AB"
          ],
          [
            "input",
            "input",
            "a"
          ],
          [
            "text",
            "output",
            "@a"
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": false,
    "track": "React",
    "id": "react-1-preview-a-handle",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Limit results",
    "task": "Show only the first two. Render one li per result from props.items.",
    "mode": 1,
    "group": "React practice · Collections",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <ul>{props.items.slice(0,2).map(item=><li key={item}>{item}</li>)}</ul>\n}",
    "cases": [
      {
        "props": {
          "items": [
            "Tea",
            "Ink",
            "Tape"
          ]
        },
        "steps": [
          [
            "count",
            "li",
            2
          ],
          [
            "text",
            "li:nth-child(1)",
            "Tea"
          ],
          [
            "text",
            "li:nth-child(2)",
            "Ink"
          ]
        ]
      },
      {
        "props": {
          "items": []
        },
        "steps": [
          [
            "count",
            "li",
            0
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": false,
    "track": "React",
    "id": "react-1-limit-results",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Newest first",
    "task": "Reverse the list. Render one li per result from props.items.",
    "mode": 1,
    "group": "React practice · Collections",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <ul>{[...props.items].reverse().map(item=><li key={item}>{item}</li>)}</ul>\n}",
    "cases": [
      {
        "props": {
          "items": [
            "Tea",
            "Ink",
            "Tape"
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
            "li:nth-child(1)",
            "Tape"
          ],
          [
            "text",
            "li:nth-child(2)",
            "Ink"
          ],
          [
            "text",
            "li:nth-child(3)",
            "Tea"
          ]
        ]
      },
      {
        "props": {
          "items": []
        },
        "steps": [
          [
            "count",
            "li",
            0
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": false,
    "track": "React",
    "id": "react-1-newest-first",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Omit the first row",
    "task": "Skip the first item. Render one li per result from props.items.",
    "mode": 1,
    "group": "React practice · Collections",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <ul>{props.items.slice(1).map(item=><li key={item}>{item}</li>)}</ul>\n}",
    "cases": [
      {
        "props": {
          "items": [
            "Tea",
            "Ink",
            "Tape"
          ]
        },
        "steps": [
          [
            "count",
            "li",
            2
          ],
          [
            "text",
            "li:nth-child(1)",
            "Ink"
          ],
          [
            "text",
            "li:nth-child(2)",
            "Tape"
          ]
        ]
      },
      {
        "props": {
          "items": []
        },
        "steps": [
          [
            "count",
            "li",
            0
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": false,
    "track": "React",
    "id": "react-1-omit-the-first-row",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Keep short names",
    "task": "Show names of three letters or fewer. Render one li per result from props.items.",
    "mode": 1,
    "group": "React practice · Collections",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <ul>{props.items.filter(s=>s.length<=3).map(item=><li key={item}>{item}</li>)}</ul>\n}",
    "cases": [
      {
        "props": {
          "items": [
            "Tea",
            "Ink",
            "Tape"
          ]
        },
        "steps": [
          [
            "count",
            "li",
            2
          ],
          [
            "text",
            "li:nth-child(1)",
            "Tea"
          ],
          [
            "text",
            "li:nth-child(2)",
            "Ink"
          ]
        ]
      },
      {
        "props": {
          "items": []
        },
        "steps": [
          [
            "count",
            "li",
            0
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": false,
    "track": "React",
    "id": "react-1-keep-short-names",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Highlight matches",
    "task": "Keep items containing a lowercase a. Render one li per result from props.items.",
    "mode": 1,
    "group": "React practice · Collections",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <ul>{props.items.filter(s=>s.includes('a')).map(item=><li key={item}>{item}</li>)}</ul>\n}",
    "cases": [
      {
        "props": {
          "items": [
            "Tea",
            "Ink",
            "Tape"
          ]
        },
        "steps": [
          [
            "count",
            "li",
            2
          ],
          [
            "text",
            "li:nth-child(1)",
            "Tea"
          ],
          [
            "text",
            "li:nth-child(2)",
            "Tape"
          ]
        ]
      },
      {
        "props": {
          "items": []
        },
        "steps": [
          [
            "count",
            "li",
            0
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": false,
    "track": "React",
    "id": "react-1-highlight-matches",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Show the last result",
    "task": "Show the final item. Fetch /items and use output. Show Offline on failure.",
    "mode": 1,
    "group": "React practice · Collections",
    "engine": "react",
    "start": "import React, { useState, useEffect } from \"react\"\n\nexport default function App(props) {\n  const [data,setData]=useState('Loading')\n  return <output>{data}</output>\n}",
    "goal": "import React, { useState, useEffect } from \"react\"\n\nexport default function App(props) {\n  const [data,setData]=useState('Loading')\n  useEffect(()=>{\n    let active=true\n    fetch('/items').then(r=>r.json()).then(rows=>{ if(active) setData(rows.at(-1)) }).catch(()=>{if(active)setData('Offline')})\n    return ()=>{active=false}\n  },[])\n  return <output>{data}</output>\n}",
    "cases": [
      {
        "data": [
          "Tea",
          "Ink",
          "Tape"
        ],
        "steps": [
          [
            "text",
            "output",
            "Tape"
          ]
        ]
      },
      {
        "fail": true,
        "steps": [
          [
            "text",
            "output",
            "Offline"
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": false,
    "track": "React",
    "id": "react-1-show-the-last-result",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Read sorted data",
    "task": "Join sorted titles with a slash. Fetch /items and use output. Show Offline on failure.",
    "mode": 1,
    "group": "React practice · Collections",
    "engine": "react",
    "start": "import React, { useState, useEffect } from \"react\"\n\nexport default function App(props) {\n  const [data,setData]=useState('Loading')\n  return <output>{data}</output>\n}",
    "goal": "import React, { useState, useEffect } from \"react\"\n\nexport default function App(props) {\n  const [data,setData]=useState('Loading')\n  useEffect(()=>{\n    let active=true\n    fetch('/items').then(r=>r.json()).then(rows=>{ if(active) setData(rows.sort().join('/')) }).catch(()=>{if(active)setData('Offline')})\n    return ()=>{active=false}\n  },[])\n  return <output>{data}</output>\n}",
    "cases": [
      {
        "data": [
          "Tea",
          "Ink",
          "Tape"
        ],
        "steps": [
          [
            "text",
            "output",
            "Ink/Tape/Tea"
          ]
        ]
      },
      {
        "fail": true,
        "steps": [
          [
            "text",
            "output",
            "Offline"
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": false,
    "track": "React",
    "id": "react-1-read-sorted-data",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Total letters",
    "task": "Count all letters across items. Fetch /items and use output. Show Offline on failure.",
    "mode": 1,
    "group": "React practice · Collections",
    "engine": "react",
    "start": "import React, { useState, useEffect } from \"react\"\n\nexport default function App(props) {\n  const [data,setData]=useState('Loading')\n  return <output>{data}</output>\n}",
    "goal": "import React, { useState, useEffect } from \"react\"\n\nexport default function App(props) {\n  const [data,setData]=useState('Loading')\n  useEffect(()=>{\n    let active=true\n    fetch('/items').then(r=>r.json()).then(rows=>{ if(active) setData(rows.join('').length) }).catch(()=>{if(active)setData('Offline')})\n    return ()=>{active=false}\n  },[])\n  return <output>{data}</output>\n}",
    "cases": [
      {
        "data": [
          "Tea",
          "Ink",
          "Tape"
        ],
        "steps": [
          [
            "text",
            "output",
            "10"
          ]
        ]
      },
      {
        "fail": true,
        "steps": [
          [
            "text",
            "output",
            "Offline"
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": false,
    "track": "React",
    "id": "react-1-total-letters",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Read an optional user",
    "task": "Show user name or Guest. Render inside output.",
    "mode": 1,
    "group": "TypeScript practice",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props: {user?:{name:string}}) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props: {user?:{name:string}}) {\n  return <output>{props.user?.name??'Guest'}</output>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "output",
            "Guest"
          ]
        ]
      },
      {
        "props": {
          "user": {
            "name": "Zo"
          }
        },
        "steps": [
          [
            "text",
            "output",
            "Zo"
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": true,
    "track": "React",
    "id": "react-1-read-an-optional-user",
    "entry": "App.tsx",
    "kind": "TypeScript",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Sum a tuple",
    "task": "Add both numbers. Render inside output.",
    "mode": 1,
    "group": "TypeScript practice",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props: {point:[number,number]}) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props: {point:[number,number]}) {\n  return <output>{props.point[0]+props.point[1]}</output>\n}",
    "cases": [
      {
        "props": {
          "point": [
            2,
            4
          ]
        },
        "steps": [
          [
            "text",
            "output",
            "6"
          ]
        ]
      },
      {
        "props": {
          "point": [
            -4,
            2
          ]
        },
        "steps": [
          [
            "text",
            "output",
            "-2"
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": true,
    "track": "React",
    "id": "react-1-sum-a-tuple",
    "entry": "App.tsx",
    "kind": "TypeScript",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Format a status",
    "task": "Convert true to Open and false to Closed. Render inside output.",
    "mode": 1,
    "group": "TypeScript practice",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props: {open:boolean}) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props: {open:boolean}) {\n  return <output>{props.open?'Open':'Closed'}</output>\n}",
    "cases": [
      {
        "props": {
          "open": true
        },
        "steps": [
          [
            "text",
            "output",
            "Open"
          ]
        ]
      },
      {
        "props": {
          "open": false
        },
        "steps": [
          [
            "text",
            "output",
            "Closed"
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": true,
    "track": "React",
    "id": "react-1-format-a-status",
    "entry": "App.tsx",
    "kind": "TypeScript",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Filter scores",
    "task": "Count scores above 50. Render inside output.",
    "mode": 1,
    "group": "TypeScript practice",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props: {scores:number[]}) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props: {scores:number[]}) {\n  return <output>{props.scores.filter(n=>n>50).length}</output>\n}",
    "cases": [
      {
        "props": {
          "scores": [
            50,
            51,
            80
          ]
        },
        "steps": [
          [
            "text",
            "output",
            "2"
          ]
        ]
      },
      {
        "props": {
          "scores": []
        },
        "steps": [
          [
            "text",
            "output",
            "0"
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": true,
    "track": "React",
    "id": "react-1-filter-scores",
    "entry": "App.tsx",
    "kind": "TypeScript",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Scale a token",
    "task": "Multiply size by the optional factor, default 2. Render inside output.",
    "mode": 1,
    "group": "TypeScript practice",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props: {size:number;factor?:number}) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props: {size:number;factor?:number}) {\n  return <output>{props.size*(props.factor??2)}</output>\n}",
    "cases": [
      {
        "props": {
          "size": 3
        },
        "steps": [
          [
            "text",
            "output",
            "6"
          ]
        ]
      },
      {
        "props": {
          "size": 10,
          "factor": 0
        },
        "steps": [
          [
            "text",
            "output",
            "0"
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": true,
    "track": "React",
    "id": "react-1-scale-a-token",
    "entry": "App.tsx",
    "kind": "TypeScript",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Display a range",
    "task": "Join min and max with a slash. Render inside output.",
    "mode": 1,
    "group": "TypeScript practice",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props: {min:number;max:number}) {\n  return <section>Start here</section>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props: {min:number;max:number}) {\n  return <output>{props.min+'/'+props.max}</output>\n}",
    "cases": [
      {
        "props": {
          "min": 1,
          "max": 5
        },
        "steps": [
          [
            "text",
            "output",
            "1/5"
          ]
        ]
      },
      {
        "props": {
          "min": 0,
          "max": 1
        },
        "steps": [
          [
            "text",
            "output",
            "0/1"
          ]
        ]
      }
    ],
    "why": "Render from the current props and state. Check each interaction in order before submitting.",
    "tsx": true,
    "track": "React",
    "id": "react-1-display-a-range",
    "entry": "App.tsx",
    "kind": "TypeScript",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Hardcoded title",
    "task": "Repair the behaviour. Show props.title inside an h1.",
    "mode": 2,
    "group": "React debug · Props",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <h1>{\"Title\"}</h1>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <h1>{props.title}</h1>\n}",
    "cases": [
      {
        "props": {
          "title": "Atelier"
        },
        "steps": [
          [
            "text",
            "h1",
            "Atelier"
          ]
        ]
      },
      {
        "props": {
          "title": "Monsoon"
        },
        "steps": [
          [
            "text",
            "h1",
            "Monsoon"
          ]
        ]
      }
    ],
    "why": "JSX expressions go inside braces. A capitalised tag renders another component.",
    "tsx": false,
    "track": "React",
    "id": "react-2-hardcoded-title",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Wrong byline",
    "task": "Repair the behaviour. Show By followed by a space and props.author inside small.",
    "mode": 2,
    "group": "React debug · Props",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <small>From {props.author}</small>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <small>By {props.author}</small>\n}",
    "cases": [
      {
        "props": {
          "author": "Aditi"
        },
        "steps": [
          [
            "text",
            "small",
            "By Aditi"
          ]
        ]
      },
      {
        "props": {
          "author": "Zoe"
        },
        "steps": [
          [
            "text",
            "small",
            "By Zoe"
          ]
        ]
      }
    ],
    "why": "JSX expressions go inside braces. A capitalised tag renders another component.",
    "tsx": false,
    "track": "React",
    "id": "react-2-wrong-byline",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Incorrect tone",
    "task": "Repair the behaviour. Set the span class to props.tone and show props.label.",
    "mode": 2,
    "group": "React debug · Props",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <span className={props.label}>{props.label}</span>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <span className={props.tone}>{props.label}</span>\n}",
    "cases": [
      {
        "props": {
          "tone": "quiet",
          "label": "Live"
        },
        "steps": [
          [
            "text",
            "span",
            "Live"
          ],
          [
            "@class",
            "span",
            "quiet"
          ]
        ]
      },
      {
        "props": {
          "tone": "loud",
          "label": "Live"
        },
        "steps": [
          [
            "text",
            "span",
            "Live"
          ],
          [
            "@class",
            "span",
            "loud"
          ]
        ]
      }
    ],
    "why": "JSX expressions go inside braces. A capitalised tag renders another component.",
    "tsx": false,
    "track": "React",
    "id": "react-2-incorrect-tone",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Missing role",
    "task": "Repair the behaviour. Use Badge to render props.role inside a strong element.",
    "mode": 2,
    "group": "React debug · Props",
    "engine": "react",
    "start": "import React from \"react\"\n\nfunction Badge({label}) { return <strong>{label}</strong> }\n\nexport default function App(props) {\n  return <Badge label={props.name}/>\n}",
    "goal": "import React from \"react\"\n\nfunction Badge({label}) { return <strong>{label}</strong> }\n\nexport default function App(props) {\n  return <Badge label={props.role}/>\n}",
    "cases": [
      {
        "props": {
          "role": "Editor"
        },
        "steps": [
          [
            "text",
            "strong",
            "Editor"
          ]
        ]
      },
      {
        "props": {
          "role": "Owner"
        },
        "steps": [
          [
            "text",
            "strong",
            "Owner"
          ]
        ]
      }
    ],
    "why": "JSX expressions go inside braces. A capitalised tag renders another component.",
    "tsx": false,
    "track": "React",
    "id": "react-2-missing-role",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Zero price",
    "task": "Repair the behaviour. Use Price to show ₹ followed by props.cost in output.",
    "mode": 2,
    "group": "React debug · Props",
    "engine": "react",
    "start": "import React from \"react\"\n\nfunction Price({amount}) { return <output>₹{amount}</output> }\nexport default function App(props) {\n  return <Price amount={props.cost || 10}/>\n}",
    "goal": "import React from \"react\"\n\nfunction Price({amount}) { return <output>₹{amount}</output> }\nexport default function App(props) {\n  return <Price amount={props.cost}/>\n}",
    "cases": [
      {
        "props": {
          "cost": 0
        },
        "steps": [
          [
            "text",
            "output",
            "₹0"
          ]
        ]
      },
      {
        "props": {
          "cost": 45
        },
        "steps": [
          [
            "text",
            "output",
            "₹45"
          ]
        ]
      }
    ],
    "why": "Read inputs from props. Pass data down and use children for nested content.",
    "tsx": false,
    "track": "React",
    "id": "react-2-zero-price",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Guest fallback",
    "task": "Repair the behaviour. Show the name in a paragraph, or Guest for missing names.",
    "mode": 2,
    "group": "React debug · Props",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <p>{props.name && 'Guest'}</p>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <p>{props.name ?? 'Guest'}</p>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "p",
            "Guest"
          ]
        ]
      },
      {
        "props": {
          "name": "Uma"
        },
        "steps": [
          [
            "text",
            "p",
            "Uma"
          ]
        ]
      }
    ],
    "why": "Read inputs from props. Pass data down and use children for nested content.",
    "tsx": false,
    "track": "React",
    "id": "react-2-guest-fallback",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Repeated profile field",
    "task": "Repair the behaviour. Show props.user.name in h2 and the city in small.",
    "mode": 2,
    "group": "React debug · Props",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <article><h2>{props.user.name}</h2><small>{props.user.name}</small></article>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <article><h2>{props.user.name}</h2><small>{props.user.city}</small></article>\n}",
    "cases": [
      {
        "props": {
          "user": {
            "name": "Nia",
            "city": "Surat"
          }
        },
        "steps": [
          [
            "text",
            "h2",
            "Nia"
          ],
          [
            "text",
            "small",
            "Surat"
          ]
        ]
      }
    ],
    "why": "Read inputs from props. Pass data down and use children for nested content.",
    "tsx": false,
    "track": "React",
    "id": "react-2-repeated-profile-field",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Subtotal mismatch",
    "task": "Repair the behaviour. Show quantity times price inside output.",
    "mode": 2,
    "group": "React debug · Props",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <output>{props.qty + props.price}</output>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <output>{props.qty * props.price}</output>\n}",
    "cases": [
      {
        "props": {
          "qty": 2,
          "price": 45
        },
        "steps": [
          [
            "text",
            "output",
            "90"
          ]
        ]
      },
      {
        "props": {
          "qty": 0,
          "price": 45
        },
        "steps": [
          [
            "text",
            "output",
            "0"
          ]
        ]
      }
    ],
    "why": "Read inputs from props. Pass data down and use children for nested content.",
    "tsx": false,
    "track": "React",
    "id": "react-2-subtotal-mismatch",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Frozen counter",
    "task": "Repair the behaviour. Start at 0 and add one per click. Use one button and show the value in output.",
    "mode": 2,
    "group": "React debug · State",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(0)\n  return <section><button onClick={()=>setValue(v=>v++)}>Update</button><output>{String(value)}</output></section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(0)\n  return <section><button onClick={()=>setValue(v=>v+1)}>Update</button><output>{String(value)}</output></section>\n}",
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
            "2"
          ]
        ]
      }
    ],
    "why": "A setter schedules a new render. Use the updater form when the next value depends on the last one.",
    "tsx": false,
    "track": "React",
    "id": "react-2-frozen-counter",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Stuck toggle",
    "task": "Repair the behaviour. Alternate between Show and Hide. Use one button and show the value in output.",
    "mode": 2,
    "group": "React debug · State",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(\"Show\")\n  return <section><button onClick={()=>setValue(value==='Hide'?'Hide':'Show')}>Update</button><output>{String(value)}</output></section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(\"Show\")\n  return <section><button onClick={()=>setValue(value==='Show'?'Hide':'Show')}>Update</button><output>{String(value)}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "output",
            "Show"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Hide"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Show"
          ]
        ]
      }
    ],
    "why": "A setter schedules a new render. Use the updater form when the next value depends on the last one.",
    "tsx": false,
    "track": "React",
    "id": "react-2-stuck-toggle",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Negative quantity",
    "task": "Repair the behaviour. Start at 2. Subtract one, stopping at zero. Use one button and show the value in output.",
    "mode": 2,
    "group": "React debug · State",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(2)\n  return <section><button onClick={()=>setValue(Math.min(0,value-1))}>Update</button><output>{String(value)}</output></section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(2)\n  return <section><button onClick={()=>setValue(Math.max(0,value-1))}>Update</button><output>{String(value)}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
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
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "0"
          ]
        ]
      }
    ],
    "why": "A setter schedules a new render. Use the updater form when the next value depends on the last one.",
    "tsx": false,
    "track": "React",
    "id": "react-2-negative-quantity",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Carousel end",
    "task": "Repair the behaviour. Cycle from S through M and L, then repeat. Use one button and show the value in output.",
    "mode": 2,
    "group": "React debug · State",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(\"S\")\n  return <section><button onClick={()=>setValue(({S:'M',M:'L',L:'L'})[value])}>Update</button><output>{String(value)}</output></section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(\"S\")\n  return <section><button onClick={()=>setValue(({S:'M',M:'L',L:'S'})[value])}>Update</button><output>{String(value)}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "output",
            "S"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "M"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "L"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "S"
          ]
        ]
      }
    ],
    "why": "A setter schedules a new render. Use the updater form when the next value depends on the last one.",
    "tsx": false,
    "track": "React",
    "id": "react-2-carousel-end",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Wrong step",
    "task": "Repair the behaviour. Pass a callback to Action. Start at 0 and add 5 per click.",
    "mode": 2,
    "group": "React debug · State",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nfunction Action({onAdd}) { return <button onClick={onAdd}>Add</button> }\nexport default function App(props) {\n  const [value, setValue] = useState(0)\n  return <section><Action onAdd={()=>setValue(v=>v+1)}/><output>{value}</output></section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nfunction Action({onAdd}) { return <button onClick={onAdd}>Add</button> }\nexport default function App(props) {\n  const [value, setValue] = useState(0)\n  return <section><Action onAdd={()=>setValue(v=>v+5)}/><output>{value}</output></section>\n}",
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
            "text",
            "output",
            "5"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "10"
          ]
        ]
      }
    ],
    "why": "A setter schedules a new render. Use the updater form when the next value depends on the last one.",
    "tsx": false,
    "track": "React",
    "id": "react-2-wrong-step",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Reset drift",
    "task": "Repair the behaviour. First button adds one, second resets to zero. Show output.",
    "mode": 2,
    "group": "React debug · State",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(0)\n  return <section><button onClick={()=>setValue(value+1)}>Add</button><button onClick={()=>setValue(1)}>Reset</button><output>{value}</output></section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(0)\n  return <section><button onClick={()=>setValue(value+1)}>Add</button><button onClick={()=>setValue(0)}>Reset</button><output>{value}</output></section>\n}",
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
            "1"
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
      }
    ],
    "why": "A setter schedules a new render. Use the updater form when the next value depends on the last one.",
    "tsx": false,
    "track": "React",
    "id": "react-2-reset-drift",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Reversed filter",
    "task": "Repair the behaviour. Keep items beginning with T. Render one li per result from props.items.",
    "mode": 2,
    "group": "React debug · State",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <ul>{props.items.filter(item=>item.endsWith('T')).map(item=><li key={item}>{item}</li>)}</ul>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <ul>{props.items.filter(item=>item.startsWith('T')).map(item=><li key={item}>{item}</li>)}</ul>\n}",
    "cases": [
      {
        "props": {
          "items": [
            "Tea",
            "Ink",
            "Tape"
          ]
        },
        "steps": [
          [
            "count",
            "li",
            2
          ],
          [
            "text",
            "li:nth-child(1)",
            "Tea"
          ],
          [
            "text",
            "li:nth-child(2)",
            "Tape"
          ]
        ]
      },
      {
        "props": {
          "items": []
        },
        "steps": [
          [
            "count",
            "li",
            0
          ]
        ]
      }
    ],
    "why": "Derive the visible rows from props. Use a stable item ID as the React key.",
    "tsx": false,
    "track": "React",
    "id": "react-2-reversed-filter",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Unsorted titles",
    "task": "Repair the behaviour. Order the titles alphabetically. Render one li per result from props.items.",
    "mode": 2,
    "group": "React debug · State",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <ul>{[...props.items].reverse().map(item=><li key={item}>{item}</li>)}</ul>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <ul>{[...props.items].sort().map(item=><li key={item}>{item}</li>)}</ul>\n}",
    "cases": [
      {
        "props": {
          "items": [
            "Tea",
            "Ink",
            "Tape"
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
            "li:nth-child(1)",
            "Ink"
          ],
          [
            "text",
            "li:nth-child(2)",
            "Tape"
          ],
          [
            "text",
            "li:nth-child(3)",
            "Tea"
          ]
        ]
      },
      {
        "props": {
          "items": []
        },
        "steps": [
          [
            "count",
            "li",
            0
          ]
        ]
      }
    ],
    "why": "Derive the visible rows from props. Use a stable item ID as the React key.",
    "tsx": false,
    "track": "React",
    "id": "react-2-unsorted-titles",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Missing empty state",
    "task": "Repair the behaviour. In output show the number of items or Empty.",
    "mode": 2,
    "group": "React debug · Rendering",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return <output>{props.items.length ?? 'Empty'}</output>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return <output>{props.items.length || 'Empty'}</output>\n}",
    "cases": [
      {
        "props": {
          "items": [
            "Tea",
            "Ink",
            "Tape"
          ]
        },
        "steps": [
          [
            "text",
            "output",
            "3"
          ]
        ]
      },
      {
        "props": {
          "items": []
        },
        "steps": [
          [
            "text",
            "output",
            "Empty"
          ]
        ]
      }
    ],
    "why": "Derive the visible rows from props. Use a stable item ID as the React key.",
    "tsx": false,
    "track": "React",
    "id": "react-2-missing-empty-state",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Inverted badge",
    "task": "Repair the behaviour. Render a strong element containing New only when props.fresh is true.",
    "mode": 2,
    "group": "React debug · Rendering",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props) {\n  return !props.fresh ? <strong>New</strong> : null\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props) {\n  return props.fresh ? <strong>New</strong> : null\n}",
    "cases": [
      {
        "props": {
          "fresh": true
        },
        "steps": [
          [
            "text",
            "strong",
            "New"
          ]
        ]
      },
      {
        "props": {
          "fresh": false
        },
        "steps": [
          [
            "count",
            "strong",
            0
          ]
        ]
      }
    ],
    "why": "Derive the visible rows from props. Use a stable item ID as the React key.",
    "tsx": false,
    "track": "React",
    "id": "react-2-inverted-badge",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Read-only field",
    "task": "Repair the behaviour. Echo the exact text. Use an input and display the result in output.",
    "mode": 2,
    "group": "React debug · Rendering",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section><input aria-label=\"Text\" value={value} onChange={e=>setValue(value)} /><output>{value}</output></section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section><input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} /><output>{value}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            "Tea"
          ],
          [
            "text",
            "output",
            "Tea"
          ],
          [
            "input",
            "input",
            ""
          ],
          [
            "text",
            "output",
            ""
          ]
        ]
      }
    ],
    "why": "Pair value with onChange. Keep raw input while editing and normalise it on submit.",
    "tsx": false,
    "track": "React",
    "id": "react-2-read-only-field",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Backwards count",
    "task": "Repair the behaviour. Start with 10 available characters. Show a negative number if over. Use an input and display the result in output.",
    "mode": 2,
    "group": "React debug · Rendering",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section><input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} /><output>{value.length-10}</output></section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section><input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} /><output>{10-value.length}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            "ABC"
          ],
          [
            "text",
            "output",
            "7"
          ],
          [
            "input",
            "input",
            "01234567890"
          ],
          [
            "text",
            "output",
            "-1"
          ]
        ]
      }
    ],
    "why": "Pair value with onChange. Keep raw input while editing and normalise it on submit.",
    "tsx": false,
    "track": "React",
    "id": "react-2-backwards-count",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Email check",
    "task": "Repair the behaviour. Display Valid if @ is present, otherwise Invalid. Use an input and display the result in output.",
    "mode": 2,
    "group": "React debug · Rendering",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section><input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} /><output>{value.startsWith('@')?'Valid':'Invalid'}</output></section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section><input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} /><output>{value.includes('@')?'Valid':'Invalid'}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            "abc"
          ],
          [
            "text",
            "output",
            "Invalid"
          ],
          [
            "input",
            "input",
            "a@b"
          ],
          [
            "text",
            "output",
            "Valid"
          ]
        ]
      }
    ],
    "why": "Pair value with onChange. Keep raw input while editing and normalise it on submit.",
    "tsx": false,
    "track": "React",
    "id": "react-2-email-check",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Stale draft",
    "task": "Repair the behaviour. Save the input under draft in localStorage whenever it changes.",
    "mode": 2,
    "group": "React debug · Rendering",
    "engine": "react",
    "start": "import React, { useState, useEffect } from \"react\"\n\nexport default function App(props) {\n  const [value,setValue]=useState('')\n  useEffect(()=>{localStorage.setItem('draft',value)},[])\n  return <input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} />\n}",
    "goal": "import React, { useState, useEffect } from \"react\"\n\nexport default function App(props) {\n  const [value,setValue]=useState('')\n  useEffect(()=>{localStorage.setItem('draft',value)},[value])\n  return <input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} />\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            "Notes"
          ],
          [
            "storage",
            "draft",
            "Notes"
          ],
          [
            "input",
            "input",
            "New"
          ],
          [
            "storage",
            "draft",
            "New"
          ]
        ]
      }
    ],
    "why": "Synchronise external systems in an effect. Include changing inputs in its dependency list and clean up stale work.",
    "tsx": false,
    "track": "React",
    "id": "react-2-stale-draft",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Lost zero",
    "task": "Repair the behaviour. Default a missing size to 16. Preserve 0. Render inside output.",
    "mode": 2,
    "group": "React debug · Rendering",
    "engine": "react",
    "start": "import React from \"react\"\n\nexport default function App(props: { size?: number }) {\n  return <output>{props.size || 16}</output>\n}",
    "goal": "import React from \"react\"\n\nexport default function App(props: { size?: number }) {\n  return <output>{props.size ?? 16}</output>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "output",
            "16"
          ]
        ]
      },
      {
        "props": {
          "size": 0
        },
        "steps": [
          [
            "text",
            "output",
            "0"
          ]
        ]
      }
    ],
    "why": "Annotate props and narrow values before reading optional properties. The preview transpiles TSX and grades runtime behaviour.",
    "tsx": true,
    "track": "React",
    "id": "react-2-lost-zero",
    "entry": "App.tsx",
    "kind": "TypeScript",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Unresponsive pin",
    "task": "Repair the behaviour. Toggle aria-pressed on the button, starting false.",
    "mode": 2,
    "group": "React debug · Rendering",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(false)\n  return <section><button aria-pressed={value} onClick={()=>setValue(value)}>Pin</button></section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(false)\n  return <section><button aria-pressed={value} onClick={()=>setValue(!value)}>Pin</button></section>\n}",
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
          ]
        ]
      }
    ],
    "why": "Test repeated actions and empty data. Keep computed values derived from one source of truth.",
    "tsx": false,
    "track": "React",
    "id": "react-2-unresponsive-pin",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Role badge",
    "task": "Remix this working example. Use Badge to render props.role inside a strong element.",
    "mode": 3,
    "group": "React templates",
    "engine": "react",
    "start": "import React from \"react\"\n\nfunction Badge({label}) { return <strong>{label}</strong> }\n\nexport default function App(props) {\n  return <Badge label={props.role}/>\n}",
    "goal": "import React from \"react\"\n\nfunction Badge({label}) { return <strong>{label}</strong> }\n\nexport default function App(props) {\n  return <Badge label={props.role}/>\n}",
    "cases": [
      {
        "props": {
          "role": "Editor"
        },
        "steps": [
          [
            "text",
            "strong",
            "Editor"
          ]
        ]
      },
      {
        "props": {
          "role": "Owner"
        },
        "steps": [
          [
            "text",
            "strong",
            "Owner"
          ]
        ]
      }
    ],
    "why": "JSX expressions go inside braces. A capitalised tag renders another component.",
    "tsx": false,
    "special": false,
    "track": "React",
    "id": "react-3-role-badge",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": true,
    "unit": 12,
    "responsive": false,
    "states": false
  },
  {
    "title": "Article shell",
    "task": "Remix this working example. Nest an h2 with props.name inside Panel.",
    "mode": 3,
    "group": "React templates",
    "engine": "react",
    "start": "import React from \"react\"\n\nfunction Panel({children}) { return <article>{children}</article> }\nexport default function App(props) {\n  return <Panel><h2>{props.name}</h2></Panel>\n}",
    "goal": "import React from \"react\"\n\nfunction Panel({children}) { return <article>{children}</article> }\nexport default function App(props) {\n  return <Panel><h2>{props.name}</h2></Panel>\n}",
    "cases": [
      {
        "props": {
          "name": "Brief"
        },
        "steps": [
          [
            "text",
            "article h2",
            "Brief"
          ]
        ]
      },
      {
        "props": {
          "name": "Summary"
        },
        "steps": [
          [
            "text",
            "article h2",
            "Summary"
          ]
        ]
      }
    ],
    "why": "Read inputs from props. Pass data down and use children for nested content.",
    "tsx": false,
    "special": false,
    "track": "React",
    "id": "react-3-article-shell",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": true,
    "unit": 12,
    "responsive": false,
    "states": false
  },
  {
    "title": "Click counter",
    "task": "Remix this working example. Start at 0 and add one per click. Use one button and show the value in output.",
    "mode": 3,
    "group": "React templates",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(0)\n  return <section><button onClick={()=>setValue(v=>v+1)}>Update</button><output>{String(value)}</output></section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(0)\n  return <section><button onClick={()=>setValue(v=>v+1)}>Update</button><output>{String(value)}</output></section>\n}",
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
            "2"
          ]
        ]
      }
    ],
    "why": "A setter schedules a new render. Use the updater form when the next value depends on the last one.",
    "tsx": false,
    "special": false,
    "track": "React",
    "id": "react-3-click-counter",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": true,
    "unit": 12,
    "responsive": false,
    "states": false
  },
  {
    "title": "Size switch",
    "task": "Remix this working example. Cycle from S through M and L, then repeat. Use one button and show the value in output.",
    "mode": 3,
    "group": "React templates",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(\"S\")\n  return <section><button onClick={()=>setValue(({S:'M',M:'L',L:'S'})[value])}>Update</button><output>{String(value)}</output></section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(\"S\")\n  return <section><button onClick={()=>setValue(({S:'M',M:'L',L:'S'})[value])}>Update</button><output>{String(value)}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "output",
            "S"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "M"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "L"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "S"
          ]
        ]
      }
    ],
    "why": "A setter schedules a new render. Use the updater form when the next value depends on the last one.",
    "tsx": false,
    "special": false,
    "track": "React",
    "id": "react-3-size-switch",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": true,
    "unit": 12,
    "responsive": false,
    "states": false
  },
  {
    "title": "Item picker",
    "task": "Remix this working example. Render one button per item. Show the clicked item in output.",
    "mode": 3,
    "group": "React templates",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section><div>{props.items.map(x=><button key={x} onClick={()=>setValue(x)}>{x}</button>)}</div><output>{value}</output></section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState('')\n  return <section><div>{props.items.map(x=><button key={x} onClick={()=>setValue(x)}>{x}</button>)}</div><output>{value}</output></section>\n}",
    "cases": [
      {
        "props": {
          "items": [
            "Tea",
            "Ink",
            "Tape"
          ]
        },
        "steps": [
          [
            "count",
            "button",
            3
          ],
          [
            "click",
            "button:nth-child(2)"
          ],
          [
            "text",
            "output",
            "Ink"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Tea"
          ]
        ]
      }
    ],
    "why": "Derive the visible rows from props. Use a stable item ID as the React key.",
    "tsx": false,
    "special": false,
    "track": "React",
    "id": "react-3-item-picker",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": true,
    "unit": 12,
    "responsive": false,
    "states": false
  },
  {
    "title": "Note form",
    "task": "Remix this working example. On form submission prevent navigation, show the trimmed input in output and clear it.",
    "mode": 3,
    "group": "React templates",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [note,setNote]=useState('')\n  const [value, setValue] = useState('')\n  return <section><form onSubmit={e=>{e.preventDefault();setNote(value.trim());setValue(\"\")}}><input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} /><button>Save</button></form><output>{note}</output></section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [note,setNote]=useState('')\n  const [value, setValue] = useState('')\n  return <section><form onSubmit={e=>{e.preventDefault();setNote(value.trim());setValue(\"\")}}><input aria-label=\"Text\" value={value} onChange={e=>setValue(e.target.value)} /><button>Save</button></form><output>{note}</output></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "input",
            "input",
            " Hi "
          ],
          [
            "submit",
            "form"
          ],
          [
            "text",
            "output",
            "Hi"
          ],
          [
            "value",
            "input",
            ""
          ]
        ]
      }
    ],
    "why": "Pair value with onChange. Keep raw input while editing and normalise it on submit.",
    "tsx": false,
    "special": false,
    "track": "React",
    "id": "react-3-note-form",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": true,
    "unit": 12,
    "responsive": false,
    "states": false
  },
  {
    "title": "Async view",
    "task": "Remix this working example. Show the row count. Fetch /items and use output. Show Offline on failure.",
    "mode": 3,
    "group": "React templates",
    "engine": "react",
    "start": "import React, { useState, useEffect } from \"react\"\n\nexport default function App(props) {\n  const [data,setData]=useState('Loading')\n  useEffect(()=>{\n    let active=true\n    fetch('/items').then(r=>r.json()).then(rows=>{ if(active) setData(rows.length) }).catch(()=>{if(active)setData('Offline')})\n    return ()=>{active=false}\n  },[])\n  return <output>{data}</output>\n}",
    "goal": "import React, { useState, useEffect } from \"react\"\n\nexport default function App(props) {\n  const [data,setData]=useState('Loading')\n  useEffect(()=>{\n    let active=true\n    fetch('/items').then(r=>r.json()).then(rows=>{ if(active) setData(rows.length) }).catch(()=>{if(active)setData('Offline')})\n    return ()=>{active=false}\n  },[])\n  return <output>{data}</output>\n}",
    "cases": [
      {
        "data": [
          "Tea",
          "Ink",
          "Tape"
        ],
        "steps": [
          [
            "text",
            "output",
            "3"
          ]
        ]
      },
      {
        "fail": true,
        "steps": [
          [
            "text",
            "output",
            "Offline"
          ]
        ]
      }
    ],
    "why": "Synchronise external systems in an effect. Include changing inputs in its dependency list and clean up stale work.",
    "tsx": false,
    "special": false,
    "track": "React",
    "id": "react-3-async-view",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": true,
    "unit": 12,
    "responsive": false,
    "states": false
  },
  {
    "title": "Reducer",
    "task": "Remix this working example. Dispatch a step of 3 on each click. Show the total starting from zero.",
    "mode": 3,
    "group": "React templates",
    "engine": "react",
    "start": "import React, { useReducer } from \"react\"\n\nexport default function App(props) {\n  const [total,dispatch]=useReducer((n,step)=>n+step,0)\n  return <><button onClick={()=>dispatch(3)}>Step</button><output>{total}</output></>\n}",
    "goal": "import React, { useReducer } from \"react\"\n\nexport default function App(props) {\n  const [total,dispatch]=useReducer((n,step)=>n+step,0)\n  return <><button onClick={()=>dispatch(3)}>Step</button><output>{total}</output></>\n}",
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
            "text",
            "output",
            "3"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "6"
          ]
        ]
      }
    ],
    "why": "Keep state with the closest common owner. Pass a callback down when a child needs to update it.",
    "tsx": false,
    "special": false,
    "track": "React",
    "id": "react-3-reducer",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": true,
    "unit": 12,
    "responsive": false,
    "states": false
  },
  {
    "title": "Theme provider",
    "task": "Remix this working example. Provide props.theme through Theme to Swatch.",
    "mode": 3,
    "group": "React templates",
    "engine": "react",
    "start": "import React, { useContext, createContext } from \"react\"\n\nconst Theme=createContext('Default')\nfunction Swatch(){return <output>{useContext(Theme)}</output>}\nexport default function App(props) {\n  return <Theme.Provider value={props.theme}><Swatch/></Theme.Provider>\n}",
    "goal": "import React, { useContext, createContext } from \"react\"\n\nconst Theme=createContext('Default')\nfunction Swatch(){return <output>{useContext(Theme)}</output>}\nexport default function App(props) {\n  return <Theme.Provider value={props.theme}><Swatch/></Theme.Provider>\n}",
    "cases": [
      {
        "props": {
          "theme": "Ink"
        },
        "steps": [
          [
            "text",
            "output",
            "Ink"
          ]
        ]
      },
      {
        "props": {
          "theme": "Paper"
        },
        "steps": [
          [
            "text",
            "output",
            "Paper"
          ]
        ]
      }
    ],
    "why": "Keep state with the closest common owner. Pass a callback down when a child needs to update it.",
    "tsx": false,
    "special": false,
    "track": "React",
    "id": "react-3-theme-provider",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": true,
    "unit": 12,
    "responsive": false,
    "states": false
  },
  {
    "title": "Split view",
    "task": "Remix this working example. Import Row from Row.jsx and render props.title in a list item.",
    "mode": 3,
    "group": "React templates",
    "engine": "react",
    "start": "import React from \"react\"\n\nimport Row from \"./Row\"\nexport default function App(props) {\n  return <ul><Row title={props.title}/></ul>\n}",
    "goal": "import React from \"react\"\n\nimport Row from \"./Row\"\nexport default function App(props) {\n  return <ul><Row title={props.title}/></ul>\n}",
    "cases": [
      {
        "props": {
          "title": "Lake"
        },
        "steps": [
          [
            "text",
            "ul li",
            "Lake"
          ]
        ]
      },
      {
        "props": {
          "title": "Hill"
        },
        "steps": [
          [
            "text",
            "ul li",
            "Hill"
          ]
        ]
      }
    ],
    "extra": {
      "Row.jsx": "export default function Row({title}) { return <li>{title}</li> }"
    },
    "why": "Keep state with the closest common owner. Pass a callback down when a child needs to update it.",
    "tsx": false,
    "special": false,
    "track": "React",
    "id": "react-3-split-view",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": true,
    "unit": 12,
    "responsive": false,
    "states": false
  },
  {
    "title": "Generic helper",
    "task": "Remix this working example. Show the first name or None. Render inside output.",
    "mode": 3,
    "group": "React templates",
    "engine": "react",
    "start": "import React from \"react\"\n\nfunction first<T,>(items:T[]): T | undefined {return items[0]}\nexport default function App(props: { names: string[] }) {\n  return <output>{first(props.names) ?? 'None'}</output>\n}",
    "goal": "import React from \"react\"\n\nfunction first<T,>(items:T[]): T | undefined {return items[0]}\nexport default function App(props: { names: string[] }) {\n  return <output>{first(props.names) ?? 'None'}</output>\n}",
    "cases": [
      {
        "props": {
          "names": [
            "A",
            "B"
          ]
        },
        "steps": [
          [
            "text",
            "output",
            "A"
          ]
        ]
      },
      {
        "props": {
          "names": []
        },
        "steps": [
          [
            "text",
            "output",
            "None"
          ]
        ]
      }
    ],
    "why": "Annotate props and narrow values before reading optional properties. The preview transpiles TSX and grades runtime behaviour.",
    "tsx": true,
    "special": false,
    "track": "React",
    "id": "react-3-generic-helper",
    "entry": "App.tsx",
    "kind": "TypeScript",
    "scene": "studio",
    "lab": true,
    "unit": 12,
    "responsive": false,
    "states": false
  },
  {
    "title": "Screen switcher",
    "task": "Remix this working example. Show Work in h2. Use two buttons to switch between Work and About in that order.",
    "mode": 3,
    "group": "React templates",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(\"Work\")\n  return <section><nav><button onClick={()=>setValue('Work')}>Work</button><button onClick={()=>setValue('About')}>About</button></nav><h2>{value}</h2></section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [value, setValue] = useState(\"Work\")\n  return <section><nav><button onClick={()=>setValue('Work')}>Work</button><button onClick={()=>setValue('About')}>About</button></nav><h2>{value}</h2></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "h2",
            "Work"
          ],
          [
            "click",
            "button:nth-child(2)"
          ],
          [
            "text",
            "h2",
            "About"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "h2",
            "Work"
          ]
        ]
      }
    ],
    "why": "Choose one active screen. Render meaningful empty and error states as well as the successful path.",
    "tsx": false,
    "special": false,
    "track": "React",
    "id": "react-3-screen-switcher",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": true,
    "unit": 12,
    "responsive": false,
    "states": false
  },
  {
    "title": "UI kit",
    "task": "Remix this working example. Compose the imported Panel, Action and Status. Start at Draft and publish on click.",
    "mode": 3,
    "group": "React templates",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nimport {Panel,Action,Status} from \"./Kit\"\nexport default function App(props) {\n  const [value, setValue] = useState('Draft')\n  return <section><Panel><Action onPress={()=>setValue(\"Published\")}/><Status value={value}/></Panel></section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nimport {Panel,Action,Status} from \"./Kit\"\nexport default function App(props) {\n  const [value, setValue] = useState('Draft')\n  return <section><Panel><Action onPress={()=>setValue(\"Published\")}/><Status value={value}/></Panel></section>\n}",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "text",
            "article output",
            "Draft"
          ],
          [
            "click",
            "article button"
          ],
          [
            "text",
            "output",
            "Published"
          ]
        ]
      }
    ],
    "extra": {
      "Kit.jsx": "export function Panel({children}) { return <article>{children}</article> }\nexport function Action({onPress}) { return <button onClick={onPress}>Publish</button> }\nexport function Status({value}) { return <output>{value}</output> }"
    },
    "why": "Test repeated actions and empty data. Keep computed values derived from one source of truth.",
    "tsx": false,
    "special": false,
    "track": "React",
    "id": "react-3-ui-kit",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": true,
    "unit": 12,
    "responsive": false,
    "states": false
  },
  {
    "title": "Metrics dashboard",
    "group": "React templates",
    "engine": "react",
    "mode": 3,
    "lab": true,
    "task": "Explore a week of studio visits. Switch between days, then change the chart, labels or dataset.",
    "cases": [
      {
        "props": {},
        "steps": [
          [
            "count",
            "button",
            7
          ],
          [
            "text",
            "h1",
            "1,428"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "h1",
            "580"
          ],
          [
            "@aria-pressed",
            "button",
            "true"
          ]
        ]
      }
    ],
    "why": "Each bar is a button. The selected index determines both its pressed state and the total above it.",
    "goal": "import React, { useState } from \"react\"\nimport { visits, days } from \"./data\"\nimport Chart from \"./Chart\"\n\nexport default function App() {\n  const [day, setDay] = useState(5)\n  const total = visits[day]\n\n  return (\n    <section>\n      <header>Studio visits <span>7 days</span></header>\n      <h1>{total.toLocaleString(\"en-US\")}</h1>\n      <p>{days[day]}, 0{day + 1} June</p>\n\n      <Chart active={day} select={setDay} />\n      <footer>\n        <span>Weekly total</span>\n        <strong>{visits.reduce((a,b) => a + b, 0).toLocaleString(\"en-US\")}</strong>\n      </footer>\n    </section>\n  )\n}",
    "extra": {
      "data.js": "export const days = [\n  \"Monday\", \"Tuesday\", \"Wednesday\",\n  \"Thursday\", \"Friday\", \"Saturday\", \"Sunday\"\n]\n\nexport const visits = [\n  580, 910, 745, 1160, 880, 1428, 1095\n]",
      "Chart.jsx": "import { days, visits } from \"./data\"\n\nexport default function Chart({ active, select }) {\n  const max = Math.max(...visits)\n  return (\n    <div className=\"chart\">\n      {visits.map((n, i) => (\n        <button\n          key={days[i]}\n          aria-label={days[i]}\n          aria-pressed={i === active}\n          onClick={() => select(i)}\n        >\n          <i style={{ height: n / max * 140 }} />\n          {days[i].slice(0, 3)}\n        </button>\n      ))}\n    </div>\n  )\n}",
      "style.css": "section { padding: 7%; }\nheader, footer {\n  display:flex; align-items:center;\n  justify-content:space-between;\n  font-weight:600; letter-spacing:-.03em;\n}\nheader span, footer span, p {\n  font-size:13px; color:var(--muted);\n  font-weight:400;\n}\nh1 { font-size:48px; margin:28px 0 0; }\nfooter {\n  padding-top:16px; margin-top:20px;\n  border-top:1px solid var(--line);\n}\n.chart {\n  display:flex; gap:3%; align-items:end;\n  margin-top:24px;\n}\n.chart button[aria-pressed] {\n  flex:1; min-width:0; border:0;\n  font-size:clamp(10px,3vw,12px);\n  background:transparent;\n  color:var(--muted); padding:0; margin:0;\n}\n.chart i {\n  display:block; margin-bottom:10px;\n  border-radius:6px 6px 2px 2px;\n  background:repeating-linear-gradient(135deg,\n    var(--line) 0 2px, var(--wash) 2px 5px);\n}\n.chart button[aria-pressed=true] i {\n  background:#ed5626;\n}\n.chart button[aria-pressed=true] {\n  color:var(--ink); font-weight:600;\n}"
    },
    "start": "import React, { useState } from \"react\"\nimport { visits, days } from \"./data\"\nimport Chart from \"./Chart\"\n\nexport default function App() {\n  const [day, setDay] = useState(5)\n  const total = visits[day]\n\n  return (\n    <section>\n      <header>Studio visits <span>7 days</span></header>\n      <h1>{total.toLocaleString(\"en-US\")}</h1>\n      <p>{days[day]}, 0{day + 1} June</p>\n\n      <Chart active={day} select={setDay} />\n      <footer>\n        <span>Weekly total</span>\n        <strong>{visits.reduce((a,b) => a + b, 0).toLocaleString(\"en-US\")}</strong>\n      </footer>\n    </section>\n  )\n}",
    "track": "React",
    "id": "react-3-metrics-dashboard",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "unit": 12,
    "special": false,
    "responsive": false,
    "states": false
  },
  {
    "title": "Taskflow",
    "task": "Add nonblank tasks. Toggle each row with an aria-pressed button. Show the open count and persist {name, done} rows under tasks.",
    "goal": "import React, { useState, useEffect } from \"react\"\n\nexport default function App(props) {\n  const [tasks,setTasks]=useState(()=>JSON.parse(localStorage.getItem('tasks')||'[]'))\n  const [name,setName]=useState('')\n  useEffect(()=>{localStorage.setItem('tasks',JSON.stringify(tasks))},[tasks])\n  function add(){\n    if(name.trim())setTasks([...tasks,{name:name.trim(),done:false}])\n    setName('')\n  }\n  function toggle(i){\n    setTasks(tasks.map((t,j)=>j===i?{...t,done:!t.done}:t))\n  }\n  return <section>\n    <h1>Taskflow</h1>\n    <input aria-label=\"Task\" placeholder=\"New task\" value={name} onChange={e=>setName(e.target.value)}/>\n    <button onClick={add}>Add task</button>\n    <ul>{tasks.map((t,i)=><li key={i}>\n      <button aria-pressed={t.done} onClick={()=>toggle(i)}>{t.done?'Reopen':'Finish'}</button> {t.name}\n    </li>)}</ul>\n    <output>{tasks.filter(t=>!t.done).length} open</output>\n  </section>\n}",
    "start": "import React, { useState, useEffect } from \"react\"\n\nexport default function App(props) {\n  \n  return <section>\n    <h1>Taskflow</h1>\n    <input placeholder=\"New task\"/><button>Add task</button><ul/><output/>\n  </section>\n}",
    "cases": [
      {
        "steps": [
          [
            "text",
            "output",
            "0 open"
          ],
          [
            "input",
            "input",
            " "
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
            "Draft"
          ],
          [
            "click",
            "button"
          ],
          [
            "contains",
            "li",
            "Draft"
          ],
          [
            "text",
            "output",
            "1 open"
          ],
          [
            "click",
            "li button"
          ],
          [
            "@aria-pressed",
            "li button",
            "true"
          ],
          [
            "text",
            "output",
            "0 open"
          ],
          [
            "storage",
            "tasks",
            "[{\"name\":\"Draft\",\"done\":true}]"
          ],
          [
            "click",
            "li button"
          ],
          [
            "text",
            "output",
            "1 open"
          ]
        ]
      }
    ],
    "milestones": [
      "Create tasks",
      "Toggle completion independently",
      "Restore saved tasks on reload"
    ],
    "engine": "react",
    "group": "Projects",
    "mode": 0,
    "special": true,
    "extra": {
      "style.css": "section { border-top: 4px solid var(--pop); }\nh1 { margin-bottom: 20px; }\noutput { font-size: 18px; font-weight: 550; color: var(--ink); }"
    },
    "why": "Use the reference to inspect the intended interactions. Make every control keyboard accessible and check the narrow layout before exporting.",
    "track": "React",
    "id": "react-0-taskflow",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "responsive": false,
    "states": false
  },
  {
    "title": "Pulse",
    "task": "Fetch /metrics. List the numeric samples, show the latest in Day and their sum in Week. Handle empty and failed requests.",
    "goal": "import React, { useState, useEffect } from \"react\"\n\nexport default function App(props) {\n  const [tab,setTab]=useState('Day')\n  const [rows,setRows]=useState(null)\n  const [error,setError]=useState(false)\n  useEffect(()=>{\n    fetch('/metrics').then(r=>r.json()).then(setRows).catch(()=>setError(true))\n  },[])\n  return <section>\n    <h1>Pulse</h1>\n    <nav><button onClick={()=>setTab('Day')}>Day</button><button onClick={()=>setTab('Week')}>Week</button></nav>\n    <output>{error?'Offline':!rows?'Loading':rows.length?rows.slice(tab==='Day'?-1:0).reduce((a,b)=>a+b,0):'No data'}</output>\n    <ul>{rows?.map((n,i)=><li key={i}><meter min=\"0\" max=\"100\" value={n}/> {n}</li>)}</ul>\n  </section>\n}",
    "start": "import React, { useState, useEffect } from \"react\"\n\nexport default function App(props) {\n  \n  return <section>\n    <h1>Pulse</h1>\n    <button>Day</button><button>Week</button><output>Loading</output>\n  </section>\n}",
    "cases": [
      {
        "data": [
          16,
          34,
          20,
          52,
          40,
          64,
          75
        ],
        "steps": [
          [
            "count",
            "li",
            7
          ],
          [
            "text",
            "output",
            "75"
          ],
          [
            "click",
            "button:nth-of-type(2)"
          ],
          [
            "text",
            "output",
            "301"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "75"
          ]
        ]
      },
      {
        "data": [],
        "steps": [
          [
            "text",
            "output",
            "No data"
          ]
        ]
      },
      {
        "fail": true,
        "steps": [
          [
            "text",
            "output",
            "Offline"
          ]
        ]
      }
    ],
    "milestones": [
      "Load metrics",
      "Switch time ranges",
      "Show empty and offline states"
    ],
    "engine": "react",
    "group": "Projects",
    "mode": 0,
    "special": true,
    "extra": {
      "style.css": "section { border-top: 4px solid var(--pop); }\nh1 { margin-bottom: 20px; }\noutput { font-size: 18px; font-weight: 550; color: var(--ink); }"
    },
    "why": "Use the reference to inspect the intended interactions. Make every control keyboard accessible and check the narrow layout before exporting.",
    "track": "React",
    "id": "react-0-pulse",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "responsive": false,
    "states": false
  },
  {
    "title": "Forma",
    "task": "Build a palette from props.colors and the Swatch component. Use aria-pressed for the active tone. Keep output in sync across Palette and Preview screens.",
    "goal": "import React, { useState } from \"react\"\n\nimport {Swatch} from \"./Kit\"\nexport default function App(props) {\n  const [tone,setTone]=useState(props.colors[0])\n  const [page,setPage]=useState(false)\n  return <section>\n    <h1>Forma</h1>\n    <Swatch tone={tone}/>\n    {props.colors.map(c=><button key={c} aria-pressed={tone===c} onClick={()=>setTone(c)}>{c}</button>)}\n    <button onClick={()=>setPage(!page)}>{page?'Edit':'Preview'}</button>\n    <h2>{page?'Preview':'Palette'}</h2><output>{tone}</output>\n  </section>\n}",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  \n  return <section>\n    <h1>Forma</h1>\n    <h2>Palette</h2><output/>\n  </section>\n}",
    "cases": [
      {
        "props": {
          "colors": [
            "#ca613a",
            "#216659",
            "#634234"
          ]
        },
        "steps": [
          [
            "text",
            "h2",
            "Palette"
          ],
          [
            "text",
            "output",
            "#ca613a"
          ],
          [
            "click",
            "button:nth-of-type(2)"
          ],
          [
            "@aria-pressed",
            "button:nth-of-type(2)",
            "true"
          ],
          [
            "text",
            "output",
            "#216659"
          ],
          [
            "click",
            "button:last-of-type"
          ],
          [
            "text",
            "h2",
            "Preview"
          ],
          [
            "text",
            "output",
            "#216659"
          ],
          [
            "click",
            "button:last-of-type"
          ],
          [
            "text",
            "h2",
            "Palette"
          ]
        ]
      }
    ],
    "milestones": [
      "Build reusable swatches",
      "Expose the selected colour",
      "Preserve choice across screens"
    ],
    "engine": "react",
    "group": "Projects",
    "mode": 0,
    "special": true,
    "extra": {
      "Kit.jsx": "export function Swatch({tone}) {\n  return <div style={{background:tone,height:110,borderRadius:10,marginBottom:18}}/>\n}",
      "style.css": "section { border-top: 4px solid var(--pop); }\nh1 { margin-bottom: 20px; }\noutput { font-size: 18px; font-weight: 550; color: var(--ink); }"
    },
    "why": "Use the reference to inspect the intended interactions. Make every control keyboard accessible and check the narrow layout before exporting.",
    "track": "React",
    "id": "react-0-forma",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "responsive": false,
    "states": false
  },
  {
    "title": "07 · Props and state",
    "task": "Render a button per props.names entry. Show the clicked name in output, starting at None.",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  \n  return <section>\n    <h1>Team</h1>\n    <output>None</output>\n  </section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [name,setName]=useState('None')\n  return <section>\n    <h1>Team</h1>\n    {props.names.map(n=><button key={n} onClick={()=>setName(n)}>{n}</button>)}<output>{name}</output>\n  </section>\n}",
    "cases": [
      {
        "props": {
          "names": [
            "A",
            "B"
          ]
        },
        "steps": [
          [
            "count",
            "button",
            2
          ],
          [
            "text",
            "output",
            "None"
          ],
          [
            "click",
            "button:last-of-type"
          ],
          [
            "text",
            "output",
            "B"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "A"
          ]
        ]
      },
      {
        "props": {
          "names": [
            "Tea",
            "Milk",
            "Coffee"
          ]
        },
        "steps": [
          [
            "count",
            "button",
            3
          ],
          [
            "text",
            "output",
            "None"
          ],
          [
            "click",
            "button:last-of-type"
          ],
          [
            "text",
            "output",
            "Coffee"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Tea"
          ]
        ]
      },
      {
        "props": {
          "names": [
            "Sky",
            "River"
          ]
        },
        "steps": [
          [
            "count",
            "button",
            2
          ],
          [
            "text",
            "output",
            "None"
          ],
          [
            "click",
            "button:last-of-type"
          ],
          [
            "text",
            "output",
            "River"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Sky"
          ]
        ]
      },
      {
        "props": {
          "names": [
            "Ira",
            "Avi"
          ]
        },
        "steps": [
          [
            "count",
            "button",
            2
          ],
          [
            "text",
            "output",
            "None"
          ],
          [
            "click",
            "button:last-of-type"
          ],
          [
            "text",
            "output",
            "Avi"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "output",
            "Ira"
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
    "track": "React",
    "id": "react-0-07-props-and-state",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "responsive": false,
    "states": false
  },
  {
    "title": "08 · Async TypeScript",
    "task": "Debug the score count. Include scores of 50 or more. Display Offline on request failure.",
    "engine": "react",
    "start": "import React, { useState, useEffect } from \"react\"\n\nexport default function App() {\n  const [value,setValue]=useState<string>('Loading')\n  useEffect(()=>{fetch('/scores').then(r=>r.json()).then((rows:number[])=>setValue(String(rows.filter(n=>n>50).length))).catch(()=>setValue('Missing'))},[])\n  return <section>\n    <h1>Scores</h1>\n    <output>{value}</output>\n  </section>\n}",
    "goal": "import React, { useState, useEffect } from \"react\"\n\nexport default function App() {\n  const [value,setValue]=useState<string>('Loading')\n  useEffect(()=>{fetch('/scores').then(r=>r.json()).then((rows:number[])=>setValue(String(rows.filter(n=>n>=50).length))).catch(()=>setValue('Offline'))},[])\n  return <section>\n    <h1>Scores</h1>\n    <output>{value}</output>\n  </section>\n}",
    "cases": [
      {
        "data": [
          50,
          60
        ],
        "fail": false,
        "steps": [
          [
            "text",
            "output",
            "2"
          ]
        ]
      },
      {
        "data": [
          1,
          50,
          99
        ],
        "fail": false,
        "steps": [
          [
            "text",
            "output",
            "2"
          ]
        ]
      },
      {
        "data": [],
        "fail": false,
        "steps": [
          [
            "text",
            "output",
            "0"
          ]
        ]
      },
      {
        "data": [
          0,
          100
        ],
        "fail": false,
        "steps": [
          [
            "text",
            "output",
            "1"
          ]
        ]
      },
      {
        "data": null,
        "fail": true,
        "steps": [
          [
            "text",
            "output",
            "Offline"
          ]
        ]
      }
    ],
    "tsx": true,
    "group": "Assessments",
    "special": true,
    "exam": true,
    "mode": 0,
    "why": "Review the failed cases before starting another attempt.",
    "track": "React",
    "id": "react-0-08-async-typescript",
    "entry": "App.tsx",
    "kind": "TypeScript",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "responsive": false,
    "states": false
  },
  {
    "title": "09 · Multi-screen app",
    "task": "Start with h2 List and one button per item in props.items. Open an item in h2, show a single Back button and restore the list on return.",
    "engine": "react",
    "start": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  \n  return <section>\n    <h1>Directory</h1>\n    <h2>List</h2>\n  </section>\n}",
    "goal": "import React, { useState } from \"react\"\n\nexport default function App(props) {\n  const [item,setItem]=useState('')\n  return <section>\n    <h1>Directory</h1>\n    <h2>{item||\"List\"}</h2>{item?<button onClick={()=>setItem(\"\")}>Back</button>:props.items.map(x=><button key={x} onClick={()=>setItem(x)}>{x}</button>)}\n  </section>\n}",
    "cases": [
      {
        "props": {
          "items": [
            "Lake",
            "Hill"
          ]
        },
        "steps": [
          [
            "text",
            "h2",
            "List"
          ],
          [
            "count",
            "button",
            2
          ],
          [
            "click",
            "button:last-of-type"
          ],
          [
            "text",
            "h2",
            "Hill"
          ],
          [
            "text",
            "button",
            "Back"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "h2",
            "List"
          ],
          [
            "count",
            "button",
            2
          ]
        ]
      },
      {
        "props": {
          "items": [
            "One",
            "Two",
            "Three"
          ]
        },
        "steps": [
          [
            "text",
            "h2",
            "List"
          ],
          [
            "count",
            "button",
            3
          ],
          [
            "click",
            "button:last-of-type"
          ],
          [
            "text",
            "h2",
            "Three"
          ],
          [
            "text",
            "button",
            "Back"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "h2",
            "List"
          ],
          [
            "count",
            "button",
            3
          ]
        ]
      },
      {
        "props": {
          "items": [
            "Art",
            "Type"
          ]
        },
        "steps": [
          [
            "text",
            "h2",
            "List"
          ],
          [
            "count",
            "button",
            2
          ],
          [
            "click",
            "button:last-of-type"
          ],
          [
            "text",
            "h2",
            "Type"
          ],
          [
            "text",
            "button",
            "Back"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "h2",
            "List"
          ],
          [
            "count",
            "button",
            2
          ]
        ]
      },
      {
        "props": {
          "items": [
            "Blue",
            "Red"
          ]
        },
        "steps": [
          [
            "text",
            "h2",
            "List"
          ],
          [
            "count",
            "button",
            2
          ],
          [
            "click",
            "button:last-of-type"
          ],
          [
            "text",
            "h2",
            "Red"
          ],
          [
            "text",
            "button",
            "Back"
          ],
          [
            "click",
            "button"
          ],
          [
            "text",
            "h2",
            "List"
          ],
          [
            "count",
            "button",
            2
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
    "track": "React",
    "id": "react-0-09-multi-screen-app",
    "entry": "App.jsx",
    "kind": "React",
    "scene": "studio",
    "lab": false,
    "unit": 12,
    "responsive": false,
    "states": false
  }
]
