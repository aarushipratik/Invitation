import { useState, useRef, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight, Expand, X, ArrowDown } from "lucide-react";
import { events, shades } from "./wedding";
import { looks, matches, palette } from "./looks";
import { Lotus, Venue } from "./Motifs";

type Choose = (event: number, colour?: string) => void;
function Swatches({
  event,
  choose,
  selected,
}: {
  event: number;
  choose: Choose;
  selected?: string;
}) {
  return (
    <div className="swatches">
      {palette(event).map((c) => (
        <button
          key={c}
          aria-label={c}
          aria-pressed={selected === undefined ? undefined : selected === c}
          onClick={() => choose(event, c)}
        >
          <i style={{ background: shades[c] }} />
          <span>{c}</span>
        </button>
      ))}
    </div>
  );
}
function Overview({ choose }: { choose?: Choose }) {
  return (
    <section id={choose ? "dress" : "celebrations"}>
      <Lotus />
      <h2>{choose ? "Dress Code at a Glance" : "Dress for Every Celebration"}</h2>
      {!choose && (
        <p>
          From the greens of our welcome to the golden yellow of our haldi, each celebration has a
          colour of its own. Choose a favourite outfit and make the palette your own.
        </p>
      )}
      <div className="overview">
        {events.map((e, i) => (
          <div key={e.id}>
            <a href={"#" + e.id}>
              <img
                loading="lazy"
                src={e.preview}
                alt=""
                className="arch"
                style={{ outlineColor: shades[e.palette[0]] }}
              />
              <small>Function {e.number}</small>
              <h4>{e.name}</h4>
            </a>
            {choose ? (
              <>
                <Swatches event={i} choose={choose} />
                <p>
                  <b>Women</b>
                  {e.women}
                </p>
                <p>
                  <b>Men</b>
                  {e.men}
                </p>
                <a className="under" href={"#" + e.id}>
                  View details
                </a>
              </>
            ) : (
              <p>{e.time}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
function Celebration({ i, choose }: { i: number; choose: Choose }) {
  const e = events[i];
  return (
    <section
      id={e.id}
      className="chapter"
      style={{ "--accent": e.ink, background: e.paper } as CSSProperties}
    >
      <div className="pair">
        {[0, 4].map((j) => {
          const l = looks[8 * i + j];
          return <img className="arch" key={j} src={l.src} alt={l.name} loading="lazy" />;
        })}
      </div>
      <div>
        <small>
          Function {e.number} · {e.title}
        </small>
        <h2>{e.name}</h2>
        <h4>
          {e.kind && `${e.kind} · `}
          {e.date} · {e.time}
        </h4>
        <Venue />
        <p>{e.description}</p>
        <Swatches event={i} choose={choose} />
        {[e.women, e.men].map((text, k) => (
          <p key={k}>
            <b>
              {k ? "Men" : "Women"} · {text}
            </b>{" "}
            {e.tips[k]}
          </p>
        ))}
        <blockquote>{e.note}</blockquote>
        <button className="btn" onClick={() => choose(i)}>
          Explore {e.name} Outfits <ArrowDown size={16} />
        </button>
      </div>
    </section>
  );
}
function Chips({
  items,
  index,
  select,
  label,
}: {
  items: string[];
  index: number;
  select: (i: number) => void;
  label: string;
}) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {items.map((name, i) => (
        <button key={name} aria-pressed={index === i} onClick={() => select(i)}>
          {name}
        </button>
      ))}
    </div>
  );
}
function Caption({ look: l }: { look: ReturnType<typeof matches>[number] }) {
  return (
    <div className="caption">
      <small>
        {events[l.event].name} · {l.style}
      </small>
      <h4>{l.name}</h4>
      <div>
        <i style={{ background: shades[l.colours[0]] }} />
        {l.colours.join(" · ")}
      </div>
      {l.rank > 0 && <strong>Secondary match · {l.colours[l.rank]}</strong>}
      <p>{l.tip}</p>
    </div>
  );
}
function Lightbox({
  list,
  initial,
  close,
}: {
  list: ReturnType<typeof matches>;
  initial: number;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null),
    x = useRef(0);
  const [i, set] = useState(initial);
  const move = (n: number) => set((i + n + list.length) % list.length);
  const l = list[i];
  return (
    <dialog
      ref={(node) => {
        ref.current = node;
        if (node && !node.open) node.showModal();
      }}
      onClose={close}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
      onTouchStart={(e) => (x.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const d = x.current - e.changedTouches[0].clientX;
        if (Math.abs(d) > 50) move(Math.sign(d));
      }}
    >
      <button aria-label="Close" onClick={() => ref.current?.close()}>
        <X />
      </button>
      <button aria-label="Previous look" onClick={() => move(-1)}>
        <ChevronLeft />
      </button>
      <div aria-live="polite">
        <img src={l.src} alt={l.name} />
        <Caption look={l} />
        {i + 1} / {list.length}
      </div>
      <button aria-label="Next look" onClick={() => move(1)}>
        <ChevronRight />
      </button>
    </dialog>
  );
}
export default function Guide() {
  const [event, setEvent] = useState(-1),
    [style, setStyle] = useState(0),
    [colour, setColour] = useState(""),
    [count, setCount] = useState(8),
    [open, setOpen] = useState(-1);
  function filter(e = -1, s = 0, c = "") {
    setEvent(e);
    setStyle(s);
    setColour(c);
    setCount(8);
  }
  const choose: Choose = (e, c) => {
    filter(e, 0, c);
    document.getElementById("guide")?.scrollIntoView();
  };
  const results = matches(event, ["", "Women", "Men"][style], colour);
  return (
    <>
      <Overview />
      {events.map((e, i) => (
        <Celebration key={e.id} i={i} choose={choose} />
      ))}
      <section id="guide">
        <Lotus />
        <h2>Find Your Perfect Celebration Look</h2>
        <Chips
          label="Choose a celebration"
          items={["All Celebrations", ...events.map((e) => e.name)]}
          index={event + 1}
          select={(i) => filter(i - 1, style, palette(i - 1).includes(colour) ? colour : "")}
        />
        <Chips
          label="Choose your style"
          items={["All Styles", "Women", "Men"]}
          index={style}
          select={(i) => filter(event, i, colour)}
        />
        <div className="colours">
          <button aria-pressed={!colour} onClick={() => filter(event, style)}>
            All Colours
          </button>
          <Swatches selected={colour} choose={(e, c) => filter(e, style, c)} event={event} />
        </div>
        <div className="result">
          <span aria-live="polite">
            {results.length} {results.length === 1 ? "look" : "looks"}
            {colour && ` · ${colour}`}
          </span>
          <button className="under" onClick={() => filter()}>
            Clear Filters
          </button>
        </div>
        <div className="lookbook">
          {results.slice(0, count).map((l, i) => (
            <button key={l.src} onClick={() => setOpen(i)}>
              <div className="portrait">
                <img loading="lazy" src={l.src} alt={l.name} />
                <Expand size={20} />
              </div>
              <Caption look={l} />
            </button>
          ))}
        </div>
        {count < results.length && (
          <button className="btn" onClick={() => setCount(count + 8)}>
            Show More Outfits
          </button>
        )}
        {open >= 0 && <Lightbox list={results} initial={open} close={() => setOpen(-1)} />}
      </section>
      <Overview choose={choose} />
    </>
  );
}
