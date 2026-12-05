export const MAX_QUESTIONS = 15;
export const MAX_QUESTION_LENGTH = 4000;
export const LANGUAGES = ["ar", "id", "en"] as const;
export type ExamLanguage = (typeof LANGUAGES)[number];

export type ExamInputError =
  | "invalidSelection"
  | "noQuestions"
  | "tooManyQuestions"
  | "questionTooLong";

export type ExamInput = {
  courseId: string;
  lecturerId: string;
  academicYearId: string;
  language: ExamLanguage;
  questions: string[];
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Validates the admin exam form. Empty question rows are dropped. */
export function parseExamInput(
  formData: FormData,
): { ok: true; value: ExamInput } | { ok: false; error: ExamInputError } {
  const text = (key: string) => String(formData.get(key) ?? "");
  const courseId = text("courseId");
  const lecturerId = text("lecturerId");
  const academicYearId = text("academicYearId");
  const language = text("language");

  if (
    ![courseId, lecturerId, academicYearId].every((v) => UUID.test(v)) ||
    !LANGUAGES.includes(language as ExamLanguage)
  ) {
    return { ok: false, error: "invalidSelection" };
  }

  const questions = formData
    .getAll("question")
    .map((q) => String(q).trim())
    .filter(Boolean);
  if (questions.length === 0) return { ok: false, error: "noQuestions" };
  if (questions.length > MAX_QUESTIONS) return { ok: false, error: "tooManyQuestions" };
  if (questions.some((q) => q.length > MAX_QUESTION_LENGTH)) {
    return { ok: false, error: "questionTooLong" };
  }

  return {
    ok: true,
    value: { courseId, lecturerId, academicYearId, language: language as ExamLanguage, questions },
  };
}
