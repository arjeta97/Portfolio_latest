import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "CV", href: "#cv" },
];

function Navbar({ darkMode, toggleDarkMode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        aria-label="Main navigation"
        className={`relative mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-3 shadow-lg backdrop-blur-xl sm:px-6 ${
          darkMode
            ? "border-white/10 bg-[#0b1220]/85"
            : "border-slate-200 bg-white/90"
        }`}
      >
        <a
          href="#home"
          onClick={closeMenu}
          className="text-xl font-bold tracking-tight"
          aria-label="Arjeta, home"
        >
          Arjeta<span className="text-orange-500">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={`text-sm font-medium transition-colors hover:text-orange-500 ${
                darkMode ? "text-slate-300" : "text-slate-600"
              }`}
            >
              {item.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-orange-600 sm:inline-flex"
          >
            Get in touch
          </a>
          <button
            type="button"
            onClick={toggleDarkMode}
            className={`rounded-full p-2 transition-colors ${
              darkMode
                ? "bg-white/10 text-amber-300 hover:bg-white/15"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
            aria-label={`Switch to ${darkMode ? "light" : "dark"} mode`}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className={`rounded-full p-2 md:hidden ${
              darkMode
                ? "bg-white/10 text-white"
                : "bg-slate-100 text-slate-700"
            }`}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMenuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>

        {isMenuOpen && (
          <div
            id="mobile-navigation"
            className={`absolute inset-x-0 top-full mt-2 rounded-2xl border p-3 shadow-xl md:hidden ${
              darkMode
                ? "border-white/10 bg-[#0b1220]"
                : "border-slate-200 bg-white"
            }`}
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={closeMenu}
                className={`block rounded-xl px-4 py-3 text-sm font-medium hover:bg-orange-500/10 hover:text-orange-500 ${
                  darkMode ? "text-slate-200" : "text-slate-700"
                }`}
              >
                {item.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={closeMenu}
              className="mt-1 block rounded-xl bg-orange-500 px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Get in touch
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
