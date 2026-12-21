import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleHelp,
  Lightbulb,
  MousePointer2,
  MoveUpRight,
  Wind,
} from "lucide-react";
import { useEffect, useState } from "react";
import { organs } from "@/data/organs";
import { AnatomySvg } from "@/components/respilab/anatomy-svg";
import { metadata, SectionHeading } from "@/components/respilab/layout";
export const Route = createFileRoute("/")({
  head: () =>
    metadata(
      "Anatomi Interaktif",
      "Jelajahi delapan organ sistem pernapasan manusia dan pahami fungsinya secara interaktif.",
    ),
  component: Anatomy,
});
function Anatomy() {
  const [selected, setSelected] = useState(0);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const organ = organs[selected] ?? organs[0]!;
  return (
    <>
      <SectionHeading
        number="01"
        title="Anatomi Interaktif"
        description="Ikuti perjalanan udara, dari hidung hingga alveolus."
        badge="8 organ untuk dijelajahi"
      />
      <div className="anatomy-layout">
        <section className="panel illustration-panel">
          <div className="panel-top">
            <div>
              <span className="tiny-label">PETA ANATOMI</span>
              <h3>Sistem pernapasan manusia</h3>
            </div>
            <span className="mini-badge">
              <span className="status-dot" /> Interaktif
            </span>
          </div>
          <div className="diagram-area">
            <div className="orientation">
              <span>ANTERIOR</span>
              <span>Tampak depan · ilustrasi skematis</span>
            </div>
            <AnatomySvg selected={selected} onSelect={setSelected} />
          </div>
          <div className="diagram-hint">
            <MousePointer2 size={16} />
            <span>Klik nama atau bagian organ untuk melihat detailnya.</span>
            <CircleHelp size={15} />
          </div>
          <div className="organ-progress">
            <span>Eksplorasi organ</span>
            <div>
              {organs.map((o, i) => (
                <button
                  key={o.name}
                  aria-label={`Buka organ ${o.name}`}
                  className={selected === i ? "current" : ""}
                  onClick={() => setSelected(i)}
                />
              ))}
            </div>
            <strong>
              {String(selected + 1).padStart(2, "0")} <span>/ 08</span>
            </strong>
          </div>
        </section>
        <section className="panel detail-panel" aria-live="polite">
          <div className="detail-top">
            <span className="tiny-label">MENGENAL ORGAN</span>
            <span className="order-badge">URUTAN {String(selected + 1).padStart(2, "0")}</span>
          </div>
          <div className="organ-heading">
            <div className="organ-symbol">
              <Wind size={29} />
            </div>
            <div>
              <h3>{organ.name}</h3>
              <p>{organ.subtitle}</p>
            </div>
          </div>
          <p className="organ-summary">{organ.summary}</p>
          <div className="detail-rule" />
          <h4>
            <Check size={17} /> Fungsi utama
          </h4>
          <ul className="function-list">
            {organ.functions.map((f) => (
              <li key={f}>
                <span className="check-circle">
                  <Check size={11} />
                </span>
                {f}
              </li>
            ))}
          </ul>
          <div className="fact-box">
            <Lightbulb size={19} />
            <div>
              <h4>Tahukah kamu?</h4>
              <p>{organ.fact}</p>
            </div>
          </div>
          <div className="step-buttons">
            <button
              className="button secondary"
              onClick={() => setSelected((s) => Math.max(0, s - 1))}
              disabled={selected === 0}
            >
              <ArrowLeft size={15} />
              <span>Organ Sebelumnya</span>
            </button>
            <button
              className="button primary"
              onClick={() => setSelected((s) => Math.min(7, s + 1))}
              disabled={selected === 7}
              data-testid={ready ? "anatomy-ready" : undefined}
            >
              <span>Organ Berikutnya</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </section>
      </div>
      <section className="journey-panel">
        <div className="journey-heading">
          <div className="journey-icon">
            <MoveUpRight size={19} />
          </div>
          <div>
            <h3>Perjalanan satu tarikan napas</h3>
            <p>Udara melewati saluran ini sebelum pertukaran gas terjadi.</p>
          </div>
          <span className="tiny-label">JALUR UDARA</span>
        </div>
        <div className="airway-path">
          {organs.slice(0, 7).map((o, i) => (
            <div className="path-item" key={o.name}>
              <button onClick={() => setSelected(i)} className={selected === i ? "selected" : ""}>
                <span>{i + 1}</span>
                {o.name}
              </button>
              {i < 6 && <ArrowRight size={14} />}
            </div>
          ))}
        </div>
      </section>
      <div className="learning-note">
        <span className="note-icon">
          <Lightbulb size={16} />
        </span>
        <p>
          <strong>Belajar lebih bermakna.</strong> Setelah mengenal organ, lanjutkan ke Simulasi
          Bernapas untuk melihat bagaimana semuanya bekerja bersama.
        </p>
      </div>
    </>
  );
}
