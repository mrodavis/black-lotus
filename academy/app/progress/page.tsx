import type { Metadata } from "next";
import PortalProgress from "@/components/progress/PortalProgress";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "My progress",
  description: "Track which lessons you have completed across every course in the Academy.",
};

export default function ProgressPage() {
  return (
    <div className="container-x max-w-5xl py-12">
      <h1 className="mb-3 text-4xl font-bold text-gray-900 md:text-5xl">
        <T en="My progress" es="Mi progreso" />
      </h1>
      <p className="max-w-3xl text-xl leading-relaxed text-gray-600">
        <T
          en="Everything you have marked complete, across every course, so you can see where you are and pick up where you left off."
          es="Todo lo que has marcado como completado, en todos los cursos, para que veas dónde estás y sigas donde te quedaste."
        />
      </p>
      <PortalProgress />
    </div>
  );
}
