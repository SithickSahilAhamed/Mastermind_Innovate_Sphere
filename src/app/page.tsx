"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import Link from "next/link";
import ArrowForward from "@mui/icons-material/ArrowForward";
import Language from "@mui/icons-material/Language";
import ShoppingCart from "@mui/icons-material/ShoppingCart";
import AssignmentTurnedIn from "@mui/icons-material/AssignmentTurnedIn";
import Business from "@mui/icons-material/Business";
import Code from "@mui/icons-material/Code";
import Palette from "@mui/icons-material/Palette";
import Work from "@mui/icons-material/Work";
import Forum from "@mui/icons-material/Forum";
import CheckCircle from "@mui/icons-material/CheckCircle";
import Group from "@mui/icons-material/Group";
import School from "@mui/icons-material/School";
import Star from "@mui/icons-material/Star";
import AutoAwesome from "@mui/icons-material/AutoAwesome";
import FlashOn from "@mui/icons-material/FlashOn";
import Favorite from "@mui/icons-material/Favorite";
import { services, stats, testimonials, industries, featuredWork } from "@/data/site";
import SelectedWork from "@/components/SelectedWork";

const iconMap: Record<string, React.ElementType> = {
  Globe: Language, ShoppingCart, ClipboardCheck: AssignmentTurnedIn, Building2: Business, Code2: Code,
  Palette, Briefcase: Work, MessageSquare: Forum, CheckCircle, Users: Group,
  GraduationCap: School, Heart: Favorite, Sparkles: AutoAwesome, Zap: FlashOn,
};
const statIconMap: Record<string, React.ElementType> = { CheckCircle, Users: Group, GraduationCap: School, Globe: Language };
function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function HomePage() {
  useEffect(() => {
    if (window.location.hash !== "#selected-work") return;
    document.getElementById("selected-work")?.scrollIntoView();
  }, []);

  return (
    <div className="min-h-screen bg-white">

      <section className="relative overflow-hidden bg-hero-gradient">
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-24 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:pb-20 lg:pt-28">
          <div className="max-w-xl">
            <p className="text-sm font-semibold" style={{ color: "#3b5bdb" }}>
              Mastermind InnovateSphere
            </p>
            <h1
              className="mt-3 text-4xl font-bold text-balance sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]"
              style={{ color: "#0d1321", letterSpacing: "-0.04em" }}
            >
              Websites and software for growing businesses.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed sm:text-lg" style={{ color: "#4a5568" }}>
              We design and build websites, booking tools, and business software. We also help students with scholarships and placement guidance.
            </p>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link href="/contact" className="btn-primary w-full justify-center px-6 py-3.5 text-base sm:w-auto">
                Start a project <ArrowForward sx={{ fontSize: 16 }} />
              </Link>
              <a href="#selected-work" className="inline-flex min-h-11 items-center text-sm font-semibold" style={{ color: "#3b5bdb" }}>
                See selected work
              </a>
            </div>
          </div>

          <article
            className="rounded-3xl p-7 sm:p-10"
            style={{ background: "#0d1321", color: "#ffffff" }}
            aria-label="Featured project, GamezToFly Academy"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: "#a5b4fc" }}>
              Featured project
            </p>
            <p className="mt-8 text-sm font-medium" style={{ color: "#c7d2fe" }}>
              {featuredWork[0].category}
            </p>
            <p className="mt-2 text-3xl font-bold text-balance sm:text-4xl" style={{ letterSpacing: "-0.035em" }}>
              {featuredWork[0].name}
            </p>
            <p className="mt-4 max-w-md text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.78)" }}>
              {featuredWork[0].description}
            </p>
            <p className="mt-8 text-sm font-medium" style={{ color: "#e0e7ff" }}>
              {featuredWork[0].tech.join(" · ")}
            </p>
          </article>
        </div>
      </section>

      <SelectedWork />

      {/* ─── STATS — white strip ─── */}
      <section
        className="py-14 border-t border-b"
        style={{ borderColor: "#e4e8f0", background: "#ffffff" }}
      >
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => {
              const Icon = statIconMap[stat.icon];
              return (
                <AnimatedSection key={stat.label}>
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.09 }}
                    className="text-center group"
                  >
                    <div
                      className="w-11 h-11 rounded-xl mx-auto mb-3 flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                      style={{ background: "#eef1fd", border: "1px solid #c5d0f5" }}
                    >
                      {Icon && <Icon sx={{ fontSize: 20, color: "#3b5bdb" }} />}
                    </div>
                    <div
                      className="text-3xl sm:text-4xl font-bold mb-1"
                      style={{
                        background: "linear-gradient(135deg, #3b5bdb, #7048e8)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        letterSpacing: "-0.03em",
                      }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-sm" style={{ color: "#8a95a8" }}>{stat.label}</div>
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── INDUSTRIES — light gray ─── */}
      <section className="section-padding bg-section">
        <div className="container-max">
          <AnimatedSection className="text-center mb-12">
            <span
              className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold mb-4 uppercase tracking-wide"
              style={{ background: "#eef1fd", color: "#3b5bdb" }}
            >
              Trusted by Businesses
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
              style={{ color: "#0d1321", letterSpacing: "-0.03em" }}>
              Across{" "}
              <span style={{
                background: "linear-gradient(135deg, #3b5bdb, #7048e8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                Multiple Industries
              </span>
            </h2>
            <p className="max-w-xl mx-auto text-base" style={{ color: "#4a5568", letterSpacing: "-0.01em" }}>
              From auditing firms and educational institutions to fashion brands and devotional
              platforms — we deliver across every sector.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 mb-10">
            {industries.map((ind, i) => {
              const Icon = iconMap[ind.icon] ?? Language;
              return (
                <motion.div
                  key={ind.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="p-4 rounded-xl text-center bg-white cursor-default transition-all duration-200"
                  style={{
                    border: "1px solid #e4e8f0",
                    boxShadow: "0 1px 4px rgba(13,19,33,0.05)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "#c5d0f5";
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(59,91,219,0.1)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "#e4e8f0";
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 1px 4px rgba(13,19,33,0.05)";
                  }}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3 bg-gradient-to-br ${ind.color}`}
                    style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}
                  >
                    <Icon sx={{ fontSize: 20, color: "white" }} />
                  </div>
                  <p className="text-xs font-medium leading-tight" style={{ color: "#4a5568" }}>{ind.label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── SERVICES — white ─── */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <AnimatedSection className="text-center mb-14">
            <span
              className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold mb-4 uppercase tracking-wide"
              style={{ background: "#eef1fd", color: "#3b5bdb" }}
            >
              Our Services
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
              style={{ color: "#0d1321", letterSpacing: "-0.03em" }}>
              Everything You Need to{" "}
              <span style={{
                background: "linear-gradient(135deg, #3b5bdb, #7048e8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                Scale
              </span>
            </h2>
            <p className="max-w-xl mx-auto" style={{ color: "#4a5568", letterSpacing: "-0.01em" }}>
              From web development to student support, we offer comprehensive solutions tailored to your needs.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service, i) => {
              const Icon = iconMap[service.icon];
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.5 }}
                  viewport={{ once: true, margin: "-40px" }}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className="group p-6 rounded-2xl bg-white transition-all duration-200"
                  style={{
                    border: "1px solid #e4e8f0",
                    boxShadow: "0 1px 4px rgba(13,19,33,0.05)",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "#c5d0f5";
                    el.style.boxShadow = "0 8px 28px rgba(13,19,33,0.09), 0 2px 6px rgba(59,91,219,0.07)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "#e4e8f0";
                    el.style.boxShadow = "0 1px 4px rgba(13,19,33,0.05)";
                  }}
                >
                  <div
                    className={`w-12 h-12 rounded-xl mb-5 flex items-center justify-center bg-gradient-to-br ${service.color} transition-transform duration-200 group-hover:scale-105`}
                    style={{ boxShadow: "0 3px 10px rgba(0,0,0,0.1)" }}
                  >
                    {Icon && <Icon sx={{ fontSize: 24, color: "white" }} />}
                  </div>
                  <h3 className="font-semibold text-lg mb-2" style={{ color: "#0d1321", letterSpacing: "-0.02em" }}>
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed mb-5" style={{ color: "#4a5568" }}>
                    {service.description}
                  </p>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1 text-sm font-semibold transition-colors"
                    style={{ color: "#3b5bdb", letterSpacing: "-0.01em" }}
                  >
                    Learn more <ArrowForward sx={{ fontSize: 14 }} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS — white ─── */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <AnimatedSection className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3"
              style={{ color: "#0d1321", letterSpacing: "-0.03em" }}>
              What Our{" "}
              <span style={{
                background: "linear-gradient(135deg, #3b5bdb, #7048e8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                Clients Say
              </span>
            </h2>
            <p style={{ color: "#8a95a8", letterSpacing: "-0.01em" }}>Trusted by businesses across industries.</p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.09, duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                className="p-6 rounded-2xl bg-white transition-all duration-200"
                style={{ border: "1px solid #e4e8f0", boxShadow: "0 1px 4px rgba(13,19,33,0.05)" }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "#c5d0f5";
                  el.style.boxShadow = "0 8px 24px rgba(13,19,33,0.08)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "#e4e8f0";
                  el.style.boxShadow = "0 1px 4px rgba(13,19,33,0.05)";
                }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} sx={{ fontSize: 16, color: "#facc15" }} />
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-5 italic" style={{ color: "#4a5568", letterSpacing: "-0.01em" }}>
                  &ldquo;{t.content}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.avatar} alt={t.name}
                    className="w-9 h-9 rounded-full object-cover"
                    style={{ border: "2px solid #e4e8f0" }}
                  />
                  <div>
                    <div className="font-semibold text-sm" style={{ color: "#0d1321", letterSpacing: "-0.01em" }}>{t.name}</div>
                    <div className="text-xs" style={{ color: "#8a95a8" }}>{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA — dark navy (Databox dark section) ─── */}
      <section className="section-padding" style={{ background: "#0d1321" }}>
        <div className="container-max">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto">
              {/* Soft glow behind heading */}
              <div
                className="relative inline-block mb-6"
                style={{
                  background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(59,91,219,0.3), transparent 70%)",
                  padding: "0 40px 20px",
                }}
              >
                <h2
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
                  style={{ letterSpacing: "-0.03em" }}
                >
                  Ready to Build Something{" "}
                  <span style={{
                    background: "linear-gradient(135deg, #6b8eff, #a78bfa)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}>
                    Amazing?
                  </span>
                </h2>
              </div>
              <p className="text-lg mb-10" style={{ color: "rgba(255,255,255,0.55)", letterSpacing: "-0.01em" }}>
                Let&apos;s collaborate and bring your vision to life. From concept to
                deployment, we&apos;ve got you covered.
              </p>
              <Link href="/contact" className="btn-dark px-8 py-4 text-base">
                Start a project <ArrowForward sx={{ fontSize: 18 }} />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

    </div>
  );
}
