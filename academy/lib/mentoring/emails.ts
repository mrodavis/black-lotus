import { addDays, clock, shortDate } from "./logic.ts";

/** The reminder emails. Shared by the dashboard preview and the function that sends them. */
export interface Email { subject: string; text: string; html: string }

const SITE = "https://academy.theblacklotusfoundation.org/mentoring";
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const day = (d: string, lang: "en-US" | "es-US") =>
  new Intl.DateTimeFormat(lang, { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" }).format(Date.parse(`${d}T00:00:00Z`));

const p = (html: string, style = "") => `<p style="margin:0 0 14px;${style}">${html}</p>`;
const heading = (s: string) => `<h1 style="margin:0 0 14px;font-size:24px;line-height:1.25;">${esc(s)}</h1>`;
const button = (label: string) =>
  `<p style="margin:20px 0;"><a href="${SITE}" style="display:inline-block;background:#0A090C;color:#ffffff;padding:13px 22px;border-radius:8px;font-weight:bold;text-decoration:none;">${esc(label)}</a></p>`;
const frame = (lang: string, body: string, footer: string) => `<!DOCTYPE html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head>
<body style="margin:0;padding:0;background:#ECEBE7;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color:#1c1b1f;">
<tr><td style="background:#0A090C;color:#E0B450;padding:18px 24px;border-radius:12px 12px 0 0;font-family:Georgia,serif;letter-spacing:2px;">BLACK LOTUS</td></tr>
<tr><td style="background:#ffffff;padding:26px 24px;border-radius:0 0 12px 12px;overflow-wrap:anywhere;">${body}</td></tr>
<tr><td style="padding:16px 24px;font-size:14px;color:#5b5963;">${footer}</td></tr>
</table></td></tr></table></body></html>`;

export interface SessionInfo { firstName: string; mentorName: string; date: string; time: string | null; topic: string; openAction: string }

/** To a mentee, the day before. English first, then Spanish, like the sign-in email. */
export function sessionEmail(s: SessionInfo): Email {
  const at = s.time ? clock(s.time) : "";
  const mentor = s.mentorName.split(" ")[0];
  const en = {
    title: `Hi ${s.firstName}, your session is tomorrow`,
    when: `${day(s.date, "en-US")}${at ? ` at ${at}` : ""}, with ${s.mentorName}`,
    topic: s.topic && `We'll cover: ${s.topic}`,
    action: s.openAction && `Still open from last time: ${s.openAction}`,
    move: `Can't make it? Tell ${mentor} today so you can pick another time.`,
  };
  const es = {
    title: `Hola ${s.firstName}, tu sesión es mañana`,
    when: `${day(s.date, "es-US").replace(/^./, (c) => c.toUpperCase())}${at ? `, ${at}` : ""}, con ${s.mentorName}`,
    topic: s.topic && `Tema: ${s.topic}`,
    action: s.openAction && `Pendiente de la última vez: ${s.openAction}`,
    move: `¿No puedes ir? Avísale hoy a ${mentor} para buscar otra hora.`,
  };
  const lines = (x: typeof en) => [x.topic, x.action, x.move].filter(Boolean);
  const block = (x: typeof en) => p(`<strong>${esc(x.when)}</strong>`, "font-size:18px;") + lines(x).map((l) => p(esc(l))).join("");
  const off = "Don't want these? Turn them off on your mentoring page. / ¿No quieres estos correos? Desactívalos en tu página de mentoría.";
  return {
    subject: `Your mentoring session is tomorrow${at ? ` at ${at}` : ""} / Tu sesión es mañana`,
    text: [en, es].map((x) => [x.title, x.when, ...lines(x)].join("\n\n")).join("\n\n---\n\n") + `\n\n${SITE}\n\n${off}\n`,
    html: frame("en", `${heading(en.title)}${block(en)}${button("Open my page")}
<div lang="es" style="border-top:1px solid #ddd9cf;padding-top:20px;"><h2 style="margin:0 0 14px;font-size:20px;">${esc(es.title)}</h2>${block(es)}</div>`,
      `Don&#39;t want these? Turn them off on <a href="${SITE}" style="color:#5b5963;">your mentoring page</a>.<br><span lang="es">¿No quieres estos correos? Desactívalos en <a href="${SITE}" style="color:#5b5963;">tu página de mentoría</a>.</span>`),
  };
}

export interface WeekInfo {
  sessions: { name: string; date: string; time: string | null; topic: string }[];
  attention: { name: string; reasons: string[] }[];
}

/** To a mentor, Monday morning. Never includes private notes or what a check-in says. */
export function weeklyEmail(w: WeekInfo): Email {
  const n = w.sessions.length;
  const a = w.attention.length;
  const title = `Your week: ${n === 0 ? "no sessions booked" : n === 1 ? "1 session" : `${n} sessions`}${a ? `, ${a === 1 ? "1 person needs" : `${a} people need`} attention` : ""}`;
  const when = (s: WeekInfo["sessions"][number]) => `${day(s.date, "en-US")}${s.time ? ` at ${clock(s.time)}` : ""}`;
  const section = (h: string, rows: string) => `<h2 style="margin:22px 0 8px;font-size:18px;">${h}</h2>${rows}`;
  const row = (strong: string, rest: string) => `<p style="margin:0;padding:10px 0;border-top:1px solid #ddd9cf;"><strong>${esc(strong)}</strong><br>${rest}</p>`;
  return {
    subject: title,
    text: [
      title,
      "SESSIONS\n" + (w.sessions.map((s) => `${when(s)}: ${s.name}${s.topic ? `, ${s.topic}` : ""}`).join("\n") || "None booked this week."),
      "NEEDS ATTENTION\n" + (w.attention.map((x) => `${x.name}: ${x.reasons.join("; ")}`).join("\n") || "Nothing is waiting on you."),
      SITE,
    ].join("\n\n") + "\n",
    html: frame("en", heading(title)
      + section("Sessions", w.sessions.map((s) => row(s.name, esc(when(s) + (s.topic ? `. ${s.topic}` : "")))).join("") || p("None booked this week."))
      + section("Needs attention", w.attention.map((x) => row(x.name, x.reasons.map(esc).join("<br>"))).join("") || p("Nothing is waiting on you."))
      + button("Open the dashboard"),
      "You get this on Mondays because reminders are on. You can turn them off on your dashboard."),
  };
}

/** Invented people, for the preview and the sample a mentor sends to themself. */
export function sampleEmails(mentorName: string, today: string): { session: Email; weekly: Email } {
  return {
    session: sessionEmail({ firstName: "Devon", mentorName, date: addDays(today, 1), time: "18:00", topic: "Prepare for the OSHA 30 course", openAction: "Register for the course" }),
    weekly: weeklyEmail({
      sessions: [
        { name: "Devon Ellis", date: addDays(today, 1), time: "18:00", topic: "Prepare for the OSHA 30 course" },
        { name: "Marisol Vega", date: addDays(today, 3), time: null, topic: "Day-90 review" },
      ],
      attention: [{ name: "Terrence Hale", reasons: ["New check-in to read", `Action overdue since ${shortDate(addDays(today, -4))}: Send the invoice list`] }],
    }),
  };
}
