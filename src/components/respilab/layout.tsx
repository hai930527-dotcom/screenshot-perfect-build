import { Link, useLocation } from "@tanstack/react-router";
import {
  Activity,
  ArrowUpRight,
  BookOpen,
  FlaskConical,
  GraduationCap,
  HeartPulse,
  ShieldCheck,
  Wind,
} from "lucide-react";
import type { ReactNode } from "react";
const tabs = [
  { to: "/" as const, title: "Anatomi Interaktif", icon: BookOpen, number: "01" },
  { to: "/simulasi" as const, title: "Simulasi Bernapas", icon: Wind, number: "02" },
  { to: "/gangguan" as const, title: "Gangguan & Pencegahan", icon: ShieldCheck, number: "03" },
  { to: "/kuis" as const, title: "Kuis Evaluasi", icon: GraduationCap, number: "04" },
];
export function LabLayout({ children }: { children: ReactNode }) {
  const path = useLocation({ select: (s) => s.pathname });
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="brand">
            <span className="brand-icon">
              <Activity size={25} />
            </span>
            <span>
              Respi<span className="text-primary">Lab</span>
              <small>Sistem Pernapasan Manusia</small>
            </span>
          </Link>
          <div className="header-note">
            <span className="status-dot" /> Laboratorium belajar interaktif{" "}
            <span className="header-divider" />
            <GraduationCap size={18} /> Pendidikan Tinggi
          </div>
          <span className="edition">
            MODUL BIOLOGI <ArrowUpRight size={14} />
          </span>
        </div>
      </header>
      <main className="main-wrap">
        <section className="intro">
          <div>
            <div className="eyebrow">
              <span /> EKSPLORASI. PAHAMI. TERAPKAN.
            </div>
            <h1>
              Kenali setiap napas<span className="text-primary"> kehidupan.</span>
            </h1>
            <p>
              Jelajahi anatomi, pahami mekanisme, dan uji pengetahuanmu tentang sistem pernapasan
              manusia.
            </p>
          </div>
          <div className="intro-emblem" aria-hidden="true">
            <Wind size={58} />
            <span className="emblem-plus">+</span>
          </div>
        </section>
        <nav className="lesson-nav" aria-label="Modul pembelajaran">
          {tabs.map((t) => (
            <Link
              key={t.to}
              to={t.to}
              className={`lesson-tab ${path === t.to ? "active" : ""}`}
              aria-current={path === t.to ? "page" : undefined}
            >
              <t.icon size={19} />
              <span>{t.title}</span>
              <small>{t.number}</small>
            </Link>
          ))}
        </nav>
        {children}
        <footer>
          <span>
            <Activity size={15} /> RespiLab <span className="footer-separator">/</span> Belajar
            sains, memahami kehidupan.
          </span>
          <span>
            <HeartPulse size={15} /> Dibuat untuk rasa ingin tahu.
          </span>
        </footer>
      </main>
    </>
  );
}
export function SectionHeading({
  number,
  title,
  description,
  badge,
}: {
  number: string;
  title: string;
  description: string;
  badge: string;
}) {
  return (
    <div className="section-heading">
      <div className="section-title">
        <span className="section-number">{number}</span>
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </div>
      <span className="soft-badge">
        <FlaskConical size={14} />
        {badge}
      </span>
    </div>
  );
}
export function metadata(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | RespiLab` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | RespiLab` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
