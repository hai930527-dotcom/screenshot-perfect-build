import { describe, expect, it } from "vitest";
import { organs } from "@/data/organs";
import { filterDisorders } from "@/data/disorders";
import { questions, quizScore } from "@/data/quiz";
describe("RespiLab learning rules", () => {
  it("orders the airway from nose to alveolus with diaphragm as the breathing muscle", () => {
    expect(organs.map((o) => o.name)).toEqual([
      "Hidung",
      "Faring",
      "Laring",
      "Trakea",
      "Bronkus",
      "Bronkiolus",
      "Alveolus",
      "Diafragma",
    ]);
  });
  it("searches symptoms and respects the selected category", () => {
    expect(filterDisorders("BATUK", "Infeksi").map((d) => d.name)).toEqual(["Pneumonia", "TBC"]);
    expect(filterDisorders("asma", "Kronis")).toEqual([]);
  });
  it("scores ten correct answers at 100 percent", () => {
    expect(quizScore(questions.map((q) => q.answer))).toEqual({
      correct: 10,
      wrong: 0,
      percentage: 100,
      grade: "Sangat Baik",
    });
  });
  it("counts incorrect answers and permits a fresh retry", () => {
    expect(quizScore(questions.map((q) => (q.answer + 1) % 4))).toEqual({
      correct: 0,
      wrong: 10,
      percentage: 0,
      grade: "Perlu Belajar Lagi",
    });
    expect(quizScore([]).correct).toBe(0);
  });
  it("provides an explanation and exactly one valid answer per question", () => {
    expect(questions).toHaveLength(10);
    for (const q of questions) {
      expect(q.options).toHaveLength(4);
      expect(q.options[q.answer]).toBeTruthy();
      expect(q.explanation.length).toBeGreaterThan(20);
    }
  });
});
