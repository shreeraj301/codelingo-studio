import {
  key,
  loadProgress,
  mergeProgress,
  now,
  nextDate,
} from "./progress/storage";
import React, { useState, useRef, useEffect } from "react";
import {
  BookOpen,
  Blocks,
  Bug,
  SquareTerminal,
  ChevronRight,
  PanelLeft,
  Check,
  Search,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  SlidersHorizontal,
  Keyboard,
  ArrowRight,
  Expand,
  Shrink,
  Menu as Bars,
  History,
  Layers,
  Grid2X2,
  Download,
  Upload,
  CheckCircle2,
  FileCode2,
  Folder,
  GraduationCap,
} from "lucide-react";
import { list, core, get, tabs, groups } from "./curriculum";
import { Modal, Tool, Palette } from "./components/controls";
import { Work } from "./workspace/Workspace";
import { options, table, cssText } from "./engine";
import { catalogue } from "./curriculum/catalogue";
const Catalogue = React.lazy(() =>
  import("./catalogue/Catalogue").then((m) => ({ default: m.Catalogue })),
);
const icons = [BookOpen, Blocks, Bug, SquareTerminal];
function status(r) {
  return !r
    ? "Unseen"
    : !r.done
      ? "Practising"
      : r.due <= now()
        ? "Review due"
        : r.level >= 2
          ? "Retained"
          : r.level === 1
            ? "Independent"
            : "Introduced";
}
export function App() {
  const [session, setSession] = useState(loadProgress),
    [open, setOpen] = useState(""),
    [focus, setFocus] = useState(false),
    [notice, setNotice] = useState(""),
    [retry, setRetry] = useState(!!session.activeReview),
    [serial, setSerial] = useState(0),
    [ref, setRef] = useState("");
  const base = get(session.last),
    origin = session.origins?.[base.id],
    x =
      origin && base.lab ? { ...base, scene: get(origin).scene, origin } : base,
    m = x.mode,
    items = list.filter((a) => a.mode === m),
    [sections, setSections] = useState([x.group]),
    records = session.records;
  const course = core.filter((a) => records[a.id]?.done),
    due = list.filter((a) => records[a.id]?.due <= now()),
    timer = useRef(),
    file = useRef();
  const patch = (obj) => setSession((old) => ({ ...old, ...obj }));
  const toast = (t) => {
    setNotice(t);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNotice(""), 2600);
  };
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(session));
    } catch {
      setNotice("Storage unavailable. Export progress before leaving.");
    }
  }, [session]);
  function go(a, review = false, code, origin) {
    if (!a) return;
    const fresh = code != null;
    const backup =
      fresh &&
      a.lab &&
      session.drafts[a.id] != null &&
      session.drafts[a.id] !== code &&
      !session.saved.some(
        (t) => t.id === a.id && t.code === session.drafts[a.id],
      )
        ? [
            {
              id: a.id,
              code: session.drafts[a.id],
              origin: session.origins?.[a.id],
              name: a.title + " · Previous draft",
            },
            ...session.saved,
          ]
        : session.saved;
    patch({
      last: a.id,
      activeReview: review ? a.id : null,
      reviewDraft: null,
      saved: backup,
      ...(fresh
        ? { origins: { ...session.origins, [a.id]: origin || null } }
        : {}),
      ["tab" + a.mode]: a.id,
      ...(fresh
        ? { drafts: { ...session.drafts, [a.id]: code ?? a.start } }
        : {}),
    });
    setRetry(review);
    setSerial((v) => v + 1);
    setOpen("");
    setSections([a.group]);
    window.scrollTo(0, 0);
  }
  const mode = (i) =>
    x.kind === "JavaScript"
      ? go(catalogue[i])
      : go(
          list.find((a) => a.id === session["tab" + i]) ||
            list.find((a) => a.mode === i),
        );
  const close = () => {
    setOpen("");
    setFilter("");
  };
  const theme = () => patch({ dark: !session.dark });
  const progress = () => setOpen("progress");
  function attempt(pass, help) {
    const r = records[x.id] || {},
      later = r.due <= now(),
      independent = !help && (retry || x.mode !== 0 || x.special);
    const level = help
      ? 0
      : independent
        ? later && r.level >= 1
          ? Math.min(5, r.level + 1)
          : Math.max(1, r.level || 0)
        : r.level || 0;
    const next = {
      ...r,
      hint: pass ? false : r.hint,
      attempts: (r.attempts || 0) + 1,
      ...(pass
        ? {
            done: true,
            level,
            due: nextDate(level === 0 ? 0 : level - 1),
            assisted: help,
          }
        : {}),
    };
    patch({
      records: { ...records, [x.id]: next },
      ...(retry && pass ? { activeReview: null, reviewDraft: null } : {}),
    });
    if (!session.quiet)
      try {
        const c = new AudioContext(),
          o = c.createOscillator(),
          g = c.createGain();
        o.frequency.value = pass ? 660 : 220;
        g.gain.value = 0.034;
        g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.18);
        o.connect(g).connect(c.destination);
        o.start();
        o.stop(c.currentTime + 0.2);
        o.onended = () => c.close();
      } catch {}
  }
  useEffect(() => {
    function handler(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(open === "search" ? "" : "search");
        return;
      }
      if (open || document.querySelector("dialog[open],:popover-open")) return;
      if (e.key === "Escape") setFocus(false);
      if (
        e.key === "?" &&
        !e.target.closest("input,textarea,[contenteditable]")
      )
        setOpen("keys");
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        patch({ fold: !session.fold });
      }
    }
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  });
  useEffect(() => {
    document
      .querySelector(
        (open === "nav" ? "dialog" : "aside") + " .sub [aria-current]",
      )
      ?.scrollIntoView({ block: "nearest" });
  }, [x.id, open, session.fold]);
  const nav = (
    <nav aria-label="CodeLingo">
      <div className="brand">
        <img src="/favicon.svg" alt="" />
        CodeLingo
      </div>
      <div className="modes">
        {tabs.map((t, i) => {
          const I = icons[i];
          return (
            <button
              key={t}
              title={t}
              aria-label={t}
              aria-current={m === i ? "page" : undefined}
              onClick={() => mode(i)}
            >
              <I />
              {t}
            </button>
          );
        })}
      </div>
      <button
        aria-current={x.kind === "JavaScript" ? "step" : undefined}
        className="catalogue-link"
        onClick={() => go(catalogue[m])}
      >
        <FileCode2 />
        Project catalogue <span>JS</span>
      </button>
      <div className="sectionName">
        <button onClick={() => setOpen("browse")}>
          {["Curriculum", "Challenges", "Bug reports", "Templates"][m]}
          <Layers />
        </button>
      </div>
      <div className="courseOutline">
        {groups(m)
          .filter((g) => g !== "Project catalogue")
          .map((g) => {
            const a = items.filter((b) => b.group === g),
              show = sections.includes(g);
            return (
              <div key={g}>
                <button
                  className="chapter"
                  aria-expanded={show}
                  onClick={() =>
                    setSections(show ? sections.filter((v) => v !== g) : [g])
                  }
                >
                  {g === "Projects" ? (
                    <Folder />
                  ) : g === "Assessments" ? (
                    <GraduationCap />
                  ) : (
                    <ChevronRight />
                  )}
                  {g}
                  <small>
                    {m !== 3
                      ? a.filter((b) => records[b.id]?.done).length + "/"
                      : ""}
                    {a.length}
                  </small>
                </button>
                {show && (
                  <div className="sub">
                    {a.map((b) => (
                      <button
                        key={b.id}
                        aria-current={b === base ? "step" : undefined}
                        onClick={() => go(b)}
                      >
                        <i>{records[b.id]?.done && <Check />}</i>
                        {b.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
      </div>
      <div className="railBottom">
        <button
          onClick={() => setOpen("review")}
          aria-label="Review"
          title="Review"
        >
          <History />
          Review{due.length > 0 && <small>{due.length}</small>}
        </button>
        <button
          className="progressTitle"
          onClick={progress}
          aria-label="Progress"
        >
          {course.length} of {core.length} lessons
          <span>{Math.round((course.length / core.length) * 100)}%</span>
        </button>
        <div className="meter">
          <i
            style={{
              background:
                "linear-gradient(to right,var(--hot) " +
                (course.length / core.length) * 100 +
                "%,var(--edge) 0)",
            }}
          />
        </div>
        <button
          onClick={() => setOpen("settings")}
          aria-label="Preferences"
          title="Preferences"
        >
          <SlidersHorizontal />
          Preferences
        </button>
      </div>
    </nav>
  );
  const commands = [
    ...tabs.map((t, i) => ({ label: t, extra: "Mode", run: () => mode(i) })),
    ...list.map((a) => ({
      label: a.title,
      extra: tabs[a.mode] + " · " + a.group,
      run: () => go(a),
    })),
    ...["Progress", "Review", "Preferences", "Keyboard shortcuts"].map(
      (v, i) => ({
        label: v,
        extra: "Workspace",
        run: () => setOpen(["progress", "review", "settings", "keys"][i]),
      }),
    ),
    { label: "Toggle theme", extra: "Appearance", run: theme },
    ...options.map((t) => ({
      label: t,
      extra: "Tailwind",
      run: () => {
        setRef(t);
        setOpen("class");
      },
    })),
  ];
  function backup() {
    const blob = new Blob([JSON.stringify(session)], {
        type: "application/json",
      }),
      a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "CodeLingo-progress.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 500);
  }
  async function restore(e) {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const delta = mergeProgress(session, JSON.parse(await file.text()));
      if (!retry && session.drafts[x.id] == null && delta.drafts[x.id] != null)
        setSerial((v) => v + 1);
      patch(delta);
      close();
      toast("Backup merged. Existing drafts kept.");
    } catch {
      close();
      toast("Choose a CodeLingo progress file.");
    } finally {
      e.target.value = "";
    }
  }
  const next = items[items.indexOf(base) + 1];
  const groupItems = items.filter((a) => a.group === x.group);
  const [filter, setFilter] = useState("");
  const browse = open === "browse" || open === "progress" || open === "review";
  return (
    <div
      className={
        "studio" +
        (session.dark ? " dark" : "") +
        (session.fold || focus ? " folded" : "") +
        (focus ? " focusMode" : "") +
        (session.grid ? "" : " plain") +
        (session.large ? " large" : "")
      }
    >
      <aside>{nav}</aside>
      <div className="mainColumn">
        <header className="topbar">
          <div className="desktop">
            <Tool
              title="Toggle sidebar"
              click={() => {
                setFocus(false);
                patch({ fold: !session.fold });
              }}
            >
              <PanelLeft />
            </Tool>
          </div>
          <div className="compact">
            <Tool title="Navigation" click={() => setOpen("nav")}>
              <Bars />
            </Tool>
          </div>
          <button className="crumb" onClick={() => setOpen("browse")}>
            {tabs[m]}
          </button>
          <span className="slash">/</span>
          <button
            className="pickGroup"
            onClick={() => {
              setFilter("");
              setOpen("browse");
            }}
          >
            <span>{x.group}</span>
            <ChevronRight />
          </button>
          <div className="actions">
            <button
              className="command"
              aria-label="Quick search"
              onClick={() => setOpen("search")}
            >
              <Search />
              <span>Search</span>
              <kbd>{/Mac/.test(navigator.platform) ? "⌘ K" : "Ctrl K"}</kbd>
            </button>
            <Tool
              title={session.quiet ? "Enable sound" : "Mute sound"}
              click={() => patch({ quiet: !session.quiet })}
            >
              {session.quiet ? <VolumeX /> : <Volume2 />}
            </Tool>
            <Tool
              title={session.dark ? "Light theme" : "Dark theme"}
              click={theme}
            >
              {session.dark ? <Sun /> : <Moon />}
            </Tool>
            <div className="desktop">
              <Tool
                title={focus ? "Exit focus" : "Focus mode"}
                click={() => setFocus(!focus)}
              >
                {focus ? <Shrink /> : <Expand />}
              </Tool>
            </div>
          </div>
        </header>
        {x.kind === "JavaScript" ? (
          <React.Suspense
            fallback={
              <div className="workspace" role="status">
                Opening editor…
              </div>
            }
          >
            <Catalogue
              key={x.id + serial}
              activity={x}
              session={session}
              {...{ patch, go, attempt, retry, toast }}
              library={() => setOpen("library")}
            />
          </React.Suspense>
        ) : (
          <Work
            key={x.id + serial}
            {...{ x, d: session, patch, attempt, retry, go, toast }}
            number={groupItems.indexOf(base) + 1}
            total={groupItems.length}
            advance={() =>
              retry
                ? due.length
                  ? go(due[0], true)
                  : progress()
                : next
                  ? go(next)
                  : progress()
            }
            previous={
              items.indexOf(base) > 0
                ? () => go(items[items.indexOf(base) - 1])
                : null
            }
            end={!next}
            library={() => setOpen("library")}
          />
        )}
      </div>
      {open === "nav" && (
        <Modal kind="drawer" title="Navigation" close={close}>
          {nav}
        </Modal>
      )}
      {open === "search" && <Palette items={commands} close={close} />}
      {open === "class" && (
        <Modal title={ref} close={close}>
          <div className="milestone">
            <pre>{cssText(table[ref])}</pre>
            <button
              className="primary"
              onClick={() => go(get("lab-action"), false, ref)}
            >
              Try in Playground
              <ArrowRight />
            </button>
          </div>
        </Modal>
      )}
      {browse && (
        <Modal
          kind="catalog"
          title={
            open === "browse"
              ? tabs[m]
              : open === "review"
                ? "Review"
                : "Progress"
          }
          close={() => {
            close();
            setFilter("");
          }}
        >
          {open === "browse" && (
            <div className="searchbox">
              <Search />
              <input
                value={filter}
                placeholder="Filter by topic or language"
                onChange={(e) => setFilter(e.target.value)}
              />
            </div>
          )}
          {open === "progress" && (
            <div className="stats">
              {tabs.slice(0, 3).map((t, i) => (
                <span key={t}>
                  {i === 0 ? "Lessons" : t}
                  <b>
                    {
                      list.filter(
                        (a) =>
                          a.mode === i && !a.special && records[a.id]?.done,
                      ).length
                    }{" "}
                    / {list.filter((a) => a.mode === i && !a.special).length}
                  </b>
                </span>
              ))}
              <span>
                Checks & projects
                <b>
                  {list.filter((a) => a.special && records[a.id]?.done).length}{" "}
                  / 6
                </b>
              </span>
            </div>
          )}
          {open === "review" && (
            <p className="caption">
              {due.length
                ? due.length + " due. Try again from the starter without hints."
                : "No reviews due. Completed activities return after a day. You can practise early below."}
            </p>
          )}
          <div className="catalogList">
            {(open === "browse"
              ? items.filter((a) =>
                  (a.title + " " + a.group + " " + a.kind + " " + a.task)
                    .toLowerCase()
                    .includes(filter.toLowerCase()),
                )
              : open === "review"
                ? due.length
                  ? due
                  : list.filter((a) => records[a.id]?.done)
                : list.filter((a) => !a.lab)
            ).map((a, i, arr) => (
              <React.Fragment key={a.id}>
                {(a.group !== arr[i - 1]?.group ||
                  a.mode !== arr[i - 1]?.mode) && (
                  <h3>
                    {open === "browse" ? "" : tabs[a.mode] + " / "}
                    {a.group}
                  </h3>
                )}
                <button
                  onClick={() => {
                    go(a, open === "review");
                    setFilter("");
                  }}
                >
                  {records[a.id]?.done ? <CheckCircle2 /> : <FileCode2 />}
                  {a.title}
                  <small>
                    {open === "browse"
                      ? a.kind
                      : open === "review" && records[a.id]?.due > now()
                        ? new Date(records[a.id].due).toLocaleDateString()
                        : status(records[a.id])}
                  </small>
                </button>
              </React.Fragment>
            ))}
            <p className="noRows">
              {open === "review"
                ? "Finish a lesson to start your review queue."
                : "No matching activities."}
            </p>
          </div>
        </Modal>
      )}
      {open === "settings" && (
        <Modal title="Preferences" close={close}>
          <div className="preferences">
            {[
              ["dark", "Dark theme", Moon],
              ["quiet", "Mute sounds", VolumeX],
              ["grid", "Canvas grid", Grid2X2],
              ["large", "Larger editor text", FileCode2],
            ].map(([k, t, I]) => (
              <button key={k} onClick={() => patch({ [k]: !session[k] })}>
                <I />
                {t}
                <span>{session[k] ? "On" : "Off"}</span>
              </button>
            ))}
            <button onClick={() => setOpen("keys")}>
              <Keyboard />
              Keyboard shortcuts
            </button>
            <button onClick={backup}>
              <Download />
              Export progress and drafts
            </button>
            <button onClick={() => file.current.click()}>
              <Upload />
              Import backup
            </button>
            <input
              hidden
              ref={file}
              type="file"
              accept=".json"
              onChange={restore}
            />
            <p>
              Import adds missing progress, drafts and saved experiments.
              Existing drafts stay unchanged.
            </p>
          </div>
        </Modal>
      )}
      {open === "keys" && (
        <Modal title="Keyboard shortcuts" close={close}>
          <div className="preferences">
            {[
              "Search|Ctrl / ⌘ K",
              "Sidebar|Ctrl / ⌘ B",
              "Check|Ctrl / ⌘ Enter",
              "Hold to compare|C",
              "Keyboard shortcuts|?",
              "Close|Esc",
            ].map((t) => (
              <p key={t}>
                {t.split("|")[0]}
                <kbd>{t.split("|")[1]}</kbd>
              </p>
            ))}
          </div>
        </Modal>
      )}
      {open === "library" && (
        <Modal title="Saved experiments" close={close}>
          <div className="preferences">
            {!session.saved.length && (
              <p>Save an experiment in Playground to keep a copy here.</p>
            )}
            {session.saved.map((v, i) => (
              <button
                key={i}
                onClick={() => go(get(v.id), false, v.code, v.origin)}
              >
                <FileCode2 />
                {v.name}
                <span>{get(v.id).title}</span>
              </button>
            ))}
          </div>
        </Modal>
      )}
      {notice && (
        <div className="toast" role="status">
          {notice}
        </div>
      )}
    </div>
  );
}
