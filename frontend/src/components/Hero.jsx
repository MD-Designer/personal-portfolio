import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Clock,
  Globe,
  LayoutDashboard,
  MessageCircle,
  ShieldCheck,
  ShoppingCart,
} from "lucide-react";

const services = [
  "Business websites",
  "Online stores",
  "Dashboards & admin panels",
  "MVPs for startups",
];

const trust = [
  { icon: Clock, text: "Fast delivery" },
  { icon: MessageCircle, text: "Reply within 24h" },
  { icon: ShieldCheck, text: "Support after launch" },
];

const cards = [
  { icon: Globe, label: "Website" },
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: ShoppingCart, label: "Store" },
];

const slogans = [
  "Your vision, our digital solution. Modern websites that attract customers and grow your business.",
  "From first sketch to live product. Clean code, fast delivery, support after launch.",
  "Online stores, dashboards and MVPs, built to be fast, secure and ready to grow.",
];

const bars = [40, 70, 50, 90, 60, 100, 75];

const Hero = () => {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);
  const [sloganIndex, setSloganIndex] = useState(0);
  

  // موقعیت موس: پیکسلی برای spotlight، نرمال‌شده (۰ تا ۱) برای tilt
  const mx = useMotionValue(300);
  const my = useMotionValue(300);
  const nx = useMotionValue(0.5);
  const ny = useMotionValue(0.5);

  const rotateY = useSpring(useTransform(nx, [0, 1], [-14, 14]), {
    stiffness: 120,
    damping: 15,
  });

  const rotateX = useSpring(useTransform(ny, [0, 1], [14, -14]), {
    stiffness: 120,
    damping: 15,
  });

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mx.set(x);
    my.set(y);
    nx.set(x / rect.width);
    ny.set(y / rect.height);
  };

  const handleLeave = () => {
    nx.set(0.5);
    ny.set(0.5);
  };

  // parallax با اسکرول
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0]);

  useEffect(() => {
    const t = setInterval(
      () => setSloganIndex((i) => (i + 1) % slogans.length),
      4500,
    );
    return () => clearInterval(t);
  }, [sloganIndex]);

  // تعویض خدمات
  useEffect(() => {
    const t = setInterval(
      () => setIndex((i) => (i + 1) % services.length),
      2500,
    );
    return () => clearInterval(t);
  }, []);

  return (
    <section
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-6 py-24"
    >
      {/* aurora */}
      <motion.div
        animate={{ x: [0, 80, -40, 0], y: [0, 50, 90, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-32 -left-32 size-120 rounded-full bg-pink-600/25 blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -90, 40, 0], y: [0, -60, 40, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-32 -bottom-32 size-120 rounded-full bg-violet-600/25 blur-3xl"
      />

      {/* محتوا */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 text-center lg:grid-cols-2 lg:text-left"
      >
        {/* ستون متن */}
        <div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-slate-300 backdrop-blur lg:mx-0"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            Taking new projects
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl font-bold leading-tight text-white sm:text-4xl xl:text-5xl"
          >
            I turn your idea into a{" "}
            <motion.span
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="inline-block bg-linear-to-r from-pink-500 via-violet-500 to-pink-500 bg-size-[200%_auto] bg-clip-text text-transparent"
            >
              fast, modern
            </motion.span>{" "}
            web app.
          </motion.h1>

          <div className="mt-6 h-8 overflow-hidden font-mono text-lg text-pink-400 md:text-xl">
            <AnimatePresence mode="wait">
              <motion.p
                key={index}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -30, opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                {"> "}
                {services[index]}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="mx-auto mt-5 max-w-xl lg:mx-0"
          >
            <div className="relative min-h-28 overflow-hidden sm:min-h-24 md:min-h-20">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={sloganIndex}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="text-slate-400 md:text-lg"
                >
                  {slogans[sloganIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 lg:justify-start">
              {slogans.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSloganIndex(i)}
                  aria-label={`Slide ${i + 1}`}
                  className="group py-2"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      i === sloganIndex
                        ? "w-8 bg-linear-to-r from-pink-500 to-violet-500"
                        : "w-1.5 bg-white/20 group-hover:bg-white/40"
                    }`}
                  />
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start"
          >
            <Link
              to="/contact"
              className="group flex items-center gap-2 rounded-xl bg-linear-to-r from-pink-500 to-violet-500 px-8 py-3 font-semibold text-white shadow-[0_0_25px_rgba(236,72,153,0.5)] transition-transform hover:scale-105 active:scale-95"
            >
              Start your project
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/projects"
              className="rounded-xl border border-white/15 bg-white/5 px-8 py-3 font-semibold text-white backdrop-blur transition-colors hover:bg-white/10"
            >
              See my work
            </Link>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-slate-400 lg:justify-start"
          >
            {trust.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2">
                <Icon className="size-4 text-pink-400" />
                {text}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* ستون مرورگر متحرک */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mx-auto w-full max-w-sm sm:max-w-md"
        >
          <motion.div
            style={{
              rotateX,
              rotateY,
              transformPerspective: 900,
              transformStyle: "preserve-3d",
            }}
            className="relative"
          >
            <div className="absolute inset-0 -z-10 rounded-3xl bg-linear-to-br from-pink-500/40 to-violet-500/40 blur-3xl" />

            {/* پنجره‌ی مرورگر */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/90 shadow-2xl backdrop-blur">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <span className="size-2.5 rounded-full bg-red-400/80" />
                <span className="size-2.5 rounded-full bg-yellow-400/80" />
                <span className="size-2.5 rounded-full bg-green-400/80" />
                <span className="ml-3 flex-1 rounded-md bg-white/5 px-3 py-1 font-mono text-xs text-slate-500">
                  yourproject.com
                </span>
              </div>

              <div className="space-y-3 p-5">
                <div className="h-3 w-2/3 rounded bg-linear-to-r from-pink-500 to-violet-500" />
                <div className="h-2 w-full rounded bg-white/10" />
                <div className="h-2 w-5/6 rounded bg-white/10" />

                <div className="grid grid-cols-3 gap-2 pt-2">
                  {cards.map(({ icon: Icon, label }, i) => (
                    <motion.div
                      key={label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.9 + i * 0.15 }}
                      className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/5 py-3"
                    >
                      <Icon className="size-5 text-pink-400" />
                      <span className="text-[11px] text-slate-300">
                        {label}
                      </span>
                    </motion.div>
                  ))}
                </div>

                <div className="flex h-20 items-end gap-1.5 pt-2">
                  {bars.map((h, i) => (
                    <motion.span
                      key={i}
                      initial={{ height: "10%" }}
                      animate={{
                        height: [`${h}%`, `${100 - h / 2}%`, `${h}%`],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 0.2,
                        ease: "easeInOut",
                      }}
                      className="flex-1 rounded-t bg-linear-to-t from-violet-500/40 to-pink-500"
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
