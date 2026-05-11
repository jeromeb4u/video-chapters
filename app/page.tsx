"use client";

import { useState } from "react";
import {
  Clock,
  Search,
  FileText,
  KeyRound,
  Edit3,
  Download,
  Check,
  Loader2,
  Copy,
  ChevronRight,
  Play,
  Zap,
  BarChart2,
  Users,
  Star,
} from "lucide-react";

// ─── NavBar ──────────────────────────────────────────────────────────────────

function NavBar() {
  return (
    <nav className="sticky top-0 z-50 bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Play className="w-4 h-4 text-white fill-white" />
          </div>
          <span className="font-bold text-lg text-text">VideoChapters</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted">
          <a href="#features" className="hover:text-text transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-text transition-colors">How It Works</a>
          <a href="#pricing" className="hover:text-text transition-colors">Pricing</a>
        </div>
        <a
          href="#preview"
          className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:brightness-110 transition-all"
        >
          Try Free
        </a>
      </div>
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-6">
          <Zap className="w-4 h-4" />
          AI-Powered Chapter Detection
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-text leading-tight mb-6">
          Chapters that keep<br />
          <span className="text-primary">viewers watching.</span>
        </h1>
        <p className="text-lg text-muted max-w-2xl mx-auto mb-10">
          Paste your transcript or YouTube URL. Our AI identifies topic shifts, generates timestamped chapters with descriptions, and formats everything ready for YouTube — in seconds.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#preview"
            className="bg-primary text-white px-8 py-3.5 rounded-xl font-semibold text-base hover:brightness-110 transition-all flex items-center justify-center gap-2"
          >
            Generate Chapters Free
            <ChevronRight className="w-5 h-5" />
          </a>
          <a
            href="#how-it-works"
            className="border border-border text-text px-8 py-3.5 rounded-xl font-semibold text-base hover:bg-surface transition-all"
          >
            See How It Works
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── Chapter Preview ──────────────────────────────────────────────────────────

const MOCK_CHAPTERS = [
  { time: "0:00", title: "Introduction & Setup", desc: "Welcome to the video — what you'll learn and tools needed" },
  { time: "2:34", title: "Core Concepts Explained", desc: "Breaking down the fundamentals before diving into code" },
  { time: "8:15", title: "Building the Project", desc: "Step-by-step walkthrough of the implementation" },
  { time: "21:40", title: "Common Pitfalls", desc: "Mistakes to avoid and how to debug them" },
  { time: "35:22", title: "Advanced Techniques", desc: "Pro-level optimizations and best practices" },
  { time: "47:55", title: "Final Results & Takeaways", desc: "Wrapping up with what to do next" },
];

function ChapterPreview() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [chapters, setChapters] = useState<typeof MOCK_CHAPTERS | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    if (!input.trim()) return;
    setLoading(true);
    setChapters(null);
    setTimeout(() => {
      setLoading(false);
      setChapters(MOCK_CHAPTERS);
    }, 2000);
  };

  const handleCopy = () => {
    if (!chapters) return;
    const text = chapters.map(c => `${c.time} ${c.title}`).join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="preview" className="py-20 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-text mb-3">Try it right now</h2>
          <p className="text-muted">Paste a YouTube URL or transcript below — no account needed.</p>
        </div>
        <div className="bg-surface border border-border rounded-2xl p-6 shadow-sm">
          <div className="flex gap-3 mb-6">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleGenerate()}
              placeholder="Paste a YouTube URL or transcript text..."
              className="flex-1 border border-border rounded-xl px-4 py-3 text-sm bg-background text-text placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <button
              onClick={handleGenerate}
              disabled={!input.trim() || loading}
              className="bg-primary text-white px-6 py-3 rounded-xl font-semibold text-sm hover:brightness-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
              {loading ? "Generating..." : "Generate"}
            </button>
          </div>

          {loading && (
            <div className="py-12 flex flex-col items-center gap-3 text-muted">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <p className="text-sm">Analyzing transcript for chapter markers...</p>
            </div>
          )}

          {chapters && !loading && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-text">Generated Chapters</h3>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 text-sm text-primary font-medium hover:underline"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? "Copied!" : "Copy to clipboard"}
                </button>
              </div>
              <div className="space-y-3">
                {chapters.map((ch, i) => (
                  <div key={i} className="flex gap-4 p-3 rounded-xl hover:bg-background transition-colors">
                    <span className="inline-flex items-center gap-1 bg-primary/10 text-primary text-xs font-bold px-2.5 py-1 rounded-full shrink-0">
                      {ch.time}
                    </span>
                    <div>
                      <p className="font-medium text-text text-sm">{ch.title}</p>
                      <p className="text-muted text-xs mt-0.5">{ch.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── Features Grid ─────────────────────────────────────────────────────────────

const FEATURES = [
  { icon: Clock, title: "Auto Timestamp Detection", desc: "AI spots natural topic shifts in your transcript and marks them instantly — no manual counting." },
  { icon: FileText, title: "Description Generator", desc: "Each chapter gets a short, clickable description that tells viewers exactly what's inside." },
  { icon: Play, title: "YouTube-Ready Format", desc: "Output is formatted to YouTube's chapter spec — paste directly into your description box." },
  { icon: Search, title: "SEO Keyword Integration", desc: "Chapters are tagged with relevant keywords to boost discoverability in search results." },
  { icon: Edit3, title: "Custom Chapter Titles", desc: "Edit, rename, or re-time any chapter. You stay in control of your content narrative." },
  { icon: Download, title: "Export to Description Box", desc: "One-click copy as plain text, timestamps only, or full formatted block for YouTube." },
];

function FeaturesGrid() {
  return (
    <section id="features" className="py-20 px-6 bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-text mb-3">Everything you need</h2>
          <p className="text-muted">From transcript to chapter-ready in under 30 seconds.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <div key={i} className="bg-background border border-border rounded-2xl p-6 hover:shadow-md transition-shadow">
              <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <f.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-text mb-2">{f.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ─────────────────────────────────────────────────────────────

const STEPS = [
  { num: "01", title: "Paste URL or Transcript", desc: "Drop in a YouTube video link or paste your raw transcript text. We handle both." },
  { num: "02", title: "AI Generates Chapters", desc: "Our model reads your content, detects topic boundaries, and writes timestamped descriptions." },
  { num: "03", title: "Copy to YouTube", desc: "Export one-click in YouTube format and paste it straight into your video description." },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-text mb-3">Three steps. Done.</h2>
          <p className="text-muted">No signup required. No credit card. Just chapters.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STEPS.map((s, i) => (
            <div key={i} className="text-center relative">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary text-white rounded-2xl text-2xl font-extrabold mb-5">
                {s.num}
              </div>
              {i < STEPS.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[calc(50%+48px)] w-[calc(100%-96px)] h-0.5 bg-border" />
              )}
              <h3 className="font-bold text-text text-lg mb-2">{s.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Stats Bar ─────────────────────────────────────────────────────────────────

const STATS = [
  { icon: BarChart2, value: "50K+", label: "Videos Processed" },
  { icon: Star, value: "4.9★", label: "Average Rating" },
  { icon: Users, value: "3x", label: "More Watch Time" },
];

function StatsBar() {
  return (
    <section className="py-16 px-6 bg-surface border-y border-border">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {STATS.map((s, i) => (
          <div key={i}>
            <s.icon className="w-6 h-6 text-primary mx-auto mb-3" />
            <div className="text-4xl font-extrabold text-text mb-1">{s.value}</div>
            <div className="text-sm text-muted font-medium">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Testimonials ──────────────────────────────────────────────────────────────

const TESTIMONIALS = [
  {
    name: "Marcus Chen",
    handle: "@marcusbuilds",
    avatar: "MC",
    quote: "I used to spend 45 minutes manually timestamping each video. Now I do it in 10 seconds and my retention went up 28%.",
    metric: "+28% retention",
  },
  {
    name: "Priya Nair",
    handle: "@priyanairtech",
    avatar: "PN",
    quote: "The SEO keyword integration is a game changer. My videos started appearing in suggested searches within a week.",
    metric: "+3.2K subs/month",
  },
  {
    name: "Jordan Blake",
    handle: "@jordanblake_io",
    avatar: "JB",
    quote: "The description generator alone saves me 20 minutes per video. I publish twice as much now without burning out.",
    metric: "2x publishing speed",
  },
];

function Testimonials() {
  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-text mb-3">Creators who ship faster</h2>
          <p className="text-muted">Real results from real YouTubers.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="bg-surface border border-border rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary font-bold text-sm flex items-center justify-center">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-text text-sm">{t.name}</div>
                  <div className="text-xs text-muted">{t.handle}</div>
                </div>
              </div>
              <p className="text-sm text-muted leading-relaxed mb-4">"{t.quote}"</p>
              <div className="inline-flex items-center gap-1.5 bg-success/10 text-success text-xs font-bold px-3 py-1 rounded-full">
                <Check className="w-3 h-3" />
                {t.metric}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ────────────────────────────────────────────────────────────────────

const PLANS = [
  {
    name: "Starter",
    price: "$0",
    period: "/mo",
    desc: "Perfect for casual creators and testing the waters.",
    features: ["5 videos per month", "Auto timestamp detection", "Basic description generator", "YouTube-ready format"],
    cta: "Get Started Free",
    highlight: false,
  },
  {
    name: "Growth",
    price: "$12",
    period: "/mo",
    desc: "For creators serious about growing their channel.",
    features: ["30 videos per month", "Everything in Starter", "SEO keyword integration", "Custom chapter titles", "Priority processing"],
    cta: "Start Growth Plan",
    highlight: true,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/mo",
    desc: "For high-volume creators and content agencies.",
    features: ["Unlimited videos", "Everything in Growth", "Bulk processing", "API access", "Custom branding"],
    cta: "Go Pro",
    highlight: false,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="py-20 px-6 bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-text mb-3">Simple pricing</h2>
          <p className="text-muted">Start free. Upgrade when you're ready.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLANS.map((p, i) => (
            <div
              key={i}
              className={`rounded-2xl p-6 flex flex-col ${
                p.highlight
                  ? "bg-surface border-2 border-primary shadow-lg relative"
                  : "bg-background border border-border"
              }`}
            >
              {p.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              <div className="mb-5">
                <h3 className="font-bold text-lg text-text mb-1">{p.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-text">{p.price}</span>
                  <span className="text-muted text-sm">{p.period}</span>
                </div>
                <p className="text-sm text-muted mt-2">{p.desc}</p>
              </div>
              <ul className="space-y-2.5 mb-8 flex-1">
                {p.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-text">
                    <Check className="w-4 h-4 text-success shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${
                  p.highlight
                    ? "bg-primary text-white hover:brightness-110"
                    : "bg-background border border-border text-text hover:bg-surface"
                }`}
              >
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA ───────────────────────────────────────────────────────────────────────

function CTASection() {
  return (
    <section className="py-20 px-6 bg-primary">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
          Stop losing viewers to no-chapter videos.
        </h2>
        <p className="text-primary-foreground/80 mb-8 text-base">
          Join 50,000+ creators who use VideoChapters to boost retention and grow their audience.
        </p>
        <a
          href="#preview"
          className="inline-flex items-center gap-2 bg-white text-primary px-8 py-3.5 rounded-xl font-bold text-base hover:brightness-95 transition-all"
        >
          Generate Your First Chapters
          <ChevronRight className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
}

// ─── Footer ─────────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="py-12 px-6 bg-background border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
                <Play className="w-3.5 h-3.5 text-white fill-white" />
              </div>
              <span className="font-bold text-text">VideoChapters</span>
            </div>
            <p className="text-xs text-muted">AI-powered chapter generation for YouTube creators.</p>
          </div>
          <div>
            <h4 className="font-semibold text-text text-sm mb-3">Product</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><a href="#features" className="hover:text-text transition-colors">Features</a></li>
              <li><a href="#pricing" className="hover:text-text transition-colors">Pricing</a></li>
              <li><a href="#preview" className="hover:text-text transition-colors">Demo</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-text text-sm mb-3">Company</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><a href="#" className="hover:text-text transition-colors">About</a></li>
              <li><a href="#" className="hover:text-text transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-text transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-text text-sm mb-3">Legal</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><a href="#" className="hover:text-text transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-text transition-colors">Terms</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted">© 2025 VideoChapters. All rights reserved.</p>
          <p className="text-xs text-muted">Built for creators who mean business.</p>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ───────────────────────────────────────────────────────────────────────

export default function Page() {
  return (
    <main>
      <NavBar />
      <Hero />
      <ChapterPreview />
      <FeaturesGrid />
      <HowItWorks />
      <StatsBar />
      <Testimonials />
      <Pricing />
      <CTASection />
      <Footer />
    </main>
  );
}