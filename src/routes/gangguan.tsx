import { createFileRoute } from "@tanstack/react-router";
import { Search, ShieldCheck, Check, Stethoscope, X, Info } from "lucide-react";
import { categories, filterDisorders } from "@/data/disorders";
import { metadata, SectionHeading } from "@/components/respilab/layout";
export const Route = createFileRoute("/gangguan")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { q?: string | undefined; category?: string | undefined } => ({
    ...(typeof search["q"] === "string" ? { q: search["q"] } : {}),
    ...(typeof search["category"] === "string" ? { category: search["category"] } : {}),
  }),
  head: () =>
    metadata(
      "Gangguan & Pencegahan",
      "Pelajari asma, bronkitis, pneumonia, emfisema, TBC, serta kebiasaan untuk menjaga kesehatan paru.",
    ),
  component: Disorders,
});
function Disorders() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const q = search.q ?? "";
  const category = categories.includes(search.category ?? "")
    ? (search.category ?? "Semua")
    : "Semua";
  const filtered = filterDisorders(q, category);
  return (
    <>
      <SectionHeading
        number="03"
        title="Gangguan & Pencegahan"
        description="Kenali gangguannya. Pahami penyebabnya. Mulai pencegahannya."
        badge="Kesehatan pernapasan"
      />
      <div className="disorders-layout">
        <div>
          <div className="filter-bar">
            <div className="search-box">
              <Search size={19} />
              <input
                aria-label="Cari gangguan pernapasan"
                placeholder="Cari gangguan, gejala, atau penyebab..."
                value={q}
                onChange={(e) =>
                  navigate({
                    to: ".",
                    search: (prev) => ({ ...prev, q: e.target.value || undefined }),
                    replace: true,
                  })
                }
              />
              {q && (
                <button
                  aria-label="Hapus pencarian"
                  onClick={() =>
                    navigate({
                      to: ".",
                      search: (prev) => ({ ...prev, q: undefined }),
                      replace: true,
                    })
                  }
                >
                  <X size={16} />
                </button>
              )}
            </div>
            <div className="filter-chips">
              {categories.map((c) => (
                <button
                  key={c}
                  className={category === c ? "selected" : ""}
                  aria-pressed={category === c}
                  onClick={() =>
                    navigate({
                      to: ".",
                      search: (prev) => ({ ...prev, category: c === "Semua" ? undefined : c }),
                    })
                  }
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <p className="results-count">{filtered.length} gangguan ditemukan</p>
          <div className="disorder-grid">
            {filtered.map((d) => (
              <article className="panel disorder-card" key={d.name}>
                <div className="disorder-top">
                  <span className="organ-symbol">
                    <Stethoscope size={22} />
                  </span>
                  <span className="soft-badge">{d.category}</span>
                </div>
                <h3>{d.name}</h3>
                <p className="disorder-summary">{d.summary}</p>
                <dl>
                  <dt>Gejala umum</dt>
                  <dd>{d.symptoms}</dd>
                  <dt>Penyebab</dt>
                  <dd>{d.cause}</dd>
                  <dt className="text-primary">Pencegahan</dt>
                  <dd>{d.prevention}</dd>
                </dl>
              </article>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="panel empty-state">
              <Search size={32} />
              <h3>Tidak ada gangguan yang cocok</h3>
              <p>Coba kata kunci lain atau pilih kategori Semua.</p>
              <button
                className="button secondary"
                onClick={() => navigate({ to: ".", search: {} })}
              >
                Reset pencarian
              </button>
            </div>
          )}
        </div>
        <aside className="panel prevention-panel">
          <div className="organ-symbol">
            <ShieldCheck size={26} />
          </div>
          <h3>Kebiasaan Menjaga Kesehatan Paru</h3>
          <p>Langkah kecil setiap hari untuk napas yang lebih sehat.</p>
          <div className="health-checklist">
            {[
              "Tidak merokok dan hindari asap rokok.",
              "Berolahraga teratur sesuai kemampuan.",
              "Jaga ventilasi udara di dalam ruangan.",
              "Cuci tangan dan terapkan etika batuk.",
              "Gunakan perlindungan saat terpapar debu atau polusi.",
              "Lengkapi vaksinasi sesuai anjuran tenaga kesehatan.",
            ].map((t) => (
              <label key={t}>
                <input type="checkbox" />
                <span className="health-check">
                  <Check size={12} />
                </span>
                <span>{t}</span>
              </label>
            ))}
          </div>
          <div className="fact-box">
            <Info size={19} />
            <p>
              Batuk menetap, sesak berat, nyeri dada, atau batuk darah perlu diperiksa oleh tenaga
              kesehatan. Materi ini bukan pengganti diagnosis medis.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
