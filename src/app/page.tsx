"use client";

import { useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  AnimatePresence,
} from "framer-motion";

/* ─── Helpers ─── */
function Section({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.section
      ref={ref}
      id={id}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function FloatingBlob({
  color,
  size,
  top,
  left,
  delay = 0,
}: {
  color: string;
  size: number;
  top: string;
  left: string;
  delay?: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full opacity-30 blur-3xl pointer-events-none"
      style={{ background: color, width: size, height: size, top, left }}
      animate={{ y: [0, -30, 0], x: [0, 15, 0], scale: [1, 1.05, 1] }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    />
  );
}

/* ─── Data ─── */
const ageGroups = [
  {
    range: "0–3 Monate",
    title: "Kontrastbilder",
    desc: "Hochkontrastreiche Schwarz-Weiß-Bilder stimulieren sanft die Sehentwicklung deines Neugeborenen.",
    emoji: "🖤",
    color: "#2d3436",
  },
  {
    range: "3–6 Monate",
    title: "Erste Geräusche",
    desc: "Beruhigende Naturklänge und sanfte Melodien fördern das Hörverständnis.",
    emoji: "🎵",
    color: "#a8e6cf",
  },
  {
    range: "6–12 Monate",
    title: "Interaktive Szenen",
    desc: "Einfache Berührungen lösen Reaktionen aus – Ursache und Wirkung begreifen.",
    emoji: "👆",
    color: "#b4d4ff",
  },
  {
    range: "12–24 Monate",
    title: "Lernspiele",
    desc: "Formen, Farben, Zahlen und Buchstaben spielerisch entdecken.",
    emoji: "🧩",
    color: "#ffb7b2",
  },
];

const features = [
  { icon: "🐄", title: "Geräusche-Bücher", desc: "Tiere, Natur, Baustelle & Fahrzeuge" },
  { icon: "🔢", title: "Zahlen lernen", desc: "1–10 spielerisch ausmalen" },
  { icon: "🔤", title: "ABC lernen", desc: "Buchstaben entdecken & nachzeichnen" },
  { icon: "🃏", title: "Memory Spiel", desc: "Gedächtnis kindgerecht trainieren" },
  { icon: "🐠", title: "Fisch-Paare", desc: "Zusammengehörende Paare finden" },
  { icon: "🔷", title: "Formen-Spiel", desc: "Geometrische Grundformen erkennen" },
  { icon: "🥚", title: "Ei-Schlüpf-Animation", desc: "Welches Tier schlüpft heraus?" },
  { icon: "🚒", title: "Feuerwehr-Spiel", desc: "Rollenspiel mit Blaulicht" },
  { icon: "✈️", title: "Flugzeug-Spiel", desc: "Fliegen und die Welt entdecken" },
  { icon: "💪", title: "Offline-Übungen", desc: "Tummy Time & motorische Ideen" },
];

const faqs = [
  {
    q: "Ab welchem Alter ist HoopHoop geeignet?",
    a: "HoopHoop wurde speziell für Kinder von 0 bis 24 Monaten entwickelt. Die Inhalte passen sich dem Alter deines Kindes an.",
  },
  {
    q: "Funktioniert die App auch ohne Internet?",
    a: "Ja! Der Offline-Modus ermöglicht es, alle Inhalte ohne WLAN zu nutzen. Perfekt für unterwegs und strahlungsfrei im Flugmodus.",
  },
  {
    q: "Ist HoopHoop sicher für mein Baby?",
    a: "Absolut. Keine schnellen Bewegungen, keine grellen Farben, kein Überstimulieren. Alle Inhalte wurden mit Kinderentwicklungs-Experten entwickelt.",
  },
  {
    q: "Kann ich die App kostenlos testen?",
    a: "Ja, du bekommst 7 Tage kostenlosen Zugang zu allen Inhalten. Danach kannst du dich für ein Abo entscheiden.",
  },
  {
    q: "Auf welchen Geräten funktioniert HoopHoop?",
    a: "HoopHoop ist für iPhone, iPad und Android-Geräte verfügbar.",
  },
  {
    q: "Kann ich das Abo jederzeit kündigen?",
    a: "Ja, du kannst dein Abo jederzeit über den App Store oder Google Play kündigen. Keine versteckten Kosten.",
  },
];

/* ─── Main Page ─── */
export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [activeAge, setActiveAge] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="relative min-h-screen bg-creme">
      {/* ── Floating background blobs ── */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 opacity-50">
        <FloatingBlob color="#a8e6cf" size={500} top="-10%" left="-5%" delay={0} />
        <FloatingBlob color="#b4d4ff" size={400} top="30%" left="75%" delay={2} />
        <FloatingBlob color="#ffb7b2" size={350} top="60%" left="10%" delay={4} />
        <FloatingBlob color="#a8e6cf" size={300} top="80%" left="60%" delay={1} />
      </div>

      {/* ── Navbar ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-strong">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-9 h-9 rounded-xl bg-[#1a1a2e] flex items-center justify-center text-white font-bold text-lg shadow-md">
              H
            </div>
            <span className="font-bold text-xl text-text-primary">HoopHoop</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-6"
          >
            <a href="#features" className="hidden sm:inline text-sm text-text-secondary hover:text-text-primary transition-colors">
              Features
            </a>
            <a href="#pricing" className="hidden sm:inline text-sm text-text-secondary hover:text-text-primary transition-colors">
              Preise
            </a>
            <a href="#faq" className="hidden sm:inline text-sm text-text-secondary hover:text-text-primary transition-colors">
              FAQ
            </a>
            <a
              href="#download"
              className="px-5 py-2.5 rounded-full btn-primary text-sm"
            >
              Download
            </a>
          </motion.div>
        </div>
      </nav>

      {/* ══════════════════════════════════════════
          1. HERO
      ══════════════════════════════════════════ */}
      <header
        ref={heroRef}
        className="relative z-10 min-h-screen flex items-center justify-center overflow-hidden pt-20"
      >
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Text */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block mb-6 px-4 py-1.5 rounded-full glass text-sm text-text-secondary font-medium"
            >
              Für Babys & Kleinkinder von 0–24 Monaten
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight mb-6"
            >
              <span className="text-text-primary">Lernen</span>
              <br />
              <span className="gradient-text">statt Lärm.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg sm:text-xl text-text-secondary max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              Die kindgerechte Alternative zu YouTube. Gehirn stimulieren,
              nicht überreizen – mit sanften Inhalten, die mit deinem Kind mitwachsen.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a
                href="#download"
                className="px-8 py-4 rounded-2xl btn-primary text-lg"
              >
                7 Tage kostenlos testen
              </a>
              <a
                href="#features"
                className="px-8 py-4 rounded-2xl btn-secondary"
              >
                Mehr erfahren
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-8 flex items-center gap-4 justify-center lg:justify-start"
            >
              <div className="flex -space-x-2">
                {["#a8e6cf", "#ffb7b2", "#b4d4ff", "#ffd93d"].map((c, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-white"
                    style={{ background: c }}
                  />
                ))}
              </div>
              <p className="text-sm text-text-secondary">
                <span className="font-semibold text-text-primary">5.000+</span> Familien vertrauen HoopHoop
              </p>
            </motion.div>
          </div>

          {/* iPhone Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex justify-center"
          >
            <div className="animate-float">
              <div className="iphone-frame w-[280px] sm:w-[300px]">
                <div className="iphone-screen aspect-[9/19.5] relative">
                  <div className="iphone-notch" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 pt-10">
                    <div className="text-5xl mb-4">🧒</div>
                    <div className="w-16 h-16 rounded-2xl bg-[#1a1a2e] flex items-center justify-center text-white font-bold text-2xl mb-3 shadow-lg">
                      H
                    </div>
                    <p className="font-bold text-text-primary text-lg">HoopHoop</p>
                    <p className="text-xs text-text-secondary mt-1 text-center">
                      Lernen &amp; Entdecken
                    </p>
                    <div className="mt-6 grid grid-cols-3 gap-3 w-full">
                      {["🐄", "🔢", "🔤", "🃏", "🐠", "🔷"].map((e, i) => (
                        <div
                          key={i}
                          className="aspect-square rounded-xl bg-white/60 flex items-center justify-center text-xl shadow-sm"
                        >
                          {e}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 scroll-indicator">
          <svg width="24" height="24" fill="none" stroke="#636e72" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </header>

      {/* ══════════════════════════════════════════
          2. PROBLEM / SOLUTION
      ══════════════════════════════════════════ */}
      <Section className="relative z-10 py-24 sm:py-32 pattern-bg">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary mb-4">
              Warum <span className="gradient-text">HoopHoop</span>?
            </h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              YouTube und Co. überreizen kleine Gehirne mit schnellen Schnitten und grellem Licht.
              HoopHoop geht einen anderen Weg.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "🐢",
                title: "Keine schnellen Bewegungen",
                desc: "Sanfte Übergänge und ruhige Animationen – genau richtig für kleine Augen.",
              },
              {
                icon: "🧠",
                title: "Stimulieren, nicht überreizen",
                desc: "Wissenschaftlich fundierte Inhalte, die die Entwicklung fördern.",
              },
              {
                icon: "📴",
                title: "Offline-Modus",
                desc: "Kein WLAN nötig. Im Flugmodus nutzen – keine Strahlung.",
              },
              {
                icon: "📈",
                title: "Wächst mit dem Kind",
                desc: "Inhalte passen sich automatisch dem Alter deines Kindes an.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass-strong rounded-3xl p-8 text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-text-primary mb-2">{item.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ══════════════════════════════════════════
          3. AGE GROUP SLIDER
      ══════════════════════════════════════════ */}
      <Section className="relative z-10 py-24 sm:py-32">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary mb-4">
              Inhalte für <span className="gradient-text">jedes Alter</span>
            </h2>
            <p className="text-text-secondary text-lg">
              Wähle die Altersgruppe und entdecke passende Inhalte.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex justify-center gap-3 mb-10 flex-wrap">
            {ageGroups.map((g, i) => (
              <button
                key={i}
                onClick={() => setActiveAge(i)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  activeAge === i
                    ? "bg-[#1a1a2e] text-white shadow-md"
                    : "glass text-text-secondary hover:text-text-primary"
                }`}
              >
                {g.range}
              </button>
            ))}
          </div>

          {/* Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeAge}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="glass-strong rounded-3xl p-10 sm:p-14 text-center"
            >
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-6 shadow-md"
                style={{ background: ageGroups[activeAge].color + "30" }}
              >
                {ageGroups[activeAge].emoji}
              </div>
              <h3 className="text-2xl font-bold text-text-primary mb-2">
                {ageGroups[activeAge].title}
              </h3>
              <p className="text-sm font-medium mb-3" style={{ color: ageGroups[activeAge].color }}>
                {ageGroups[activeAge].range}
              </p>
              <p className="text-text-secondary max-w-md mx-auto leading-relaxed">
                {ageGroups[activeAge].desc}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </Section>

      {/* ══════════════════════════════════════════
          4. FEATURES
      ══════════════════════════════════════════ */}
      <Section id="features" className="relative z-10 py-24 sm:py-32 pattern-bg">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary mb-4">
              Alles in <span className="gradient-text">einer App</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Von Geräusche-Büchern bis Lernspielen – HoopHoop bietet alles, was dein Kind braucht.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -6, scale: 1.04 }}
                className="glass-strong rounded-2xl p-5 text-center cursor-default hover:shadow-lg transition-all"
              >
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-bold text-sm text-text-primary mb-1">{f.title}</h3>
                <p className="text-xs text-text-secondary leading-snug">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ══════════════════════════════════════════
          5. BESSER ALS BÜCHER
      ══════════════════════════════════════════ */}
      <Section className="relative z-10 py-24 sm:py-32">
        <div className="max-w-5xl mx-auto px-6">
          <div className="glass-strong rounded-3xl p-10 sm:p-16 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-mint/20 to-transparent rounded-bl-full" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-rosa/20 to-transparent rounded-tr-full" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary mb-6">
                  Besser als <span className="gradient-text">Bücher</span>
                </h2>
                <div className="space-y-5">
                  {[
                    {
                      icon: "💰",
                      title: "Günstiger",
                      desc: "10€+ pro Buch – oder ein Abo für alles.",
                    },
                    {
                      icon: "🎯",
                      title: "Personalisiert",
                      desc: "Inhalte zugeschnitten auf das Alter deines Kindes.",
                    },
                    {
                      icon: "🌱",
                      title: "Wächst mit",
                      desc: "Neue Inhalte werden regelmäßig hinzugefügt.",
                    },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15 }}
                      className="flex items-start gap-4"
                    >
                      <div className="w-12 h-12 rounded-xl bg-creme flex items-center justify-center text-2xl shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <h3 className="font-bold text-text-primary">{item.title}</h3>
                        <p className="text-sm text-text-secondary">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Comparison visual */}
              <div className="flex flex-col gap-4">
                <div className="glass rounded-2xl p-6 border-2 border-rosa/30">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">📚</span>
                    <span className="font-bold text-text-primary">Bücher</span>
                  </div>
                  <ul className="space-y-2 text-sm text-text-secondary">
                    <li className="flex items-center gap-2">
                      <span className="text-rosa">✕</span> 10–15€ pro Buch
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-rosa">✕</span> Statische Inhalte
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-rosa">✕</span> Schnell langweilig
                    </li>
                  </ul>
                </div>
                <div className="glass rounded-2xl p-6 border border-[#1a1a2e]/15 relative">
                  <div className="absolute -top-3 right-4 badge-premium">
                    Empfohlen
                  </div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">📱</span>
                    <span className="font-bold text-text-primary">HoopHoop</span>
                  </div>
                  <ul className="space-y-2 text-sm text-text-secondary">
                    <li className="flex items-center gap-2">
                      <span className="text-mint font-bold">✓</span> Ein Abo für alles
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-mint font-bold">✓</span> Interaktiv &amp; personalisiert
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-mint font-bold">✓</span> Wächst mit dem Kind
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ══════════════════════════════════════════
          6. OFFLINE MODE HIGHLIGHT
      ══════════════════════════════════════════ */}
      <Section className="relative z-10 py-24 sm:py-32 pattern-bg">
        <div className="max-w-5xl mx-auto px-6">
          <div className="glass-strong rounded-3xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Visual */}
              <div className="bg-gradient-to-br from-hellblau/30 to-mint/20 p-12 flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="animate-float-slow">
                    <div className="text-8xl mb-4">✈️</div>
                  </div>
                  <div className="flex items-center justify-center gap-3 mt-4">
                    <div className="w-12 h-12 rounded-full bg-white/80 flex items-center justify-center text-xl shadow-sm">
                      📴
                    </div>
                    <div className="w-3 h-3 rounded-full bg-mint animate-pulse" />
                    <div className="w-12 h-12 rounded-full bg-white/80 flex items-center justify-center text-xl shadow-sm">
                      👶
                    </div>
                    <div className="w-3 h-3 rounded-full bg-mint animate-pulse" />
                    <div className="w-12 h-12 rounded-full bg-white/80 flex items-center justify-center text-xl shadow-sm">
                      😊
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-10 sm:p-14 flex flex-col justify-center">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary mb-6">
                  Offline-Modus:<br />
                  <span className="gradient-text">Null Strahlung.</span>
                </h2>
                <div className="space-y-5">
                  {[
                    {
                      icon: "📴",
                      title: "Flugmodus aktiv",
                      desc: "Keine WLAN-Strahlung nötig. Alle Inhalte sind offline verfügbar.",
                    },
                    {
                      icon: "🚗",
                      title: "Perfekt für unterwegs",
                      desc: "Im Auto, Zug oder Flugzeug – HoopHoop funktioniert überall.",
                    },
                    {
                      icon: "👨‍👩‍👧",
                      title: "Gemeinsam mit Eltern",
                      desc: "Entdeckt die Inhalte zusammen – ganz ohne Ablenkung.",
                    },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15 }}
                      className="flex items-start gap-4"
                    >
                      <div className="text-2xl">{item.icon}</div>
                      <div>
                        <h3 className="font-bold text-text-primary">{item.title}</h3>
                        <p className="text-sm text-text-secondary">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ══════════════════════════════════════════
          7. PRICING
      ══════════════════════════════════════════ */}
      <Section id="pricing" className="relative z-10 py-24 sm:py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary mb-4">
            Einfach &amp; <span className="gradient-text">transparent</span>
          </h2>
          <p className="text-text-secondary text-lg mb-12 max-w-xl mx-auto">
            Starte kostenlos und entscheide dann, ob HoopHoop zu euch passt.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Free Trial */}
            <motion.div
              whileHover={{ y: -4 }}
              className="glass-strong rounded-3xl p-8 text-center"
            >
              <div className="text-3xl mb-4">🎁</div>
              <h3 className="font-bold text-xl text-text-primary mb-2">Kostenlos testen</h3>
              <div className="text-4xl font-extrabold text-text-primary mb-1">0€</div>
              <p className="text-sm text-text-secondary mb-6">7 Tage lang</p>
              <ul className="text-sm text-text-secondary space-y-2 mb-8 text-left">
                <li className="flex items-center gap-2">
                  <span className="text-mint font-bold">✓</span> Alle Inhalte freigeschaltet
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-mint font-bold">✓</span> Offline-Modus
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-mint font-bold">✓</span> Keine Kreditkarte nötig
                </li>
              </ul>
              <a
                href="#download"
                className="block w-full py-3 rounded-xl btn-secondary text-center"
              >
                Kostenlos starten
              </a>
            </motion.div>

            {/* Abo */}
            <motion.div
              whileHover={{ y: -4 }}
              className="relative rounded-3xl p-8 text-center bg-white/80 border border-[#1a1a2e]/10 shadow-lg"
            >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 badge-premium">
                Beliebteste Wahl
              </div>
              <div className="text-3xl mb-4">⭐</div>
              <h3 className="font-bold text-xl text-text-primary mb-2">HoopHoop Premium</h3>
              <div className="text-4xl font-extrabold text-text-primary mb-1">
                X,XX€
                <span className="text-base font-normal text-text-secondary"> /Monat</span>
              </div>
              <p className="text-sm text-text-secondary mb-6">Jederzeit kündbar</p>
              <ul className="text-sm text-text-secondary space-y-2 mb-8 text-left">
                <li className="flex items-center gap-2">
                  <span className="text-mint font-bold">✓</span> Unbegrenzte Nutzung
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-mint font-bold">✓</span> Neue Inhalte monatlich
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-mint font-bold">✓</span> Offline-Modus
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-mint font-bold">✓</span> Personalisierte Inhalte
                </li>
              </ul>
              <a
                href="#download"
                className="block w-full py-3 rounded-xl btn-primary text-center"
              >
                Jetzt starten
              </a>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* ══════════════════════════════════════════
          8. DOWNLOAD
      ══════════════════════════════════════════ */}
      <Section id="download" className="relative z-10 py-24 sm:py-32 pattern-bg">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="glass-strong rounded-3xl p-12 sm:p-16"
          >
            <div className="text-5xl mb-6">📲</div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary mb-4">
              Jetzt <span className="gradient-text">downloaden</span>
            </h2>
            <p className="text-text-secondary text-lg mb-10 max-w-md mx-auto">
              Verfügbar für iOS und Android. Starte noch heute mit 7 kostenlosen Tagen.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {/* App Store */}
              <motion.a
                href="#"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-3 px-7 py-4 rounded-2xl bg-text-primary text-white hover:bg-gray-800 transition-colors"
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                  <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.09997 22C7.78997 22.05 6.79997 20.68 5.95997 19.47C4.24997 17 2.93997 12.45 4.69997 9.39C5.56997 7.87 7.12997 6.91 8.81997 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z" />
                </svg>
                <div className="text-left">
                  <div className="text-[10px] uppercase tracking-wide opacity-80">Laden im</div>
                  <div className="text-lg font-semibold -mt-0.5">App Store</div>
                </div>
              </motion.a>

              {/* Google Play */}
              <motion.a
                href="#"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-3 px-7 py-4 rounded-2xl bg-text-primary text-white hover:bg-gray-800 transition-colors"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                  <path d="M3 20.5V3.5C3 2.91 3.34 2.39 3.84 2.15L13.69 12L3.84 21.85C3.34 21.6 3 21.09 3 20.5ZM16.81 15.12L6.05 21.34L14.54 12.85L16.81 15.12ZM20.16 10.81C20.5 11.08 20.75 11.5 20.75 12C20.75 12.5 20.53 12.9 20.18 13.18L17.89 14.5L15.39 12L17.89 9.5L20.16 10.81ZM6.05 2.66L16.81 8.88L14.54 11.15L6.05 2.66Z" />
                </svg>
                <div className="text-left">
                  <div className="text-[10px] uppercase tracking-wide opacity-80">Jetzt bei</div>
                  <div className="text-lg font-semibold -mt-0.5">Google Play</div>
                </div>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* ══════════════════════════════════════════
          9. FAQ
      ══════════════════════════════════════════ */}
      <Section id="faq" className="relative z-10 py-24 sm:py-32">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary mb-4">
              Häufige <span className="gradient-text">Fragen</span>
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass-strong rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-semibold text-text-primary pr-4">{faq.q}</span>
                  <motion.span
                    animate={{ rotate: openFaq === i ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-xl text-text-secondary shrink-0"
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm text-text-secondary leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ══════════════════════════════════════════
          10. FOOTER
      ══════════════════════════════════════════ */}
      <footer className="relative z-10 py-16 border-t border-black/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-[#1a1a2e] flex items-center justify-center text-white font-bold shadow-sm">
                  H
                </div>
                <span className="font-bold text-lg text-text-primary">HoopHoop</span>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">
                Die sanfte Lern-App für Babys &amp; Kleinkinder. Lernen statt Lärm.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-bold text-text-primary mb-3 text-sm">App</h4>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li><a href="#features" className="hover:text-text-primary transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-text-primary transition-colors">Preise</a></li>
                <li><a href="#download" className="hover:text-text-primary transition-colors">Download</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-text-primary mb-3 text-sm">Support</h4>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li><a href="#faq" className="hover:text-text-primary transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-text-primary transition-colors">Kontakt</a></li>
                <li><a href="#" className="hover:text-text-primary transition-colors">Hilfe-Center</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-text-primary mb-3 text-sm">Rechtliches</h4>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li><a href="#" className="hover:text-text-primary transition-colors">Datenschutz</a></li>
                <li><a href="#" className="hover:text-text-primary transition-colors">AGB</a></li>
                <li><a href="#" className="hover:text-text-primary transition-colors">Impressum</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-black/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-text-secondary">
              &copy; {new Date().getFullYear()} HoopHoop. Alle Rechte vorbehalten.
            </p>
            <div className="flex gap-4">
              {["Instagram", "TikTok", "Twitter"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
