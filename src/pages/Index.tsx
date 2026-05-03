import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Terminal,
  Shield,
  Code2,
  Network,
  Palette,
  ExternalLink,
  Github,
  Instagram,
  ArrowUpRight,
  Send,
  Bug,
  Radar,
  KeyRound,
  Sparkles,
  Search,
  Activity,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";

const INSTAGRAM = "https://www.instagram.com/m.azan09";

/* ---------- Procedural background (Canvas, GPU-friendly) ---------- */
const ProceduralBackground = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
    };
    resize();
    window.addEventListener("resize", resize);

    const N = 70;
    const pts = Array.from({ length: N }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.25 * dpr,
      vy: (Math.random() - 0.5) * 0.25 * dpr,
    }));

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of pts) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      }
      // links
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const a = pts[i], b = pts[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          const max = 140 * dpr;
          if (d2 < max * max) {
            const alpha = 1 - Math.sqrt(d2) / max;
            ctx.strokeStyle = `hsla(152, 100%, 60%, ${alpha * 0.18})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      // points
      for (const p of pts) {
        ctx.fillStyle = "hsla(188, 100%, 70%, 0.6)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.4 * dpr, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full opacity-60"
    />
  );
};

/* ---------- Typing effect ---------- */
const Typed = ({ text, speed = 28 }: { text: string; speed?: number }) => {
  const [out, setOut] = useState("");
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i++;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return (
    <span className="font-mono">
      {out}
      <span className="ml-0.5 inline-block h-[1em] w-[2px] -mb-0.5 bg-primary animate-blink" />
    </span>
  );
};

/* ---------- Nav ---------- */
const Nav = () => (
  <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
    <nav className="glass noise flex items-center gap-1 rounded-full px-2 py-2 text-sm">
      <a href="#top" className="flex items-center gap-2 px-3 py-1.5 font-mono text-xs tracking-widest text-foreground/90">
        <span className="size-2 rounded-full bg-primary shadow-[0_0_10px_hsl(var(--primary))]" />
        M.AZAN
      </a>
      <div className="hidden md:flex items-center">
        {[
          ["Arsenal", "#arsenal"],
          ["Operations", "#operations"],
          ["Edge", "#edge"],
          ["Comm", "#contact"],
        ].map(([l, h]) => (
          <a
            key={h}
            href={h}
            className="px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground"
          >
            {l}
          </a>
        ))}
      </div>
      <a
        href={INSTAGRAM}
        target="_blank"
        rel="noreferrer"
        className="ml-1 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground shadow-neon transition-transform hover:scale-[1.03]"
      >
        <Instagram className="size-3.5" />
        Connect
      </a>
    </nav>
  </header>
);

/* ---------- Hero ---------- */
const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 120]);
  return (
    <section id="top" className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-32">
      <div className="absolute inset-0 grid-bg" />
      <motion.div style={{ y }} className="relative z-10 mx-auto w-full max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="glass noise relative rounded-3xl p-8 md:p-14"
        >
          <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-60" />
          <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 animate-pulse rounded-full bg-primary" />
              SECURE_LINK · 256-bit
            </span>
            <span className="opacity-40">/</span>
            <span>SESSION_ID 0x{Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0").toUpperCase()}</span>
          </div>

          <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight md:text-7xl">
            <span className="block text-foreground">m.azan</span>
            <span className="mt-3 block text-gradient-neon">
              <Typed text="Security Auditing · Python Engineering · Networking" />
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Independent engineer building tactical tooling at the intersection of OSINT,
            automation, networking, and junior digital forensics. Quiet operations.
            Documented output. No theatrics.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#operations"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-neon transition-transform hover:scale-[1.03]"
            >
              Review Operations
              <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
            </a>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noreferrer"
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              <Instagram className="size-4" />
              @m.azan09
            </a>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-3 border-t border-white/5 pt-6 font-mono text-[11px] uppercase tracking-widest text-muted-foreground md:grid-cols-4">
            {[
              ["Domain", "OSINT · RedTeam"],
              ["Stack", "Python · JS · Go"],
              ["Focus", "Networking · Forensics"],
              ["Status", "AVAILABLE"],
            ].map(([k, v]) => (
              <div key={k}>
                <div className="text-[10px] opacity-60">{k}</div>
                <div className="mt-1 text-foreground/90">{v}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

/* ---------- Section heading ---------- */
const SectionLabel = ({ chapter, title, kicker }: { chapter: string; title: string; kicker?: string }) => (
  <div className="mb-12 flex items-end justify-between gap-6">
    <div>
      <div className="font-mono text-xs tracking-[0.3em] text-primary">{chapter}</div>
      <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">{title}</h2>
    </div>
    {kicker && (
      <div className="hidden max-w-xs text-right text-sm text-muted-foreground md:block">{kicker}</div>
    )}
  </div>
);

/* ---------- Arsenal ---------- */
const SKILLS = [
  {
    icon: Radar,
    title: "OSINT",
    code: "01",
    detail: "Tactical Reconnaissance · Dorking · Footprint Analysis · Social Mapping",
    chips: ["Dorking", "Maltego-style", "Footprint", "Recon"],
  },
  {
    icon: Shield,
    title: "Security Tooling",
    code: "02",
    detail: "Metasploit · John the Ripper · Nmap · Audit scripting",
    chips: ["Metasploit", "John the Ripper", "Nmap", "Pasgen"],
  },
  {
    icon: Code2,
    title: "Languages",
    code: "03",
    detail: "Python automation · JavaScript interfaces · Go services · Scripting",
    chips: ["Python", "JavaScript", "Go", "Bash"],
  },
  {
    icon: Network,
    title: "Networking",
    code: "04",
    detail: "TCP/IP · Packet analysis · Topology mapping · Protocol auditing",
    chips: ["TCP/IP", "Wireshark", "DNS", "Routing"],
  },
  {
    icon: Activity,
    title: "Splunk & SIEM",
    code: "05",
    detail: "Log ingestion · Detection queries · Alert tuning · Dashboards",
    chips: ["Splunk", "SPL", "Detection", "Logs"],
  },
  {
    icon: Search,
    title: "Digital Forensics",
    code: "06",
    detail: "Junior-level evidence handling · Artifact triage · Timeline analysis",
    chips: ["Triage", "Artifacts", "Timeline", "Junior"],
  },
];

const Arsenal = () => {
  const [hover, setHover] = useState<number | null>(null);
  return (
    <section id="arsenal" className="relative px-4 py-32">
      <div className="mx-auto max-w-6xl">
        <SectionLabel
          chapter="// 01 — ARSENAL"
          title="The Skill Matrix"
          kicker="Hover a node to isolate. Each capability is demonstrated through shipped output, not certification."
        />
        <div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          onMouseLeave={() => setHover(null)}
        >
          {SKILLS.map((s, i) => {
            const Icon = s.icon;
            const dim = hover !== null && hover !== i;
            return (
              <motion.div
                key={s.title}
                onMouseEnter={() => setHover(i)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                animate={{ opacity: dim ? 0.35 : 1, scale: dim ? 0.98 : 1 }}
                className="glass noise group relative cursor-default rounded-2xl p-6"
              >
                <div className="flex items-start justify-between">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                    <Icon className="size-5" />
                  </div>
                  <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                    NODE_{s.code}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.detail}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {s.chips.map((c) => (
                    <span
                      key={c}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-foreground/80"
                    >
                      {c}
                    </span>
                  ))}
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 ring-1 ring-primary/40 transition-opacity duration-300 group-hover:opacity-100" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ---------- Operations / Projects ---------- */
const PROJECTS = [
  {
    code: "OP_01",
    title: "Euphrix",
    tag: "Web Platform · Live Deployment",
    body:
      "Production web platform engineered end-to-end. Modern interface, deployed and live with a focus on clean UX and resilient infrastructure.",
    stack: ["React", "TypeScript", "Vercel"],
    accent: "from-emerald-400/30 to-cyan-400/10",
    icon: Sparkles,
    href: "https://euphrix.vercel.app/",
  },
  {
    code: "OP_02",
    title: "Pasgen",
    tag: "Targeted Wordlist Generator",
    body:
      "Algorithmic password wordlist generator for red-team contexts. Pattern composition from subject-derived primitives.",
    stack: ["Python", "CLI", "Algorithms"],
    accent: "from-cyan-400/30 to-blue-400/10",
    icon: KeyRound,
    href: INSTAGRAM,
  },
  {
    code: "OP_03",
    title: "Al-Abdaan Interior",
    tag: "Full-Stack Brand Identity",
    body:
      "End-to-end visual identity and high-fidelity web presence for an interior studio. Framer prototyping, Vercel deployment.",
    stack: ["Framer", "Vercel", "Brand"],
    accent: "from-blue-400/30 to-purple-400/10",
    icon: Palette,
    href: "https://al-abdaaninterior.vercel.app/",
  },
];

const Operations = () => (
  <section id="operations" className="relative px-4 py-32">
    <div className="mx-auto max-w-6xl">
      <SectionLabel
        chapter="// 02 — OPERATIONS LOG"
        title="Field Case Studies"
        kicker="Three shipped operations across security tooling, automation, and identity engineering."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        {PROJECTS.map((p, i) => {
          const Icon = p.icon;
          return (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="glass noise group relative flex flex-col overflow-hidden rounded-3xl"
            >
              <div className={`relative h-48 overflow-hidden bg-gradient-to-br ${p.accent}`}>
                <div className="absolute inset-0 grid-bg opacity-50" />
                <div className="absolute inset-0 scanline opacity-30" />
                <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 animate-scan bg-gradient-to-r from-transparent via-primary to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Icon className="size-20 text-foreground/80 transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="absolute left-4 top-4 font-mono text-[10px] tracking-widest text-foreground/70">
                  {p.code}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="font-mono text-[11px] uppercase tracking-widest text-primary">{p.tag}</div>
                <h3 className="mt-2 text-2xl font-bold tracking-tight">{p.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-foreground/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex items-center gap-3 border-t border-white/5 pt-4 text-xs">
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-foreground/80 transition-colors hover:text-primary"
                  >
                    <ExternalLink className="size-3.5" /> Visit
                  </a>
                  <span className="opacity-30">·</span>
                  <a
                    href={INSTAGRAM}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-foreground/80 transition-colors hover:text-primary"
                  >
                    <Github className="size-3.5" /> Source
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  </section>
);

/* ---------- Edge / Hardware ---------- */
const Edge = () => (
  <section id="edge" className="relative px-4 py-32">
    <div className="mx-auto max-w-6xl">
      <SectionLabel chapter="// 03 — THE EDGE" title="Down to the Metal" />
      <div className="grid gap-6 lg:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass noise rounded-3xl p-8 lg:col-span-3"
        >
          <Lock className="size-7 text-primary" />
          <h3 className="mt-5 text-2xl font-semibold tracking-tight">
            Cybersecurity fundamentals, applied.
          </h3>
          <p className="mt-4 max-w-xl text-muted-foreground">
            From the CIA triad to threat modelling, I work from first principles —
            authentication, cryptography, network defense, and incident response —
            grounded in hands-on tooling, not just textbook theory.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 font-mono text-xs">
            {[
              ["CIA Triad", "Confidentiality · Integrity · Availability"],
              ["Crypto", "Hashing · Symmetric / Asymmetric keys"],
              ["Network Defense", "Firewalls · IDS/IPS · Segmentation"],
              ["Forensics", "Junior-level triage & evidence handling"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="text-primary">{k}</div>
                <div className="mt-1 text-muted-foreground">{v}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass noise relative overflow-hidden rounded-3xl p-8 lg:col-span-2"
        >
          <div className="absolute inset-0 grid-bg opacity-40" />
          <div className="relative">
            <div className="font-mono text-[10px] tracking-widest text-muted-foreground">
              SYSTEM_LOG · live
            </div>
            <pre className="mt-4 overflow-x-auto font-mono text-[11px] leading-relaxed text-foreground/85">
{`> nmap -sS target.lan………OK
> splunk: index=auth fail>3…HIT
> john --wordlist=pasgen.txt…run
> msfconsole · session opened
> evidence chain hashed
> standby for objective_`}<span className="ml-0.5 inline-block h-[1em] w-[2px] -mb-0.5 bg-primary align-middle animate-blink" />
            </pre>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

/* ---------- Contact ---------- */
const Contact = () => {
  const [loading, setLoading] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Transmission queued",
        description: "Channel encrypted. I'll respond via the comm channel provided.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1400);
  };
  return (
    <section id="contact" className="relative px-4 py-32">
      <div className="mx-auto max-w-3xl">
        <SectionLabel chapter="// 04 — ENCRYPTED COMM" title="Open a Channel" />
        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass noise relative space-y-5 rounded-3xl p-8 md:p-10"
        >
          <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-60" />
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="font-mono text-[10px] tracking-widest text-muted-foreground">
                CALLSIGN
              </label>
              <Input
                required
                placeholder="Your name"
                className="mt-2 border-white/10 bg-white/5 backdrop-blur"
              />
            </div>
            <div>
              <label className="font-mono text-[10px] tracking-widest text-muted-foreground">
                COMM CHANNEL
              </label>
              <Input
                required
                type="email"
                placeholder="you@domain.com"
                className="mt-2 border-white/10 bg-white/5 backdrop-blur"
              />
            </div>
          </div>
          <div>
            <label className="font-mono text-[10px] tracking-widest text-muted-foreground">
              OBJECTIVE
            </label>
            <Textarea
              required
              rows={5}
              placeholder="Brief the engagement…"
              className="mt-2 border-white/10 bg-white/5 backdrop-blur"
            />
          </div>
          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[11px] text-muted-foreground">
              Or reach me directly →{" "}
              <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="text-primary hover:underline">
                @m.azan09
              </a>
            </p>
            <Button
              type="submit"
              disabled={loading}
              className="group bg-primary text-primary-foreground shadow-neon hover:bg-primary/90"
            >
              {loading ? (
                <>
                  <span className="size-2 animate-pulse rounded-full bg-current" />
                  Encrypting…
                </>
              ) : (
                <>
                  <Send className="size-4 transition-transform group-hover:translate-x-0.5" />
                  Transmit
                </>
              )}
            </Button>
          </div>
        </motion.form>
      </div>
    </section>
  );
};

/* ---------- Footer ---------- */
const Footer = () => (
  <footer className="border-t border-white/5 px-4 py-10">
    <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 md:flex-row md:items-center">
      <div className="flex items-center gap-3">
        <Terminal className="size-4 text-primary" />
        <span className="font-mono text-xs tracking-widest text-muted-foreground">
          M.AZAN · 2026 · QUIET.OPS
        </span>
      </div>
      <a
        href={INSTAGRAM}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
      >
        <Instagram className="size-4" /> @m.azan09
      </a>
    </div>
  </footer>
);

const Index = () => (
  <main className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
    <ProceduralBackground />
    <Nav />
    <Hero />
    <Arsenal />
    <Operations />
    <Edge />
    <Contact />
    <Footer />
  </main>
);

export default Index;
