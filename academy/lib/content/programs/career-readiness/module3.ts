import { Lesson } from "@/types/lesson";

/**
 * Career Readiness, Modules 3 and 4: background checks, your rights,
 * interviews and keeping the job.
 *
 * Checked December 2026:
 * - FTC, "Using Consumer Reports: What Employers Need to Know": stand-alone
 *   written notice and written permission before a report; pre-adverse
 *   action notice with a copy of the report and "A Summary of Your Rights
 *   Under the Fair Credit Reporting Act"; adverse action notice naming the
 *   reporting company, the right to dispute, and a free report if requested
 *   within 60 days.
 * - NY Correction Law Article 23-A (nyc.gov/site/cchr/law/new-york-correction-law.page):
 *   section 750: private employers with ten or more employees, and public
 *   employers; section 752 two exceptions (direct relationship; unreasonable
 *   risk to property or the safety or welfare of specific individuals or the
 *   general public);
 *   section 753 eight factors; section 754 written reasons within 30 days
 *   of a request.
 * - NYC Commission on Human Rights, Fair Chance Act FAQs: employers with
 *   four or more employees (counting the owner and independent contractors)
 *   wait until after a conditional offer; never ask about non-pending
 *   arrests without conviction, ACDs, sealed convictions, violations,
 *   youthful offender outcomes; Fair Chance Process with a copy of the
 *   assessment and the record relied on and generally five business days to
 *   respond; exemptions for police and peace officers and jobs where law
 *   requires a check or bars certain records.
 * - NY Courts, Clean Slate Act page: effective November 16, 2024;
 *   misdemeanors sealed 3 years after sentencing or release, felonies 8
 *   years; most Class A felonies (drug offenses excepted) and sex offenses
 *   not sealed; courts have until November 16, 2027. LawNY: must not be on
 *   probation or parole or have charges pending; sealed records stay
 *   available to law enforcement, police hiring, gun licensing and jobs that
 *   require fingerprint checks, including work with children, the elderly or
 *   vulnerable adults.
 * - NYS DOL Federal Bonding Program: free fidelity bonds, $5,000 up to
 *   $25,000, six or twelve months, for people with records and other groups;
 *   requires a job offer; 24 to 48 hours.
 * - NY Executive Law 296(16): no NY employer may ask about or act on
 *   non-pending arrests that ended in the person's favor, youthful offender
 *   adjudications, or sealed records, with limited exceptions.
 * - NYS DOL minimum wage: $17.00 NYC, Long Island and Westchester; $16.00
 *   rest of state; no general increase on January 1, 2027.
 */

export const cr3: Lesson[] = [
  {
    slug: "how-background-checks-work",
    title: "How Background Checks Work",
    description:
      "What's in a background report, the steps an employer has to follow before using one against you, and how to fix a mistake.",
    duration: "20 min",
    objectives: [
      "Describe what an employment background report usually contains",
      "List the steps federal law requires before an employer acts on a report",
      "Get a copy of your own record and dispute errors",
      "Explain what a Federal Bonding Program bond is and how it helps",
    ],
    sections: [
      {
        heading: "What employers see, and the steps they must follow",
        blocks: [
          {
            type: "scenario",
            role: "Harborline offers you the job, \"pending a background check,\" and hands you a form to sign.",
            text: "You have a conviction from nine years ago. You don't know what the report will show, what happens if something on it is wrong, or whether they can just stop calling you back.",
            task: "Know how the process works so you can protect yourself at each step.",
          },
          {
            type: "paragraph",
            text: "Most employers who run checks hire a background screening company. The report can include criminal records, driving records (important for jobs where you drive), past employment and sometimes credit, depending on the job. Because these reports come from a company, the federal Fair Credit Reporting Act (FCRA) controls how they're used.",
          },
          {
            type: "table",
            caption: "What the FCRA requires an employer to do",
            columns: ["When", "What the employer must do"],
            rows: [
              ["Before getting the report", "Tell you in a separate written notice that they may get a report, and get your written permission"],
              ["Before rejecting you because of it", "Send a pre-adverse action notice with a copy of the report and \"A Summary of Your Rights Under the Fair Credit Reporting Act\""],
              ["After deciding", "Tell you, including the name and contact information of the screening company, that the company didn't make the decision, and your right to dispute errors and get a free copy within 60 days"],
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "The pre-adverse action notice is your chance to act. If the report is wrong, outdated, or shows something an employer isn't allowed to use, say so right away, in writing, and contact the screening company to dispute it.",
          },
          {
            type: "knowledge-check",
            question: "An employer wants to turn you down because of something in your background report. Under the FCRA, what must they give you first?",
            options: [
              "Nothing; they can just stop calling",
              "A copy of the report and a summary of your FCRA rights",
              "A phone call explaining their reasons",
              "A new job offer at lower pay",
            ],
            correctIndex: 1,
            explanation: "Before taking adverse action based on a report, the employer must give you a pre-adverse action notice with a copy of the report and the summary of your rights.",
            optionRationales: [
              "The FCRA requires notice before adverse action.",
              "Correct.",
              "A phone call alone doesn't meet the requirement.",
              "Not required and not what the law is about.",
            ],
          },
        ],
      },
      {
        heading: "Check your own record first, and the bond that reassures employers",
        blocks: [
          {
            type: "paragraph",
            text: "Don't wait for an employer to show you what's on your record. Get a copy yourself so there are no surprises and so you can catch errors: a case that was dismissed but still shows, the wrong charge, or someone else's record mixed with yours. In New York you can request your own criminal history record from the Division of Criminal Justice Services, and legal aid organizations and reentry programs can help you read it and fix problems for free.",
          },
          {
            type: "paragraph",
            text: "The Federal Bonding Program, run in New York by the State Department of Labor, gives employers a free fidelity bond that covers losses from employee theft or dishonesty for new hires who are often screened out, including people with convictions. Bonds start at $5,000 and can go up to $25,000, for six or twelve months, at no cost to you or the employer. You need a job offer to get one, but you can ask for an eligibility letter to bring to interviews.",
          },
          {
            type: "worked-example",
            title: "Getting ahead of the check",
            task: "Prepare before Harborline's background check comes back.",
            steps: [
              {
                move: "Request a copy of your own criminal history record and read it line by line.",
                why: "You can't correct what you haven't seen, and you'll know exactly what the employer will see.",
              },
              {
                move: "Take it to a legal aid office or reentry program if anything looks wrong or should be sealed.",
                why: "Errors and records that should have been sealed are common, and fixing them is work these offices do for free.",
              },
              {
                move: "Ask the Department of Labor for a Federal Bonding Program eligibility letter.",
                why: "It shows the employer you've thought about their concerns and that a free bond is available.",
              },
              {
                move: "Watch your mail and email after you sign the background check form.",
                why: "A pre-adverse action notice may give you only a few days to respond. Missing it means missing your chance.",
              },
            ],
            result: "You know what the report will say, errors are being fixed, and you have a bonding letter in hand.",
            takeaway: "See your record before the employer does, and be ready to respond fast.",
          },
          {
            type: "knowledge-check",
            question: "What does a Federal Bonding Program bond cost the job seeker?",
            options: ["$500", "Nothing", "A month's pay", "Whatever the employer decides"],
            correctIndex: 1,
            explanation: "The bond is free to both the job seeker and the employer.",
            optionRationales: ["It's free.", "Correct.", "It's free.", "It's free to the employer too."],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Know your own record." },
      {
        type: "list",
        ordered: true,
        items: [
          "Find out how to request your own New York criminal history record and what it costs.",
          "Find the legal aid or reentry organization nearest you that helps with records and sealing.",
          "Find your local Federal Bonding Program coordinator on the NYS Department of Labor website.",
        ],
      },
    ],
  },
  {
    slug: "your-rights-in-new-york",
    title: "Your Rights in New York",
    description:
      "Article 23-A, New York City's Fair Chance Act and the Clean Slate Act: what each one protects, and where each one stops.",
    duration: "26 min",
    objectives: [
      "Explain the rule in Article 23-A and its two exceptions",
      "Describe when NYC employers may ask about your record",
      "List records that NYC employers can never consider",
      "Explain what the Clean Slate Act seals and when",
    ],
    sections: [
      {
        heading: "Article 23-A: the statewide rule",
        blocks: [
          {
            type: "scenario",
            role: "You applied for jobs in Brooklyn and in Suffolk County.",
            text: "One application asked \"Have you ever been convicted of a crime?\" on the first page. Another employer told you after an interview that they \"don't hire people with records.\" You're not sure whether either one is allowed.",
            task: "Know which protections apply where.",
          },
          {
            type: "paragraph",
            text: "New York Correction Law Article 23-A sets the statewide rule for public employers and for private employers with ten or more employees: they may not deny you a job because of a past conviction unless there is a direct relationship between the offense and the specific job, or hiring you would involve an unreasonable risk to property or to the safety or welfare of specific people or the general public. Deciding that, employers must weigh eight factors. (In New York City, the Fair Chance Act applies these factors to employers with four or more employees.)",
          },
          {
            type: "table",
            caption: "The eight Article 23-A factors",
            columns: ["#", "Factor"],
            rows: [
              ["1", "New York's public policy of encouraging the employment of people with convictions"],
              ["2", "The specific duties of the job"],
              ["3", "Whether the offense affects your ability to do those duties"],
              ["4", "How much time has passed since the offense"],
              ["5", "Your age at the time of the offense"],
              ["6", "How serious the offense was"],
              ["7", "Evidence of rehabilitation and good conduct"],
              ["8", "The employer's legitimate interest in protecting property and people"],
            ],
          },
          {
            type: "paragraph",
            text: "For a covered employer, a blanket \"we don't hire people with records\" ignores that individual weighing. If you are turned down because of a conviction, you can ask in writing for the reasons, and the employer must give you a written statement within 30 days of your request.",
          },
          {
            type: "callout",
            variant: "info",
            text: "Factor 7 is where you have the most power. Certificates of completion, program letters, a steady work history since, a Certificate of Relief from Disabilities or a Certificate of Good Conduct: bring evidence of who you are now.",
          },
          {
            type: "knowledge-check",
            question: "Under Article 23-A, when can a covered New York employer deny a job because of a conviction?",
            options: [
              "Any time they want",
              "Only if there's a direct relationship to the job or an unreasonable risk, after weighing the eight factors",
              "Only for felonies",
              "Never, under any circumstances",
            ],
            correctIndex: 1,
            explanation: "Those are the two exceptions in section 752, and section 753 requires weighing the eight factors to apply them.",
            optionRationales: [
              "Blanket refusals ignore the law.",
              "Correct.",
              "The law covers misdemeanors and felonies alike.",
              "The two exceptions do allow it in some cases.",
            ],
          },
        ],
      },
      {
        heading: "NYC's Fair Chance Act and the Clean Slate Act",
        blocks: [
          {
            type: "paragraph",
            text: "In New York City, the Fair Chance Act adds more. Employers with four or more employees (counting the owner and independent contractors) may not ask about criminal history, in an application, an ad or an interview, until after they've made you a conditional offer. After the offer, if they want to withdraw it because of your record, they must follow the Fair Chance Process.",
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Do an individual assessment using the Article 23-A factors (and the city's factors for pending cases).",
              "Give you a copy of that assessment and the criminal history they relied on.",
              "Give you time to respond, generally at least five business days, with evidence or corrections.",
              "Tell you their final decision in writing.",
            ],
          },
          {
            type: "paragraph",
            text: "Some records can never be considered by NYC employers: arrests that didn't lead to a conviction and aren't pending, adjournments in contemplation of dismissal (ACDs), sealed convictions, convictions for violations such as disorderly conduct, and youthful offender outcomes. A few jobs are exempt, such as police and peace officer jobs and positions where a law requires a background check or bars certain records. Outside the city, New York's Human Rights Law also bars employers statewide from asking about or using arrests that ended in your favor, youthful offender outcomes, and sealed records, with limited exceptions.",
          },
          {
            type: "paragraph",
            text: "The Clean Slate Act took effect statewide on November 16, 2024. It seals eligible New York convictions automatically: misdemeanors three years after sentencing or release from incarceration, whichever is later, and felonies after eight years, as long as there's no new conviction, no pending charge, and you're not on probation or parole. Most Class A felonies and sex offenses are not sealed, though Class A drug offenses can be. The courts have until November 16, 2027 to finish sealing older records, so check whether yours has been sealed yet. Sealed records stay visible to police and courts, and in some hiring, such as police jobs, gun licenses and jobs that require fingerprint checks, including work with children, the elderly or vulnerable adults.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Can a NYC employer with 10 workers consider it?",
            prompt: "Sort each item for a construction laborer job in New York City, after a conditional offer.",
            buckets: [
              { id: "maybe", label: "May consider, using the Fair Chance Process" },
              { id: "never", label: "Can never consider" },
            ],
            items: [
              { id: "1", text: "A felony conviction from six years ago that hasn't been sealed", bucket: "maybe" },
              { id: "2", text: "An arrest that was dismissed", bucket: "never" },
              { id: "3", text: "An ACD (adjournment in contemplation of dismissal)", bucket: "never" },
              { id: "4", text: "A disorderly conduct violation", bucket: "never" },
              { id: "5", text: "A sealed conviction", bucket: "never" },
              { id: "6", text: "A misdemeanor conviction from last year", bucket: "maybe" },
              { id: "7", text: "A youthful offender adjudication", bucket: "never" },
            ],
            explanation:
              "Unsealed convictions can be considered after an offer, but only through the Fair Chance Process and the Article 23-A factors. Dismissed arrests, ACDs, violations, sealed records and youthful offender outcomes are off limits.",
          },
          {
            type: "knowledge-check",
            question: "A NYC contractor with 12 employees asks about convictions on the first page of its application. Is that allowed?",
            options: [
              "Yes, any employer can ask",
              "No; under the Fair Chance Act they must wait until after a conditional offer",
              "Yes, because it's construction",
              "Only if the application is online",
            ],
            correctIndex: 1,
            explanation: "NYC employers with four or more employees can't ask about criminal history until after a conditional offer, unless the job is exempt.",
            optionRationales: [
              "Not in NYC for employers this size.",
              "Correct.",
              "Construction jobs aren't exempt as a category.",
              "The rule applies to every kind of application.",
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "This lesson is general information, not legal advice, and it was checked in December 2026. Laws change and every case is different. If you think an employer broke these rules, contact the NYC Commission on Human Rights (call 311), the NYS Division of Human Rights, or a legal aid organization, and act quickly because deadlines apply.",
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Read the sources yourself." },
      {
        type: "list",
        ordered: true,
        items: [
          "Find the NYC Commission on Human Rights Fair Chance Act page and read its FAQ for job seekers.",
          "Find the New York courts' Clean Slate Act page and write down the waiting period for your situation.",
          "Write down three pieces of evidence of rehabilitation you could bring to an employer (factor 7).",
        ],
      },
    ],
  },
  {
    slug: "talking-about-your-record",
    title: "Talking About Your Record",
    description:
      "A short, honest answer you can say calmly, and when you'll be expected to give it.",
    duration: "18 min",
    objectives: [
      "Know when an employer is likely to ask, inside and outside NYC",
      "Write a three-part answer about your record",
      "Practice saying it out loud in under a minute",
      "Keep the conversation on the job you're applying for",
    ],
    sections: [
      {
        heading: "Three parts, under a minute",
        blocks: [
          {
            type: "scenario",
            role: "After Harborline's conditional offer, Denise from the office calls and says, \"The background check came back. Can you tell me about the conviction?\"",
            text: "Your heart is pounding. You want to explain everything, the circumstances, what really happened, why it wasn't all your fault. Or you want to say as little as possible and hope she moves on.",
            task: "Give an answer that's honest, short and points forward.",
          },
          {
            type: "paragraph",
            text: "In New York City, most employers can only ask after a conditional offer. Outside the city, or with employers too small for the Fair Chance Act, the question may come earlier, in an application or an interview. Either way, prepare the same answer, so you never have to make it up under pressure.",
          },
          {
            type: "table",
            caption: "A three-part answer",
            columns: ["Part", "What it does", "Example"],
            rows: [
              ["What happened", "One honest sentence. No details you don't need.", "\"Nine years ago I was convicted of a felony drug charge.\""],
              ["What you did about it", "Responsibility and change, in concrete terms.", "\"I served my time, finished my GED and a maintenance training program, and I've worked steadily since.\""],
              ["Why you're ready now", "Back to the job.", "\"I've got my OSHA 10, two years of demolition work, and I'm ready to show up and learn every day.\""],
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Don't argue the case, blame others, or give a long story. It's not what the employer is deciding. Short and steady tells them you've moved forward. And before you disclose anything, find out whether the conviction has been sealed: in New York, employers generally can't ask about sealed records, and you don't have to bring them up.",
          },
          {
            type: "knowledge-check",
            question: "Which is the strongest way to begin your answer?",
            options: [
              "\"It's a long story, and it really wasn't my fault...\"",
              "\"Nine years ago I was convicted of a felony drug charge.\"",
              "\"I'd rather not talk about it.\"",
              "\"Everyone has a record these days.\"",
            ],
            correctIndex: 1,
            explanation: "One honest, plain sentence sets a calm tone and lets you move quickly to what you've done since.",
            optionRationales: [
              "Excuses make the answer about the past, not the job.",
              "Correct.",
              "Refusing to answer usually ends the conversation.",
              "Minimizing comes across as not taking it seriously.",
            ],
          },
        ],
      },
      {
        heading: "Practice until it's steady",
        blocks: [
          {
            type: "worked-example",
            title: "Writing and rehearsing your answer",
            task: "Get your answer ready before the call comes.",
            steps: [
              {
                move: "Write one sentence for each part: what happened, what you did, why you're ready.",
                why: "Three sentences is short enough to remember and long enough to answer the question.",
              },
              {
                move: "Read it out loud and time it. Cut until it's under a minute.",
                why: "Nerves make people ramble. A rehearsed short answer doesn't.",
              },
              {
                move: "Practice with someone you trust, and have them ask a follow-up question.",
                why: "Employers often ask one more thing. Practicing the follow-up keeps you steady.",
              },
              {
                move: "Have your evidence ready: certificates, program letters, a bonding letter.",
                why: "Being able to say \"I can send you my certificates today\" makes rehabilitation concrete.",
              },
            ],
            result: "A practiced, honest answer under a minute, with documents to back it up.",
            takeaway: "Write it, time it, practice it, and back it with paper.",
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "Put the answer in order",
            prompt: "Arrange these sentences into a strong answer.",
            items: [
              { id: "a", text: "\"Six years ago I was convicted of burglary.\"" },
              { id: "b", text: "\"While I was inside I completed a carpentry program, and since coming home I've worked for a cleanout company for three years.\"" },
              { id: "c", text: "\"I have my OSHA 10 and SST card, and my supervisor there will tell you I've never missed a day.\"" },
              { id: "d", text: "\"I'm ready to bring that to your crew.\"" },
            ],
          },
          {
            type: "knowledge-check",
            question: "Your answer runs three minutes when you practice it. What should you do?",
            options: [
              "Keep it; more detail is better",
              "Cut it to under a minute, keeping one sentence on what happened and the rest on what you've done and why you're ready",
              "Skip practicing and improvise",
              "Leave out the conviction entirely",
            ],
            correctIndex: 1,
            explanation: "Short answers keep the focus on the present and the job.",
            optionRationales: [
              "Long answers usually drift into the past.",
              "Correct.",
              "Improvising under pressure is how people ramble.",
              "Being honest matters, and the employer has already seen the record.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Make your answer real." },
      {
        type: "list",
        ordered: true,
        items: [
          "Write your three-part answer.",
          "Time yourself saying it out loud, and cut it to under a minute.",
          "Practice it with a mentor, counselor or friend, and ask them to add one follow-up question.",
        ],
      },
    ],
  },
];

export const cr4: Lesson[] = [
  {
    slug: "the-trades-interview",
    title: "The Trades Interview",
    description:
      "Often it's ten minutes in a trailer or at a truck. What to bring, what they ask, and what to ask them.",
    duration: "18 min",
    objectives: [
      "Prepare for an informal trades interview",
      "Answer the questions foremen ask most",
      "Ask questions that show you're serious",
      "Follow up after the interview",
    ],
    sections: [
      {
        heading: "What they're really asking",
        blocks: [
          {
            type: "scenario",
            role: "Andre, the foreman, tells you to meet him at the Hempstead site at 2:30 for a quick talk.",
            text: "There's no office, just the job trailer. You're not sure whether to dress up, what to bring, or what he'll ask.",
            task: "Walk in ready for the interview a foreman actually gives.",
          },
          {
            type: "paragraph",
            text: "A trades interview is usually short and practical. The foreman is deciding whether you'll show up, work safely, take direction, and get along with the crew. Dress clean and ready to work: work pants, boots, a plain shirt. Bring your resume, your cards, and your ID. Be ten minutes early.",
          },
          {
            type: "table",
            caption: "Common questions and what they're checking",
            columns: ["They ask", "They want to know", "A strong answer includes"],
            rows: [
              ["\"How are you getting here every day?\"", "Reliability", "A real plan: your car, a ride, the train and how long it takes"],
              ["\"What tools can you run?\"", "Skill", "Specific tools and what you used them for, and what you haven't used yet"],
              ["\"Ever been hurt on a job?\" or \"What do you do if something's unsafe?\"", "Safety attitude", "That you speak up and follow the rules, with an example"],
              ["\"Can you start at 7 and stay late sometimes?\"", "Availability", "An honest answer, including any limits"],
              ["\"Why construction?\"", "Whether you'll stick", "A real reason and where you want to be in a few years"],
            ],
          },
          {
            type: "knowledge-check",
            question: "Andre asks if you can run a circular saw. You've used one twice. What's the best answer?",
            options: [
              "\"Yes, I'm an expert.\"",
              "\"I've used one a couple of times for rough cuts, I know the safety basics, and I'd like more practice.\"",
              "\"No.\"",
              "\"Anyone can run a saw.\"",
            ],
            correctIndex: 1,
            explanation: "Honest about your level, specific, and shows you know safety and want to learn.",
            optionRationales: [
              "Overstating it gets found out on day one.",
              "Correct.",
              "Undersells real experience.",
              "Comes across as careless about safety.",
            ],
          },
        ],
      },
      {
        heading: "Your questions, and after",
        blocks: [
          {
            type: "list",
            items: [
              "\"What would my first few weeks look like?\"",
              "\"What's the pay, and when is payday?\"",
              "\"What tools and PPE do I need to bring?\"",
              "\"Is there a chance to move up, or to get into an apprenticeship?\"",
            ],
          },
          {
            type: "paragraph",
            text: "Asking about pay is fine in a trades interview; just don't make it your first question. Before you leave, thank them and ask when you'll hear back. If you don't hear by then, call once.",
          },
          {
            type: "worked-example",
            title: "Closing the interview",
            task: "End the conversation with Andre on a strong note.",
            steps: [
              {
                move: "Shake hands, thank him by name.",
                why: "Using his name shows you were paying attention.",
              },
              {
                move: "Restate your interest in one sentence: \"I'd really like to work on your crew.\"",
                why: "Foremen hire people who want the job, not people who seem to be shopping around.",
              },
              {
                move: "Ask: \"When should I expect to hear from you?\"",
                why: "Gives you a date to follow up and shows you're organized.",
              },
              {
                move: "If you said you'd send something (a card copy, a reference), send it the same day.",
                why: "Doing what you said, quickly, is a preview of how you'll work.",
              },
            ],
            result: "Andre remembers your name, knows you want the job, and you know when to follow up.",
            takeaway: "Thank, restate, ask when, and deliver what you promised the same day.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Bring it or leave it?",
            prompt: "Sort what to bring to a site interview.",
            buckets: [
              { id: "bring", label: "Bring" },
              { id: "leave", label: "Leave it" },
            ],
            items: [
              { id: "1", text: "Copies of your resume", bucket: "bring" },
              { id: "2", text: "OSHA and SST cards", bucket: "bring" },
              { id: "3", text: "Photo ID", bucket: "bring" },
              { id: "4", text: "A friend who wants to wait with you", bucket: "leave" },
              { id: "5", text: "Work boots on your feet", bucket: "bring" },
              { id: "6", text: "Earbuds in", bucket: "leave" },
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Rehearse." },
      {
        type: "list",
        ordered: true,
        items: [
          "Write your answer to each of the five common questions.",
          "Pick two questions you'll ask the foreman.",
          "Do a practice interview with someone, standing up, in work clothes.",
        ],
      },
    ],
  },
  {
    slug: "keeping-the-job",
    title: "Keeping the Job: Your First 90 Days",
    description:
      "Showing up, calling out the right way, reading your pay stub, and knowing what you're owed.",
    duration: "20 min",
    objectives: [
      "Handle lateness and absences the way crews expect",
      "Read a pay stub and check your hours",
      "State New York's minimum wage and the basic overtime rule",
      "Recognize wage theft and know where to report it",
    ],
    sections: [
      {
        heading: "The habits that keep you on the crew",
        blocks: [
          {
            type: "scenario",
            role: "It's your third week at Harborline. Your ride falls through at 6:15 a.m.",
            text: "You'll be at least an hour late. You're embarrassed and think about just not going in today and explaining tomorrow.",
            task: "Handle it in a way that protects the job.",
          },
          {
            type: "paragraph",
            text: "The first 90 days are when a crew decides whether you're staying. Most new hires who lose a job don't lose it over skill. They lose it over showing up late without calling, disappearing for a day, phones on the job, or not taking direction.",
          },
          {
            type: "worked-example",
            title: "When you're going to be late",
            task: "Your ride fell through and you'll be an hour late.",
            steps: [
              {
                move: "Call your foreman before the shift starts. Not a text unless that's what he's told you to do.",
                why: "A call before start time lets him plan the day. Silence makes him wonder if you're coming at all.",
              },
              {
                move: "Say what happened in one sentence and when you'll be there: \"My ride fell through. I'm taking the train and I'll be there by 8:15.\"",
                why: "A specific time is a commitment he can plan around.",
              },
              {
                move: "Get there when you said, ready to work.",
                why: "Keeping the second promise repairs most of the first one.",
              },
              {
                move: "Fix the problem: line up a backup ride or route.",
                why: "Once is life. Twice is a pattern a foreman notices.",
              },
            ],
            result: "You're late once, he knew ahead of time, and it doesn't happen again.",
            takeaway: "Call before start, give a time, keep it, fix the cause.",
          },
          {
            type: "knowledge-check",
            question: "You're sick and can't work tomorrow. What's best?",
            options: [
              "Don't show up and explain later",
              "Call your foreman as early as you can, before the shift, and follow the company's call-out rule",
              "Ask a coworker to mention it",
              "Text at noon",
            ],
            correctIndex: 1,
            explanation: "Early, direct notice through the channel the company uses is what keeps an absence from becoming a problem.",
            optionRationales: [
              "No-call, no-show is the fastest way to lose a new job.",
              "Correct.",
              "Your foreman should hear it from you.",
              "Too late to help him plan the day.",
            ],
          },
        ],
      },
      {
        heading: "Your pay and your rights",
        blocks: [
          {
            type: "paragraph",
            text: "New York requires employers to give you a written notice of your pay rate when you're hired and a pay stub (wage statement) with every paycheck showing your hours, rates, gross pay, deductions and net pay. Keep your own record of the hours you work, with start and end times, and compare it to every stub.",
          },
          {
            type: "table",
            caption: "Basics to know (New York, December 2026)",
            columns: ["Topic", "The rule"],
            rows: [
              ["Minimum wage", "$17.00 an hour in New York City, Long Island and Westchester; $16.00 in the rest of the state. It can change, so check dol.ny.gov for the current rate."],
              ["Overtime", "Most hourly workers get 1.5 times their regular rate for hours over 40 in a workweek"],
              ["Pay stubs", "Required with every payment, showing hours, rates and deductions"],
              ["Sick leave", "New York workers earn at least 1 hour of sick leave for every 30 hours worked, paid at most employers"],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "Being paid in cash with no stub, not being paid for all your hours, or being told you're an \"independent contractor\" while the company controls your schedule and tools can all be signs of wage theft or misclassification. You can file a wage complaint with the NYS Department of Labor, and legal aid organizations can help. Keep your own hour records; they're your evidence.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Check your stub",
            prompt: "Match each line on a pay stub to what it means.",
            items: [
              { id: "1", text: "Gross pay", match: "What you earned before anything was taken out" },
              { id: "2", text: "Net pay", match: "What actually lands in your account" },
              { id: "3", text: "OT hours", match: "Hours over 40 in the week, paid at 1.5 times" },
              { id: "4", text: "FICA", match: "Social Security and Medicare taxes" },
              { id: "5", text: "Rate", match: "Your hourly pay" },
            ],
          },
          {
            type: "knowledge-check",
            question: "You worked 46 hours last week at $20 an hour. About what should your gross pay be?",
            options: ["$920", "$980", "$1,380", "$800"],
            correctIndex: 1,
            explanation: "40 × $20 = $800, plus 6 overtime hours × $30 = $180, for $980.",
            optionRationales: [
              "That's 46 hours at the regular rate, with no overtime premium.",
              "Correct.",
              "That would be all 46 hours at time and a half.",
              "That leaves out the 6 overtime hours.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Set up your system." },
      {
        type: "list",
        ordered: true,
        items: [
          "Set up a simple way to log your hours every day: a notebook or a notes app with start and end times.",
          "Write down a backup way to get to work if your main ride falls through.",
          "Find the NYS Department of Labor's page on filing a wage complaint and save the link.",
        ],
      },
    ],
  },
];
