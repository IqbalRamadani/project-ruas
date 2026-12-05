import assert from "node:assert/strict";
import { test } from "node:test";
import { splitQuestions } from "./questions";

test("splits Indonesian numbering styles", () => {
  const out = splitQuestions("1. Jelaskan A\n2) Jelaskan B\n(3) Jelaskan C\n4 - Jelaskan D");
  assert.deepEqual(out, ["Jelaskan A", "Jelaskan B", "Jelaskan C", "Jelaskan D"]);
});

test("splits Arabic-Indic digits and keeps digits inside the text", () => {
  const out = splitQuestions("١. ما حكم الصلاة؟\n٢. متى توفي في سنة ١٤٣٦ هـ؟");
  assert.deepEqual(out, ["ما حكم الصلاة؟", "متى توفي في سنة ١٤٣٦ هـ؟"]);
});

test("keeps multi-line questions together", () => {
  const out = splitQuestions("1. Jelaskan:\n   a. pertama\n   b. kedua\n2. Soal dua");
  assert.deepEqual(out, ["Jelaskan:\n   a. pertama\n   b. kedua", "Soal dua"]);
});

test("only the next number in sequence starts a question", () => {
  const out = splitQuestions("1. Tahun berapa?\n2024. bukan nomor soal\n2. Soal dua\n7. bukan nomor ketiga");
  assert.deepEqual(out, ["Tahun berapa?\n2024. bukan nomor soal", "Soal dua\n7. bukan nomor ketiga"]);
});

test("drops text before the first number", () => {
  assert.deepEqual(splitQuestions("Jawablah dengan benar\n1. Satu\n2. Dua"), ["Satu", "Dua"]);
});

test("no numbering gives one question; empty gives none", () => {
  assert.deepEqual(splitQuestions("  Satu soal saja  "), ["Satu soal saja"]);
  assert.deepEqual(splitQuestions("   \n  "), []);
  assert.deepEqual(splitQuestions(""), []);
});

test("handles Windows line endings", () => {
  assert.deepEqual(splitQuestions("1. A\r\n2. B"), ["A", "B"]);
});
