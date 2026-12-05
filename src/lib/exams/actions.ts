"use server";

import { and, eq, ne } from "drizzle-orm";
import { db } from "@/db";
import { auditLogs, examQuestions, exams } from "@/db/schema";
import { requireAdmin } from "@/lib/session";
import { parseExamInput, type ExamInputError } from "./input";

export type CreateExamState = {
  error?: ExamInputError | "forbidden" | "duplicate" | "generic";
  createdId?: string;
} | null;

/** Admin enters an exam by hand. It is published immediately (approve = publish). */
export async function createExam(
  _prev: CreateExamState,
  formData: FormData,
): Promise<CreateExamState> {
  let admin;
  try {
    admin = await requireAdmin(); // checked here, not only on the page
  } catch {
    return { error: "forbidden" };
  }

  const parsed = parseExamInput(formData);
  if (!parsed.ok) return { error: parsed.error };
  const { courseId, lecturerId, academicYearId, language, questions } = parsed.value;

  try {
    const force = formData.get("force") === "1";
    if (!force) {
      const same = await db
        .select({ id: exams.id })
        .from(exams)
        .where(
          and(
            eq(exams.courseId, courseId),
            eq(exams.lecturerId, lecturerId),
            eq(exams.academicYearId, academicYearId),
            ne(exams.status, "ARCHIVED"),
          ),
        )
        .limit(1);
      if (same.length > 0) return { error: "duplicate" };
    }

    const createdId = await db.transaction(async (tx) => {
      const [exam] = await tx
        .insert(exams)
        .values({
          courseId,
          lecturerId,
          academicYearId,
          language,
          status: "APPROVED",
          contributorId: admin.id,
          reviewedBy: admin.id,
          reviewedAt: new Date(),
        })
        .returning({ id: exams.id });

      await tx
        .insert(examQuestions)
        .values(questions.map((text, i) => ({ examId: exam.id, number: i + 1, text })));

      await tx.insert(auditLogs).values({
        actorId: admin.id,
        action: "exam.create",
        entity: "exam",
        entityId: exam.id,
        after: { courseId, lecturerId, academicYearId, language, questionCount: questions.length },
      });
      return exam.id;
    });
    return { createdId };
  } catch (err) {
    console.error("createExam failed", err);
    return { error: "generic" };
  }
}
