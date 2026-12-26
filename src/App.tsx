import { Lotus, Venue } from "./Motifs";
import { useState, useRef, useEffect } from "react";
import {
  Mail,
  Music2,
  Volume2,
  House,
  CalendarHeart,
  Heart,
  Shirt,
  Users,
  Info,
  ArrowDown,
  ArrowUpRight,
  Phone,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  ArrowUp,
} from "lucide-react";
import { wedding as w, date, dates, events, faq, photos, family } from "./wedding";

import Guide from "./Guide";
function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <i />
    </div>
  );
}
function Names() {
  return (
    <div className="names">
      {w.bride}{" "}
      <em>
        <Heart className="inline-block align-baseline" size="0.64em" fill="currentColor" aria-label="and" role="img" />
      </em>{" "}
      {w.groom}
    </div>
  );
}
function Music() {
  const [on, set] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  useEffect(() => {
    if (!on) return;
    const ctx = audio.current!;
    let i = 0;
    function play() {
      const frequency = [
        293.66, 440, 493.88, 659.25, 587.33, 493.88, 440, 329.63, 293.66, 369.99, 440, 587.33,
        493.88, 440, 369.99, 329.63,
      ][i++ % 16];
      const t = ctx.currentTime;
      for (const [f, v] of [
        [frequency, 0.065],
        [frequency * 2, 0.012],
        [146.83, 0.022],
      ]) {
        const osc = ctx.createOscillator(),
          gain = ctx.createGain();
        osc.frequency.value = f;
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(v, t + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 3.6);
        osc.connect(gain).connect(ctx.destination);
        osc.start();
        osc.stop(t + 4);
      }
    }
    play();
    const id = setInterval(play, 850);
    return () => {
      clearInterval(id);
      void ctx.close();
    };
  }, [on]);
  return (
    <button
      className="music"
      aria-label={on ? "Stop music" : "Play music"}
      aria-pressed={on}
      onClick={() => {
        if (!on) audio.current = new AudioContext();
        set(!on);
      }}
    >
      {on ? <Volume2 /> : <Music2 />}
    </button>
  );
}
function Countdown() {
  const [now, set] = useState(Date.now);
  const target = Date.parse(`${w.year}-02-18T00:00:00+05:30`);
  useEffect(() => {
    if (!Number.isFinite(target)) return;
    const t = setInterval(() => set(Date.now()), 1000);
    return () => clearInterval(t);
  }, [target]);
  const left = Math.max(0, (target - now) / 1000);
  return (
    <div className="clock">
      {["Days", "Hours", "Minutes", "Seconds"].map((label, i) => (
        <div key={label}>
          <strong>
            {Number.isFinite(left)
              ? String(
                  Math.floor(left / [86400, 3600, 60, 1][i]) % [Infinity, 24, 60, 60][i],
                ).padStart(2, "0")
              : "––"}
          </strong>
          {label}
        </div>
      ))}
    </div>
  );
}
export default function App() {
  const [opened, setOpened] = useState(false);
  function change(value: boolean) {
    window.scrollTo({ top: 0, behavior: "instant" });
    setOpened(value);
  }
  return (
    <>
      <Music />
      {!opened ? (
        <main className="cover">
          <div className="frame" />
          <div className="invite">
            <svg
              className="lotus"
              viewBox="0 0 120 94"
              role="img"
              aria-label="Ganpathi"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path fill="currentColor" d="M60 2Q68 10 60 13Q52 10 60 2Z" />
              <path d="M46 21Q60 6 74 21M40 27Q60 14 80 27M37 34Q60 23 83 34" />
              <path fill="currentColor" d="M60 17L63 22L60 26L57 22Z" />
              {[1, -1].map((side) => (
                <g key={side} transform={`translate(60 0) scale(${side} 1)`}>
                  <path d="M21 37C32 29 45 27 54 36C42 41 47 62 29 66Q23 67 20 62" />
                  <path d="M26 40Q36 33 44 36C35 39 40 55 28 59" strokeWidth="1.3" />
                  <path d="M19 35C26 45 22 55 14 61Q17 66 24 69Q14 71 10 63" />
                  <path fill="currentColor" stroke="none" d="M5 48Q11 42 18 44Q11 45 8 50ZM6 51Q11 52 16 48Q13 56 6 51Z" />
                  <path d="M3 37L8 36M3 40L6 40" strokeWidth="1.5" />
                </g>
              ))}
              <path fill="currentColor" d="M60 33Q63 38 60 43Q57 38 60 33Z" />
              <path d="M51 59C57 69 45 78 33 76C22 74 19 83 28 88C39 95 65 89 68 71Q69 64 68 59" strokeWidth="2.6" />
              <path d="M34 81C28 79 28 85 37 85Q53 85 58 73M58 57H62M59 62H63M59 67H62" strokeWidth="1.5" />
            </svg>
            <p className="blessing">
              With the blessings of our families and the grace of the divine...
            </p>
            <h1>
              Two Families.
              <br />
              <em>One Beautiful Beginning.</em>
            </h1>
            <Divider />
            <Names />
            <div className="date">{date}</div>
            <Venue />
            <button className="btn" onClick={() => change(true)}>
              <Mail size={19} strokeWidth={1.45} />
              Open Invitation
            </button>
          </div>
        </main>
      ) : (
        <>
          <Navigation />
          <main className="inside">
            <Hero />
            <section className="count">
              <h3>Counting down to forever</h3>
              <Countdown />
            </section>
            <Family />
            <Information />
            <footer>
              <Lotus />
              <h2>We Can't Wait to Celebrate With You!</h2>
              <p>
                Your presence will make our celebrations even more special. Come dressed in
                tradition, colour and joy. We look forward to creating beautiful memories together.
              </p>
              <Divider />
              <Names />
              <div className="date">{date}</div>
              <Venue />
              <address className="contacts">
                {family.map((f) => (
                  <a key={f.side} href={`tel:+91${f.phone}`}>
                    <small>{f.side} Father</small>
                    <h4>{f.father}</h4>
                    <span>
                      <Phone size={15} />
                      {f.phone}
                    </span>
                  </a>
                ))}
              </address>
              <div>
                <a href="#home">
                  <ArrowUp size={16} /> Back to top
                </a>
                <button onClick={() => change(false)}>Return to invitation</button>
              </div>
            </footer>
          </main>
        </>
      )}
    </>
  );
}
const links = [
  ["home", "Home", House],
  ["family", "Our Families", Users],
  ["information", "Celebrations", CalendarHeart],
  ["outfits", "Outfit Guide", Shirt],
  ["questions", "FAQs", Info],
] as const;
function Navigation() {
  const [active, set] = useState<string>("home");
  useEffect(() => {
    function track() {
      const visible = links.filter(
        ([id]) => document.getElementById(id)!.getBoundingClientRect().top < innerHeight * 0.32,
      );
      set(visible.at(-1)?.[0] ?? "home");
    }
    track();
    window.addEventListener("scroll", track);
    window.addEventListener("resize", track);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, []);
  return (
    <nav aria-label="Invitation">
      {links.map(([id, label, Icon]) => (
        <a
          href={`#${id}`}
          key={id}
          aria-label={label}
          aria-current={active === id ? "location" : undefined}
        >
          <Icon size={21} strokeWidth={1.6} />
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
function Hero() {
  const [index, set] = useState(0);
  const start = useRef(0);
  const move = (step: number) => set((index + step + photos.length) % photos.length);
  return (
    <section id="home">
      <div
        className="photographs"
        onTouchStart={(e) => (start.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const d = start.current - e.changedTouches[0].clientX;
          if (Math.abs(d) > 50) move(Math.sign(d));
        }}
      >
        {photos.map((p, i) => (
          <picture key={p.desktop} className={index === i ? "current" : ""}>
            <source media="(max-width: 760px)" srcSet={p.mobile} />
            <img
              src={p.desktop}
              fetchPriority={i === index ? "high" : "low"}
              alt={index === i ? p.alt : ""}
            />
          </picture>
        ))}
        {photos.length > 1 && (
          <div className="controls">
            <button aria-label="Previous photograph" onClick={() => move(-1)}>
              <ChevronLeft />
            </button>
            <span aria-live="polite">
              {String(index + 1).padStart(2, "0")} — {photos.length}
              <progress value={index + 1} max={photos.length} />
            </span>
            <button aria-label="Next photograph" onClick={() => move(1)}>
              <ChevronRight />
            </button>
          </div>
        )}
      </div>
      <div className="hero-copy">
        <Lotus />
        <small>A celebration in every colour</small>
        <h1>
          {w.bride}
          <em>
            <Heart size="0.8em" fill="currentColor" aria-label="and" role="img" />
          </em>
          {w.groom}
        </h1>
        <div>{date}</div>
        <a href="#information" className="btn">
          Explore the Celebrations <ArrowDown size={17} />
        </a>
      </div>
    </section>
  );
}
function Family() {
  return (
    <section id="family">
      <Lotus />
      <h2>Our Families</h2>
      <p>
        With the blessings of our families, we invite you to join us in {w.city} for our Jain wedding.
      </p>
      <div className="sides">
        {family.map((f) => (
          <div key={f.side}>
            <h3>
              The {f.role} – <span>{f.name.toUpperCase()}</span>
            </h3>
            <p>
              {f.role === "Groom" ? "Son" : "Daughter"} of {f.father} and {f.mother}
              {f.brother && (
                <>
                  <br />
                  with her brother {f.brother}
                </>
              )}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
function Outfits() {
  const [open, set] = useState(false);
  function toggle() {
    set(!open);
    requestAnimationFrame(() =>
      document.getElementById(open ? "outfits" : "celebrations")?.scrollIntoView(),
    );
  }
  return (
    <div id="outfits">
      <button className="outfit-banner" aria-expanded={open} aria-controls="wardrobe" onClick={toggle}>
        <img loading="lazy" src="./looks/0-0.webp" alt="" />
        <img loading="lazy" src="./looks/5-4.webp" alt="" />
        <span className="outfit-banner-copy">
          <small>6 celebrations · 48 looks</small>
          <span>Outfit <em>Guide</em></span>
          <span className="outfit-banner-action">
            {open ? "Close guide" : "Explore the looks"}
            {open ? <ArrowUp size={18} /> : <ArrowDown size={18} />}
          </span>
        </span>
        <img loading="lazy" src="./looks/2-0.webp" alt="" />
        <img loading="lazy" src="./looks/3-5.webp" alt="" />
      </button>
      <div id="wardrobe">
        {open && (
          <>
            <Guide />
            <button className="btn" onClick={toggle}>
              Close Outfit Guide <ArrowUp size={16} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
function Information() {
  return (
    <>
      <section id="information">
        <Lotus />
        <h2>Wedding Celebrations</h2>
        <div className="info-grid">
          <div>
            <Names />
            <div className="date">{date}</div>
            <Divider />
            <Venue />
            <p>{w.state}</p>
            <a className="btn" href={w.maps} target="_blank" rel="noreferrer">
              Open in Google Maps <ArrowUpRight size={17} />
            </a>
            <p>
              Please allow a little extra time for parking and follow the venue’s directions when
              you arrive.
            </p>
          </div>
          <div>
            {dates.map((day) => (
              <div key={day}>
                <h4>{day}</h4>
                {events
                  .filter((e) => e.date === day)
                  .map((e) => (
                    <details key={e.id}>
                      <summary className="slot">
                        <span>{e.time}</span>
                        {e.name}
                        {e.kind && ` (${e.kind})`}
                        <Plus size={16} />
                      </summary>
                      <p>{e.description}</p>
                    </details>
                  ))}
              </div>
            ))}
          </div>
        </div>
        <p>
          Choose comfortable shoes for the lawns and bring a light shawl for the late evening and
          early morning.
        </p>
      </section>
      <Outfits />
      <section id="questions">
        <h2>Frequently Asked Questions</h2>
        {faq.map(([q, a]) => (
          <Question key={q} q={q} a={a} />
        ))}
      </section>
    </>
  );
}
function Question({ q, a }: { q: string; a: string }) {
  const [open, set] = useState(false);
  return (
    <div className="faq">
      <button aria-expanded={open} onClick={() => set(!open)}>
        {q}
        {open ? <Minus /> : <Plus />}
      </button>
      <div aria-hidden={!open}>
        <p>{a}</p>
      </div>
    </div>
  );
}
