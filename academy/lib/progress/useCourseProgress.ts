"use client";

import { useCallback, useEffect, useState } from "react";
import { CHANGE_EVENT, markLesson, readAccount, readBrowser, readProgress, refreshAccount, writeBrowser, type ProgressMap, type SaveResult } from "./store";

/** Every course's finished lessons, and whether they belong to a mentee's account. */
export function useAllProgress() {
  const [map, setMap] = useState<ProgressMap>({});
  const [inAccount, setInAccount] = useState(false);
  /** Guards a hydration mismatch: the server has no localStorage. */
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sync = () => { setMap(readProgress()); setInAccount(!!readAccount()); };
    sync();
    setReady(true);
    refreshAccount();
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return { ready, map, inAccount };
}

export function useCourseProgress(courseId: string) {
  const { ready, map, inAccount } = useAllProgress();
  const [problem, setProblem] = useState<Exclude<SaveResult, "ok"> | null>(null);
  const completed = map[courseId] ?? [];

  const isComplete = (lessonId: string) => completed.includes(lessonId);

  const setComplete = useCallback(async (lessonId: string, value: boolean) => {
    setProblem(null);
    const r = await markLesson(courseId, lessonId, value);
    if (r !== "ok") setProblem(r);
  }, [courseId]);

  /** Clears just this course from this browser. Not offered for an account. */
  const reset = useCallback(() => {
    const all = readBrowser();
    delete all[courseId];
    writeBrowser(all);
  }, [courseId]);

  return { ready, inAccount, problem, completed, completedCount: completed.length, isComplete, setComplete, reset };
}
