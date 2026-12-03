import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";

function Hero({ darkMode }) {
  const reduceMotion = useReducedMotion();
  const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.65, delay },
  });

  return (
    <section
      id="home"
      className="relative flex min-h-[90vh] scroll-mt-24 items-center overflow-hidden px-5 pb-16 pt-32 sm:px-8 lg:min-h-screen"
    >
      <div className="pointer-events-none absolute -left-40 top-28 h-96 w-96 rounded-full bg-orange-500/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-amber-400/10 blur-[100px]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div className="text-center lg:text-left">
          <motion.p
            {...reveal(0.1)}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/5 px-4 py-2 text-sm font-medium text-orange-500"
          >
            <span className="h-2 w-2 rounded-full bg-orange-500" />
            Frontend developer · Tirana, Albania
          </motion.p>
          <motion.h1
            {...reveal(0.2)}
            className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            Hi, I’m Arjeta.
            <span className="mt-2 block bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">
              I build for the web.
            </span>
          </motion.h1>
          <motion.p
            {...reveal(0.3)}
            className={`mx-auto mt-6 max-w-xl text-base leading-8 sm:text-lg lg:mx-0 ${
              darkMode ? "text-slate-300" : "text-slate-600"
            }`}
          >
            I develop frontend experiences and help keep existing websites
            running smoothly. Take a look at some of the work I’ve contributed
            to.
          </motion.p>
          <motion.div
            {...reveal(0.4)}
            className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start"
          >
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-orange-600"
            >
              Explore my work
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a
              href="#about"
              className={`inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 font-semibold transition-colors ${
                darkMode
                  ? "border-white/15 hover:border-orange-500/50 hover:text-orange-400"
                  : "border-slate-300 hover:border-orange-500 hover:text-orange-600"
              }`}
            >
              More about me
              <ArrowDown size={18} aria-hidden="true" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.94, x: reduceMotion ? 0 : 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.8, delay: 0.25 }}
          className="relative mx-auto flex aspect-square w-full max-w-lg items-center justify-center"
        >
          <div className="absolute inset-[12%] rounded-full bg-orange-500/15 blur-3xl" />
          <div
            className={`absolute inset-[8%] rounded-full border ${
              darkMode ? "border-white/10" : "border-orange-200/80"
            }`}
          />
          <div
            className={`absolute inset-[18%] rounded-full border border-dashed ${
              darkMode ? "border-white/10" : "border-slate-300"
            }`}
          />
          <motion.svg
            viewBox="0 0 320 320"
            role="img"
            aria-label="Pixel-art laptop displaying code"
            shapeRendering="crispEdges"
            className="relative z-10 w-[78%] drop-shadow-[0_20px_50px_rgba(249,115,22,0.2)]"
            animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={
              reduceMotion
                ? undefined
                : { duration: 5, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <defs>
              <linearGradient id="screen-glow" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#172554" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
            </defs>
            <g stroke="#fdba74" strokeWidth="3" strokeLinejoin="round">
              <rect x="61" y="67" width="198" height="145" rx="8" fill="#1e293b" />
              <rect x="72" y="78" width="176" height="121" fill="url(#screen-glow)" stroke="#475569" />
              <rect x="61" y="67" width="198" height="14" rx="6" fill="#334155" stroke="none" />
              <rect x="73" y="71" width="5" height="5" fill="#fb7185" stroke="none" />
              <rect x="83" y="71" width="5" height="5" fill="#fbbf24" stroke="none" />
              <rect x="93" y="71" width="5" height="5" fill="#4ade80" stroke="none" />
              <path d="M37 222h246l-19 20H56z" fill="#475569" />
              <path d="M119 222h82l8 9h-98z" fill="#1e293b" stroke="none" />
            </g>
            <g fill="#fb923c">
              <rect x="91" y="103" width="14" height="7" />
              <rect x="111" y="103" width="35" height="7" fill="#fbbf24" />
              <rect x="151" y="103" width="21" height="7" fill="#38bdf8" />
              <rect x="101" y="117" width="27" height="7" fill="#c084fc" />
              <rect x="134" y="117" width="48" height="7" fill="#e2e8f0" />
              <rect x="91" y="131" width="21" height="7" fill="#38bdf8" />
              <rect x="118" y="131" width="42" height="7" fill="#4ade80" />
              <rect x="101" y="145" width="14" height="7" fill="#c084fc" />
              <rect x="121" y="145" width="56" height="7" fill="#e2e8f0" />
              <rect x="91" y="159" width="35" height="7" fill="#fbbf24" />
              <rect x="132" y="159" width="14" height="7" fill="#38bdf8" />
              <motion.rect
                x="151"
                y="159"
                width="7"
                height="7"
                fill="#fb923c"
                animate={reduceMotion ? undefined : { opacity: [1, 0, 1] }}
                transition={
                  reduceMotion
                    ? undefined
                    : { duration: 1, repeat: Infinity, ease: "linear" }
                }
              />
            </g>
            <g fill="#94a3b8">
              <rect x="66" y="250" width="7" height="7" />
              <rect x="80" y="250" width="7" height="7" />
              <rect x="94" y="250" width="7" height="7" />
              <rect x="108" y="250" width="7" height="7" />
              <rect x="122" y="250" width="7" height="7" />
              <rect x="136" y="250" width="7" height="7" />
              <rect x="150" y="250" width="7" height="7" />
              <rect x="164" y="250" width="7" height="7" />
              <rect x="178" y="250" width="7" height="7" />
              <rect x="192" y="250" width="7" height="7" />
              <rect x="206" y="250" width="7" height="7" />
              <rect x="220" y="250" width="7" height="7" />
              <rect x="234" y="250" width="7" height="7" />
              <rect x="80" y="264" width="14" height="7" />
              <rect x="101" y="264" width="14" height="7" />
              <rect x="122" y="264" width="14" height="7" />
              <rect x="143" y="264" width="35" height="7" />
              <rect x="185" y="264" width="14" height="7" />
              <rect x="206" y="264" width="14" height="7" />
            </g>
          </motion.svg>
          <motion.span
            aria-hidden="true"
            className="absolute left-[13%] top-[25%] h-3 w-3 rounded-full bg-amber-300 shadow-[0_0_24px_rgba(252,211,77,0.8)]"
            animate={reduceMotion ? undefined : { y: [0, -10, 0], opacity: [0.6, 1, 0.6] }}
            transition={
              reduceMotion
                ? undefined
                : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
            }
          />
          <motion.span
            aria-hidden="true"
            className="absolute bottom-[26%] right-[13%] h-2.5 w-2.5 rounded-full bg-orange-400 shadow-[0_0_20px_rgba(251,146,60,0.8)]"
            animate={reduceMotion ? undefined : { y: [0, 9, 0], opacity: [1, 0.5, 1] }}
            transition={
              reduceMotion
                ? undefined
                : { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
            }
          />
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: reduceMotion ? 0 : 0.4 }}
            className={`absolute bottom-4 right-0 rounded-2xl border px-4 py-3 shadow-xl sm:right-2 ${
              darkMode
                ? "border-white/10 bg-slate-900/90"
                : "border-slate-200 bg-white/95"
            }`}
          >
            <p className="text-sm font-semibold">Web development</p>
            <p
              className={`mt-1 text-xs ${
                darkMode ? "text-slate-400" : "text-slate-500"
              }`}
            >
              Build · Improve · Maintain
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
