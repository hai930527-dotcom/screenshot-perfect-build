import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUp, Gauge, Pause, Play, Wind, Activity, Expand, Info } from "lucide-react";
import { useEffect, useState } from "react";
import { AnatomySvg } from "@/components/respilab/anatomy-svg";
import { metadata, SectionHeading } from "@/components/respilab/layout";
export const Route = createFileRoute("/simulasi")({
  head: () =>
    metadata(
      "Simulasi Bernapas",
      "Amati inspirasi, ekspirasi, gerak diafragma, dan perubahan tekanan paru dalam simulasi interaktif.",
    ),
  component: Simulation,
});
function Simulation() {
  const [inspiration, setInspiration] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(12);
  const [motion, setMotion] = useState(true);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setMotion(!media.matches);
    const update = () => {
      setMotion(!media.matches);
      if (media.matches) setPlaying(false);
    };
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setInspiration((s) => !s), 30000 / rate);
    return () => window.clearInterval(timer);
  }, [playing, rate]);
  const mode = (value: boolean) => {
    setPlaying(false);
    setInspiration(value);
  };
  return (
    <>
      <SectionHeading
        number="02"
        title="Simulasi Bernapas"
        description="Amati perubahan rongga dada saat udara masuk dan keluar."
        badge="Mekanisme pernapasan"
      />
      <div className="simulation-layout">
        <section className="panel">
          <div className="panel-top">
            <div>
              <span className="tiny-label">LABORATORIUM VIRTUAL</span>
              <h3>Satu siklus, dua fase</h3>
            </div>
            <span className="mini-badge">{inspiration ? "Inspirasi" : "Ekspirasi"}</span>
          </div>
          <div className="mode-toggle">
            <button
              className={inspiration ? "selected" : ""}
              onClick={() => mode(true)}
              aria-pressed={inspiration}
            >
              <ArrowDown size={17} />
              Inspirasi (Menarik Napas)
            </button>
            <button
              className={!inspiration ? "selected" : ""}
              onClick={() => mode(false)}
              aria-pressed={!inspiration}
            >
              <ArrowUp size={17} />
              Ekspirasi (Mengembuskan Napas)
            </button>
          </div>
          <div className={`simulation-art ${motion ? "" : "reduce-motion"}`}>
            <AnatomySvg selected={-1} onSelect={() => {}} simulation inspiration={inspiration} />
            <span className={`gas-label ${inspiration ? "oxygen" : "carbon"}`}>
              {inspiration ? "O₂ masuk" : "CO₂ keluar"}{" "}
              {inspiration ? <ArrowDown size={17} /> : <ArrowUp size={17} />}
            </span>
          </div>
          <div className="simulation-controls">
            <button
              className="button primary"
              onClick={() => setPlaying((p) => !p)}
              aria-pressed={playing}
            >
              {playing ? <Pause size={16} /> : <Play size={16} />}{" "}
              {playing ? "Jeda Siklus" : "Mulai Auto-Cycle"}
            </button>
            <label className="rate-control" htmlFor="rate">
              Frekuensi <strong>{rate} napas/menit</strong>
              <input
                id="rate"
                type="range"
                min="6"
                max="24"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
              />
            </label>
          </div>
        </section>
        <div className="telemetry">
          <div className="panel telemetry-intro">
            <span className="tiny-label">
              <span className="status-dot" /> TELEMETRI LANGSUNG
            </span>
            <h3>{inspiration ? "Udara mengalir masuk." : "Udara mengalir keluar."}</h3>
            <p>
              {inspiration
                ? "Kontraksi otot memperbesar rongga dada. Tekanan di dalam paru turun, sehingga udara masuk."
                : "Otot relaksasi dan paru mengalami recoil elastis. Tekanan di dalam paru naik, sehingga udara keluar."}
            </p>
          </div>
          {[
            {
              icon: Activity,
              label: "Keadaan diafragma",
              value: inspiration ? "Berkontraksi" : "Relaksasi",
              detail: inspiration
                ? "Mendatar dan bergerak ke bawah"
                : "Melengkung dan bergerak ke atas",
            },
            {
              icon: Expand,
              label: "Volume rongga dada",
              value: inspiration ? "Meningkat" : "Menurun",
              detail: inspiration ? "Rongga dada mengembang" : "Rongga dada kembali mengecil",
            },
            {
              icon: Gauge,
              label: "Tekanan intrapulmoner",
              value: inspiration ? "Lebih rendah" : "Lebih tinggi",
              detail: "Dibandingkan tekanan atmosfer saat udara mengalir",
            },
            {
              icon: Wind,
              label: "Pertukaran gas alveolar",
              value: "O₂ → darah · CO₂ → alveolus",
              detail: "Difusi terus berlangsung pada kedua fase",
            },
          ].map((t) => (
            <div className="panel telemetry-card" key={t.label}>
              <span className="telemetry-icon">
                <t.icon size={21} />
              </span>
              <div>
                <span className="tiny-label">{t.label}</span>
                <h4>{t.value}</h4>
                <p>{t.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="learning-note">
        <Info size={20} />
        <p>
          <strong>Model pernapasan tenang.</strong> Pada akhir setiap fase, tekanan intrapulmoner
          kembali setara dengan atmosfer. Frekuensi di sini mengatur kecepatan visual, bukan
          pengukuran medis.
        </p>
      </div>
    </>
  );
}
