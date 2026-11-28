import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import Logo from "./Logo";

const pages = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const services = [
  "Business websites",
  "Online stores",
  "Dashboards & admin panels",
  "MVPs for startups",
];

const socials = [
  { label: "GitHub", href: "https://github.com/MD-Designer" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/milad-ghorbani-659696415/" },
  { label: "Telegram", href: "https://t.me/your-username" },
];

const linkClass =
  "relative w-fit text-slate-400 transition-colors hover:text-white after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-linear-to-r after:from-pink-500 after:to-violet-500 after:transition-all after:duration-300 hover:after:w-full";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black">
      {/* خط نور بالای فوتر */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-pink-500 to-transparent" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-2/3 -translate-x-1/2 rounded-full bg-pink-500/15 blur-3xl" />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="relative mx-auto max-w-6xl px-6 pt-20"
      >
        {/* بنر دعوت */}
        <motion.div
          variants={item}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-pink-500/15 via-white/5 to-violet-500/15 p-8 text-center backdrop-blur md:p-12"
        >
          <h2 className="font-serif text-3xl font-bold text-white md:text-4xl">
            Have a project in mind?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-slate-400">
            Tell me what you need and get a clear plan and quote within 24
            hours.
          </p>
          <Link
            to="/contact"
            className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-pink-500 to-violet-500 px-8 py-3 font-semibold text-white shadow-[0_0_25px_rgba(236,72,153,0.5)] transition-transform hover:scale-105 active:scale-95"
          >
            Start your project
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* ستون‌ها */}
        <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
          <motion.div variants={item}>
            <Link to="/">
              <Logo />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">
              Full-stack developer building fast, modern web apps with React,
              Next.js and Node.js. Available for freelance projects worldwide.
            </p>
          </motion.div>

          <motion.nav variants={item} aria-label="Pages">
            <h3 className="mb-5 font-mono text-sm tracking-widest text-pink-400">
              PAGES
            </h3>
            <ul className="flex flex-col gap-3 text-sm">
              {pages.map((p) => (
                <li key={p.label}>
                  <Link to={p.to} className={linkClass}>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>

          <motion.div variants={item}>
            <h3 className="mb-5 font-mono text-sm tracking-widest text-pink-400">
              SERVICES
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-slate-400">
              {services.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={item}>
            <h3 className="mb-5 font-mono text-sm tracking-widest text-pink-400">
              CONTACT
            </h3>
            <a
              href="mailto:ghorbanimilad6913@gmail.com"
              className="flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-white"
            >
              <Mail className="size-4 text-pink-400" />
              ghorbanimilad6913@gmail.com
            </a>
            <p className="mt-3 text-sm text-slate-500">
              Working remotely, worldwide
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300 transition-all hover:-translate-y-0.5 hover:border-pink-500/50 hover:text-white hover:shadow-[0_0_15px_rgba(236,72,153,0.3)]"
                >
                  {s.label}
                  <ArrowUpRight className="size-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* نوار پایین */}
        <motion.div
          variants={item}
          className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-sm text-slate-500 sm:flex-row"
        >
          <p>© {year} Milad Ghorbani. All rights reserved.</p>

          <motion.button
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-slate-300 transition-colors hover:border-pink-500/50 hover:text-white"
          >
            Back to top
            <ArrowUp className="size-4 text-pink-400" />
          </motion.button>
        </motion.div>
      </motion.div>
    </footer>
  );
};

export default Footer;