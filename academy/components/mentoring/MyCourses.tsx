"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ProgressBar from "@/components/progress/ProgressBar";
import { T } from "@/lib/i18n";
import type { CourseStat } from "@/lib/mentoring/types";
import { readBrowser, refreshAccount, sendLessons, writeAccount, writeBrowser } from "@/lib/progress/store";

const notMine = (id: string) => `bla:not-my-lessons:${id}`;

export function MyCourses({ menteeId, courses, demo }: { menteeId: string; courses: CourseStat[]; demo: boolean }) {
  const router = useRouter();
  const [found, setFound] = useState<[string, string][]>([]);
  const [state, setState] = useState<"idle" | "busy" | "failed">("idle");

  // From here on, lessons marked in this browser save to this person's account.
  useEffect(() => {
    if (demo) return;
    writeAccount({ id: menteeId, map: Object.fromEntries(courses.map((c) => [c.course_id, c.lesson_ids])) });
    refreshAccount(true);
    let skipped = false;
    try { skipped = !!localStorage.getItem(notMine(menteeId)); } catch { /* ask again next time */ }
    setFound(skipped ? [] : Object.entries(readBrowser()).flatMap(([c, ls]) => ls.map((l): [string, string] => [c, l])));
  }, [menteeId, courses, demo]);

  const add = async () => {
    setState("busy");
    if ((await sendLessons(menteeId, found, true)) !== "ok") return setState("failed");
    writeBrowser({}); // moved, so the next person on this computer isn't offered them
    setFound([]);
    setState("idle");
    router.refresh();
  };
  const skip = () => {
    try { localStorage.setItem(notMine(menteeId), "1"); } catch { /* ask again next time */ }
    setFound([]);
  };

  const n = found.length;
  return (
    <section className="surface mt-6 p-5 sm:p-6">
      <h2 className="text-2xl font-bold"><T en="My courses" es="Mis cursos" /></h2>
      <p className="mt-1 text-ink-soft"><T en="While you're signed in, lessons you mark complete are saved here. Your mentor can see them." es="Mientras tengas la sesión abierta, las lecciones que marques como completadas se guardan aquí. Tu mentor puede verlas." /></p>
      {n > 0 && (
        <div className="mt-4 rounded-lg bg-brass-50 p-4">
          <p className="font-semibold"><T en={n === 1 ? "1 lesson was already marked complete in this browser. Is it yours?" : `${n} lessons were already marked complete in this browser. Are they yours?`} es={n === 1 ? "En este navegador ya había 1 lección completada. ¿Es tuya?" : `En este navegador ya había ${n} lecciones completadas. ¿Son tuyas?`} /></p>
          {state === "failed" && <p role="alert" className="mt-2 font-medium text-red-700"><T en="That didn't save. Try again." es="No se guardó. Inténtalo otra vez." /></p>}
          <div className="mt-3 flex flex-wrap gap-3">
            <button className="btn-primary" disabled={state === "busy"} onClick={add}><T en="Yes, add to my account" es="Sí, agregar a mi cuenta" /></button>
            <button className="btn-secondary" disabled={state === "busy"} onClick={skip}><T en="No, not mine" es="No, no son mías" /></button>
          </div>
        </div>
      )}
      <ul className="mt-3">
        {courses.map((c) => (
          <li key={c.course_id} className="border-t border-ink-line py-4 first:border-0">
            <ProgressBar done={c.lesson_ids.length} total={c.total} label={<Link href={c.href} className="text-lg underline-offset-4 hover:underline">{c.title}</Link>} />
            {c.next && <p className="mt-2 text-ink-soft"><T en="Next up:" es="Siguiente:" />{" "}<Link href={c.next.href} className="font-semibold text-ink underline underline-offset-4">{c.next.title}</Link></p>}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link href="/" className="btn-gold"><T en="Take an Academy lesson" es="Tomar una lección de la Academia" /></Link>
        {courses.length > 0 && <Link href="/progress" className="btn-secondary"><T en="All my progress" es="Todo mi progreso" /></Link>}
      </div>
    </section>
  );
}
