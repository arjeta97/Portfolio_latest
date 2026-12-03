import { motion, useReducedMotion } from "framer-motion";
import {
  BookOpen,
  Clapperboard,
  Code2,
  CookingPot,
  MapPin,
  MonitorCog,
  Music2,
} from "lucide-react";
import heroImage from "../assets/Illustration.png";

const highlights = [
  {
    icon: Code2,
    title: "Frontend development",
    description: "Building polished, responsive interfaces for the web.",
  },
  {
    icon: MonitorCog,
    title: "Website maintenance",
    description: "Keeping existing websites useful, current, and working well.",
  },
];

const hobbies = [
  { icon: Music2, name: "Music" },
  { icon: BookOpen, name: "Books" },
  { icon: CookingPot, name: "Cooking" },
  { icon: Clapperboard, name: "Movies" },
];

function About({ darkMode }) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className={`scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28 ${
        darkMode ? "bg-[#0b1220]" : "bg-white"
      }`}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, x: reduceMotion ? 0 : -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-orange-500/10 blur-2xl" />
          <img
            src={heroImage}
            alt="Illustration representing Arjeta's work in web development"
            className="relative w-full rounded-3xl border border-slate-200/70 bg-slate-100 p-5 dark:border-white/10 dark:bg-slate-900"
            loading="lazy"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
            A little about me
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Turning ideas into thoughtful web experiences.
          </h2>
          <p
            className={`mt-6 text-base leading-8 sm:text-lg ${
              darkMode ? "text-slate-300" : "text-slate-600"
            }`}
          >
            I’m Arjeta, a frontend developer based in Tirana, Albania. I work on
            building user-facing websites and maintaining existing ones. I care
            about clear layouts, responsive details, and making the experience
            feel good across screen sizes.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-orange-500">
            <MapPin size={17} aria-hidden="true" />
            Tirana, Albania
          </div>

          <div className="mt-8">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-orange-500">
              Outside of work
            </h3>
            <ul className="flex flex-wrap gap-2.5">
              {hobbies.map(({ icon: Icon, name }) => (
                <li
                  key={name}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm ${
                    darkMode
                      ? "border-white/10 bg-white/[0.03] text-slate-300"
                      : "border-slate-200 bg-slate-50 text-slate-600"
                  }`}
                >
                  <Icon size={16} className="text-orange-500" aria-hidden="true" />
                  {name}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {highlights.map(({ icon: Icon, title, description }) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.45,
                  delay: reduceMotion ? 0 : 0.15,
                }}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                className={`rounded-2xl border p-5 ${
                  darkMode
                    ? "border-white/10 bg-white/[0.03]"
                    : "border-slate-200 bg-slate-50"
                }`}
              >
                <Icon className="mb-4 text-orange-500" size={23} aria-hidden="true" />
                <h3 className="font-semibold">{title}</h3>
                <p
                  className={`mt-2 text-sm leading-6 ${
                    darkMode ? "text-slate-400" : "text-slate-600"
                  }`}
                >
                  {description}
                </p>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
