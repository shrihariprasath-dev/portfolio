import { motion, useScroll, useTransform } from "framer-motion";
import { lazy, Suspense, useRef, useSyncExternalStore } from "react";
import { Download, MapPin, SlidersHorizontal } from "lucide-react";
import myResume from "../../assets/Shrihariprasath_Basuvaiyan_CV_2026.pdf";

// three.js is most of the bundle, so the text shows first and the board follows.
const HeroCanvas = lazy(() => import("./HeroCanvas"));

const focusAreas = ["AUTOSAR", "IoT", "ADAS", "SDV", "Electric Vehicles"];

const stats = [
  { value: "14+", label: "Years experience" },
  { value: "7+", label: "Years in active safety ECUs" },
  { value: "4", label: "EPS ECU platforms" },
];

// Only one WebGL canvas is mounted at a time: a compact board inside the text
// column on phones, the full-size board in its own column from md up.
const MD_QUERY = "(min-width: 768px)";
function subscribeMd(cb) {
  const mql = window.matchMedia(MD_QUERY);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}
const useIsMdUp = () =>
  useSyncExternalStore(subscribeMd, () => window.matchMedia(MD_QUERY).matches, () => true);

export default function Hero() {
  const isMdUp = useIsMdUp();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const canvasOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white"
    >
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]" />
      <div className="absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-accent/20 blur-[140px]" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 pt-32 pb-20 md:pt-40 grid lg:grid-cols-[1fr_1.1fr] gap-8 items-center min-h-screen">
        <motion.div
          style={{ y: textY }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs md:text-sm text-navy-100 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Software Engineer Expert at ZF
            <span className="text-navy-300">·</span>
            <MapPin size={14} className="text-navy-300" /> Seoul
          </div>

          <h1 className="font-display mt-6 text-4xl sm:text-5xl md:text-7xl font-extrabold leading-[1.05] tracking-tight">
            Shrihariprasath
            <span className="block text-navy-200">Basuvaiyan</span>
          </h1>

          <p className="mt-4 text-sm md:text-base font-semibold uppercase tracking-[0.18em] text-accent-light">
            Embedded Software Engineer
          </p>

          <p className="mt-6 max-w-xl text-base md:text-lg leading-relaxed text-navy-100">
            14+ years building safety-critical automotive ECU software, specialising
            in <strong className="text-white font-semibold">AUTOSAR BSW &amp; MCAL</strong>,{" "}
            <strong className="text-white font-semibold">Secure Boot</strong> and platform
            software for steering, brake and vehicle motion control systems.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {focusAreas.map((area) => (
              <span
                key={area}
                className="rounded-md border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-navy-100"
              >
                {area}
              </span>
            ))}
          </div>

          {!isMdUp && (
            <div className="mt-8 -mx-6 h-[380px]" aria-hidden="true">
              <Suspense fallback={null}>
                <HeroCanvas compact />
              </Suspense>
            </div>
          )}

          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <a
              href={myResume}
              download="Shrihariprasath_Basuvaiyan_CV_2026.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-navy-900 shadow-lg shadow-navy-950/40 hover:bg-navy-100 transition-colors"
            >
              <Download size={18} /> Download CV
            </a>
            <a
              href="#lab"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3 font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <SlidersHorizontal size={18} /> Try the interactive lab
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-4 max-w-lg border-t border-white/10 pt-8">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl md:text-4xl font-extrabold text-white">{s.value}</dd>
                <p className="mt-1 text-xs md:text-sm text-navy-200 leading-snug">{s.label}</p>
              </div>
            ))}
          </dl>
        </motion.div>

        {isMdUp && (
          <motion.div
            style={{ opacity: canvasOpacity }}
            className="flex h-[440px] lg:h-[540px] w-full items-center justify-center"
            aria-hidden="true"
          >
            <Suspense fallback={null}>
              <HeroCanvas />
            </Suspense>
          </motion.div>
        )}
      </div>
    </section>
  );
}
