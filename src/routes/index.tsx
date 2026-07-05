import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Brain,
  LineChart,
  Target,
  Users,
  Zap,
  Layers,
  Compass,
  Radar,
  Cpu,
  Eye,
  TrendingUp,
  Play,
  Check,
  X,
  Plug,
  Search,
  Rocket,
  Activity,
} from "lucide-react";
import heroVisual from "@/assets/hero-visual.jpg";
import enyvoWordmark from "@/assets/enyvo-wordmark.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        property: "og:image",
        content:
          "https://id-preview--47fb893c-a61e-4d1a-8ca1-9114a0ed2471.lovable.app/og-image.jpg",
      },
    ],
  }),
  component: Landing,
});

/* ------------------------------------------------------------------ */
/*  Utilities                                                          */
/* ------------------------------------------------------------------ */

function useMouseParallax(strength = 20) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty("--px", `${x * strength}px`);
      el.style.setProperty("--py", `${y * strength}px`);
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, [strength]);
  return ref;
}

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setShown(true),
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, shown };
}

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      {children}
    </div>
  );
}

function AnimatedCounter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const start = performance.now();
        const dur = 1600;
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(Math.floor(to * eased));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Buttons                                                            */
/* ------------------------------------------------------------------ */

function PrimaryButton({
  children,
  href = "#demo",
  className = "",
}: {
  children: ReactNode;
  href?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`group relative inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-elevated ${className}`}
    >
      <span className="absolute inset-0 -z-10 rounded-full bg-gradient-brand opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <span className="relative">{children}</span>
      <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
    </a>
  );
}

function GhostButton({
  children,
  href = "#platform",
  className = "",
}: {
  children: ReactNode;
  href?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-ink/[0.04] ${className}`}
    >
      <Play className="h-3.5 w-3.5 fill-ink" />
      <span>{children}</span>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/*  Nav                                                                */
/* ------------------------------------------------------------------ */

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    { label: "Product", href: "#solution" },
    { label: "Technology", href: "#capabilities" },
    { label: "Vision", href: "#vision" },
    { label: "About", href: "#why" },
    { label: "Contact", href: "#demo" },
  ];
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "pt-3" : "pt-5"
      }`}
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-1.5 transition-all duration-500 ${
          scrolled
            ? "glass-strong mx-4 sm:mx-auto"
            : "bg-transparent mx-4 sm:mx-auto"
        }`}
      >
        <a href="#top" className="flex items-center pl-3">
          <Logo />
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="rounded-full px-3.5 py-2 text-sm text-ink-soft transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href="#demo"
            className="hidden text-sm text-ink-soft transition-colors hover:text-ink sm:inline"
          >
            Sign in
          </a>
          <PrimaryButton href="#demo" className="!py-2 !px-4">
            Request demo
          </PrimaryButton>
        </div>
      </nav>
    </header>
  );
}

function Logo() {
  return (
    <img
      src={enyvoWordmark}
      alt="Enyvo"
      className="h-7 w-auto sm:h-8"
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */

function Hero() {
  const parallax = useMouseParallax(30);
  return (
    <section
      id="top"
      ref={parallax}
      className="relative overflow-hidden pt-40 pb-24 sm:pt-48 sm:pb-32"
    >
      {/* ambient background */}
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" />
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />

      {/* floating orbs */}
      <div
        className="pointer-events-none absolute -left-32 top-40 h-96 w-96 rounded-full bg-gradient-to-br from-[#FF6A1A]/40 to-[#E53AAE]/30 blur-3xl animate-float-slow"
        style={{ transform: "translate(var(--px, 0), var(--py, 0))" }}
      />
      <div
        className="pointer-events-none absolute -right-32 top-60 h-[28rem] w-[28rem] rounded-full bg-gradient-to-br from-[#1E9BFF]/30 to-[#E53AAE]/25 blur-3xl animate-float"
        style={{
          transform: "translate(calc(var(--px, 0) * -1), calc(var(--py, 0) * -1))",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="mx-auto flex w-fit items-center gap-2 rounded-full glass px-3 py-1.5 text-xs text-ink-soft">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E53AAE] opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#E53AAE]" />
            </span>
            Commerce Intelligence · now in private beta
          </div>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="mx-auto mt-6 max-w-4xl text-center font-display text-[44px] font-bold leading-[1.02] tracking-[-0.03em] text-ink sm:text-[68px] lg:text-[84px]">
            AI brain that sees{" "}
            <span className="relative inline-block">
              <span className="text-gradient-brand animate-gradient-drift bg-clip-text">
                what others miss
              </span>
              <svg
                className="absolute -bottom-2 left-0 h-3 w-full text-[#E53AAE]/50"
                viewBox="0 0 300 12"
                fill="none"
              >
                <path
                  d="M2 8 Q 75 2, 150 6 T 298 5"
                  stroke="url(#hg)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="hg" x1="0" x2="1">
                    <stop offset="0" stopColor="#FF6A1A" />
                    <stop offset="0.5" stopColor="#E53AAE" />
                    <stop offset="1" stopColor="#1E9BFF" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
            .
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mx-auto mt-7 max-w-2xl text-center text-[17px] leading-relaxed text-ink-soft sm:text-lg">
            Enyvo turns customer behavior into pricing, revenue, and commerce
            intelligence — the operating layer modern brands rely on to decide
            faster, price sharper, and grow further.
          </p>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <PrimaryButton>Request demo</PrimaryButton>
            <GhostButton>See platform</GhostButton>
          </div>
        </Reveal>

        {/* Hero visual */}
        <Reveal delay={320}>
          <div className="relative mx-auto mt-20 max-w-5xl">
            <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-brand opacity-20 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] glass-strong shadow-elevated">
              {/* window chrome */}
              <div className="flex items-center justify-between border-b border-white/60 bg-white/40 px-5 py-3 backdrop-blur">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                </div>
                <div className="rounded-md bg-white/60 px-3 py-1 text-[11px] text-ink-soft">
                  app.enyvo.com / intelligence
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-ink-soft">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  live
                </div>
              </div>
              <PlatformDashboard />
            </div>

            {/* floating pills */}
            <FloatingPill
              className="-left-6 top-1/3 hidden md:flex"
              icon={<TrendingUp className="h-4 w-4 text-emerald-500" />}
              title="+18.4% revenue"
              subtitle="last 30 days"
            />
            <FloatingPill
              className="-right-4 top-24 hidden md:flex"
              icon={<Brain className="h-4 w-4 text-[#E53AAE]" />}
              title="12 signals detected"
              subtitle="high intent"
            />
            <FloatingPill
              className="-right-8 bottom-16 hidden md:flex"
              icon={<Target className="h-4 w-4 text-[#1E9BFF]" />}
              title="Pricing suggested"
              subtitle="+$4.20 · Merino Tee"
            />
          </div>
        </Reveal>

        {/* Logo strip */}
        <Reveal delay={480}>
          <div className="mx-auto mt-24 max-w-4xl text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">
              Trusted by teams behind premium commerce brands
            </p>
            <div className="mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
              <div className="flex w-max animate-marquee gap-14 pr-14">
                {[...LOGOS, ...LOGOS].map((name, i) => (
                  <span
                    key={i}
                    className="whitespace-nowrap font-display text-lg font-semibold tracking-tight text-ink-soft/70"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const LOGOS = [
  "Halcyon",
  "Northlane",
  "Meridian",
  "Atelier 03",
  "Modena",
  "Kinfolk",
  "Verdant",
  "Solene",
];

function FloatingPill({
  className = "",
  icon,
  title,
  subtitle,
}: {
  className?: string;
  icon: ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div
      className={`absolute z-10 flex items-center gap-3 rounded-2xl glass-strong px-4 py-3 shadow-soft animate-float ${className}`}
    >
      <div className="grid h-9 w-9 place-items-center rounded-xl bg-white shadow-soft">
        {icon}
      </div>
      <div className="min-w-0">
        <div className="text-sm font-semibold text-ink">{title}</div>
        <div className="text-[11px] text-ink-soft">{subtitle}</div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Platform preview (fictional product UI)                            */
/* ------------------------------------------------------------------ */

function PlatformDashboard() {
  return (
    <div className="relative bg-gradient-to-br from-white via-white to-[#F8F5FF] p-4 sm:p-6">
      <img
        src={heroVisual}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.06]"
        width={1600}
        height={1200}
      />
      <div className="relative grid grid-cols-12 gap-3 sm:gap-4">
        {/* Left sidebar */}
        <aside className="col-span-3 hidden flex-col gap-1 rounded-2xl bg-white/60 p-3 backdrop-blur md:flex">
          {[
            { icon: Activity, label: "Overview", active: true },
            { icon: Eye, label: "Behavior" },
            { icon: LineChart, label: "Revenue" },
            { icon: Target, label: "Pricing" },
            { icon: Users, label: "Segments" },
            { icon: Sparkles, label: "AI Insights" },
          ].map((it) => (
            <div
              key={it.label}
              className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs ${
                it.active
                  ? "bg-ink text-white"
                  : "text-ink-soft hover:bg-ink/5"
              }`}
            >
              <it.icon className="h-3.5 w-3.5" />
              {it.label}
            </div>
          ))}
        </aside>

        {/* Main */}
        <div className="col-span-12 flex flex-col gap-3 sm:gap-4 md:col-span-9">
          {/* KPI row */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            <Kpi label="Revenue today" value="$48,214" delta="+12.8%" tone="up" />
            <Kpi label="Opportunity score" value="87" delta="+5 pts" tone="up" />
            <Kpi label="Predicted uplift" value="$21.4k" delta="7d" tone="neutral" />
          </div>

          {/* Chart + insights */}
          <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-5">
            <div className="col-span-3 rounded-2xl bg-white/80 p-4 shadow-soft backdrop-blur">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <div className="text-xs text-ink-soft">Behavior signals</div>
                  <div className="text-sm font-semibold text-ink">
                    Intent by hour
                  </div>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-600">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  Live
                </div>
              </div>
              <MiniChart />
            </div>
            <div className="col-span-2 rounded-2xl bg-gradient-to-br from-[#FF6A1A]/8 via-[#E53AAE]/8 to-[#1E9BFF]/8 p-4 shadow-soft backdrop-blur">
              <div className="flex items-center gap-2 text-xs font-medium text-ink">
                <Sparkles className="h-3.5 w-3.5 text-[#E53AAE]" />
                AI recommendation
              </div>
              <p className="mt-2 text-[13px] leading-snug text-ink">
                Raise <b>Merino Crew Tee</b> by $4 for returning visitors from
                Denmark. Projected +$3,120/wk with no conversion drop.
              </p>
              <div className="mt-3 flex gap-1.5">
                <button className="rounded-lg bg-ink px-2.5 py-1.5 text-[11px] font-medium text-white">
                  Apply
                </button>
                <button className="rounded-lg bg-white/60 px-2.5 py-1.5 text-[11px] font-medium text-ink">
                  Simulate
                </button>
              </div>
            </div>
          </div>

          {/* Bottom row */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
            <SegmentCard
              name="High-intent returners"
              pct={34}
              value="$18.2k"
              color="from-[#FF6A1A] to-[#E53AAE]"
            />
            <SegmentCard
              name="Price-sensitive discoverers"
              pct={22}
              value="$9.4k"
              color="from-[#E53AAE] to-[#1E9BFF]"
            />
            <SegmentCard
              name="Loyal advocates"
              pct={18}
              value="$14.9k"
              color="from-[#1E9BFF] to-[#7BC7FF]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function Kpi({
  label,
  value,
  delta,
  tone,
}: {
  label: string;
  value: string;
  delta: string;
  tone: "up" | "neutral";
}) {
  return (
    <div className="rounded-2xl bg-white/80 p-3.5 shadow-soft backdrop-blur sm:p-4">
      <div className="text-[11px] text-ink-soft">{label}</div>
      <div className="mt-1 font-display text-xl font-bold text-ink sm:text-2xl">
        {value}
      </div>
      <div
        className={`mt-1 inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-medium ${
          tone === "up"
            ? "bg-emerald-50 text-emerald-600"
            : "bg-ink/5 text-ink-soft"
        }`}
      >
        {delta}
      </div>
    </div>
  );
}

function MiniChart() {
  const bars = [
    28, 34, 40, 32, 45, 52, 48, 60, 68, 72, 66, 78, 84, 76, 90, 82, 95, 88, 100,
    92, 84,
  ];
  return (
    <div className="relative h-32">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 210 100"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#E53AAE" stopOpacity="0.35" />
            <stop offset="1" stopColor="#E53AAE" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="stroke" x1="0" x2="1">
            <stop offset="0" stopColor="#FF6A1A" />
            <stop offset="0.5" stopColor="#E53AAE" />
            <stop offset="1" stopColor="#1E9BFF" />
          </linearGradient>
        </defs>
        <path
          d={
            "M0,100 " +
            bars
              .map((v, i) => `L${(i / (bars.length - 1)) * 210},${100 - v}`)
              .join(" ") +
            " L210,100 Z"
          }
          fill="url(#area)"
        />
        <path
          d={
            "M" +
            bars
              .map((v, i) => `${(i / (bars.length - 1)) * 210},${100 - v}`)
              .join(" L")
          }
          fill="none"
          stroke="url(#stroke)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function SegmentCard({
  name,
  pct,
  value,
  color,
}: {
  name: string;
  pct: number;
  value: string;
  color: string;
}) {
  return (
    <div className="rounded-2xl bg-white/80 p-3.5 shadow-soft backdrop-blur">
      <div className="flex items-start justify-between">
        <div className="text-[12px] font-medium leading-tight text-ink">
          {name}
        </div>
        <div className="text-[11px] text-ink-soft">{value}</div>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/5">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="mt-1.5 text-[10px] text-ink-soft">{pct}% of sessions</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Problem                                                            */
/* ------------------------------------------------------------------ */

function Problem() {
  const problems = [
    {
      icon: Eye,
      title: "You see clicks, not intent",
      body: "Traditional analytics count events. They don't tell you why a customer hesitated on checkout or which price broke the deal.",
    },
    {
      icon: LineChart,
      title: "Dashboards report, they don't decide",
      body: "By the time a chart shows a dip, the revenue is already gone. Teams need decisions in the moment, not reports after the fact.",
    },
    {
      icon: Layers,
      title: "Pricing is a guess, not a system",
      body: "Prices are set once and revisited quarterly. Every session ships with the same number, no matter who is looking.",
    },
    {
      icon: Radar,
      title: "Signals are scattered across tools",
      body: "Behavior lives in one app, revenue in another, pricing in a spreadsheet. Nothing connects the story end to end.",
    },
  ];
  return (
    <section id="problem" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionKicker>The gap</SectionKicker>
        <SectionTitle>
          Ecommerce runs on{" "}
          <span className="text-gradient-brand">yesterday's analytics</span>.
        </SectionTitle>
        <SectionLead>
          Every commerce team has more data than ever and less clarity than
          ever. Reports pile up. Revenue slips through the seams. The tools
          brands rely on were built to describe the past, not decide the next
          hour.
        </SectionLead>

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {problems.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <div className="group relative h-full overflow-hidden rounded-3xl hairline bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-elevated">
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-brand-soft opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-ink/[0.04] text-ink transition-colors group-hover:bg-gradient-brand group-hover:text-white">
                    <p.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-ink">
                    {p.title}
                  </h3>
                </div>
                <p className="relative mt-4 text-[15px] leading-relaxed text-ink-soft">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Solution                                                           */
/* ------------------------------------------------------------------ */

function Solution() {
  const cards = [
    {
      icon: Target,
      title: "Behavioral Pricing",
      body: "Prices that respond to intent, geography, and session context — never static, never blunt.",
      accent: "from-[#FF6A1A] to-[#E53AAE]",
    },
    {
      icon: LineChart,
      title: "Revenue Intelligence",
      body: "See revenue as a system of levers. Understand which lever moves the number before you pull it.",
      accent: "from-[#E53AAE] to-[#B14FE8]",
    },
    {
      icon: Compass,
      title: "Commerce Intelligence",
      body: "One connected view of behavior, pricing, and outcomes — across every channel and touchpoint.",
      accent: "from-[#B14FE8] to-[#1E9BFF]",
    },
    {
      icon: Activity,
      title: "Session Intelligence",
      body: "Every session becomes a signal. Enyvo reads hesitation, urgency, and consideration in real time.",
      accent: "from-[#1E9BFF] to-[#5EC4FF]",
    },
    {
      icon: Sparkles,
      title: "AI Recommendations",
      body: "Not another dashboard. A calm stream of specific, defensible actions you can approve in one click.",
      accent: "from-[#E53AAE] to-[#1E9BFF]",
    },
    {
      icon: Brain,
      title: "The Enyvo Model",
      body: "A commerce-native model trained on the way people actually shop, not on generic web analytics.",
      accent: "from-[#FF6A1A] to-[#1E9BFF]",
    },
  ];
  return (
    <section
      id="solution"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#FBF9FF] to-white py-32"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E53AAE]/40 to-transparent" />
      <div className="mx-auto max-w-6xl px-6">
        <SectionKicker>The intelligence layer</SectionKicker>
        <SectionTitle>
          One model that turns behavior into{" "}
          <span className="text-gradient-brand">revenue decisions</span>.
        </SectionTitle>
        <SectionLead>
          Enyvo sits between your storefront and your team. It reads every
          session, learns your catalog, and returns the small number of
          decisions that actually move revenue this week.
        </SectionLead>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 60}>
              <div className="group relative h-full overflow-hidden rounded-3xl bg-white p-7 hairline transition-all duration-500 hover:-translate-y-1 hover:shadow-elevated">
                <div
                  className={`absolute -right-20 -top-20 h-52 w-52 rounded-full bg-gradient-to-br ${c.accent} opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-40`}
                />
                <div
                  className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${c.accent} text-white shadow-soft`}
                >
                  <c.icon className="h-5 w-5" />
                </div>
                <h3 className="relative mt-5 font-display text-xl font-semibold text-ink">
                  {c.title}
                </h3>
                <p className="relative mt-2 text-[15px] leading-relaxed text-ink-soft">
                  {c.body}
                </p>
                <div className="relative mt-6 inline-flex items-center gap-1 text-xs font-medium text-ink-soft transition-colors group-hover:text-ink">
                  Learn more <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Platform preview (dedicated section)                               */
/* ------------------------------------------------------------------ */

function PlatformPreview() {
  return (
    <section id="platform" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionKicker>The platform</SectionKicker>
        <SectionTitle>
          A calm surface for a{" "}
          <span className="text-gradient-brand">complex system</span>.
        </SectionTitle>
        <SectionLead>
          One workspace for behavior, pricing, and revenue. No stitched-together
          dashboards. No exports. Just the next best decision, always in view.
        </SectionLead>

        <Reveal>
          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 overflow-hidden rounded-3xl glass-strong shadow-elevated">
              <div className="flex items-center gap-2 border-b border-white/60 bg-white/40 px-5 py-3">
                <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
                <span className="h-2 w-2 rounded-full bg-[#28c840]" />
                <span className="ml-3 text-[11px] text-ink-soft">
                  intelligence · today
                </span>
              </div>
              <div className="p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-ink-soft">Opportunity feed</div>
                    <div className="font-display text-lg font-semibold text-ink">
                      6 decisions worth reviewing
                    </div>
                  </div>
                  <div className="rounded-full bg-ink px-3 py-1.5 text-[11px] font-medium text-white">
                    Auto-approve
                  </div>
                </div>
                <div className="space-y-2.5">
                  {OPPORTUNITIES.map((o, i) => (
                    <OpportunityRow key={i} {...o} />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="rounded-3xl glass-strong p-6 shadow-soft">
                <div className="text-xs text-ink-soft">Predicted uplift</div>
                <div className="mt-1 font-display text-4xl font-bold text-ink">
                  +$<AnimatedCounter to={128} />
                  ,400
                </div>
                <div className="mt-1 text-xs text-ink-soft">next 30 days</div>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-ink/5">
                  <div className="h-full w-[72%] rounded-full bg-gradient-brand" />
                </div>
                <div className="mt-2 flex justify-between text-[10px] text-ink-soft">
                  <span>Model confidence</span>
                  <span>72%</span>
                </div>
              </div>

              <div className="rounded-3xl glass-strong p-6 shadow-soft">
                <div className="flex items-center gap-2 text-xs font-medium text-ink">
                  <Sparkles className="h-3.5 w-3.5 text-[#E53AAE]" />
                  Live insight
                </div>
                <p className="mt-3 text-[14px] leading-snug text-ink">
                  Danish visitors are converting 2.1× faster on wool categories
                  this week. Consider a paid push before Sunday.
                </p>
                <div className="mt-4 flex items-center gap-2 text-[11px] text-ink-soft">
                  <div className="flex -space-x-1.5">
                    {["#FF6A1A", "#E53AAE", "#1E9BFF"].map((c) => (
                      <span
                        key={c}
                        className="h-4 w-4 rounded-full border-2 border-white"
                        style={{ background: c }}
                      />
                    ))}
                  </div>
                  <span>Detected across 3 signals</span>
                </div>
              </div>

              <div className="rounded-3xl bg-ink p-6 text-white shadow-elevated">
                <div className="flex items-center gap-2 text-xs font-medium text-white/70">
                  <Cpu className="h-3.5 w-3.5" />
                  Enyvo Model
                </div>
                <div className="mt-3 font-display text-2xl font-semibold leading-tight">
                  Learning from{" "}
                  <span className="text-gradient-brand">
                    <AnimatedCounter to={1284310} />
                  </span>{" "}
                  sessions
                </div>
                <div className="mt-1 text-xs text-white/60">
                  updated every 45 seconds
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const OPPORTUNITIES = [
  {
    tag: "Pricing",
    tagColor: "bg-[#FF6A1A]/10 text-[#B14400]",
    title: "Increase price on Merino Crew Tee for returning DK visitors",
    impact: "+$3,120/wk",
    confidence: 87,
  },
  {
    tag: "Segment",
    tagColor: "bg-[#E53AAE]/10 text-[#8A1E6B]",
    title: "Retarget high-intent abandoners with 24h window",
    impact: "+$1,940/wk",
    confidence: 74,
  },
  {
    tag: "Bundle",
    tagColor: "bg-[#1E9BFF]/10 text-[#0A5CA8]",
    title: "Suggest Wool Scarf when Overcoat is in cart",
    impact: "+$2,410/wk",
    confidence: 81,
  },
  {
    tag: "Timing",
    tagColor: "bg-emerald-100 text-emerald-700",
    title: "Delay markdown on Boots — demand still rising",
    impact: "protects $6.2k",
    confidence: 92,
  },
];

function OpportunityRow({
  tag,
  tagColor,
  title,
  impact,
  confidence,
}: (typeof OPPORTUNITIES)[number]) {
  return (
    <div className="group flex items-center gap-4 rounded-2xl bg-white/70 p-3.5 transition-colors hover:bg-white">
      <div
        className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${tagColor}`}
      >
        {tag}
      </div>
      <div className="flex-1 min-w-0 text-[13px] font-medium text-ink truncate">
        {title}
      </div>
      <div className="hidden text-xs font-medium text-emerald-600 sm:block">
        {impact}
      </div>
      <div className="hidden items-center gap-1.5 text-[11px] text-ink-soft md:flex">
        <div className="h-1.5 w-16 overflow-hidden rounded-full bg-ink/5">
          <div
            className="h-full rounded-full bg-gradient-brand"
            style={{ width: `${confidence}%` }}
          />
        </div>
        {confidence}%
      </div>
      <button className="rounded-full bg-ink p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100">
        <ArrowRight className="h-3 w-3" />
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  How it works                                                       */
/* ------------------------------------------------------------------ */

function HowItWorks() {
  const steps = [
    {
      icon: Plug,
      title: "Connect your store",
      body: "One-click Shopify install. Enyvo begins reading behavior within minutes.",
    },
    {
      icon: Search,
      title: "Analyze behavior",
      body: "The Enyvo model interprets every session — intent, hesitation, urgency, consideration.",
    },
    {
      icon: Sparkles,
      title: "Discover opportunities",
      body: "A ranked feed of specific decisions — pricing, segments, bundles, timing.",
    },
    {
      icon: Rocket,
      title: "Increase revenue",
      body: "Approve, automate, or simulate. Every action is measured back to lift.",
    },
  ];
  return (
    <section id="how" className="relative bg-[#FBF9FF] py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionKicker>How it works</SectionKicker>
        <SectionTitle>
          Live in a day.{" "}
          <span className="text-gradient-brand">Compounding forever.</span>
        </SectionTitle>

        <div className="relative mt-20">
          <div className="absolute left-1/2 top-6 hidden h-px w-[calc(100%-8rem)] -translate-x-1/2 bg-gradient-to-r from-[#FF6A1A]/40 via-[#E53AAE]/40 to-[#1E9BFF]/40 lg:block" />
          <div className="grid gap-8 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <div className="relative flex flex-col items-center text-center">
                  <div className="relative grid h-12 w-12 place-items-center rounded-2xl bg-white shadow-soft hairline">
                    <s.icon className="h-5 w-5 text-ink" />
                    <span className="absolute -top-2 -right-2 grid h-5 w-5 place-items-center rounded-full bg-gradient-brand text-[10px] font-bold text-white">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 max-w-[220px] text-[14px] leading-relaxed text-ink-soft">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Capabilities                                                       */
/* ------------------------------------------------------------------ */

function Capabilities() {
  const caps = [
    { icon: Eye, title: "Behavior Intelligence", body: "Read intent from every session, not just clicks." },
    { icon: LineChart, title: "Revenue Intelligence", body: "Understand revenue as a system of causal levers." },
    { icon: Target, title: "Predictive Pricing", body: "Prices that adapt to context, catalog, and demand." },
    { icon: Users, title: "Customer Segmentation", body: "Living segments built from behavior, not forms." },
    { icon: Zap, title: "Conversion Intelligence", body: "Diagnose why conversion moves — down to the moment." },
    { icon: Sparkles, title: "AI Insights", body: "A quiet feed of specific, defensible recommendations." },
    { icon: Compass, title: "Commerce Intelligence", body: "One connected view across every channel." },
    { icon: Cpu, title: "Future Automation", body: "Approve today. Autopilot tomorrow. On your terms." },
  ];
  return (
    <section id="capabilities" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionKicker>Capabilities</SectionKicker>
        <SectionTitle>
          Everything a modern commerce team needs,{" "}
          <span className="text-gradient-brand">under one model</span>.
        </SectionTitle>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {caps.map((c, i) => (
            <div
              key={c.title}
              className="group relative flex flex-col gap-3 bg-white p-7 transition-colors hover:bg-[#FBF9FF]"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-ink/[0.04] text-ink transition-all duration-500 group-hover:bg-gradient-brand group-hover:text-white group-hover:rotate-6">
                <c.icon className="h-4.5 w-4.5" />
              </div>
              <h3 className="font-display text-[15px] font-semibold text-ink">
                {c.title}
              </h3>
              <p className="text-[13px] leading-relaxed text-ink-soft">
                {c.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Vision                                                             */
/* ------------------------------------------------------------------ */

function Vision() {
  const roadmap = [
    { year: "01", title: "Behavior Intelligence", body: "Read every session as a signal." },
    { year: "02", title: "Pricing Intelligence", body: "Turn signals into adaptive prices." },
    { year: "03", title: "Revenue Intelligence", body: "Connect decisions to outcomes, causally." },
    { year: "04", title: "Commerce Intelligence", body: "Unify behavior, catalog, and channel." },
    { year: "05", title: "Autonomous Commerce", body: "Approve the direction. Enyvo handles the operations." },
    { year: "06", title: "The Commerce OS", body: "The intelligence layer every brand runs on." },
  ];
  return (
    <section
      id="vision"
      className="relative overflow-hidden bg-ink py-32 text-white"
    >
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#FF6A1A]/30 blur-3xl" />
        <div className="absolute right-0 top-60 h-96 w-96 rounded-full bg-[#E53AAE]/25 blur-3xl" />
        <div className="absolute left-1/3 bottom-0 h-96 w-96 rounded-full bg-[#1E9BFF]/25 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto w-fit rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/70">
          The vision
        </div>
        <h2 className="mx-auto mt-6 max-w-3xl text-center font-display text-4xl font-bold leading-[1.05] tracking-[-0.02em] sm:text-6xl">
          The intelligence layer{" "}
          <span className="text-gradient-brand animate-gradient-drift bg-clip-text">
            every commerce team runs on
          </span>
          .
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-center text-white/70">
          Commerce is becoming a decision problem, not a data problem. Enyvo is
          building toward the operating layer that quietly runs behind every
          modern brand.
        </p>

        <div className="mt-20 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {roadmap.map((r, i) => (
            <Reveal key={r.year} delay={i * 60}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06]">
                <div className="flex items-center justify-between">
                  <div className="font-display text-xs tracking-[0.2em] text-white/50">
                    STAGE {r.year}
                  </div>
                  <div className="h-2 w-2 rounded-full bg-gradient-brand animate-pulse-glow" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold">
                  {r.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  {r.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Comparison                                                         */
/* ------------------------------------------------------------------ */

function Comparison() {
  const rows = [
    ["Reports what happened", "Decides what to do next"],
    ["Prices set once, revisited quarterly", "Prices that adapt to intent in real time"],
    ["Segments built from forms", "Living segments built from behavior"],
    ["Insights buried in dashboards", "A ranked feed of specific decisions"],
    ["Data scattered across tools", "One connected commerce brain"],
    ["Teams react to yesterday", "Teams operate on tomorrow"],
  ];
  return (
    <section id="why" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionKicker>Why Enyvo</SectionKicker>
        <SectionTitle>
          Analytics tell you what happened.{" "}
          <span className="text-gradient-brand">Enyvo tells you what to do.</span>
        </SectionTitle>

        <Reveal>
          <div className="mt-16 overflow-hidden rounded-3xl hairline bg-white shadow-soft">
            <div className="grid grid-cols-2 border-b border-hairline bg-gradient-to-b from-white to-[#FBF9FF]">
              <div className="p-6">
                <div className="text-xs uppercase tracking-[0.2em] text-ink-soft">
                  Traditional analytics
                </div>
                <div className="mt-1 font-display text-lg font-semibold text-ink/70">
                  Reactive
                </div>
              </div>
              <div className="border-l border-hairline bg-gradient-brand-soft p-6">
                <div className="text-xs uppercase tracking-[0.2em] text-ink-soft">
                  Enyvo
                </div>
                <div className="mt-1 font-display text-lg font-semibold text-gradient-brand">
                  Decisive
                </div>
              </div>
            </div>
            {rows.map(([a, b], i) => (
              <div
                key={i}
                className="grid grid-cols-2 border-b border-hairline last:border-b-0"
              >
                <div className="flex items-center gap-3 p-5 text-[14px] text-ink-soft">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-ink/5">
                    <X className="h-3 w-3 text-ink-soft/60" />
                  </span>
                  {a}
                </div>
                <div className="flex items-center gap-3 border-l border-hairline p-5 text-[14px] font-medium text-ink">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-gradient-brand text-white">
                    <Check className="h-3 w-3" />
                  </span>
                  {b}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Final CTA                                                          */
/* ------------------------------------------------------------------ */

function FinalCTA() {
  return (
    <section id="demo" className="relative overflow-hidden py-32">
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" />
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <div className="mx-auto w-fit rounded-full glass px-3 py-1 text-xs text-ink-soft">
            Now onboarding a small set of design-led brands
          </div>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-[-0.03em] text-ink sm:text-7xl">
            See what{" "}
            <span className="text-gradient-brand animate-gradient-drift bg-clip-text">
              others miss
            </span>
            .
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mx-auto mt-6 max-w-xl text-lg text-ink-soft">
            Book a 20-minute walkthrough. We'll show you the decisions Enyvo
            would surface for your store this week.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mx-auto mt-10 flex max-w-lg flex-col items-stretch gap-3 sm:flex-row"
          >
            <input
              type="email"
              placeholder="you@brand.com"
              className="flex-1 rounded-full hairline bg-white px-5 py-3.5 text-sm text-ink placeholder:text-ink-soft/70 focus:outline-none focus:ring-2 focus:ring-[#E53AAE]/40"
            />
            <button
              type="submit"
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-white transition-all hover:shadow-elevated"
            >
              <span className="absolute inset-0 bg-gradient-brand opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="relative">Request demo</span>
              <ArrowRight className="relative h-4 w-4" />
            </button>
          </form>
        </Reveal>
        <Reveal delay={320}>
          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-ink-soft">
            <span>Or</span>
            <a href="#" className="font-medium text-ink underline-offset-4 hover:underline">
              join the waitlist
            </a>
            <span>·</span>
            <span>Replies within one business day</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Footer                                                             */
/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer className="border-t border-hairline bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <Logo />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
              The intelligence layer for modern commerce. Built for brands that
              would rather decide than describe.
            </p>
            <a
              href="mailto:hello@enyvo.co"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-[#E53AAE]"
            >
              hello@enyvo.co <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <FooterCol
            title="Product"
            links={["Platform", "Capabilities", "Vision", "Security"]}
          />
          <FooterCol
            title="Company"
            links={["About", "Careers", "Journal", "Contact"]}
          />
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-6 text-xs text-ink-soft sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} Enyvo. All rights reserved.</div>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-ink">Twitter</a>
            <a href="#" className="hover:text-ink">LinkedIn</a>
            <a href="#" className="hover:text-ink">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <div className="text-xs font-medium uppercase tracking-[0.2em] text-ink-soft">
        {title}
      </div>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l}>
            <a
              href="#"
              className="text-sm text-ink transition-colors hover:text-[#E53AAE]"
            >
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Shared section chrome                                              */
/* ------------------------------------------------------------------ */

function SectionKicker({ children }: { children: ReactNode }) {
  return (
    <Reveal>
      <div className="flex items-center gap-2">
        <div className="h-px w-8 bg-gradient-brand" />
        <span className="text-xs font-medium uppercase tracking-[0.22em] text-ink-soft">
          {children}
        </span>
      </div>
    </Reveal>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <Reveal delay={60}>
      <h2 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-[-0.025em] text-ink sm:text-5xl lg:text-6xl">
        {children}
      </h2>
    </Reveal>
  );
}

function SectionLead({ children }: { children: ReactNode }) {
  return (
    <Reveal delay={120}>
      <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-ink-soft">
        {children}
      </p>
    </Reveal>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

function Landing() {
  return (
    <div className="relative min-h-screen bg-background">
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <PlatformPreview />
        <HowItWorks />
        <Capabilities />
        <Vision />
        <Comparison />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
