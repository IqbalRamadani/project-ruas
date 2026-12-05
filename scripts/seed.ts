// Seed master data. Run by hand, with database access:
//   npx tsx --env-file=.env.local scripts/seed.ts
// Idempotent: only inserts rows that are missing. It never updates or deletes.
import { count } from "drizzle-orm";
import { db } from "../src/db";
import { academicYears, courses, lecturers, studyPrograms } from "../src/db/schema";
import * as data from "./seed-data";

async function main() {
  await db.transaction(async (tx) => {
    await tx
      .insert(studyPrograms)
      .values(data.programs.map((name) => ({ name })))
      .onConflictDoNothing();
    await tx
      .insert(academicYears)
      .values(data.academicYears.map((label) => ({ label })))
      .onConflictDoNothing();
    await tx
      .insert(lecturers)
      .values(data.lecturers.map((name) => ({ name })))
      .onConflictDoNothing();

    const programIds = new Map(
      (await tx.select().from(studyPrograms)).map((p) => [p.name, p.id]),
    );
    const rows = data.programs.flatMap((program) =>
      data.courses[program].map(([semester, name]) => ({
        programId: programIds.get(program)!,
        semester,
        name,
      })),
    );
    await tx.insert(courses).values(rows).onConflictDoNothing();
  });

  const [[p], [y], [c], [l]] = await Promise.all([
    db.select({ n: count() }).from(studyPrograms),
    db.select({ n: count() }).from(academicYears),
    db.select({ n: count() }).from(courses),
    db.select({ n: count() }).from(lecturers),
  ]);
  console.log(`In database now: ${p.n} programs, ${y.n} years, ${c.n} courses, ${l.n} lecturers.`);
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
