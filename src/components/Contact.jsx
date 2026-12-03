import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";

function Contact({ darkMode }) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className={`scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28 ${
        darkMode ? "bg-[#080d18]" : "bg-slate-50"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: reduceMotion ? 0 : 0.55 }}
        className={`mx-auto max-w-4xl rounded-3xl border px-6 py-12 text-center sm:px-12 sm:py-16 ${
          darkMode
            ? "border-white/10 bg-gradient-to-br from-orange-500/10 to-transparent"
            : "border-orange-100 bg-white"
        }`}
      >
        <div className="mx-auto mb-5 inline-flex rounded-2xl bg-orange-500/10 p-3 text-orange-500">
          <Mail size={24} aria-hidden="true" />
        </div>
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
          Get in touch
        </p>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Have a project in mind?
        </h2>
        <p
          className={`mx-auto mt-4 max-w-xl leading-7 ${
            darkMode ? "text-slate-300" : "text-slate-600"
          }`}
        >
          I’m happy to talk about frontend development, website improvements, or
          ongoing maintenance.
        </p>
        <motion.a
          href="mailto:?subject=Portfolio%20inquiry"
          whileHover={reduceMotion ? undefined : { scale: 1.04 }}
          whileTap={reduceMotion ? undefined : { scale: 0.97 }}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-orange-600"
        >
          Start a conversation
          <ArrowUpRight size={18} aria-hidden="true" />
        </motion.a>
      </motion.div>
      <footer
        className={`mx-auto mt-12 max-w-6xl border-t pt-6 text-center text-sm ${
          darkMode
            ? "border-white/10 text-slate-500"
            : "border-slate-200 text-slate-500"
        }`}
      >
        © {new Date().getFullYear()} Arjeta. Built with React.
      </footer>
    </section>
  );
}

export default Contact;
