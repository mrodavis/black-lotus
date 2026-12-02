import Link from "next/link";
import { tradeTracks, foundations, type CatalogItem } from "@/lib/content/catalog";
import { programs } from "@/lib/content/programs";
import { T } from "@/lib/i18n";
import { mailto } from "@/lib/site";

function modulesFor(item: CatalogItem) {
  const slug = item.href.split("/").pop() ?? "";
  return programs[slug]?.modules ?? [];
}

function StatusTag({ status, dark = false }: { status: CatalogItem["status"]; dark?: boolean }) {
  return status === "open" ? (
    <span className={`inline-flex items-center gap-1.5 text-sm font-semibold ${dark ? "text-brass-300" : "text-green-700"}`}>
      <span aria-hidden="true" className={`h-2 w-2 rounded-full ${dark ? "bg-brass-300" : "bg-green-600"}`} />
      <T en="Open now" es="Abierto" />
    </span>
  ) : (
    <span className={`text-sm font-medium ${dark ? "text-stone-500" : "text-ink-muted"}`}>
      <T en="Coming soon" es="Próximamente" />
    </span>
  );
}

export default function Home() {
  const firstOpen = tradeTracks.find((t) => t.status === "open");

  return (
    <div>
      {/* Hero */}
      <section className="bg-obsidian text-white">
        <div className="container-x grid gap-12 pb-16 pt-12 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:pb-20 lg:pt-16">
          <div className="min-w-0">
            <h1 className="font-cinzel text-[2.6rem] font-bold leading-[1.05] tracking-[0.01em] sm:text-6xl lg:text-[4.2rem]">
              <T en="Learn a trade." es="Aprende un oficio." />
              <br />
              <T en="Earn a living." es="Gánate la vida." />
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-stone-300">
              <T
                en="Free online lessons in the building trades, job-site safety and getting hired. Start today at your own pace. Hands-on training with partner employers comes next."
                es="Lecciones gratuitas en línea sobre oficios de construcción, seguridad en la obra y cómo conseguir trabajo. Empieza hoy, a tu ritmo. Después viene la capacitación práctica con empleadores aliados."
              />
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {firstOpen && (
                <Link href={firstOpen.href} className="btn-gold">
                  <T en={`Start ${firstOpen.title}`} es={`Empieza ${firstOpen.es}`} />
                </Link>
              )}
              <a href="#foundations" className="rounded-xl border border-white/25 px-6 py-3 font-semibold text-white transition-colors hover:border-brass-300 hover:text-brass-200">
                <T en="See all courses" es="Ver todos los cursos" />
              </a>
            </div>
          </div>

          {/* Track index */}
          <div className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.03]">
            <p className="border-b border-white/10 px-5 py-4 text-sm font-semibold text-stone-300">
              <T en="Launch tracks" es="Oficios de lanzamiento" />
            </p>
            <ul>
              {tradeTracks.map((t) => {
                const inner = (
                  <div className="flex items-center gap-4 px-5 py-4">
                    <span
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg text-[12px] font-extrabold tracking-wide ${
                        t.status === "open" ? "bg-gradient-to-br from-brass-200 to-brass-500 text-obsidian" : "bg-white/[0.07] text-stone-400"
                      }`}
                    >
                      {t.code}
                    </span>
                    <span className="min-w-0 flex-1 font-semibold text-stone-100">
                      <T en={t.title} es={t.es} />
                    </span>
                    <StatusTag status={t.status} dark />
                  </div>
                );
                return (
                  <li key={t.code} className="border-b border-white/[0.06] last:border-b-0">
                    {t.status === "open" ? (
                      <Link href={t.href} className="block transition-colors hover:bg-white/[0.05]">
                        {inner}
                      </Link>
                    ) : (
                      inner
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Trade tracks */}
      <section id="tracks" className="container-x scroll-mt-24 pt-16">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold text-ink sm:text-4xl">
            <T en="Trade tracks" es="Oficios" />
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-ink-soft">
            <T
              en="Each track is four modules that take you from day one on site to the skills an apprenticeship or first job expects. Tracks open one at a time, as their lessons are written and checked."
              es="Cada oficio tiene cuatro módulos que te llevan del primer día en la obra a lo que espera un aprendizaje o un primer trabajo. Los oficios abren uno por uno, cuando sus lecciones están escritas y revisadas."
            />
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {tradeTracks.map((t) => {
            const mods = modulesFor(t);
            const open = t.status === "open";
            const body = (
              <article className={`flex h-full flex-col rounded-2xl border bg-white p-6 sm:p-7 ${open ? "border-ink-line card-hover" : "border-dashed border-[#CFC9BC] bg-white/60"}`}>
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-lg text-[12px] font-extrabold tracking-wide ${
                      open ? "bg-obsidian text-brass-300" : "bg-ink-canvas text-ink-muted"
                    }`}
                  >
                    {t.code}
                  </span>
                  <StatusTag status={t.status} />
                </div>
                <h3 className="mt-5 text-xl font-bold text-ink">
                  <T en={t.title} es={t.es} />
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                  <T en={t.description} es={t.esDescription} />
                </p>
                {mods.length > 0 && (
                  <ol className="mt-5 grid gap-1.5 border-t border-ink-line pt-4 text-sm">
                    {mods.map((m) => (
                      <li key={m.moduleSlug} className="flex gap-3 text-ink-soft">
                        <span className="w-4 shrink-0 font-bold tabular-nums text-brass-700">{m.moduleNumber}</span>
                        <T en={m.title} es={m.esTitle} />
                      </li>
                    ))}
                  </ol>
                )}
              </article>
            );
            return open ? (
              <Link key={t.code} href={t.href} className="block">
                {body}
              </Link>
            ) : (
              <div key={t.code}>{body}</div>
            );
          })}
        </div>
      </section>

      {/* Foundations */}
      <section id="foundations" className="container-x scroll-mt-24 pt-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold text-ink sm:text-4xl">
            <T en="Foundations" es="Fundamentos" />
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-ink-soft">
            <T
              en="Safety credentials, computer skills and job readiness that every trade asks for. Most of these were first built for the BEOC Digital Skills Portal."
              es="Credenciales de seguridad, computación y preparación laboral que todo oficio pide. La mayoría se crearon primero para el BEOC Digital Skills Portal."
            />
          </p>
        </div>

        <ul className="mt-8 overflow-hidden rounded-2xl border border-ink-line bg-white">
          {foundations.map((f) => {
            const open = f.status === "open";
            const row = (
              <div className={`flex gap-4 p-5 sm:items-center sm:gap-6 ${open ? "" : "opacity-60"}`}>
                <span
                  className={`grid h-11 w-12 shrink-0 place-items-center rounded-lg text-[11px] font-extrabold tracking-wide ${
                    open ? "bg-obsidian text-brass-300" : "bg-ink-canvas text-ink-muted"
                  }`}
                >
                  {f.code}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-ink">
                    <T en={f.title} es={f.es} />
                  </h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">
                    <T en={f.description} es={f.esDescription} />
                  </p>
                </div>
                <div className="hidden shrink-0 sm:block">
                  <StatusTag status={f.status} />
                </div>
              </div>
            );
            return (
              <li key={f.code} className="border-b border-ink-line last:border-b-0">
                {open ? (
                  <Link href={f.href} className="block transition-colors hover:bg-brass-50">
                    {row}
                  </Link>
                ) : (
                  row
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* How it works: a real sequence */}
      <section className="container-x pt-20">
        <h2 className="text-3xl font-bold text-ink sm:text-4xl">
          <T en="How it works" es="Cómo funciona" />
        </h2>
        <ol className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line md:grid-cols-4">
          {[
            {
              en: ["Learn online", "Free lessons you can take on a phone or a library computer, at your own pace."],
              es: ["Aprende en línea", "Lecciones gratuitas que puedes tomar en un teléfono o en una computadora de la biblioteca, a tu ritmo."],
            },
            {
              en: ["Practice", "Knowledge checks after every section, with an explanation for every answer."],
              es: ["Practica", "Preguntas de repaso después de cada sección, con una explicación para cada respuesta."],
            },
            {
              en: ["Train hands-on", "Shop and site training with partners. Enrollment for this part is not open yet."],
              es: ["Capacítate en persona", "Capacitación en taller y en obra con aliados. La inscripción para esta parte aún no está abierta."],
            },
            {
              en: ["Get hired", "Career Readiness gets your resume and interview ready, background and all."],
              es: ["Consigue trabajo", "Preparación Profesional deja listos tu currículum y tu entrevista, con antecedentes y todo."],
            },
          ].map((step, i) => (
            <li key={step.en[0]} className="bg-white p-6">
              <span className="text-sm font-bold text-brass-700">{i + 1}</span>
              <h3 className="mt-2 text-lg font-bold text-ink">
                <T en={step.en[0]} es={step.es[0]} />
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">
                <T en={step.en[1]} es={step.es[1]} />
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col gap-5 rounded-2xl bg-obsidian p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <div className="max-w-xl">
            <h3 className="font-cinzel text-2xl font-bold">
              <T en="Want a spot in hands-on training?" es="¿Quieres un lugar en la capacitación práctica?" />
            </h3>
            <p className="mt-2 text-stone-300">
              <T
                en="Leave your name and we'll tell you when enrollment opens. Employers and trainers who want to help build it, write to us too."
                es="Déjanos tu nombre y te avisamos cuando abra la inscripción. Si eres empleador o instructor y quieres ayudar a construirla, escríbenos también."
              />
            </p>
          </div>
          <a href={mailto("Black Lotus Academy enrollment")} className="btn-gold shrink-0 text-center">
            <T en="Get enrollment updates" es="Recibir avisos de inscripción" />
          </a>
        </div>
      </section>
    </div>
  );
}
