"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { saveOp, signOut } from "@/app/mentoring/actions";
import { applyOp } from "@/lib/mentoring/logic";
import type { MentorSettings, Op, Snapshot } from "@/lib/mentoring/types";

interface Ctx { data: Snapshot; today: string; demo: boolean; mentor: MentorSettings; run: (op: Op) => void }
const MentoringContext = createContext<Ctx | null>(null);

export function useMentoring() {
  const c = useContext(MentoringContext);
  if (!c) throw new Error("useMentoring needs MentoringProvider");
  return c;
}

export function MentoringProvider({ initial, today, demo, mentor, children }: { initial: Snapshot; today: string; demo: boolean; mentor: MentorSettings; children: React.ReactNode }) {
  const router = useRouter();
  const [data, setData] = useState(initial);
  const [failed, setFailed] = useState(false);
  useEffect(() => { if (!demo) setData(initial); }, [initial, demo]);

  const run = useCallback((op: Op) => {
    setData((s) => applyOp(s, op));
    if (demo) return;
    setFailed(false);
    saveOp(op)
      .catch(() => ({ ok: false }))
      .then((r) => {
        if (r.ok) return;
        setFailed(true);
        router.refresh(); // put back what is really saved
      });
  }, [demo, router]);

  return (
    <MentoringContext.Provider value={{ data, today, demo, mentor, run }}>
      <div className="border-b border-ink-line bg-white">
        <div className="container-x flex min-h-[48px] flex-wrap items-center justify-between gap-x-4 py-2 text-sm">
          {demo ? <p><strong>Preview.</strong> These people are invented, and changes disappear when you reload. <Link href="/mentoring/me" className="font-semibold underline underline-offset-4">See the mentee&apos;s side</Link></p> : <p className="font-semibold">Mentoring</p>}
          {!demo && <form action={signOut}><button className="min-h-[36px] font-semibold underline underline-offset-4">Sign out</button></form>}
        </div>
      </div>
      {failed && (
        <div role="alert" className="border-b border-red-200 bg-red-50">
          <p className="container-x py-3 font-medium text-red-800">That change didn&apos;t save. The page now shows what is saved, so please enter it again.</p>
        </div>
      )}
      {children}
    </MentoringContext.Provider>
  );
}
