import assert from "node:assert/strict";
import { test } from "node:test";
import { MAX_QUESTIONS, MAX_QUESTION_LENGTH, parseExamInput } from "./input";

const ID = "3f2b8c1e-5a47-4d0e-9b6a-1c2d3e4f5a6b";

function form(fields: Record<string, string>, questions: string[]) {
  const f = new FormData();
  for (const [k, v] of Object.entries(fields)) f.set(k, v);
  for (const q of questions) f.append("question", q);
  return f;
}
const base = { courseId: ID, lecturerId: ID, academicYearId: ID, language: "ar" };

test("accepts a valid form and drops empty rows", () => {
  const r = parseExamInput(form(base, ["  Satu ", "", "Dua", "   "]));
  assert.ok(r.ok);
  assert.deepEqual(r.value.questions, ["Satu", "Dua"]);
  assert.equal(r.value.language, "ar");
});

test("rejects bad ids and languages", () => {
  for (const bad of [
    { ...base, courseId: "" },
    { ...base, lecturerId: "not-a-uuid" },
    { ...base, academicYearId: "1; drop table exams" },
    { ...base, language: "fr" },
  ]) {
    const r = parseExamInput(form(bad, ["Satu"]));
    assert.deepEqual(r, { ok: false, error: "invalidSelection" });
  }
});

test("rejects missing, too many and too long questions", () => {
  assert.deepEqual(parseExamInput(form(base, ["", "  "])), { ok: false, error: "noQuestions" });
  const many = Array.from({ length: MAX_QUESTIONS + 1 }, (_, i) => `Soal ${i + 1}`);
  assert.deepEqual(parseExamInput(form(base, many)), { ok: false, error: "tooManyQuestions" });
  assert.deepEqual(parseExamInput(form(base, ["x".repeat(MAX_QUESTION_LENGTH + 1)])), {
    ok: false,
    error: "questionTooLong",
  });
});

test("accepts exactly the maximum", () => {
  const max = Array.from({ length: MAX_QUESTIONS }, (_, i) => `Soal ${i + 1}`);
  assert.ok(parseExamInput(form(base, max)).ok);
});
