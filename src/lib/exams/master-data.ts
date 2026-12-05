import { desc } from "drizzle-orm";
import { db } from "@/db";
import { academicYears, courses, lecturers, studyPrograms } from "@/db/schema";

/** Option lists for the exam form. Plain objects, safe to pass to client components. */
export async function getMasterData() {
  const [programs, courseRows, lecturerRows, years] = await Promise.all([
    db.select().from(studyPrograms).orderBy(studyPrograms.name),
    db.select().from(courses).orderBy(courses.semester, courses.name),
    db.select().from(lecturers).orderBy(lecturers.name),
    db.select().from(academicYears).orderBy(desc(academicYears.label)),
  ]);
  return {
    programs: programs.map((p) => ({ id: p.id, name: p.name })),
    courses: courseRows.map((c) => ({
      id: c.id,
      programId: c.programId,
      semester: c.semester,
      name: c.name,
    })),
    lecturers: lecturerRows.map((l) => ({ id: l.id, name: l.name })),
    years: years.map((y) => ({ id: y.id, label: y.label })),
  };
}

export type MasterData = Awaited<ReturnType<typeof getMasterData>>;
