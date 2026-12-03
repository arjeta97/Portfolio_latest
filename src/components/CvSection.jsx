import { motion, useReducedMotion } from "framer-motion";
import { Download, FileText, ExternalLink } from "lucide-react";
import cvFile from "../assets/Arjeta_Allamani_CV_Professional.pdf";

function CvSection({ darkMode }) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="cv"
      className={`scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28 ${
        darkMode ? "bg-[#080d18]" : "bg-slate-50"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: reduceMotion ? 0 : 0.55 }}
        className={`mx-auto flex max-w-5xl flex-col items-center gap-8 rounded-3xl border p-7 text-center sm:p-10 md:flex-row md:text-left ${
          darkMode
            ? "border-white/10 bg-gradient-to-br from-orange-500/10 to-transparent"
            : "border-orange-100 bg-white"
        }`}
      >
        <div className="shrink-0 rounded-2xl bg-orange-500/10 p-5 text-orange-500">
          <FileText size={34} aria-hidden="true" />
        </div>
        <div className="flex-1">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
            Curriculum vitae
          </p>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Want to know more about my experience?
          </h2>
          <p
            className={`mt-3 leading-7 ${
              darkMode ? "text-slate-300" : "text-slate-600"
            }`}
          >
            Download my CV or open it in a new tab to view my professional
            background and experience.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col">
          <motion.a
            href={cvFile}
            download="Arjeta_Allamani_CV.pdf"
            whileHover={reduceMotion ? undefined : { scale: 1.04 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-5 py-3 font-semibold text-white transition-colors hover:bg-orange-600"
          >
            <Download size={18} aria-hidden="true" />
            Download CV
          </motion.a>
          <a
            href={cvFile}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 font-semibold transition-colors ${
              darkMode
                ? "border-white/15 hover:border-orange-500/50 hover:text-orange-400"
                : "border-slate-300 hover:border-orange-500 hover:text-orange-600"
            }`}
          >
            <ExternalLink size={17} aria-hidden="true" />
            View online
          </a>
        </div>
      </motion.div>
    </section>
  );
}

export default CvSection;
