/**
 * Timed-test passages: workplace writing from Harborline Builders, a
 * fictional general contractor on Long Island. Every person, number, and
 * address is made up (phone numbers use the fictional 555-01xx range; email
 * addresses use the reserved .example domain). Plain keyboard characters
 * only, so every character can be typed on a standard US keyboard.
 */
import { shuffle } from "./rng";

export type TopicId = "jobsite" | "office" | "customer-service" | "email";

export const TOPICS: { id: TopicId; label: string; blurb: string }[] = [
  { id: "jobsite", label: "Job site", blurb: "Crew routines, safety, tools, and materials" },
  { id: "office", label: "Office and dispatch", blurb: "Scheduling, estimates, permits, and invoices" },
  { id: "customer-service", label: "Customer service", blurb: "Helping homeowners on the phone and at the door" },
  { id: "email", label: "Professional email", blurb: "Messages to customers, crews, and suppliers" },
];

export interface Passage {
  id: string;
  topic: TopicId;
  text: string;
}

const P = (id: string, topic: TopicId, text: string): Passage => ({ id, topic, text: text.replace(/\s+/g, " ").trim() });

export const PASSAGES: Passage[] = [
  /* --------------------------------- Job site --------------------------------- */
  P("js-01", "jobsite", `Harborline Builders runs three crews on a typical week: a framing crew, a finish crew, and a small team that handles demolition and cleanouts. Each crew has a foreman who meets the superintendent at 6:45 every morning to go over the day. They talk about deliveries, inspections, and any hazards on site. By the time the crews start at 7:00, every worker should know what they are building and where the materials are.`),
  P("js-02", "jobsite", `Every shift on a Harborline site starts with a short toolbox talk. The foreman picks one hazard, such as ladders, silica dust, or heat, and spends five minutes on it. Workers are encouraged to ask questions and point out anything that looks unsafe. The talk is logged with the date, the topic, and the names of everyone who attended. Five minutes a day adds up to a crew that thinks about safety without being reminded.`),
  P("js-03", "jobsite", `A lumber delivery is checked before the driver leaves. The foreman compares the packing slip to the order, counts the bundles, and looks for split or badly warped boards. Anything missing or damaged is written on the slip and photographed. The lumber is stacked on blocks, off the ground, and covered if rain is in the forecast. A careful check at the truck saves a trip back to the yard later.`),
  P("js-04", "jobsite", `Ladders are inspected before every use. Workers look for cracked rails, loose rungs, and missing feet, and any damaged ladder is tagged and taken out of service. An extension ladder is set with its feet about one foot out for every four feet up, and it extends three feet past the landing. Workers face the ladder, keep both hands free for climbing, and send tools up on a rope.`),
  P("js-05", "jobsite", `At the end of each day, the crew spends fifteen minutes cleaning up. Scrap goes in the dumpster, nails and screws are swept from walkways, and cords are coiled and put away. Open holes in the floor are checked to make sure their covers are secure and marked. A clean site is a safer site, and it shows the homeowner that the crew respects their property.`),
  P("js-06", "jobsite", `Power tools stay in good shape because the crew treats them well. Blades are changed when they get dull, not after they start burning the wood. Cords with cuts or missing ground pins are thrown away instead of taped. Batteries are charged overnight so the morning starts on time. When a tool breaks, the worker tells the foreman right away so it can be repaired or replaced before someone else picks it up.`),
  P("js-07", "jobsite", `New workers at Harborline spend their first weeks working beside an experienced carpenter. They carry material, hold the end of the tape, and learn the names of every part of a wall. They also learn the habits that matter most: showing up early, wearing their safety glasses, and asking before they guess. Most new hires say the hardest part is not the work but learning to see what needs doing next.`),
  P("js-08", "jobsite", `Before a wall is raised, the crew checks that it is square by measuring both diagonals. If the numbers match, the sheathing goes on. If they do not, the top plate is pushed until they do. Raising a wall takes enough people to control it, and it is braced the moment it stands. A wall that is square and braced makes every trade that follows faster and easier.`),
  P("js-09", "jobsite", `Cutting concrete or brick throws off fine dust that can damage the lungs over time. Harborline crews use saws with water at the blade or a vacuum attached, and they never dry sweep the dust that is left. On jobs that call for it, workers wear fitted respirators. The rules can feel slow on a busy day, but the crew knows that lungs do not heal.`),
  P("js-10", "jobsite", `When the building inspector arrives, the foreman walks the site with them and answers their questions. The permit and approved plans are kept in a weatherproof box near the entrance. If the inspector finds a problem, the foreman writes down exactly what needs to change and when the inspector will return. Passing inspections on the first visit keeps the job on schedule.`),

  /* ---------------------------- Office and dispatch ---------------------------- */
  P("of-01", "office", `Good morning, Harborline Builders, this is Dana speaking. How can I help you? Every call to the office starts the same way: a greeting, the company name, and your own name. Callers want to know right away that they reached the right place and that a real person is listening. A calm, friendly tone sets up the rest of the call, even when every line is ringing.`),
  P("of-02", "office", `When a new customer calls, the office takes down their name, phone number, the job site address, and a short description of the work. Then the scheduler books an estimate visit with one of the project managers. Before hanging up, the scheduler reads back the date, the time, and the address. A wrong house number on the call sheet can send a project manager across town for nothing.`),
  P("of-03", "office", `Every estimate goes out with a number, such as HB-24817, so it can be tracked from the first call to the final invoice. When a customer signs, the office enters the estimate number on the work order, collects the deposit, and checks whether the job needs a permit. Keeping the number on every document means anyone in the office can find the whole history of a job in seconds.`),
  P("of-04", "office", `Permits are part of many jobs, from decks to basement framing. The office manager fills out the application, attaches the plans, and pays the fee to the town building department. While the permit is pending, the job cannot start. Once it is approved, the permit number is added to the work order and a copy goes to the foreman, who keeps it on site for the inspector.`),
  P("of-05", "office", `Dispatch is a puzzle that changes every morning. A crew may finish early, a delivery may be late, or rain may push an outdoor job to another day. The dispatcher checks the weather, the deliveries, and the crew list, then calls each foreman before 6:30 with any changes. Customers whose jobs move get a call as early as possible, along with a new date.`),
  P("of-06", "office", `The office keeps a clean, organized work area. Signed contracts and checks waiting to be deposited go in a locked drawer, not on the desk. Files are labeled with the customer name and estimate number. Computer screens lock when someone steps away. These small habits protect customer information and make it easy for anyone to cover the office on a busy day.`),
  P("of-07", "office", `A phone message is only useful if the person who reads it can act on it. Every message taken at Harborline includes the caller's full name, callback number, job address, the best time to reach them, and a short summary of the request. The person taking it writes the date, the time, and their initials. A message that says only "call Maria" can waste half an hour.`),
  P("of-08", "office", `At the end of each job, the office prepares the invoice. It lists the work completed, any change orders the customer signed, the deposit already paid, and the balance due. The office manager checks every line against the work order and the foreman's notes before it goes out. A clear, accurate invoice gets paid faster and prevents uncomfortable phone calls later.`),
  P("of-09", "office", `Timesheets are due every Friday by noon. Each foreman reviews the hours for their crew, checks that start and end times look right, and signs off. The office enters the hours into the payroll system and flags any overtime. Workers can ask the office for a copy of their hours at any time. Accurate timesheets mean everyone is paid correctly and on time.`),
  P("of-10", "office", `Suppliers are part of the team. The office keeps a list of the lumber yard, the electrical supply house, and the dumpster company, with account numbers and the names of the people who handle Harborline's orders. Orders are placed by email so there is a written record. When a delivery is late or wrong, the office calls right away and asks for a new delivery time.`),

  /* ----------------------------- Customer service ----------------------------- */
  P("cs-01", "customer-service", `Good customer service begins with listening. When a homeowner explains a problem, let them finish before you respond. Take notes as they talk so you do not have to ask them to repeat themselves. Then restate the problem in your own words: "So the crew left a pile of scrap by the garage, and you need it gone before the weekend." They know you understood, and you know you have the facts right.`),
  P("cs-02", "customer-service", `People remember how a conversation made them feel. A warm greeting, a patient tone, and a sincere thank-you at the end can make even a frustrating call feel worthwhile. Smiling while you talk on the phone changes the sound of your voice. Use the customer's name, skip the trade jargon, and explain each step in plain language. Small courtesies build a reputation that brings in the next job.`),
  P("cs-03", "customer-service", `Not every question has an answer you know. When that happens, say so honestly and explain what you will do to find out. You might say, "That is a good question. Let me check with the project manager and call you back by the end of the day." Then follow through. A promise kept builds trust, and a promise forgotten undoes all the good work of the call.`),
  P("cs-04", "customer-service", `Placing a caller on hold is sometimes necessary, but it should never be a surprise. Ask first: "May I place you on a brief hold while I look that up?" Wait for the answer. If the hold lasts longer than a minute, come back on the line, thank the caller for waiting, and give an update. Before transferring a call, tell the caller who they will speak with.`),
  P("cs-05", "customer-service", `Working in someone's home means being a guest. Crew members knock and introduce themselves, wear shoe covers when they walk through finished rooms, and ask before using a bathroom or moving furniture. They protect floors with drop cloths and keep music off unless the homeowner says it is fine. Customers often remember how the crew treated their home longer than they remember the work itself.`),
  P("cs-06", "customer-service", `A complaint is useful information. When a customer takes the time to tell you something went wrong, thank them for letting you know. Apologize for their experience, even if you were not the one who made the mistake. Write down exactly what happened and what they would like done. Then make sure the right person follows up, and check back to see that the problem was solved.`),
  P("cs-07", "customer-service", `Customers sometimes ask for things the crew cannot do, such as adding work without a change order or starting before the permit is approved. Instead of a flat no, explain why and offer what you can: a quick written change order, a call from the project manager, or the earliest possible start date. People accept a no much better when they understand the reason.`),
  P("cs-08", "customer-service", `Some callers speak quickly, some speak softly, and some are calling from a noisy street. When you cannot understand a detail, ask politely for it again, and spell back names and street addresses to confirm them. Use phrases such as "B as in boy" to avoid mix-ups. A minute spent confirming an address can save a crew from driving to the wrong town.`),
  P("cs-09", "customer-service", `When a job runs late, the customer should hear it from you before they notice it themselves. Call early, explain what happened in plain words, and give a new date you can stand behind. Do not blame the weather, the supplier, or another crew. Customers who are kept informed are much more patient than customers who are left to wonder why no one showed up.`),
  P("cs-10", "customer-service", `Staying calm under pressure is a skill that improves with practice. When the phones are ringing and a homeowner is upset, take one task at a time and finish it before starting the next. Breathe, keep your voice steady, and focus on what you can do right now. A calm voice on the phone often calms the person on the other end, too.`),

  /* ---------------------------- Professional email ---------------------------- */
  P("em-01", "email", `Hi Ms. Johnson, Thank you for choosing Harborline Builders. Your deck project is confirmed to start on Tuesday, and the crew will arrive at 8:00 a.m. Please move any vehicles out of the driveway the night before so the lumber can be delivered. If you have pets, we ask that they stay inside while the crew is working. Please call me at (516) 555-0142 with any questions. Best regards, Dana`),
  P("em-02", "email", `Hello team, This is a reminder that the office will close at 2:00 p.m. on Friday for the quarterly safety meeting. Please make sure your crew's timesheets are turned in by noon, and let me know by Wednesday if any job needs to move because of the early close. The meeting will be held in the shop, and lunch will be provided. Thank you, Denise`),
  P("em-03", "email", `Dear Mr. Alvarez, Thank you for meeting with Marcus on Monday. Your estimate for the basement framing, number HB-24817, is attached. It includes all labor and materials, the permit fee, and a final cleanup. To schedule the work, please sign the estimate and return it with the deposit. We will apply for the permit as soon as we receive it. Sincerely, Dana Price`),
  P("em-04", "email", `Hi Marcus, Could you please check the trailer before the end of the day? We are running low on 16d nails and construction adhesive. If either item is below the reorder point, please add it to the order sheet so I can place the order with the supply house tomorrow morning. Thank you for keeping an eye on it. Dana`),
  P("em-05", "email", `Good afternoon Andre, The homeowner at the Freeport job, Mr. Daniel Lee, called this morning asking whether the crew can finish the garage wall by Thursday. He would like a call back at (516) 555-0113 after 2:00 p.m. today. He also asked whether the dumpster can be moved to the side yard. Please let me know what you tell him so I can update the notes. Thanks, Dana`),
  P("em-06", "email", `Hello Northside Lumber, Please deliver the following to our job at 412 Merrick Road, Freeport, on Wednesday morning: twenty 2x10x16, forty precut studs, and twelve sheets of half-inch CDX. Our account number is 30418. The foreman, Andre Ruiz, will meet the truck and can be reached at (516) 555-0129. Please confirm the delivery window by reply. Thank you, Dana Price, Harborline Builders`),
  P("em-07", "email", `Hi Angela, Thank you for covering the phones on Wednesday while I was at the permit office. Everything was in great shape when I came back, and two customers mentioned how helpful you were. I am happy to return the favor anytime. Please let me know if there is a day next month when you would like me to cover for you. Best, Dana`),
  P("em-08", "email", `Hello Ms. Nguyen, Good news: the town approved the permit for your deck this morning. The permit number is BP26-417305, and a copy is attached for your records. Our crew will start on Monday at 7:30 a.m. as planned. The inspector will visit after the footings are dug, and we will let you know that date as soon as it is set. Kind regards, Dana`),
  P("em-09", "email", `Dear Denise, I am writing to request a personal day next Friday for a family appointment. I have already asked Kim to cover the phones, and the schedule for that day is light. I will make sure all of Thursday's calls are returned and the timesheets are entered before I leave. Please let me know if this works for the office. Thank you, Dana`),
  P("em-10", "email", `Dear Mr. Romero, We are sorry that our crew arrived later than scheduled on Tuesday. A delivery delay held up the morning, and we should have called you sooner. We have shared your feedback with the team so that customers are always told about a delay right away. Thank you for your patience, and please let us know if anything else about the job falls short. Sincerely, Dana Price`),
];

/**
 * Text for a test: passages from the topic (or all topics), least recently
 * used first, joined with single spaces, until at least `minChars` long.
 */
export function buildTestText(topic: TopicId | "mixed", minChars: number, recent: string[], r: () => number): { text: string; ids: string[] } {
  const pool = PASSAGES.filter((p) => topic === "mixed" || p.topic === topic);
  const fresh = pool.filter((p) => !recent.includes(p.id));
  const used = pool.filter((p) => recent.includes(p.id)).sort((a, b) => recent.indexOf(a.id) - recent.indexOf(b.id));
  const shuffled = shuffle(r, fresh);
  const order = [...shuffled, ...used];
  const ids: string[] = [];
  let text = "";
  let i = 0;
  while (text.length < minChars && order.length) {
    const p = order[i % order.length];
    text = text ? `${text} ${p.text}` : p.text;
    ids.push(p.id);
    i++;
  }
  return { text, ids };
}
