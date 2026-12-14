import { list, get } from "./curriculum";

const questions = [
    [
      `Which element submits a form by default?`,
      [`<div>`, `<button>`, `<span>`],
      1,
      `html-form`,
      `A button inside a form defaults to submit.`,
    ],
    [
      `Which declaration creates three equal tracks?`,
      [`grid-template-columns: repeat(3, 1fr)`, `grid: 3`, `gap: 3fr`],
      0,
      `resp-cols`,
      `repeat creates tracks and fr divides the remaining space.`,
    ],
    [
      `What is 0 ?? 16?`,
      [`16`, `undefined`, `0`],
      2,
      `js-0-set-a-default-opacity`,
      `Nullish coalescing keeps zero.`,
    ],
    [
      `[2, 5, 7].filter(n => n > 4).length`,
      [`3`, `2`, `12`],
      1,
      `js-0-count-active-tasks`,
      `Only 5 and 7 pass the condition.`,
    ],
    [
      `When should you read the latest input value?`,
      [
        `During initial render`,
        `Inside the input handler`,
        `Before creating the field`,
      ],
      1,
      `js-0-measure-input`,
      `The handler runs after the field value changes.`,
    ],
    [
      `Which expression returns parsed response data?`,
      [`await response.json()`, `response.text`, `JSON.stringify(response)`],
      0,
      `js-0-load-names`,
      `json() returns a promise for the parsed body.`,
    ],
    [
      `Two calls to setN(n + 1) in one click, starting at 0. What renders?`,
      [`2`, `0`, `1`],
      2,
      `react-0-count-clicks`,
      `Both calls read the same render snapshot. Use updater functions to add twice.`,
    ],
    [
      `How do you read a property on a union of incompatible shapes?`,
      [`Always use any`, `Narrow the union first`, `Disable strict mode`],
      1,
      `react-0-narrow-a-union`,
      `A type guard tells TypeScript which properties exist.`,
    ],
  ],
  reference = [
    [
      `Transform a collection`,
      `const names = rows
  .filter(row => row.active)
  .map(row => row.name)`,
      `js-0-list-project-titles`,
    ],
    [
      `Handle a form`,
      `form.onsubmit = event => {
  event.preventDefault()
  const value = field.value.trim()
}`,
      `js-0-submit-a-name`,
    ],
    [
      `Remember a draft`,
      `localStorage.setItem("draft", text)
const draft = localStorage.getItem("draft") ?? ""`,
      `js-0-keep-a-draft`,
    ],
    [
      `Handle a request`,
      `try {
  const response = await fetch("/items")
  return await response.json()
} catch {
  return []
}`,
      `js-0-handle-offline-data`,
    ],
    [
      `Update React state`,
      `const [count, setCount] = useState(0)
const add = () => setCount(n => n + 1)`,
      `react-0-count-clicks`,
    ],
    [
      `Read a tagged union`,
      `type Result = { ok: true; value: string } | { ok: false; error: string }
const label = result.ok ? result.value : result.error`,
      `react-0-model-request-states`,
    ],
  ];
export function Study({ session, patch, go, tab }) {
  const answers = session.placement || [];
  const openLesson = (lesson) => (
    <button
      onClick={() => go(lesson, Boolean(session.records[lesson.id]?.done))}
    >
      Open {lesson.title}
    </button>
  );
  function placement() {
    if (answers.length < questions.length) {
      const [question, options] = questions[answers.length];
      return (
        <>
          <h2>{question}</h2>
          <progress
            aria-label="Placement progress"
            value={answers.length}
            max={questions.length}
          />
          {options.map((text, index) => (
            <div key={text}>
              <button onClick={() => patch({ placement: [...answers, index] })}>
                {text}
              </button>
            </div>
          ))}
        </>
      );
    }
    const missed = questions.filter(
      (question, index) => answers[index] !== question[2],
    );
    return (
      <>
        <h2>
          {questions.length - missed.length} of {questions.length} correct
        </h2>
        {openLesson(get(missed[0]?.[3] ?? "react-0-taskflow"))}
        {questions.map(([title, options, correct, , explanation], index) => (
          <details key={title}>
            <summary>
              {answers[index] === correct ? "✓" : "×"} {title}
            </summary>
            <p>
              {options[correct]}. {explanation}
            </p>
          </details>
        ))}
        <button onClick={() => patch({ placement: [] })}>Try again</button>
      </>
    );
  }
  function mistakes() {
    const { records } = session;
    const recent = list
      .filter((activity) => records[activity.id]?.mistake)
      .sort((a, b) => records[b.id].mistake.time - records[a.id].mistake.time);
    if (!recent.length) return <p>No mistakes recorded.</p>;
    return recent.map((activity) => (
      <div key={activity.id}>
        <pre>{records[activity.id].mistake.text}</pre>
        {openLesson(activity)}
      </div>
    ));
  }
  return (
    <div className="studyFull">
      {tab === "Placement" && placement()}
      {tab === "Mistakes" && mistakes()}
      {tab === "Reference" &&
        reference.map(([title, example, id]) => (
          <details key={id}>
            <summary>{title}</summary>
            <pre>{example}</pre>
            {openLesson(get(id))}
          </details>
        ))}
    </div>
  );
}
