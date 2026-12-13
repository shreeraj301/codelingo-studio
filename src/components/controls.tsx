import { useState, useRef, useEffect, useId, type ReactNode } from "react";
import { Check, ChevronDown, X, Search } from "lucide-react";

export function Tool({
  title,
  children,
  click,
  disabled,
  active,
}: {
  title: string;
  children: ReactNode;
  click: () => void;
  disabled?: boolean;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      className="tool"
      aria-label={title}
      data-tip={title}
      onClick={click}
      disabled={disabled}
      aria-pressed={active}
    >
      {children}
    </button>
  );
}
type Item = {
  label: string;
  run: () => void;
  selected?: boolean;
  extra?: string;
  icon?: ReactNode;
};
export function Menu({
  label,
  children,
  items,
  align = "left",
}: {
  label: string;
  children: ReactNode;
  items: Item[];
  align?: string;
}) {
  const id = useId(),
    trigger = useRef<HTMLButtonElement>(null),
    list = useRef<HTMLDivElement>(null);
  const [open, set] = useState(false);
  function place() {
    const panel = list.current!,
      box = trigger.current!.getBoundingClientRect();
    set(panel.matches(":popover-open"));
    if (!panel.matches(":popover-open")) return;
    const w = panel.offsetWidth,
      h = panel.offsetHeight;
    panel.style.left =
      Math.max(
        8,
        Math.min(
          innerWidth - w - 8,
          align === "left" ? box.left : box.right - w,
        ),
      ) + "px";
    panel.style.top =
      Math.max(
        8,
        Math.min(
          innerHeight - h - 8,
          box.bottom + h + 12 > innerHeight ? box.top - h - 6 : box.bottom + 6,
        ),
      ) + "px";
    const chosen = panel.querySelector<HTMLButtonElement>(
      '[aria-checked="true"]',
    );
    if (chosen)
      panel.scrollTop = Math.max(0, chosen.offsetTop - panel.clientHeight / 2);
    panel
      .querySelector<HTMLButtonElement>('[aria-checked="true"]')
      ?.focus({ preventScroll: true });
    if (!panel.contains(document.activeElement))
      panel.querySelector("button")?.focus({ preventScroll: true });
  }
  useEffect(() => {
    if (!open) return;
    const hide = () => list.current?.hidePopover();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", hide);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", hide);
    };
  }, [open]);
  return (
    <>
      <button
        ref={trigger}
        className="picker"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        popoverTarget={id}
      >
        {children}
        <ChevronDown size={13} />
      </button>
      <div
        className="fly"
        id={id}
        popover="auto"
        role="menu"
        aria-label={label}
        ref={list}
        onToggle={place}
        onKeyDown={(e) => {
          const buttons = Array.from(list.current!.querySelectorAll("button"));
          const index = buttons.indexOf(
            document.activeElement as HTMLButtonElement,
          );
          if (e.key === "Tab") {
            list.current?.hidePopover();
            trigger.current?.focus();
            return;
          }
          if (e.key === "Escape") {
            trigger.current?.focus();
            return;
          }
          const next = (
            {
              ArrowDown: index + 1,
              ArrowUp: index - 1,
              Home: 0,
              End: buttons.length - 1,
            } as Record<string, number>
          )[e.key];
          if (e.key.length === 1 && /^[a-z]$/i.test(e.key)) {
            const pool = [
              ...buttons.slice(index + 1),
              ...buttons.slice(0, index + 1),
            ];
            pool
              .find((b) =>
                b.textContent
                  ?.trim()
                  .toLowerCase()
                  .startsWith(e.key.toLowerCase()),
              )
              ?.focus();
          }
          if (typeof next === "number") {
            e.preventDefault();
            buttons[(next + buttons.length) % buttons.length]?.focus();
          }
        }}
      >
        {items.map((item, i) => (
          <button
            key={i}
            role={item.selected == null ? "menuitem" : "menuitemradio"}
            aria-checked={item.selected}
            tabIndex={-1}
            onClick={() => {
              list.current?.hidePopover();
              trigger.current?.focus();
              item.run();
            }}
          >
            {item.icon}
            {item.label}
            {item.extra && <small>{item.extra}</small>}
            {item.selected && <Check size={14} />}
          </button>
        ))}
      </div>
    </>
  );
}
export function Modal({
  title,
  children,
  close,
  kind = "",
}: {
  title: string;
  children: ReactNode;
  close: () => void;
  kind?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      className={kind}
      aria-label={title}
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="dialogContent">
        <div className="dialogHead">
          <strong>{title}</strong>
          <Tool title="Close" click={close}>
            <X />
          </Tool>
        </div>
        {children}
      </div>
    </dialog>
  );
}
export function Palette({
  items,
  close,
}: {
  items: Item[];
  close: () => void;
}) {
  const [q, search] = useState(""),
    [idx, move] = useState(0);
  const shown = items.filter((i) =>
    (i.label + " " + i.extra).toLowerCase().includes(q.trim().toLowerCase()),
  );
  function choose(item?: Item) {
    if (item) {
      close();
      item.run();
    }
  }
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    input.current?.focus();
  }, []);
  return (
    <Modal kind="palette" title="Quick search" close={close}>
      <div className="searchbox">
        <Search />
        <input
          aria-label="Search lessons and commands"
          placeholder="Search lessons, classes, commands"
          role="combobox"
          aria-controls="matches"
          aria-expanded="true"
          aria-activedescendant={shown[idx] ? "command-" + idx : undefined}
          ref={input}
          value={q}
          onChange={(e) => {
            search(e.target.value);
            move(0);
            document.getElementById("matches")?.scrollTo(0, 0);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") choose(shown[idx]);
            if (
              e.key.startsWith("Arrow") &&
              shown.length &&
              ["Down", "Up"].includes(e.key.slice(5))
            ) {
              e.preventDefault();
              const n =
                (idx + (e.key === "ArrowDown" ? 1 : -1) + shown.length) %
                shown.length;
              move(n);
              document
                .getElementById("command-" + n)
                ?.scrollIntoView({ block: "nearest" });
            }
          }}
        />
      </div>
      <div className="results" role="listbox" id="matches">
        {shown.map((item, i) => (
          <button
            key={item.label + i}
            tabIndex={-1}
            role="option"
            aria-selected={i === idx}
            id={"command-" + i}
            className={i === idx ? "picked" : ""}
            onClick={() => choose(item)}
          >
            {item.icon}
            {item.label}
            <small>{item.extra}</small>
          </button>
        ))}
        {!shown.length && <p>No matches. Try “padding” or “theme”.</p>}
      </div>
      <div className="keys">
        <kbd>↑</kbd>
        <kbd>↓</kbd> Navigate <kbd>Enter</kbd> Open <kbd>Esc</kbd> Close
      </div>
    </Modal>
  );
}
