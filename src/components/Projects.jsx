import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";

const projects = [
  {
    name: "Veko",
    url: "https://veko-al.com/",
    category: "Frontend development",
    mark: "VEKO",
    color: "from-cyan-500/20 to-blue-500/5",
  },
  {
    name: "Euronews Albania",
    url: "https://euronews.al/",
    category: "Frontend development",
    mark: "euronews",
    color: "from-red-500/20 to-orange-500/5",
  },
  {
    name: "X Events Albania",
    url: "https://www.xeventsalbania.com/",
    category: "Frontend development",
    mark: "X EVENTS",
    color: "from-violet-500/20 to-fuchsia-500/5",
  },
  {
    name: "Makinaime",
    url: "https://makinaime.app/",
    category: "Frontend development",
    mark: "makinaime",
    color: "from-emerald-500/20 to-teal-500/5",
  },
  {
    name: "Piramida",
    url: "https://piramida.edu.al/",
    category: "Frontend development",
    mark: "PIRAMIDA",
    color: "from-amber-500/20 to-orange-500/5",
  },
  {
    name: "CMA Textile",
    url: "https://cmatextile.al/",
    category: "Frontend development",
    mark: "CMA TEXTILE",
    color: "from-sky-500/20 to-indigo-500/5",
  },
  {
    name: "Fole",
    url: "https://fole.com.al/",
    category: "Frontend development",
    mark: "FOLE",
    color: "from-pink-500/20 to-rose-500/5",
  },
  {
    name: "Puna",
    url: "https://www.puna.gov.al/",
    category: "Frontend development",
    mark: "PUNA.GOV.AL",
    color: "from-indigo-500/20 to-sky-500/5",
  },
  {
    name: "Nexen Advisory",
    url: "https://nexen.al/",
    category: "Frontend development",
    mark: "NEXEN",
    color: "from-teal-500/20 to-cyan-500/5",
  },
  {
    name: "Monster Energy Albania",
    url: "https://www.monsterenergy.com/sq-al/",
    category: "Website maintenance",
    type: "previous",
    mark: "MONSTER",
    color: "from-lime-500/20 to-green-500/5",
  },
  {
    name: "CCBS",
    url: "https://ccbs.al/",
    category: "Website maintenance",
    type: "previous",
    mark: "CCBS",
    color: "from-blue-500/20 to-cyan-500/5",
  },
];

function Projects({ darkMode }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const reduceMotion = useReducedMotion();
  const filters = [
    { id: "all", label: "All projects" },
    { id: "frontend", label: "Frontend work" },
    { id: "previous", label: "Earlier projects" },
  ];
  const visibleProjects = projects.filter(
    (project) => activeFilter === "all" || project.type === activeFilter ||
      (activeFilter === "frontend" && !project.type),
  );

  return (
    <section
      id="projects"
      className={`scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28 ${
        darkMode ? "bg-[#0b1220]" : "bg-white"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
          className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
              Selected work
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Websites I’ve worked on
            </h2>
          </div>
          <div className="max-w-md">
            <p
              className={`leading-7 ${
                darkMode ? "text-slate-400" : "text-slate-600"
              }`}
            >
              A selection of frontend development and website maintenance work.
              Visit each website to explore it.
            </p>
            <p
              className={`mt-2 text-sm ${
                darkMode ? "text-slate-500" : "text-slate-500"
              }`}
            >
              The final two are earlier projects I previously worked on and
              maintained.
            </p>
          </div>
        </motion.div>

        <div
          className="mb-7 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                aria-pressed={isActive}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "border-orange-500 bg-orange-500 text-white shadow-lg shadow-orange-500/20"
                    : darkMode
                      ? "border-white/10 bg-white/[0.03] text-slate-300 hover:border-orange-500/50 hover:text-orange-400"
                      : "border-slate-200 bg-white text-slate-600 hover:border-orange-500/50 hover:text-orange-600"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
          <span className="sr-only" aria-live="polite">
            Showing {visibleProjects.length} projects
          </span>
        </div>

        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, index) => (
            <motion.a
              key={project.name}
              layout
              initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.96 }}
              transition={{
                duration: reduceMotion ? 0 : 0.3,
                delay: reduceMotion ? 0 : index * 0.035,
              }}
              whileHover={reduceMotion ? undefined : { y: -6 }}
              href={project.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`Visit ${project.name} website (opens in a new tab)`}
              className={`group overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/50 ${
                darkMode
                  ? "border-white/10 bg-white/[0.03]"
                  : "border-slate-200 bg-white shadow-sm hover:shadow-lg"
              }`}
            >
              <div
                className={`flex h-44 items-center justify-center bg-gradient-to-br ${project.color} ${
                  darkMode ? "" : "from-slate-100 to-slate-50"
                }`}
              >
                <span className="text-center text-2xl font-black tracking-[0.16em] text-slate-500/80 transition-transform group-hover:scale-105 dark:text-white/70">
                  {project.mark}
                </span>
              </div>
              <div className="flex items-start justify-between gap-3 p-5">
                <div>
                  <h3 className="font-semibold">{project.name}</h3>
                  <p
                    className={`mt-1 text-sm ${
                      darkMode ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    {project.category}
                  </p>
                  {project.type === "previous" && (
                    <span className="mt-3 inline-flex rounded-full bg-orange-500/10 px-2.5 py-1 text-xs font-medium text-orange-500">
                      Earlier project · previously maintained
                    </span>
                  )}
                </div>
                <span className="rounded-full bg-orange-500/10 p-2 text-orange-500 transition-colors group-hover:bg-orange-500 group-hover:text-white">
                  {project.type !== "previous" ? (
                    <ArrowUpRight size={17} aria-hidden="true" />
                  ) : (
                    <ExternalLink size={17} aria-hidden="true" />
                  )}
                </span>
              </div>
            </motion.a>
          ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;
