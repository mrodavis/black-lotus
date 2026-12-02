import type { Metadata } from "next";
import Link from "next/link";
import TermsDrill from "@/components/typing-lab/TermsDrill";

export const metadata: Metadata = {
  title: "Trade terms · Typing Lab",
  description: "Type a list of construction and trades terms and see which ones need more practice.",
};

export default function Page() {
  return (
    <div>
      <Link href="/typing-lab/drills" className="text-sm font-semibold text-primary-700 hover:underline">
        ‹ All workplace drills
      </Link>
      <h1 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">Trade terms</h1>
      <p className="mt-2 max-w-3xl text-lg leading-relaxed text-gray-700">Estimates, work orders and material lists are full of long trade words, and a misspelled one can mean the wrong part shows up. Type each term exactly, with a space between terms. The clock starts on your first key.</p>
      <div className="mt-6">
        <TermsDrill />
      </div>
    </div>
  );
}
