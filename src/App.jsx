import React, {
  useEffect,
  useState,
  useRef,
  useLayoutEffect,
  Suspense,
} from "react";
import {
  House,
  BookOpen,
  SquareCode,
  Folder,
  History,
  Settings,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Search,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  SlidersHorizontal,
  Braces,
  CodeXml,
  Atom,
  Check,
  Bookmark,
  ChevronLeft,
  PanelLeft,
  Expand,
  Shrink,
  Plus,
  FileCode2,
  Archive,
  Clock3,
  Download,
  Upload,
  RotateCcw,
} from "lucide-react";
import { section } from "./mapping.jsx";
import { Choice, Panel, Segments } from "./controls";
import { Pavilion, ProjectArt } from "./art";

import {
  workspaces,
  starters,
  list,
  core,
  tabs as modes,
  get as find,
} from "./curriculum";
import {
  loadProgress as load,
  mergeProgress as merge,
  key,
  nextDate as reviewDate,
} from "./progress/storage";
import { Work } from "./workspace/Workspace";
import { Study } from "./Study";
import { grade } from "./engine";
const Lab = React.lazy(() =>
  import("./lab/Lab").then((m) => ({ default: m.Lab })),
);
const Catalogue = React.lazy(() =>
  import("./catalogue/Catalogue").then((m) => ({ default: m.Catalogue })),
);
const track = (a) =>
  a.track || (a.kind === "JavaScript" ? "JavaScript" : "Foundations");
function status(record) {
  if (!record?.done) return "In progress";
  if (record.due <= Date.now()) return "Due";
  if (record.applied) return "Applied";
  if (record.assisted) return "Assisted";
  return record.level >= 2
    ? "Retained"
    : record.level === 1
      ? "Independent"
      : "Completed";
}
if (globalThis.__qa)
  globalThis.course = { list, core, track, find, load, grade, key, modes };
const tracks = ["Foundations", "JavaScript", "React"];
const nav = [
  ["Home", House],
  ["Curriculum", BookOpen],
  ["Studio", SquareCode],
  ["Projects", Folder],
  ["Review", History],
];
const label = (t) => (t === "React" ? "React & TypeScript" : t);
const lookup = (t, m) =>
  workspaces.filter((a) => track(a) === t && a.mode === m);
const categories = [
  "All activities",
  "Learn",
  "Practice",
  "Debug",
  "Playground",
  "Projects",
  "Assessments",
];
const type = (a) => (a.special ? a.group : modes[a.mode]);
const groups = (items) => [...new Set(items.map((a) => a.group))];
const subjects = [CodeXml, Braces, Atom];
const pathUnits = (t) =>
  groups(list.filter((a) => track(a) === t && (!a.mode || a.special))).sort(
    (a, b) =>
      Number(a === "Project catalogue") - Number(b === "Project catalogue"),
  );
const archiveKey = (v) => JSON.stringify([v.name, v.id, v.code, v.origin]);
const allProjects = list.filter((a) => a.group === "Projects");
const read = () => {
  try {
    return JSON.parse(localStorage.getItem("studio43")) || {};
  } catch {
    return {};
  }
};
function Icon({ label, icon: Icon, click, current = false, children }) {
  return (
    <button
      className="icon43"
      aria-label={label}
      aria-pressed={current}
      data-tip={label}
      onClick={click}
    >
      <Icon size={18} />
      {children}
    </button>
  );
}
function Meter({ value, total }) {
  return (
    <span className="meter43">
      <i style={{ width: (100 * value) / total + "%" }} />
    </span>
  );
}
function download(obj) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(obj)], { type: "application/json" }),
  );
  a.download = "CodeLingo-4.3.1-backup.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
const time = () => Date.now();
export function App() {
  const [d, setD] = useState(load),
    [prefs, setPrefs] = useState(read);
  const [page, setPage] = useState("Home"),
    [menu, setMenu] = useState(false),
    [dialog, setDialog] = useState(""),
    [filter, setFilter] = useState(""),
    [query, setQuery] = useState(""),
    [cursor, setCursor] = useState(0),
    [serial, bump] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [format, setFormat] = useState("Learning path"),
    [modeFilter, setModeFilter] = useState(categories[0]),
    [stateFilter, setStateFilter] = useState("All progress"),
    [topic, setTopic] = useState("All topics"),
    [skill, setSkill] = useState("All levels");
  const [projectView, setProjectView] = useState("Guided"),
    [reviewView, setReviewView] = useState("Queue"),
    [focus, setFocus] = useState(false),
    [notice, notify] = useState(""),
    [mobile, setMobile] = useState("Code"),
    [retry, setRetry] = useState(!!d.activeReview),
    [fold, setFold] = useState(!!prefs.fold);
  const active = find(d.last),
    current = track(active),
    m = active.mode,
    origin = d.origins?.[active.id],
    x =
      origin && active.lab
        ? { ...active, origin, scene: find(origin).scene }
        : active;
  if (globalThis.__qa) globalThis.__qa.go = go;

  const [subject, setSubject] = useState(current),
    [expanded, expand] = useState(active.group);
  const inStudio = page === "Studio",
    records = d.records,
    done = (a) => !!records[a.id]?.done;
  const due = list
    .filter((a) => records[a.id]?.due <= time())
    .sort((a, b) => records[a.id].due - records[b.id].due);
  const recent = Array.isArray(prefs.recent)
      ? prefs.recent.filter((id) => workspaces.some((a) => a.id === id))
      : [],
    saved = Array.isArray(prefs.saved)
      ? prefs.saved.filter((id) => workspaces.some((a) => a.id === id))
      : [],
    archived = Array.isArray(prefs.archived) ? prefs.archived : [];
  const activeQueue = lookup(current, m).filter((a) =>
      active.special ? a.group === active.group : !a.special,
    ),
    module = activeQueue.filter((a) => a.group === active.group),
    pos = module.indexOf(active);
  const next = activeQueue[activeQueue.indexOf(active) + 1],
    previous = activeQueue[activeQueue.indexOf(active) - 1];
  const timer = useRef(),
    file = useRef(),
    main = useRef(),
    resetFn = useRef();
  const toast = (t) => {
    notify(t);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => notify(""), 2200);
  };
  const patch = (obj) => setD((old) => ({ ...old, ...obj }));
  const pref = (obj) => setPrefs((old) => ({ ...old, ...obj }));
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(d));
      localStorage.setItem("studio43", JSON.stringify(prefs));
    } catch {
      toast("Storage unavailable. Export your progress in Preferences.");
    }
  }, [d, prefs]);
  const close = () => {
    setDialog("");
    setMenu(false);
    setQuery("");
    setCursor(0);
  };
  const route = (p) => {
    close();
    setFocus(false);
    setPage(p);
    if (p === "Curriculum") {
      setSubject(current);
      expand(
        section(
          active,
          current,
          groups(
            lookup(current, 0).concat(
              list.filter((a) => a.special && track(a) === current),
            ),
          ),
        ),
      );
      setTopic("All topics");
      setModeFilter(categories[0]);
      setFormat("Learning path");
      setShowFilters(false);
      setFilter("");
      setSkill("All levels");
      setStateFilter("All progress");
    }
    if (p === "Projects") setProjectView("Guided");
    if (p === "Review") setReviewView("Queue");
  };
  function go(a, review = false, code, source) {
    if (!a) return;
    close();
    setPage("Studio");
    setSubject(track(a));
    expand(a.group);
    if (a === active && !review && !retry && code == null) {
      pref({
        recent: [a.id, ...recent.filter((i) => i !== a.id)].slice(0, 25),
      });
      return;
    }
    const old = d.drafts[a.id],
      fresh = code != null;
    const backup =
      fresh &&
      a.lab &&
      old != null &&
      code !== old &&
      !d.saved.some((v) => v.id === a.id && v.code === old);
    patch({
      last: a.id,
      activeReview: review ? a.id : null,
      reviewDraft: null,
      ["tab" + a.mode]: a.id,
      ...(fresh
        ? {
            drafts: { ...d.drafts, [a.id]: code },
            origins: { ...d.origins, [a.id]: source || null },
          }
        : {}),
      ...(backup
        ? {
            saved: [
              {
                id: a.id,
                code: old,
                name: a.title + " · Previous draft",
                origin: d.origins[a.id],
              },
              ...d.saved,
            ],
          }
        : {}),
    });
    pref({
      recent: [a.id, ...recent.filter((i) => i !== a.id)].slice(0, 25),
      [track(a) + a.mode]: a.id,
    });
    setRetry(review);
    bump((v) => v + 1);
    setMobile("Code");
  }
  function move(t, mode) {
    const pool = lookup(t, mode).filter((a) => !a.special);
    const linked =
      active.scene === "catalogue" &&
      t === current &&
      pool.find((a) => a.scene === "catalogue");
    go(
      linked ||
        pool.find((a) => a.id === prefs[t + mode]) ||
        pool.find((a) => !done(a) && !a.special) ||
        pool[0],
    );
  }
  function attempt(pass, help, mistake) {
    const r = records[active.id] || {},
      independent = !help && (retry || m !== 0 || active.special);
    const level = help
      ? 0
      : independent
        ? r.due <= time() && r.level >= 1
          ? Math.min(5, r.level + 1)
          : Math.max(1, r.level || 0)
        : r.level || 0;
    const entry = {
      ...r,
      attempts: (r.attempts || 0) + 1,
      hint: pass ? false : r.hint,
      ...(mistake
        ? { mistake: { text: String(mistake).slice(0, 800), time: time() } }
        : {}),
      ...(pass
        ? {
            done: true,
            level,
            due: reviewDate(Math.max(0, level - 1)),
            assisted: help,
            applied: !!r.applied || (active.group === "Projects" && !help),
          }
        : {}),
    };
    patch({
      records: { ...records, [active.id]: entry },
      ...(retry && pass ? { reviewDraft: null, activeReview: null } : {}),
    });
    if (!d.quiet)
      try {
        const ctx = new AudioContext(),
          osc = ctx.createOscillator(),
          gain = ctx.createGain();
        osc.frequency.value = pass ? 660 : 220;
        gain.gain.value = 0.025;
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.13);
        osc.connect(gain).connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.14);
        osc.onended = () => ctx.close();
      } catch {}
  }
  const confirmReset = (fn) => {
    resetFn.current = fn;
    setDialog("Reset code");
  };
  function mark(id) {
    pref({
      saved: saved.includes(id)
        ? saved.filter((v) => v !== id)
        : [id, ...saved],
    });
  }
  function chooseTrack(t) {
    setModeFilter(categories[0]);
    setSubject(t);
    setSkill("All levels");
    setStateFilter("All progress");
    expand(pathUnits(t)[0]);
    setTopic("All topics");
    setFilter("");
    setMenu(false);
  }
  const toggleSide = () => {
    if (focus) {
      setFocus(false);
      return;
    }
    if (innerWidth <= (inStudio ? 1130 : 800)) setMenu(!menu);
    else {
      setFold(!fold);
      pref({ fold: !fold });
    }
  };
  function launchSearch() {
    setCursor(0);
    setQuery("");
    setDialog("Search");
    setMenu(false);
  }
  useEffect(() => {
    function keys(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        dialog === "Search" ? close() : launchSearch();
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        toggleSide();
      }
      if (e.key === "Escape" && !document.querySelector(".options43")) {
        if (dialog || menu) close();
        else if (!document.querySelector(".side43")) setFocus(false);
      }
    }
    document.addEventListener("keydown", keys);
    return () => document.removeEventListener("keydown", keys);
  });
  useLayoutEffect(() => {
    main.current?.scrollTo(0, 0);
    document
      .querySelector(".module43 .current43")
      ?.scrollIntoView({ block: "nearest" });
  }, [page, active.id, menu]);
  const library = () => {
    route("Projects");
    setProjectView("My projects");
  };
  const common = {
    activity: x,
    session: d,
    patch,
    go,
    attempt,
    retry,
    toast,
    library,
    next,
  };
  const workspace = active.engine ? (
    <Lab
      {...common}
      finish={() => {
        route("Review");
        setReviewView("Progress");
      }}
    />
  ) : active.scene === "catalogue" ? (
    <Catalogue {...common} />
  ) : (
    <Work
      confirmReset={confirmReset}
      openControls={() => setMobile("Controls")}
      {...common}
      x={x}
      d={d}
      number={pos + 1}
      total={module.length}
      end={!next}
      previous={previous ? () => go(previous) : null}
      advance={() =>
        retry
          ? due[0]
            ? go(due[0], true)
            : route("Review")
          : next
            ? go(next)
            : route("Curriculum")
      }
    />
  );
  const trackItems = list.filter((a) => track(a) === subject);
  const units = pathUnits(subject);
  const unitFor = (a) => section(a, subject, units);
  const meta = (a) =>
    [a.title, a.kind, a.group, type(a), label(track(a)), a.task]
      .join(" ")
      .toLowerCase();
  const difficulty = (a) =>
    a.special
      ? "Advanced"
      : a.mode === 2 || a.tsx || (a.unit >= 6 && a.unit <= 9)
        ? "Intermediate"
        : a.mode === 1 || a.mode === 3
          ? "Intermediate"
          : "Introductory";
  const matches = trackItems.filter(
    (a) =>
      meta(a).includes(filter.trim().toLowerCase()) &&
      (modeFilter === categories[0] || type(a) === modeFilter) &&
      (topic === "All topics" || unitFor(a) === topic) &&
      (skill === "All levels" || difficulty(a) === skill) &&
      (stateFilter === "All progress" ||
        (stateFilter === "Bookmarked"
          ? saved.includes(a.id)
          : stateFilter === "Completed"
            ? done(a)
            : !done(a))),
  );
  const commands = [
    ...nav.map(([title]) => ({
      title,
      extra: "Navigation",
      run: () => route(title),
    })),
    {
      title: "Preferences",
      extra: "Workspace",
      run: () => route("Preferences"),
    },
    ...list.map((a) => ({
      title: a.title,
      extra: label(track(a)) + " / " + type(a),
      run: () => go(a),
      keywords: meta(a),
    })),
  ].filter((c) =>
    (c.title + " " + c.extra + " " + (c.keywords || ""))
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  const row = (a, review = false, pair = null) => (
    <div key={a.id} className="row43">
      <button onClick={() => go(a, review)}>
        <span className={"dot43 " + (done(a) ? "done43" : "")}>
          {done(a) && <Check size={12} />}
        </span>
        <b>{a.title}</b>
        <small>{done(a) ? status(records[a.id]) : type(a)}</small>
      </button>
      {pair && (
        <button
          className="paired"
          aria-label={"Debug " + a.title}
          onClick={() => go(pair)}
        >
          {done(pair) && <Check />}Debug
        </button>
      )}
      <Icon
        label={saved.includes(a.id) ? "Remove bookmark" : "Bookmark"}
        icon={Bookmark}
        current={saved.includes(a.id)}
        click={() => mark(a.id)}
      />
    </div>
  );
  const recents = recent
    .filter((id) => id !== active.id && !saved.includes(id))
    .map(find)
    .slice(0, 4);
  const links = (items, icon) =>
    items.map((a) => (
      <button className="shortcut" key={a.id} onClick={() => go(a)}>
        {icon}
        <span>{a.title}</span>
      </button>
    ));
  const tracksMenu = (
    <div className="trackList">
      {tracks.map((t) => (
        <button
          key={t}
          aria-pressed={subject === t}
          onClick={() => chooseTrack(t)}
        >
          {label(t)}
        </button>
      ))}
    </div>
  );
  const sidebar = (
    <div className="context43">
      <div className="brand43">
        <span>CodeLingo</span>
        <button onClick={toggleSide} aria-label="Close navigation">
          <PanelLeft />
        </button>
      </div>
      <div className="ctxScroll">
        {inStudio && (
          <>
            <Choice
              label="Learning track"
              value={label(current)}
              items={tracks.map(label)}
              change={(v) =>
                move(
                  tracks.find((t) => label(t) === v),
                  m,
                )
              }
            />
            <div className="modHeader">
              <Choice
                label="Current section"
                value={active.group}
                items={groups(activeQueue)}
                change={(name) => {
                  const choices = activeQueue.filter((a) => a.group === name);
                  go(choices.find((a) => !done(a)) || choices[0]);
                }}
              />
              {[previous, next].map((a, i) =>
                a ? (
                  <Icon
                    key={i}
                    label={(i ? "Next" : "Previous") + " activity"}
                    icon={i ? ChevronRight : ChevronLeft}
                    click={() => go(a)}
                  />
                ) : null,
              )}
            </div>
            <div className="module43">
              {module.map((a) => (
                <button
                  key={a.id}
                  className={a.id === active.id ? "current43" : ""}
                  onClick={() => go(a)}
                >
                  <span className={"dot43 " + (done(a) ? "done43" : "")}>
                    {done(a) && <Check />}
                  </span>
                  {a.title}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
      <button
        className="ctxBottom"
        onClick={() => {
          route("Review");
          setReviewView("Progress");
        }}
      >
        <span>
          {core.filter(done).length} of {core.length} lessons
        </span>
        <Meter value={core.filter(done).length} total={core.length} />
      </button>
    </div>
  );
  const rail = (
    <nav className="rail43" aria-label="Main navigation">
      <button
        className="logo43"
        aria-label="CodeLingo home"
        onClick={() => route("Home")}
      >
        <i />
        <i />
        <i />
        {!inStudio && <strong>CodeLingo</strong>}
      </button>
      {nav.map(([n, ic]) => (
        <Icon
          key={n}
          label={n}
          icon={ic}
          click={() => route(n)}
          current={page === n}
        >
          {!inStudio && <span>{n}</span>}
          {n === "Review" && due.length > 0 && <small>{due.length}</small>}
        </Icon>
      ))}
      {!inStudio && (
        <div className="railLinks">
          {!!saved.length && (
            <details open>
              <summary>
                Bookmarks
                <ChevronDown />
              </summary>
              {links(saved.map(find), <Bookmark />)}
            </details>
          )}
          {!!recents.length && (
            <details open>
              <summary>
                Recent
                <ChevronDown />
              </summary>
              {links(recents, <Clock3 />)}
            </details>
          )}
        </div>
      )}
      <div style={{ flex: 1 }} />
      <Icon
        label="Preferences"
        icon={Settings}
        click={() => route("Preferences")}
        current={page === "Preferences"}
      >
        {!inStudio && <span>Preferences</span>}
      </Icon>
    </nav>
  );
  const split = Math.min(65, Math.max(35, Number(prefs.split) || 50));
  function size(percent) {
    pref({ split: Math.min(65, Math.max(35, percent)) });
  }
  const width = prefs.navWidth || 248;
  const setWidth = (w) => pref({ navWidth: Math.min(300, Math.max(204, w)) });
  const context = (
    <div className="nav43">
      {rail}
      {inStudio && sidebar}
      {inStudio && (
        <div
          className="resizeNav"
          role="separator"
          aria-label="Navigation width"
          aria-orientation="vertical"
          aria-valuenow={width}
          aria-valuemin={204}
          aria-valuemax={300}
          tabIndex={0}
          onPointerDown={(e) => e.target.setPointerCapture(e.pointerId)}
          onPointerMove={(e) => {
            if (e.target.hasPointerCapture(e.pointerId))
              setWidth(e.clientX - 60);
          }}
          onDoubleClick={() => setWidth(248)}
          onKeyDown={(e) => {
            if (["ArrowLeft", "ArrowRight"].includes(e.key))
              setWidth(width + (e.key === "ArrowLeft" ? -8 : 8));
          }}
        />
      )}
    </div>
  );
  const trackCore = (t) => core.filter((a) => track(a) === t);
  function home() {
    const entered = !!(
      recent.length ||
      Object.keys(records).length ||
      d.drafts[active.id]
    );
    const resume = done(active) && next && !retry ? next : active;
    const featured = allProjects
      .filter((a) => !done(a))
      .sort((a, b) => Number(!!d.drafts[b.id]) - Number(!!d.drafts[a.id]));
    const starts = tracks
      .map((t) => featured.find((a) => track(a) === t))
      .filter(Boolean);
    return (
      <div className="page43 home43">
        <section className="resumeCard">
          <div>
            <h1>{resume.title}</h1>
            <p>
              {label(track(resume))}
              <span>/</span>
              {resume.group}
            </p>
            <button
              className="solid43"
              onClick={() =>
                resume === active && retry ? route("Studio") : go(resume)
              }
            >
              {!entered
                ? "Start learning"
                : resume !== active
                  ? "Continue"
                  : "Resume"}{" "}
              <ArrowRight />
            </button>
          </div>
          <Pavilion variant={tracks.indexOf(track(resume))} />
        </section>
        {!!due.length && (
          <button className="dueLink" onClick={() => route("Review")}>
            <History />
            {due.length} due for review
            <ArrowRight />
          </button>
        )}
        <div className="sectionTitle">
          <h2>Learning paths</h2>
          <button onClick={() => route("Curriculum")}>
            Curriculum <ChevronRight />
          </button>
        </div>
        {tracks.map((t, i) => {
          const pool = trackCore(t),
            count = pool.filter(done).length,
            Symbol = subjects[i];
          return (
            <button
              className="pathItem"
              key={t}
              onClick={() => {
                route("Curriculum");
                chooseTrack(t);
                expand(pool.find((a) => !done(a))?.group || pool[0].group);
              }}
            >
              <span className="pathIcon">
                <Symbol />
              </span>
              <b>{label(t)}</b>
              <Meter value={count} total={pool.length} />
              <small>
                {count} / {pool.length}
              </small>
              <ChevronRight />
            </button>
          );
        })}
        {!!starts.length && (
          <>
            <div className="sectionTitle">
              <h2>Projects</h2>
              <button onClick={() => route("Projects")}>
                View all <ChevronRight />
              </button>
            </div>
            {starts.map((a) => (
              <button
                className="pathItem featureLink"
                key={a.id}
                onClick={() => go(a)}
              >
                <ProjectArt index={allProjects.indexOf(a)} />
                <b>{a.title}</b>
                <small>{label(track(a))}</small>
                <ChevronRight />
              </button>
            ))}
          </>
        )}
      </div>
    );
  }
  function curriculum() {
    const filterCount =
      Number(stateFilter !== "All progress") +
      Number(skill !== "All levels") +
      Number(modeFilter !== categories[0]) +
      Number(topic !== "All topics");
    const pathRows = (pool) => {
      const partners = new Map(
        pool
          .filter((a) => a.mode === 2 && a.title.startsWith("Fix "))
          .map((a) => [a.title.slice(6), a]),
      );
      const paired = new Set(
        pool
          .filter((a) => a.mode === 0)
          .map((a) => partners.get(a.title)?.id)
          .filter(Boolean),
      );
      return pool
        .filter((a) => !paired.has(a.id))
        .map((a) => row(a, false, a.mode === 0 ? partners.get(a.title) : null));
    };

    return (
      <div className="page43 curriculum43">
        <div className="pageTitle">
          {tracksMenu}
          <Segments
            label="Curriculum view"
            value={format}
            change={setFormat}
            items={["Learning path", "Activity list"]}
          />
        </div>
        <div className="filters43">
          <label>
            <Search />
            <input
              placeholder="Find an activity"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </label>
          <button
            className="quiet43 filterToggle"
            aria-expanded={showFilters}
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal />
            Filters{filterCount > 0 ? " (" + filterCount + ")" : ""}
          </button>
          {showFilters && (
            <div className="filterOptions">
              <Choice
                label="Activity type"
                items={categories}
                value={modeFilter}
                change={setModeFilter}
              />
              <Choice
                label="Progress"
                value={stateFilter}
                change={setStateFilter}
                items={[
                  "All progress",
                  "Unfinished",
                  "Completed",
                  "Bookmarked",
                ]}
              />
              <Choice
                label="Topic"
                items={["All topics", ...units]}
                value={topic}
                change={setTopic}
              />
              <Choice
                label="Difficulty"
                items={[
                  "All levels",
                  "Introductory",
                  "Intermediate",
                  "Advanced",
                ]}
                value={skill}
                change={setSkill}
              />
              <button
                className="clearFilters"
                disabled={!filterCount}
                onClick={() => {
                  setStateFilter("All progress");
                  setModeFilter(categories[0]);
                  setTopic("All topics");
                  setSkill("All levels");
                }}
              >
                Clear
              </button>
            </div>
          )}
        </div>
        {!matches.length && (
          <button
            className="quiet43"
            onClick={() => {
              setFilter("");
              setModeFilter(categories[0]);
              setStateFilter("All progress");
              setTopic("All topics");
              setSkill("All levels");
            }}
          >
            No results. Clear filters
          </button>
        )}
        {format === "Activity list" ||
        filter ||
        topic !== "All topics" ||
        modeFilter !== categories[0] ||
        skill !== "All levels" ||
        stateFilter !== "All progress"
          ? matches.map((a) => row(a))
          : units.map((unit, i) => {
              let pool = matches.filter((a) => unitFor(a) === unit);
              if (!pool.length) return null;
              return (
                <section className="unit43" key={unit}>
                  <button
                    aria-expanded={expanded === unit}
                    onClick={() => expand(expanded === unit ? "" : unit)}
                  >
                    <span className="number43">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <b>{unit}</b>
                    <small>
                      {pool.filter(done).length} / {pool.length}
                    </small>
                    <ChevronDown />
                  </button>
                  {expanded === unit && <div>{pathRows(pool)}</div>}
                </section>
              );
            })}
      </div>
    );
  }
  function projects() {
    const mine = projectView === "My projects",
      archive = projectView === "Archive";
    return (
      <div className="page43">
        <div className="pageTitle">
          <Segments
            label="Projects"
            value={projectView}
            change={setProjectView}
            items={["Guided", "My projects", "Templates", "Archive"]}
          />
          <button className="solid43" onClick={() => setDialog("New project")}>
            <Plus />
            New project
          </button>
        </div>
        {projectView === "Templates" ? (
          list.filter((a) => a.lab).map((a) => row(a))
        ) : mine || archive ? (
          <>
            {!d.saved.some(
              (v) => archived.includes(archiveKey(v)) === archive,
            ) && (
              <p>
                {archive
                  ? "No archived projects."
                  : "Save a copy in Playground or start a new project."}
              </p>
            )}
            {d.saved.map((v, i) => {
              const k = archiveKey(v);
              if (archived.includes(k) !== archive) return null;
              return (
                <div className="row43" key={i}>
                  <button
                    onClick={() => go(find(v.id), false, v.code, v.origin)}
                  >
                    <FileCode2 />
                    <b>{v.name}</b>
                    <span>{find(v.id).title}</span>
                  </button>
                  <Icon
                    label={archive ? "Restore" : "Archive"}
                    icon={archive ? RotateCcw : Archive}
                    click={() =>
                      pref({
                        archived: archive
                          ? archived.filter((x) => x !== k)
                          : [...archived, k],
                      })
                    }
                  />
                </div>
              );
            })}
          </>
        ) : (
          allProjects.map((a, i) => (
            <button className="projectRow" key={a.id} onClick={() => go(a)}>
              <ProjectArt index={i} />
              <div>
                <h2>{a.title}</h2>
                <span>{label(track(a))}</span>
              </div>
              {done(a) ? (
                <small>Completed</small>
              ) : d.drafts[a.id] ? (
                <small>In progress</small>
              ) : null}
              <ArrowRight />
            </button>
          ))
        )}
      </div>
    );
  }
  function review() {
    const views = ["Queue", "Progress", "Placement", "Mistakes", "Reference"];
    return (
      <div className="page43">
        <div className="pageTitle reviewViews">
          <Segments
            label="Review"
            value={reviewView}
            change={setReviewView}
            items={views}
          />
          <Choice
            label="Review section"
            value={reviewView}
            change={setReviewView}
            items={views}
          />
        </div>
        {!["Queue", "Progress"].includes(reviewView) ? (
          <Study session={d} patch={patch} go={go} tab={reviewView} />
        ) : reviewView === "Progress" ? (
          <>
            {tracks.map((t) => (
              <div key={t} className="progress43">
                <h2>{label(t)}</h2>
                {categories.slice(1).map((n) => {
                  let pool = list.filter(
                    (a) => track(a) === t && type(a) === n,
                  );
                  return (
                    <div className="stat43" key={n}>
                      <span>{n}</span>
                      <Meter
                        value={pool.filter(done).length}
                        total={pool.length}
                      />
                      <span>
                        {pool.filter(done).length} / {pool.length}
                      </span>
                    </div>
                  );
                })}
              </div>
            ))}
          </>
        ) : (
          <>
            {due.length ? (
              due.map((a) => row(a, true))
            ) : (
              <>
                <div className="clearState">
                  <History />
                  <h2>No reviews due</h2>
                  <button
                    className="quiet43"
                    onClick={() => setReviewView("Placement")}
                  >
                    Check my level <ArrowRight />
                  </button>
                </div>
                {list.some(done) && (
                  <>
                    <h2>Completed</h2>
                    {list.filter(done).map((a) => row(a, true))}
                  </>
                )}
              </>
            )}
          </>
        )}
      </div>
    );
  }
  async function restore(e) {
    try {
      let value = JSON.parse(await e.target.files[0].text());
      patch(merge(d, value));
      pref({
        saved: [
          ...new Set([...saved, ...(value.workspace?.saved || [])]),
        ].filter((id) => workspaces.some((a) => a.id === id)),
      });
      toast("Backup merged. Existing drafts kept.");
    } catch {
      toast("Choose a CodeLingo progress backup.");
    }
    e.target.value = "";
  }
  function settings() {
    return (
      <div className="page43">
        {[
          ["dark", "Dark theme"],
          ["quiet", "Mute sounds"],
          ["large", "Larger editor text"],
          ["grid", "Preview grid"],
        ].map(([k, n]) => (
          <label className="setting43" key={k}>
            {n}
            <button
              role="switch"
              aria-label={n}
              aria-checked={!!d[k]}
              onClick={() => patch({ [k]: !d[k] })}
            >
              <i />
            </button>
          </label>
        ))}
        <h2>Progress and drafts</h2>
        <p>
          Import keeps your existing drafts. Named snapshots stay on this
          device.
        </p>
        <button
          className="quiet43"
          onClick={() => download({ ...d, workspace: prefs })}
        >
          <Download />
          Export backup
        </button>{" "}
        <button className="quiet43" onClick={() => file.current.click()}>
          <Upload />
          Import backup
        </button>
        <input
          type="file"
          accept=".json"
          hidden
          ref={file}
          onChange={restore}
        />
        <h2>Keyboard shortcuts</h2>
        {[
          "Search · Ctrl / ⌘ K",
          "Sidebar · Ctrl / ⌘ B",
          "Check · Ctrl / ⌘ Enter",
          "Close panel · Escape",
        ].map((t) => (
          <p key={t}>{t}</p>
        ))}
      </div>
    );
  }
  return (
    <div
      className={[
        "studio shell43",
        inStudio ? "editing" : "browsing",
        d.dark ? "dark" : "",
        fold ? "collapsed43" : "",
        focus ? "focus43" : "",
        menu ? "menu43" : "",
        d.large ? "large" : "",
        d.grid ? "" : "plain",
      ].join(" ")}
      style={{
        "--ratio": split + "%",
        "--navw": (prefs.navWidth || 248) + "px",
      }}
    >
      {menu && (
        <button
          className="shade43"
          onClick={close}
          aria-label="Dismiss navigation"
        />
      )}
      {context}
      <div className="body43">
        <div className="bar43">
          <Icon label="Toggle sidebar" icon={PanelLeft} click={toggleSide} />
          {inStudio ? (
            <Segments
              label="Studio mode"
              value={modes[m]}
              items={modes}
              change={(v) => move(current, modes.indexOf(v))}
            />
          ) : (
            <h1>{page}</h1>
          )}
          <div className="utilities">
            {inStudio && (
              <Icon
                label={saved.includes(x.id) ? "Remove bookmark" : "Bookmark"}
                icon={Bookmark}
                current={saved.includes(x.id)}
                click={() => mark(x.id)}
              />
            )}
            <button
              className="search43"
              aria-label="Search"
              onClick={launchSearch}
            >
              <Search />
              <span>Search</span>
              <kbd>Ctrl K</kbd>
            </button>
            <Icon
              label={d.quiet ? "Enable sound" : "Mute"}
              icon={d.quiet ? VolumeX : Volume2}
              click={() => patch({ quiet: !d.quiet })}
            />
            <Icon
              label={d.dark ? "Light theme" : "Dark theme"}
              icon={d.dark ? Sun : Moon}
              click={() => patch({ dark: !d.dark })}
            />
            {inStudio && (
              <Icon
                label="Focus mode"
                icon={focus ? Shrink : Expand}
                click={() => setFocus(!focus)}
              />
            )}
          </div>
        </div>
        <div className={"content43 " + (inStudio ? "desk43" : "")} ref={main}>
          {inStudio ? (
            <div
              className={
                "activity43 " +
                (x.engine || x.scene === "catalogue" ? "advanced43" : "basic43")
              }
              data-view={mobile === "Controls" ? "Results" : mobile}
            >
              {!active.engine && active.scene !== "catalogue" && (
                <div className="mobile43">
                  <Segments
                    label="Workspace view"
                    value={mobile}
                    change={setMobile}
                    items={["Code", "Preview", "Controls"]}
                  />
                </div>
              )}
              <Suspense
                fallback={<div className="opening43">Opening editor…</div>}
              >
                <React.Fragment key={x.id + serial}>{workspace}</React.Fragment>
              </Suspense>
              <div
                className="split43"
                role="separator"
                aria-label="Resize editor"
                tabIndex={0}
                aria-orientation="vertical"
                aria-valuenow={split}
                aria-valuemin={35}
                aria-valuemax={65}
                onPointerDown={(e) =>
                  e.currentTarget.setPointerCapture(e.pointerId)
                }
                onPointerMove={(e) => {
                  if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                    const b = main.current
                      .querySelector(".frame,.cat-frame")
                      .getBoundingClientRect();
                    size(Math.round((100 * (e.clientX - b.x)) / b.width));
                  }
                }}
                onDoubleClick={() => size(50)}
                onKeyDown={(e) => {
                  if (["ArrowLeft", "ArrowRight"].includes(e.key))
                    size(split + (e.key === "ArrowLeft" ? -2 : 2));
                }}
              />
            </div>
          ) : page === "Home" ? (
            home()
          ) : page === "Curriculum" ? (
            curriculum()
          ) : page === "Projects" ? (
            projects()
          ) : page === "Review" ? (
            review()
          ) : (
            settings()
          )}
        </div>
      </div>
      {dialog === "Search" && (
        <>
          <button
            aria-label="Close search"
            className="scrim43"
            onClick={close}
          />
          <section className="finder43">
            <label>
              <Search />
              <input
                aria-label="Search activities"
                placeholder="Find a lesson, project or command"
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setCursor(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") commands[cursor]?.run();
                  if (["ArrowUp", "ArrowDown"].includes(e.key)) {
                    e.preventDefault();
                    const n = Math.min(
                      commands.length - 1,
                      Math.max(0, cursor + (e.key === "ArrowDown" ? 1 : -1)),
                    );
                    setCursor(n);
                    document
                      .getElementById("result" + n)
                      ?.scrollIntoView({ block: "nearest" });
                  }
                }}
              />
              <kbd>Esc</kbd>
            </label>
            <div>
              {!commands.length && <p>No matches</p>}
              {commands.map((c, i) => (
                <button
                  id={"result" + i}
                  className={cursor === i ? "hit" : ""}
                  key={i}
                  onClick={c.run}
                >
                  {c.title}
                  <small>{c.extra}</small>
                </button>
              ))}
            </div>
          </section>
        </>
      )}
      {dialog === "Reset code" && (
        <Panel title={dialog} close={close}>
          <p>Replace your draft with the starter?</p>
          <button className="quiet43" onClick={close}>
            Cancel
          </button>
          <button
            className="solid43"
            onClick={() => {
              resetFn.current();
              close();
            }}
          >
            Reset
          </button>
        </Panel>
      )}
      {dialog === "New project" && (
        <Panel title="New project" close={close}>
          {starters.map((starter) => (
            <button
              className="link43"
              key={starter.id}
              onClick={() => {
                const code = starter.engine
                  ? JSON.stringify({ [starter.entry]: starter.start })
                  : starter.start;
                go(starter, false, code);
              }}
            >
              {starter.kind}
              <Plus />
            </button>
          ))}
        </Panel>
      )}
      {notice && (
        <div className="toast" role="status">
          {notice}
        </div>
      )}
    </div>
  );
}
