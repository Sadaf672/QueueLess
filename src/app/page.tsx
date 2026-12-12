"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Ticket,
  Clock,
  Building2,
  Smartphone,
  Shield,
  BarChart3,
  ArrowRight,
  Star,
  Zap,
  Users,
  TrendingDown,
  ChevronRight,
  Check,
} from "lucide-react";
import { businesses, testimonials, categories, type Category } from "@/lib/mockData";
import Footer from "@/components/Footer";
import HeroIllustration from "@/components/illustrations/HeroIllustration";
import CategoryIllustration from "@/components/illustrations/CategoryIllustration";
import {
  GridPattern,
  FloatingOrb,
  AbstractShape,
  TokenVisual,
} from "@/components/illustrations/DecorativeElements";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const categoryColors: Record<Category, string> = {
  Hospital: "from-blue-500 to-blue-600",
  Clinic: "from-emerald-500 to-emerald-600",
  Pharmacy: "from-amber-500 to-amber-600",
  Restaurant: "from-red-500 to-red-600",
  Bank: "from-indigo-500 to-indigo-600",
  Salon: "from-pink-500 to-pink-600",
  Office: "from-violet-500 to-violet-600",
};

const categoryBg: Record<Category, string> = {
  Hospital: "from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/20",
  Clinic: "from-emerald-50 to-emerald-100 dark:from-emerald-950/30 dark:to-emerald-900/20",
  Pharmacy: "from-amber-50 to-amber-100 dark:from-amber-950/30 dark:to-amber-900/20",
  Restaurant: "from-red-50 to-red-100 dark:from-red-950/30 dark:to-red-900/20",
  Bank: "from-indigo-50 to-indigo-100 dark:from-indigo-950/30 dark:to-indigo-900/20",
  Salon: "from-pink-50 to-pink-100 dark:from-pink-950/30 dark:to-pink-900/20",
  Office: "from-violet-50 to-violet-100 dark:from-violet-950/30 dark:to-violet-900/20",
};

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero — premium SaaS landing page */}
      <section
        className="relative overflow-hidden min-h-screen flex items-center -mt-16"
        style={{ background: "linear-gradient(135deg, #020617 0%, #0f172a 30%, #1e1b4b 60%, #1e293b 100%)" }}
      >
        {/* Decorative background layers */}
        <GridPattern className="text-white opacity-[0.04]" />
        <FloatingOrb size={600} color="#8b5cf6" className="-top-80 -right-80 animate-float" />
        <FloatingOrb size={400} color="#6366f1" className="top-1/3 left-1/4 animate-float" style={{ animationDelay: "4s" }} />
        <FloatingOrb size={300} color="#06b6d4" className="-bottom-40 -left-40 animate-float" style={{ animationDelay: "7s" }} />

        {/* Subtle radial glow behind phone */}
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20 blur-[120px]" style={{ background: "radial-gradient(circle, #8b5cf6 0%, transparent 70%)" }} />

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 md:pt-28 md:pb-20 lg:pt-0 lg:pb-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[calc(100vh-64px)]">
            {/* Left — Copy */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="max-w-xl lg:max-w-lg"
            >
              {/* Trust badge */}
              <motion.div
                variants={fadeUp}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-8"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span className="text-sm text-white/70 font-medium">Trusted by <span className="text-white font-semibold">500+</span> businesses across Pakistan</span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                variants={fadeUp}
                className="text-[2.75rem] sm:text-5xl md:text-[3.5rem] lg:text-[3.75rem] font-bold text-white leading-[1.08] mb-6 tracking-tight"
              >
                Say Goodbye to{" "}
                <span className="relative inline-block">
                  <span
                    className="bg-clip-text text-transparent"
                    style={{ backgroundImage: "linear-gradient(135deg, #a78bfa 0%, #8b5cf6 30%, #7c3aed 60%, #6d28d9 100%)" }}
                  >
                    Long Waits.
                  </span>
                  <span
                    className="absolute -bottom-1 left-0 right-0 h-[3px] rounded-full"
                    style={{ background: "linear-gradient(90deg, #8b5cf6 0%, #a78bfa 50%, #c4b5fd 100%)" }}
                  />
                </span>
              </motion.h1>

              {/* Description */}
              <motion.p
                variants={fadeUp}
                className="text-base md:text-lg max-w-md mb-10 leading-relaxed"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                QueueLess lets you get a token, track your position and receive updates — all without standing in a physical queue.
              </motion.p>

              {/* CTA buttons */}
              <motion.div
                variants={fadeUp}
                className="flex flex-col sm:flex-row items-start gap-3 mb-10"
              >
                <Link
                  href="/queue"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-white font-semibold shadow-lg transition-all duration-300 hover:-translate-y-0.5 text-[15px]"
                  style={{
                    background: "linear-gradient(135deg, #7c3aed 0%, #8b5cf6 50%, #a78bfa 100%)",
                    boxShadow: "0 8px 32px rgba(124,58,237,0.35), inset 0 1px 0 rgba(255,255,255,0.15)",
                  }}
                >
                  <Ticket className="w-5 h-5" />
                  Get a Token
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/services"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold transition-all duration-300 text-[15px]"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    color: "rgba(255,255,255,0.85)",
                  }}
                >
                  Explore Services
                </Link>
              </motion.div>

              {/* Feature highlights */}
              <motion.div
                variants={fadeUp}
                className="flex flex-wrap items-center gap-5"
              >
                {[
                  { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>, label: "Live Queue" },
                  { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg>, label: "Smart Notifications" },
                  { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" /><path d="m9 12 2 2 4-4" /></svg>, label: "Save Time" },
                ].map((f) => (
                  <div key={f.label} className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(255,255,255,0.06)" }}>
                      {f.icon}
                    </div>
                    <span className="text-sm text-white/60 font-medium">{f.label}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right — Phone mockup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 60 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-md">
                <HeroIllustration />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom wave separator */}
        <div className="absolute bottom-0 left-0 right-0 leading-none">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full block" preserveAspectRatio="none">
            <path d="M0 80V30C200 60 400 10 600 40C800 70 1000 15 1200 45C1320 60 1400 35 1440 30V80H0Z" fill="var(--bg-secondary)" />
          </svg>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 md:py-24 bg-[var(--bg-secondary)] relative overflow-hidden">
        <AbstractShape className="absolute -top-20 -right-20 w-96 h-96 text-[var(--color-primary)] opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-sm font-medium mb-4">
              <Zap className="w-4 h-4" />
              Simple Process
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold mb-3">
              How It <span className="gradient-text">Works</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-[var(--text-secondary)] text-lg max-w-xl mx-auto">
              Three simple steps to skip the queue
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 relative"
          >
            {[
              {
                icon: <Building2 className="w-7 h-7" />,
                title: "Find a Service",
                desc: "Browse businesses near you — hospitals, banks, salons, and more across Pakistan.",
                step: "01",
                color: "from-blue-500 to-indigo-500",
              },
              {
                icon: <Ticket className="w-7 h-7" />,
                title: "Grab a Token",
                desc: "Select your service and get a digital token instantly. No more paper chits.",
                step: "02",
                color: "from-violet-500 to-purple-500",
              },
              {
                icon: <Clock className="w-7 h-7" />,
                title: "Wait Smartly",
                desc: "Track your position live. Get notified when it's your turn. Arrive just in time.",
                step: "03",
                color: "from-emerald-500 to-teal-500",
              },
            ].map((item, i) => (
              <motion.div key={item.step} variants={fadeUp} className="relative group">
                <div className="relative bg-[var(--bg-card)] rounded-3xl p-7 border border-[var(--border-color)] hover:border-[var(--color-primary)]/30 transition-all duration-300 hover:shadow-xl h-full overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-[0.03] group-hover:opacity-[0.06] transition-opacity`} />
                  <div className="relative">
                    <div className="absolute -top-3 -right-3 w-11 h-11 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)] flex items-center justify-center text-white text-xs font-bold shadow-lg">
                      {item.step}
                    </div>
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white mb-5 group-hover:scale-110 transition-transform shadow-lg`}>
                      {item.icon}
                    </div>
                    <h3 className="text-lg font-bold mb-2 text-[var(--text-primary)]">{item.title}</h3>
                    <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
                {i < 2 && (
                  <div className="hidden md:flex absolute top-1/2 -right-3 z-10 w-7 h-7 rounded-full bg-[var(--bg-card)] border border-[var(--border-color)] items-center justify-center -translate-y-1/2 translate-x-1/2">
                    <ChevronRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 md:py-24 relative overflow-hidden">
        <FloatingOrb size={300} color="#8b5cf6" className="-top-40 left-1/4" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--color-accent)]/10 text-[var(--color-accent)] text-sm font-medium mb-4">
              <Star className="w-4 h-4" />
              Why QueueLess
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold mb-3">
              Everything you need for{" "}
              <span className="gradient-text">smarter queues</span>
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={stagger}
              className="space-y-4"
            >
              {[
                { icon: <Smartphone className="w-5 h-5" />, title: "Mobile Friendly", desc: "Works perfectly on any device. No app download needed.", color: "from-blue-500 to-blue-600" },
                { icon: <Clock className="w-5 h-5" />, title: "Real-Time Updates", desc: "See your live position and estimated wait time in seconds.", color: "from-emerald-500 to-emerald-600" },
                { icon: <Shield className="w-5 h-5" />, title: "Secure & Private", desc: "Your data is encrypted and never shared with third parties.", color: "from-violet-500 to-violet-600" },
                { icon: <BarChart3 className="w-5 h-5" />, title: "Analytics Dashboard", desc: "Businesses get powerful insights on queue performance.", color: "from-amber-500 to-amber-600" },
                { icon: <Users className="w-5 h-5" />, title: "Multi-Service", desc: "Support for hospitals, banks, salons, offices and more.", color: "from-pink-500 to-pink-600" },
                { icon: <TrendingDown className="w-5 h-5" />, title: "Reduced Wait Time", desc: "Average 40% reduction in customer waiting time.", color: "from-teal-500 to-teal-600" },
              ].map((feature) => (
                <motion.div
                  key={feature.title}
                  variants={fadeUp}
                  className="flex items-start gap-4 p-4 rounded-2xl hover:bg-[var(--bg-secondary)] transition-colors group"
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-transform shadow-md`}>
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--text-primary)] mb-0.5">{feature.title}</h3>
                    <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex justify-center lg:justify-end"
            >
              <TokenVisual className="w-full max-w-xs sm:max-w-sm lg:max-w-md drop-shadow-2xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Supported Businesses */}
      <section id="businesses" className="py-16 md:py-24 bg-[var(--bg-secondary)] relative overflow-hidden">
        <GridPattern className="text-[var(--text-primary)] opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-sm font-medium mb-4">
              <Building2 className="w-4 h-4" />
              Industries We Serve
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold mb-3">
              Supported <span className="gradient-text">Businesses</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-[var(--text-secondary)] text-lg max-w-xl mx-auto">
              From healthcare to hospitality — we serve them all
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5"
          >
            {categories.map((cat) => {
              const count = businesses.filter((b) => b.category === cat).length;
              return (
                <motion.div key={cat} variants={fadeUp}>
                  <Link
                    href="/services"
                    className="block bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] hover:border-[var(--color-primary)]/30 transition-all duration-300 hover:shadow-xl text-center group overflow-hidden"
                  >
                    <div className={`relative h-24 bg-gradient-to-br ${categoryBg[cat]} flex items-center justify-center overflow-hidden`}>
                      <div className={`absolute inset-0 bg-gradient-to-br ${categoryColors[cat]} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                      <div className="w-16 h-16 group-hover:scale-110 transition-transform duration-300">
                        <CategoryIllustration category={cat} />
                      </div>
                      <div className={`absolute -top-3 -right-3 w-12 h-12 rounded-full bg-gradient-to-br ${categoryColors[cat]} opacity-10`} />
                      <div className={`absolute -bottom-3 -left-3 w-10 h-10 rounded-full bg-gradient-to-br ${categoryColors[cat]} opacity-10`} />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-sm text-[var(--text-primary)] mb-0.5 group-hover:text-[var(--color-primary)] transition-colors">{cat}s</h3>
                      <p className="text-xs text-[var(--text-muted)]">{count} registered</p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-16 md:py-24 relative overflow-hidden">
        <FloatingOrb size={250} color="#f59e0b" className="-top-20 right-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--color-accent)]/10 text-[var(--color-accent)] text-sm font-medium mb-4">
              <Star className="w-4 h-4" />
              Testimonials
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold mb-3">
              Loved by <span className="gradient-text">Businesses</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-[var(--text-secondary)] text-lg max-w-xl mx-auto">
              See what our users have to say about QueueLess
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {testimonials.map((t) => {
              const colors = ["from-blue-500 to-indigo-500", "from-emerald-500 to-teal-500", "from-pink-500 to-rose-500", "from-amber-500 to-orange-500"];
              const idx = testimonials.indexOf(t);
              return (
                <motion.div
                  key={t.name}
                  variants={fadeUp}
                  className="bg-[var(--bg-card)] rounded-2xl p-5 border border-[var(--border-color)] hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="flex gap-0.5 mb-3">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-3.5 h-3.5 fill-[var(--color-accent)] text-[var(--color-accent)]" />
                    ))}
                  </div>
                  <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-5">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${colors[idx]} flex items-center justify-center text-white text-xs font-bold shadow-md`}>
                      {t.avatar}
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-[var(--text-primary)]">{t.name}</div>
                      <div className="text-xs text-[var(--text-muted)]">{t.role}</div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Stats Banner */}
      <section id="stats" className="py-16 md:py-24 relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <GridPattern className="text-white opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { icon: <Building2 className="w-5 h-5" />, value: "500+", label: "Businesses" },
              { icon: <Users className="w-5 h-5" />, value: "50K+", label: "Happy Users" },
              { icon: <Clock className="w-5 h-5" />, value: "40%", label: "Less Waiting" },
              { icon: <TrendingDown className="w-5 h-5" />, value: "4.8", label: "App Rating" },
            ].map((stat) => (
              <motion.div key={stat.label} variants={fadeUp} className="text-center">
                <div className="w-11 h-11 mx-auto rounded-xl bg-white/10 flex items-center justify-center text-white/80 mb-2.5">
                  {stat.icon}
                </div>
                <div className="text-2xl md:text-3xl font-bold text-white mb-0.5">{stat.value}</div>
                <div className="text-xs text-white/45">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="py-16 md:py-24 relative overflow-hidden">
        <AbstractShape className="absolute -top-20 -right-20 w-80 h-80 text-[var(--color-primary)] opacity-20" />
        <AbstractShape className="absolute -bottom-20 -left-20 w-60 h-60 text-[var(--color-accent)] opacity-15" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--color-primary)] via-[var(--color-primary-dark)] to-[var(--color-primary)] p-10 md:p-14 text-center"
          >
            <div className="absolute inset-0 overflow-hidden">
              <GridPattern className="text-white opacity-10" />
              <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-white/5 blur-3xl" />
            </div>
            <div className="relative">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3">
                Ready to Skip the Queue?
              </h2>
              <p className="text-white/65 text-base md:text-lg max-w-xl mx-auto mb-7">
                Join thousands of Pakistanis saving time with QueueLess. Get started free today.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href="/queue"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-white text-[var(--color-primary)] font-semibold hover:bg-white/90 transition-all duration-300 shadow-lg text-[15px]"
                >
                  <Ticket className="w-5 h-5" />
                  Get Your First Token
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/admin"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white font-semibold hover:bg-white/20 transition-all duration-300 text-[15px]"
                >
                  Register Your Business
                </Link>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-5 mt-7 text-white/45 text-sm">
                <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[var(--color-accent)]" /> Free to use</span>
                <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[var(--color-accent)]" /> No setup fees</span>
                <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[var(--color-accent)]" /> Cancel anytime</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
