import type { Metadata } from "next";
import { ExamForm } from "@/components/exam-form";
import { getMasterData } from "@/lib/exams/master-data";
import { getDictionary, resolveLocale } from "@/lib/i18n";
import { pageAdmin } from "@/lib/session";

export const metadata: Metadata = { robots: { index: false } };
// Depends on who is signed in, so there is no static shell to prerender.
export const instant = false;

export default async function NewExamPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  await pageAdmin(locale);
  const t = getDictionary(locale).adminExam;
  const data = await getMasterData();

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold">{t.title}</h1>
      <ExamForm t={t} data={data} />
    </main>
  );
}