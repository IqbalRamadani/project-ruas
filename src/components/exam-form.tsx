"use client";

import { startTransition, useActionState, useState, type FormEvent } from "react";
import { createExam } from "@/lib/exams/actions";
import { LANGUAGES, MAX_QUESTIONS } from "@/lib/exams/input";
import type { MasterData } from "@/lib/exams/master-data";
import { splitQuestions } from "@/lib/exams/questions";
import type { Dictionary } from "@/lib/i18n/id";

const field = "mt-1 block w-full rounded-md border border-line bg-surface px-3 py-2";
const button = "rounded-md border border-line px-3 py-1.5 text-sm disabled:opacity-60";
const DEFAULT_ROWS = 8;

type T = Dictionary["adminExam"];

function QuestionFields({ t }: { t: T }) {
  const [rows, setRows] = useState<string[]>(() => Array<string>(DEFAULT_ROWS).fill(""));
  const [paste, setPaste] = useState("");

  return (
    <fieldset className="space-y-3">
      <legend className="font-medium">{t.questions}</legend>

      <label className="block">
        {t.pasteLabel}
        <textarea
          value={paste}
          onChange={(e) => setPaste(e.target.value)}
          dir="auto"
          rows={4}
          className={field}
        />
        <span className="text-sm text-muted">{t.pasteHelp}</span>
      </label>
      <button
        type="button"
        className={button}
        onClick={() => {
          const found = splitQuestions(paste).slice(0, MAX_QUESTIONS);
          if (found.length > 0) setRows(found);
        }}
      >
        {t.split}
      </button>

      {rows.map((value, i) => (
        <div key={i} className="flex items-start gap-2">
          <span className="mt-2 w-7 shrink-0 text-muted" dir="ltr">
            {i + 1}.
          </span>
          <textarea
            name="question"
            value={value}
            onChange={(e) => setRows((r) => r.map((x, j) => (j === i ? e.target.value : x)))}
            dir="auto"
            rows={3}
            className={`${field} mt-0 grow`}
          />
          <button
            type="button"
            className={button}
            aria-label={`${t.remove} ${i + 1}`}
            onClick={() => setRows((r) => r.filter((_, j) => j !== i))}
          >
            ×
          </button>
        </div>
      ))}

      <button
        type="button"
        className={button}
        disabled={rows.length >= MAX_QUESTIONS}
        onClick={() => setRows((r) => [...r, ""])}
      >
        {t.add}
      </button>
    </fieldset>
  );
}

export function ExamForm({ t, data }: { t: T; data: MasterData }) {
  const [state, formAction, pending] = useActionState(createExam, null);
  const [programId, setProgramId] = useState(data.programs[0]?.id ?? "");
  const programCourses = data.courses.filter((c) => c.programId === programId);

  // Submit through startTransition: React 19 resets uncontrolled fields after a
  // <form action>, which would clear the selections when an error is returned.
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter;
    const formData = new FormData(e.currentTarget, submitter);
    startTransition(() => formAction(formData));
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-5">
      <label className="block">
        {t.program}
        <select
          value={programId}
          onChange={(e) => setProgramId(e.target.value)}
          className={field}
        >
          {data.programs.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        {t.course}
        <select name="courseId" key={programId} required defaultValue="" className={field}>
          <option value="" disabled>
            {t.choose}
          </option>
          {programCourses.map((c) => (
            <option key={c.id} value={c.id}>
              {c.semester} — {c.name}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        {t.lecturer}
        <select name="lecturerId" required defaultValue="" className={field}>
          <option value="" disabled>
            {t.choose}
          </option>
          {data.lecturers.map((l) => (
            <option key={l.id} value={l.id}>
              {l.name}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        {t.year}
        <select name="academicYearId" required defaultValue="" className={field}>
          <option value="" disabled>
            {t.choose}
          </option>
          {data.years.map((y) => (
            <option key={y.id} value={y.id}>
              {y.label}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        {t.language}
        <select name="language" defaultValue="ar" className={field}>
          {LANGUAGES.map((l) => (
            <option key={l} value={l}>
              {t.languages[l]}
            </option>
          ))}
        </select>
      </label>

      <QuestionFields key={state?.createdId ?? "new"} t={t} />

      {state?.error && (
        <p role="alert" className="font-medium text-danger">
          {t.errors[state.error]}
        </p>
      )}
      {state?.createdId && <p role="status">{t.saved}</p>}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-accent px-4 py-2 font-medium text-on-accent disabled:opacity-60"
        >
          {pending ? t.saving : t.save}
        </button>
        {state?.error === "duplicate" && (
          <button type="submit" name="force" value="1" disabled={pending} className={button}>
            {t.saveAnyway}
          </button>
        )}
      </div>
    </form>
  );
}
