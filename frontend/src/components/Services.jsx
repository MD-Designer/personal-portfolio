import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Globe,
  LayoutDashboard,
  Rocket,
  ShoppingCart,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Business websites",
    desc: "Fast, responsive sites that present your brand and bring in customers.",
    features: [
      "Modern, mobile-first design",
      "SEO-ready structure",
      "Contact forms and analytics",
    ],

    rgb: "236,72,153",
    iconClass: "from-pink-500 to-rose-500",
    textClass: "text-pink-400",
  },
  {
    icon: ShoppingCart,
    title: "Online stores",
    desc: "Product pages, cart and secure checkout, ready to sell from day one.",
    features: [
      "Product and order management",
      "Secure login and payments",
      "Fast, smooth shopping flow",
    ],

    rgb: "139,92,246",
    iconClass: "from-violet-500 to-indigo-500",
    textClass: "text-violet-400",
  },
  {
    icon: LayoutDashboard,
    title: "Dashboards & admin panels",
    desc: "Clear data views and tools to manage your business in one place.",
    features: [
      "Charts and live data",
      "Roles and permissions",
      "Clean, easy-to-use tables",
    ],

    rgb: "249,115,22",
    iconClass: "from-orange-500 to-amber-500",
    textClass: "text-orange-400",
  },
  {
    icon: Rocket,
    title: "MVPs for startups",
    desc: "Your idea as a working product, quickly, so you can test it with real users.",
    features: [
      "Focused feature set",
      "Quick first release",
      "Built to grow later",
    ],

    rgb: "16,185,129",
    iconClass: "from-emerald-500 to-teal-500",
    textClass: "text-emerald-400",
  },
];

const ServiceCard = ({
  index,
  icon: Icon,
  title,
  desc,
  features,

  rgb,
  iconClass,
  textClass,
}) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const border = useMotionTemplate`radial-gradient(260px circle at ${x}px ${y}px, rgba(${rgb},0.9), transparent 70%)`;
  const spot = useMotionTemplate`radial-gradient(320px circle at ${x}px ${y}px, rgba(${rgb},0.12), transparent 70%)`;

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
      onPointerMove={handleMove}
      className="group relative rounded-2xl bg-white/10 p-px hover:shadow-lg transition"
    >
      {/* قاب نورانی */}
      <motion.div
        style={{ background: border }}
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative h-full overflow-hidden rounded-[15px] bg-slate-950 p-7">
        {/* نور داخلی */}
        <motion.div
          style={{ background: spot }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        <div className="relative flex h-full flex-col">
          <div
            className={`flex size-14 items-center justify-center rounded-2xl bg-linear-to-br ${iconClass} shadow-lg transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110`}
          >
            <Icon className="size-7 text-white" />
          </div>

          <h2 className="mt-6 font-serif text-2xl font-bold text-white">
            {title}
          </h2>
          <p className="mt-2 leading-relaxed text-slate-400">{desc}</p>

          <ul className="mt-5 space-y-2.5">
            {features.map((f) => (
              <li
                key={f}
                className="flex items-center gap-2.5 text-sm text-slate-300"
              >
                <Check className={`size-4 shrink-0 ${textClass}`} />
                {f}
              </li>
            ))}
          </ul>

          

          <Link
            to="/contact"
            className={`mt-auto inline-flex w-fit items-center gap-2 pt-7 text-sm font-semibold ${textClass}`}
          >
            Get a quote
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

const Services = () => {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* <div className="pointer-events-none absolute top-10 -left-24 size-96 rounded-full bg-pink-400/60 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 left-1/2 size-96 -translate-x-1/2 rounded-full bg-violet-400/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 size-96 rounded-full bg-orange-300/60 blur-3xl" /> */}

      <div className="relative mx-auto max-w-7xl px-6 pt-32 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <p className="font-mono text-sm tracking-widest text-pink-600">
            SERVICES
          </p>
          <h1 className="mt-3 font-serif text-4xl font-bold text-slate-900 md:text-5xl">
            What I can{" "}
            <span className="bg-linear-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent">
              build for you
            </span>
          </h1>
          <p className="mt-4 text-slate-400 md:text-lg">
            Pick a starting point. Every project gets a clear plan, regular
            updates and support after launch.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-4">
          {services.map((service, i) => (
            <ServiceCard key={service.title} index={i} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
