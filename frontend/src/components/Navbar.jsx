import { useEffect, useState } from "react";
import { X, Menu, Briefcase, Home, Wand, BadgeDollarSign } from "lucide-react";
import { Link } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { NavLink } from "react-router-dom";
import Logo from "./Logo";

const links = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Services", to: "/services" },
  { label: "Pricing", to: "/pricing" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  const iconColor = open ? "#f472f8" : "#f472b6";

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious();
    setHidden(latest > prev && latest > 100);
  });

  const menuVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { duration: 0.3, staggerChildren: 0.08, delayChildren: 0.15 },
    },
    exit: { opacity: 0, transition: { duration: 0.25 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <motion.nav
        animate={hidden && !open ? "hidden" : " visible"}
        variants={{
          visible: { y: 0, opacity: 1, filter: "blur(0px" },
          hidden: { y: -80, opacity: 0, filter: "blur(8px)" },
        }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        onMouseLeave={() => setHovered(null)}
        className="fixed inset-x-0 top-0 flex items-center px-6 z-50 justify-between bg-black py-4"
      >
        <Link
          to={"/"}
          className="text-lg font-bold text-white font-serif uppercase"
        >
          <Logo />
        </Link>

        <div className=" items-center gap-8 hidden md:flex px-8">
          {links.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setOpen(false)}
              className="relative px-2 font-semibold text-white  hover:text-pink-300/90 font-serif"
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="glow"
                      transition={{
                        type: "spring",
                        stiffness: 200,
                        damping: 30,
                      }}
                      className="pointer-events-none absolute -bottom-3 -left-9 -right-9 h-0.5  bg-linear-to-r from-transparent via-pink-600 to-transparent"
                    >
                      <span className="absolute inset-x-10 -top-px h-1 animate-pulse duration-700 bg-linear-to-r from-transparent via-white to-transparent" />
                      <span className="absolute inset-x-0 -top-4 h-2 bg-pink-500 blur-2xl " />
                    </motion.span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
          className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 md:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? "close" : "menu"}
              initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
              animate={{
                rotate: 0,
                opacity: 1,
                scale: 1,
                color: ["#ffffff", iconColor, "#ffffff", iconColor],
              }}
              exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.2, color: { duration: 0.2 } }}
            >
              {open ? <X /> : <Menu />}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="show"
            exit="exit"
            className="fixed inset-0 z-40 flex flex-col items-center justify-center overflow-hidden bg-black/95 backdrop-blur-xl md:hidden"
          >
            <div className="pointer-events-none absolute -top-20 -left-20 size-72 rounded-full bg-pink-500/30 blur-3xl" />
            <div className="pointer-events-none absolute -right-20 -bottom-20 size-72 rounded-full bg-violet-500/30 blur-3xl" />

            {links.map((link, i) => (
              <motion.div key={link.label} variants={itemVariants}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  onClick={() => setOpen(false)}
                  className="group relative flex items-center gap-4 py-3 outline-none"
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={`font-mono text-xs transition-colors ${
                          isActive
                            ? "text-pink-500"
                            : "text-slate-600 group-hover:text-pink-400 group-focus-visible:text-pink-400"
                        }`}
                      >
                        0{i + 1}
                      </span>
                      <span
                        className={`font-serif text-4xl font-bold transition-all duration-300 group-hover:translate-x-2 group-focus-visible:translate-x-2 ${
                          isActive
                            ? "bg-linear-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent"
                            : "text-slate-500 group-hover:text-white group-focus-visible:text-white"
                        }`}
                      >
                        {link.label}
                      </span>
                      {isActive && (
                        <span className="size-2 rounded-full bg-pink-500 animate-pulse shadow-[0_0_12px_3px_rgba(236,72,153,0.8)]" />
                      )}
                    </>
                  )}
                </NavLink>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
