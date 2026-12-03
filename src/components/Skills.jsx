import { motion, useReducedMotion } from "framer-motion";
import { Braces, CodeXml, PanelsTopLeft, Wrench } from "lucide-react";

const skillGroups = [
  {
    icon: CodeXml,
    title: "Web foundations",
    skills: ["HTML", "CSS", "JavaScript"],
  },
  {
    icon: Braces,
    title: "Frontend",
    skills: ["React", "Component-based UI"],
  },
  {
    icon: PanelsTopLeft,
    title: "Design & layout",
    skills: ["Responsive design", "Tailwind CSS"],
  },
  {
    icon: Wrench,
    title: "Project work",
    skills: ["Website maintenance", "UI improvements"],
  },
];

function Skills({ darkMode }) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className={`scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28 ${
        darkMode ? "bg-[#080d18]" : "bg-slate-50"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
            What I work with
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Skills & focus
          </h2>
          <p
            className={`mt-4 leading-7 ${
              darkMode ? "text-slate-400" : "text-slate-600"
            }`}
          >
            From building interfaces to taking care of websites already in use.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map(({ icon: Icon, title, skills }) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: reduceMotion ? 0 : 0.45,
                delay: reduceMotion ? 0 : skillGroups.findIndex((group) => group.title === title) * 0.1,
              }}
              whileHover={reduceMotion ? undefined : { y: -5, scale: 1.015 }}
              className={`rounded-2xl border p-6 transition-transform hover:-translate-y-1 ${
                darkMode
                  ? "border-white/10 bg-white/[0.03]"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div className="mb-5 inline-flex rounded-xl bg-orange-500/10 p-3 text-orange-500">
                <Icon size={22} aria-hidden="true" />
              </div>
              <h3 className="font-semibold">{title}</h3>
              <ul className="mt-4 space-y-2">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className={`text-sm ${
                      darkMode ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
