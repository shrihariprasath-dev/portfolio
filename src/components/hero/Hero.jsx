import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { STOPS } from "./stops";
import myResume from "../../assets/Shrihariprasath_Basuvaiyan_CV_2026.pdf";

// three.js is most of the bundle, so the text shows first and the board follows.
const HeroCanvas = lazy(() => import("./HeroCanvas"));

const STOP_MS = 4200;

export default function Hero() {
  const reducedMotion = useReducedMotion();
  const [stop, setStop] = useState(0);
  const [inspected, setInspected] = useState(null); // details of the hovered board part
  const [touring, setTouring] = useState(!reducedMotion);
  const ref = useRef(null);
  const listRef = useRef(null);
  const running = useInView(ref, { amount: 0.3 }) && touring;

  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => setStop((s) => (s + 1) % STOPS.length), STOP_MS);
    return () => clearInterval(timer);
  }, [running]);

  // On phones the list scrolls sideways; keep the current stop in view.
  useEffect(() => {
    const list = listRef.current;
    const item = list?.children[stop];
    if (item) list.scrollTo({ left: item.offsetLeft - 24, behavior: reducedMotion ? "auto" : "smooth" });
  }, [stop, reducedMotion]);

  const { part, text, demo, action = "See it working" } = STOPS[stop];

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-svh flex-col overflow-hidden bg-navy-950 pb-16 pt-24 text-white md:pb-24 md:pt-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_72%_42%,#1d4596_0%,#0d2350_42%,transparent_78%)]" />

      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-7xl px-6 md:flex md:flex-1 md:flex-col md:justify-center md:px-10">
        <div className="hero-rise md:max-w-[46%]">
          <h1 className="font-display text-[clamp(2rem,9.4vw,3rem)] font-extrabold leading-[0.98] md:text-[3.2rem] lg:text-[4rem] xl:text-[4.4rem]">
            Shrihariprasath
            <span className="block text-accent-light">Basuvaiyan</span>
          </h1>
          <p className="mt-4 text-balance text-xl font-medium leading-snug text-white md:mt-6 md:max-w-lg md:text-2xl xl:text-3xl">
            From the steering wheel to <span className="whitespace-nowrap">Edge AI-enabled</span> EV systems, with roots in power
            electronics.
          </p>
          <p className="mt-4 hidden max-w-md text-lg leading-relaxed text-navy-100 md:block">
            Software Engineer Expert at ZF in Seoul, developing automotive ECU software for Electric Power Steering on Classic
            AUTOSAR. 13+ years in embedded systems.
          </p>
        </div>
      </div>

      <div className="relative h-[17rem] w-full shrink-0 sm:h-[24rem] md:absolute md:inset-0 md:h-full" aria-hidden="true">
        <Suspense fallback={null}>
          <HeroCanvas focus={part} onInspect={setInspected} />
        </Suspense>
      </div>

      {/* Keep the text readable where the board runs behind it */}
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[58%] bg-gradient-to-r from-navy-950 from-55% to-transparent md:block" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-80 bg-gradient-to-t from-navy-950 from-55% to-transparent md:block" />

      <div className="relative z-10 mx-auto w-full max-w-7xl md:px-10">
        <div
          ref={listRef}
          role="group"
          aria-label="Areas of expertise"
          className="relative flex gap-5 overflow-x-auto px-6 [scrollbar-width:none] md:px-0 lg:grid lg:grid-cols-8"
        >
          {STOPS.map(({ part: id, label }, i) => (
            <button
              key={id}
              type="button"
              aria-pressed={i === stop}
              onClick={() => {
                setTouring(false);
                setStop(i);
              }}
              className={`flex shrink-0 flex-col items-start pb-1 pt-3 text-left text-base font-semibold transition-colors ${
                i === stop ? "text-white" : "text-navy-200 hover:text-white"
              }`}
            >
              <span className="mb-3 block h-0.5 w-full min-w-20 overflow-hidden rounded bg-white/20">
                {i === stop && <span key={`${stop}${running}`} className={`block h-full bg-accent-light ${running ? "hero-progress" : ""}`} />}
              </span>
              {label}
            </button>
          ))}
        </div>

        <div className="mt-3 px-6 md:mt-5 md:flex md:items-center md:justify-between md:gap-10 md:px-0">
          <p className="min-h-12 text-base leading-6 text-navy-100 md:min-h-0 md:text-lg">
            {inspected ? (
              [inspected.title, inspected.org, inspected.period].filter(Boolean).join(", ")
            ) : (
              <>
                {text}{" "}
                <a href={demo} className="whitespace-nowrap font-semibold text-white underline decoration-accent decoration-2 underline-offset-4">
                  {action}
                </a>
              </>
            )}
          </p>
          <div className="mt-5 flex shrink-0 gap-3 md:mt-0">
            <a
              href="#projects"
              className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-6 py-3.5 font-semibold text-navy-900 transition-colors hover:bg-navy-100"
            >
              Explore my work <ArrowDown size={18} />
            </a>
            <a
              href={myResume}
              download="Shrihariprasath_Basuvaiyan_CV_2026.pdf"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/40 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Download size={18} /> CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
