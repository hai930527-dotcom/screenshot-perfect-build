import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  X,
  RotateCcw,
  Trophy,
  Lightbulb,
  GraduationCap,
  Target,
} from "lucide-react";
import { useState } from "react";
import { questions, quizScore } from "@/data/quiz";
import { metadata, SectionHeading } from "@/components/respilab/layout";
export const Route = createFileRoute("/kuis")({
  head: () =>
    metadata(
      "Kuis Evaluasi",
      "Uji pemahaman tentang anatomi, pertukaran gas, mekanisme bernapas, dan gangguan pernapasan melalui 10 soal.",
    ),
  component: Quiz,
});
function Quiz() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const q = questions[index] ?? questions[0]!;
  const chosen = answers[index];
  const score = quizScore(answers);
  const reset = () => {
    setAnswers([]);
    setIndex(0);
    setFinished(false);
  };
  return (
    <>
      <SectionHeading
        number="04"
        title="Kuis Evaluasi"
        description="Saatnya mengukur pemahamanmu tentang sistem pernapasan."
        badge="10 pertanyaan pilihan ganda"
      />
      <div className="quiz-layout">
        <section className="panel quiz-panel">
          {finished ? (
            <div className="score-screen">
              <span className="trophy">
                <Trophy size={40} />
              </span>
              <span className="tiny-label">EVALUASI SELESAI</span>
              <h3>{score.grade}!</h3>
              <p>Kamu telah menyelesaikan seluruh pertanyaan.</p>
              <div className="score-number">
                {score.percentage}
                <span>%</span>
              </div>
              <div className="score-breakdown">
                <span>
                  <Check size={18} />
                  <strong>{score.correct}</strong> jawaban benar
                </span>
                <span>
                  <X size={18} />
                  <strong>{score.wrong}</strong> jawaban salah
                </span>
              </div>
              <button className="button primary" onClick={reset}>
                <RotateCcw size={17} />
                Ulangi Kuis
              </button>
              <div className="answer-review">
                <h4>Ringkasan jawaban</h4>
                {questions.map((question, i) => (
                  <div key={question.question} className="review-row">
                    <span
                      className={answers[i] === question.answer ? "review-correct" : "review-wrong"}
                    >
                      {answers[i] === question.answer ? <Check size={15} /> : <X size={15} />}
                    </span>
                    <div>
                      <strong>
                        {i + 1}. {question.question}
                      </strong>
                      <p>Jawaban benar: {question.options[question.answer]}</p>
                      {answers[i] !== question.answer && (
                        <p>Jawabanmu: {question.options[answers[i] ?? -1] ?? "Tidak dijawab"}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="quiz-top">
                <span className="tiny-label">UJI PEMAHAMAN</span>
                <span className="order-badge">SOAL {String(index + 1).padStart(2, "0")} / 10</span>
              </div>
              <div className="quiz-progress">
                <span style={{ width: `${(index / 10) * 100}%` }} />
              </div>
              <h3 className="quiz-question">{q.question}</h3>
              <p className="quiz-instruction">Pilih satu jawaban yang paling tepat.</p>
              <div className="quiz-options">
                {q.options.map((option, i) => (
                  <button
                    key={option}
                    disabled={chosen !== undefined}
                    onClick={() => setAnswers((a) => [...a, i])}
                    className={`quiz-option ${chosen !== undefined && i === q.answer ? "correct" : ""} ${chosen === i && i !== q.answer ? "wrong" : ""}`}
                  >
                    <span>{String.fromCharCode(65 + i)}</span>
                    {option}
                    {chosen !== undefined && i === q.answer && <Check size={20} />}
                    {chosen === i && i !== q.answer && <X size={20} />}
                  </button>
                ))}
              </div>
              {chosen !== undefined && (
                <div
                  className={`quiz-feedback ${chosen === q.answer ? "correct" : "wrong"}`}
                  role="status"
                >
                  <div>
                    {chosen === q.answer ? <Check size={20} /> : <X size={20} />}
                    <h4>
                      {chosen === q.answer ? "Tepat sekali!" : "Belum tepat. Mari pahami kembali."}
                    </h4>
                  </div>
                  <p>{q.explanation}</p>
                </div>
              )}
              <div className="quiz-bottom">
                <span>
                  {chosen === undefined
                    ? "Jawab untuk melihat penjelasan ilmiah."
                    : "Setiap pertanyaan adalah kesempatan belajar."}
                </span>
                <button
                  className="button primary"
                  disabled={chosen === undefined}
                  onClick={() => (index === 9 ? setFinished(true) : setIndex((i) => i + 1))}
                >
                  {index === 9 ? "Lihat Hasil" : "Soal Berikutnya"}
                  <ArrowRight size={16} />
                </button>
              </div>
            </>
          )}
        </section>
        <aside className="panel quiz-aside">
          <span className="organ-symbol">
            <GraduationCap size={28} />
          </span>
          <h3>Belajar, bukan sekadar menebak.</h3>
          <p>Setiap jawaban dilengkapi penjelasan agar konsepnya benar-benar kamu pahami.</p>
          <div className="detail-rule" />
          <div className="quiz-stat">
            <Target size={20} />
            <div>
              <strong>10 pertanyaan</strong>
              <p>Anatomi, mekanisme & kesehatan</p>
            </div>
          </div>
          <div className="quiz-stat">
            <Lightbulb size={20} />
            <div>
              <strong>Umpan balik langsung</strong>
              <p>Penjelasan untuk setiap jawaban</p>
            </div>
          </div>
          <div className="quiz-stat">
            <RotateCcw size={20} />
            <div>
              <strong>Tanpa batas waktu</strong>
              <p>Belajar dengan ritmemu sendiri</p>
            </div>
          </div>
          <div className="fact-box">
            <Lightbulb size={18} />
            <p>
              Jika masih ragu, jelajahi kembali Anatomi Interaktif dan Simulasi Bernapas sebelum
              mengulang kuis.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
