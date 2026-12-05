import assert from "node:assert/strict";
import { test } from "node:test";
import { academicYears, courses, lecturers, programs } from "./seed-data";

const clean = (s: string) => s === s.trim() && !/\s{2,}/.test(s) && s.length > 0;

test("every program has courses with unique, clean names and valid semesters", () => {
  for (const program of programs) {
    const list = courses[program];
    assert.ok(list.length > 0, program);
    const names = list.map(([, name]) => name);
    assert.equal(new Set(names).size, names.length, `duplicate course in ${program}`);
    for (const [semester, name] of list) {
      assert.ok(Number.isInteger(semester) && semester >= 1 && semester <= 8, name);
      assert.ok(clean(name), `bad spacing: "${name}"`);
    }
  }
});

test("course names use KBBI spellings and exclude courses without a written exam", () => {
  const nonStandard = /\b(Hadits|Fiqh|Fiqih|Aqidah|Ushul|Qur'an|Shorof)\b/;
  const noExam = /^(Skripsi|Praktikum)|\(KKN\)/;
  for (const program of programs) {
    for (const [, name] of courses[program]) {
      assert.ok(!nonStandard.test(name), `non-standard spelling: ${name}`);
      assert.ok(!noExam.test(name), `no written exam: ${name}`);
    }
  }
});

test("lecturers and academic years are unique and clean", () => {
  assert.equal(new Set(lecturers).size, lecturers.length);
  assert.ok(lecturers.every(clean));
  assert.equal(new Set(academicYears).size, academicYears.length);
  assert.ok(academicYears.every((y) => /^\d{4}\/\d{4}$/.test(y)));
  assert.equal(academicYears[0], "2022/2023");
});

test("expected row counts", () => {
  assert.equal(courses["Ilmu Hadis"].length, 67);
  assert.equal(courses["Hukum Keluarga Islam"].length, 65);
  assert.equal(lecturers.length, 47);
  assert.equal(academicYears.length, 5);
});
