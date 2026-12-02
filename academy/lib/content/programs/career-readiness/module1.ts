import { Lesson } from "@/types/lesson";

/**
 * Career Readiness, Modules 1 and 2: resume, documents, and finding work.
 *
 * Checked December 2026:
 * - NYS DOL "Become an Apprentice" (dol.ny.gov/apprenticeship/become-apprentice):
 *   paid on-the-job training plus related instruction, usually evenings;
 *   age 18, or 16-17 with parental approval; one to six years by trade;
 *   openings via local apprenticeship offices, the DOL's current
 *   opportunities page, the NYS Job Bank and active sponsors.
 * - USCIS Form I-9 acceptable documents: one List A document, or one
 *   List B plus one List C document.
 */

export const cr1: Lesson[] = [
  {
    slug: "a-resume-for-the-trades",
    title: "A Resume for the Trades",
    description:
      "One page that shows a contractor you can show up, work safely and learn. Including what to do with gaps and work you did off the books or inside.",
    duration: "24 min",
    objectives: [
      "Write a one-page resume that leads with skills, cards and tools",
      "List informal, cash and day-labor work honestly",
      "Describe work and training done while incarcerated without lying or overexplaining",
      "Choose references who can speak to your work",
    ],
    sections: [
      {
        heading: "What a contractor reads first",
        blocks: [
          {
            type: "scenario",
            role: "You're applying to Harborline Builders for a laborer job.",
            text: "You've done demolition and cleanup for cash for two years, and before that you worked in the kitchen and on the maintenance crew at a correctional facility. You have an OSHA 10 card and a driver's license. You don't have a resume, and the one template you found online asks for an 'objective statement' and a college.",
            task: "Build a resume that gets a callback for trades work.",
          },
          {
            type: "paragraph",
            text: "A foreman or office manager looks at a trades resume for about thirty seconds. In that time they want to know four things: can you get to the job, are you safe, what can you do, and will you show up. Put those at the top. Nobody hiring a laborer needs an objective statement.",
          },
          {
            type: "table",
            caption: "A one-page trades resume, top to bottom",
            columns: ["Section", "What goes in it"],
            rows: [
              ["Name and contact", "Name, phone number with voicemail set up, a plain email address, and your town. No full street address needed."],
              ["Licenses and cards", "Driver's license (and class), OSHA 10 or 30, NYC SST card, flagger card, forklift, first aid. Include dates."],
              ["Skills and tools", "Concrete things: demolition, framing, drywall, power tools you can run, reading a tape, loading a truck."],
              ["Work experience", "Most recent first: role, who you worked for, dates, and two or three lines of what you did."],
              ["Training", "Courses, pre-apprenticeship programs, this Academy's tracks. Keep it short."],
              ["References", "\"Available on request\" or two names. More on this below."],
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "A working phone with a voicemail greeting matters more than formatting. Contractors call the first few people who look right. If it rings out to a full mailbox, they call the next name.",
          },
          {
            type: "worked-example",
            title: "Writing the work history",
            task: "Turn two years of cash demolition work and a facility maintenance job into resume lines.",
            steps: [
              {
                move: "List the cash work as: Laborer, self-employed, 2024 to present.",
                why: "Informal work is real work. \"Self-employed\" or \"independent laborer\" is honest and tells the reader you found and finished jobs on your own.",
              },
              {
                move: "Under it, write what you did with numbers where you can: \"Demolition and debris removal on 30+ residential cleanouts; loaded and hauled with a 14-foot box truck.\"",
                why: "Specific work and numbers are what make a line believable. \"Hard worker\" says nothing; \"30 cleanouts\" says a lot.",
              },
              {
                move: "List the facility job by what it was: Maintenance crew member, with the dates and the work: \"Painting, drywall patching, and fixture repair in a 400-bed building.\"",
                why: "You can name the employer as the agency or facility if you choose, but the line is about the skills. Describe the job truthfully; you don't have to tell the whole story on paper.",
              },
              {
                move: "Read every line and ask: is this true, and would I be comfortable explaining it in an interview?",
                why: "Anything on a resume can be asked about. A line you'd have to dodge is worse than leaving the detail off.",
              },
            ],
            result: "Two honest experience entries that show demolition, hauling, painting and repair skills.",
            takeaway: "Describe the work, keep it true, and let the skills carry it.",
          },
          {
            type: "knowledge-check",
            question: "Which line is strongest on a laborer's resume?",
            options: [
              "\"Hard-working team player seeking opportunities for growth\"",
              "\"Demolition and debris removal on 30+ residential jobs; ran a reciprocating saw and loaded a 14-foot box truck\"",
              "\"Various construction jobs\"",
              "\"Objective: to obtain a position\"",
            ],
            correctIndex: 1,
            explanation: "Specific tasks, tools and numbers tell the reader what you can do on day one.",
            optionRationales: [
              "Everyone writes this; it tells the reader nothing.",
              "Correct.",
              "Too vague to mean anything.",
              "Takes up space and says nothing a contractor needs.",
            ],
          },
        ],
      },
      {
        heading: "Gaps and references",
        blocks: [
          {
            type: "paragraph",
            text: "Gaps in work history are common, and on a trades resume they matter less than in an office job. You don't need to explain a gap on paper. Keep dates honest (years are fine), and be ready to say one or two calm sentences about it if asked: what you were doing, and what you're doing now. Module 3 covers how to talk about a record, including when an employer is allowed to ask.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Never make up a job, a date or a certification. Contractors call references and check cards, and an SST or OSHA card number can be verified. A lie found later costs you the job even if you could do the work.",
          },
          {
            type: "paragraph",
            text: "References should be people who have seen you work: a former supervisor, a crew lead, an instructor, a program counselor or a mentor. Not family, and not friends who've never worked with you. Ask each person first, tell them what job you're going for, and make sure you have a working phone number for them.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Keep it or cut it?",
            prompt: "Sort each item for a one-page trades resume.",
            buckets: [
              { id: "keep", label: "Keep" },
              { id: "cut", label: "Cut" },
            ],
            items: [
              { id: "1", text: "OSHA 10 card with the date", bucket: "keep" },
              { id: "2", text: "An objective statement", bucket: "cut" },
              { id: "3", text: "Driver's license class", bucket: "keep" },
              { id: "4", text: "A photo of yourself", bucket: "cut" },
              { id: "5", text: "Tools you can run safely", bucket: "keep" },
              { id: "6", text: "Your cousin as a reference", bucket: "cut" },
              { id: "7", text: "Cash demolition work, listed as self-employed", bucket: "keep" },
              { id: "8", text: "A job you didn't actually have", bucket: "cut" },
            ],
          },
          {
            type: "knowledge-check",
            question: "Who makes the best reference for a trades job?",
            options: ["A family member", "A former supervisor or instructor who has seen you work", "A friend from the neighborhood", "Nobody; references don't matter"],
            correctIndex: 1,
            explanation: "A reference is useful only if they can describe how you work: showing up, safety, effort, learning.",
            optionRationales: [
              "Family references aren't taken seriously.",
              "Correct.",
              "Only useful if they've actually worked with you.",
              "Many contractors do call them.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Build the real thing." },
      {
        type: "list",
        ordered: true,
        items: [
          "Write your resume using the six sections in this lesson. Keep it to one page.",
          "For each job, write two lines with a number or a tool in them.",
          "Ask two people to be references and save their numbers.",
          "Record a voicemail greeting with your full name, and check that your mailbox isn't full.",
        ],
      },
    ],
  },
  {
    slug: "documents-you-need-to-get-hired",
    title: "The Documents You Need to Get Hired",
    description:
      "ID, work authorization, cards and a way to get paid. Getting these together before a job offer means you can start the day they call.",
    duration: "18 min",
    objectives: [
      "Know which documents prove identity and work authorization for the I-9",
      "List the safety cards and licenses trades employers ask for",
      "Set up a way to get paid by direct deposit",
      "Keep copies of everything in one place",
    ],
    sections: [
      {
        heading: "The I-9 and your ID",
        blocks: [
          {
            type: "scenario",
            role: "Harborline calls Thursday and says you can start Monday.",
            text: "They tell you to bring ID for your new-hire paperwork. Your state ID expired last year and your Social Security card is somewhere at your mother's house.",
            task: "Know what you need now, so a missing card doesn't cost you a job.",
          },
          {
            type: "paragraph",
            text: "Every employer in the U.S. has to complete a Form I-9 for new hires, which checks identity and permission to work. You show either one document from List A, or one document from List B plus one from List C. The documents have to be originals and generally unexpired, and you show them within three business days of your first day of work. If a document was lost, stolen or damaged, a receipt showing you applied for the replacement is accepted for 90 days. That rule doesn't cover an ID that simply expired.",
          },
          {
            type: "table",
            caption: "Common I-9 documents (see the full list on the form)",
            columns: ["List", "Proves", "Common examples"],
            rows: [
              ["A", "Identity and work authorization", "U.S. passport or passport card; Permanent Resident Card"],
              ["B", "Identity", "State driver's license or state ID card"],
              ["C", "Work authorization", "Social Security card without work restrictions; certified U.S. birth certificate"],
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Replacing an ID, a Social Security card or a birth certificate takes weeks. Start now if anything is missing or expired. Reentry programs, public libraries and benefits offices can often help with fees and forms.",
          },
          {
            type: "knowledge-check",
            question: "You have a valid state ID and your Social Security card. Is that enough for the I-9?",
            options: [
              "No, you need a passport",
              "Yes: the state ID is a List B document and the unrestricted Social Security card is a List C document",
              "No, you need three documents",
              "Only if you also bring a pay stub",
            ],
            correctIndex: 1,
            explanation: "One List B document plus one List C document satisfies the I-9.",
            optionRationales: [
              "A passport is one option, not a requirement.",
              "Correct.",
              "Two documents (B plus C) or one (A) is enough.",
              "Pay stubs aren't I-9 documents.",
            ],
          },
        ],
      },
      {
        heading: "Cards, licenses and getting paid",
        blocks: [
          {
            type: "list",
            items: [
              "Driver's license. Many trades jobs need one because you get to different sites every week, and some need you to drive a company truck.",
              "OSHA 10 or OSHA 30 card. Most contractors want one, and it's part of the NYC SST card.",
              "NYC SST card, if you'll work on larger city sites.",
              "Other cards you've earned: flagger, forklift, scaffold user, first aid and CPR.",
            ],
          },
          {
            type: "paragraph",
            text: "Most employers pay by direct deposit, so you'll need a bank account or a reloadable card that accepts it. Many banks and credit unions offer basic accounts with no minimum balance. Have the routing and account numbers ready on your first day.",
          },
          {
            type: "worked-example",
            title: "Building a document folder",
            task: "Get everything for a Monday start together by Friday.",
            steps: [
              {
                move: "Check every ID and card for expiration dates.",
                why: "An expired ID can't be used for the I-9. Finding that out at the office on Monday is too late.",
              },
              {
                move: "Put originals in one folder and take clear phone photos of each.",
                why: "Employers need to see originals, but photos help you fill in forms and replace anything you lose.",
              },
              {
                move: "Write down your bank routing and account numbers.",
                why: "Direct deposit forms ask for them. Without them, your first check may be delayed.",
              },
              {
                move: "Add an emergency contact name and number.",
                why: "Every new-hire packet asks. Pick someone who will answer.",
              },
            ],
            result: "One folder with valid ID, cards, bank details and an emergency contact, ready for new-hire paperwork.",
            takeaway: "Check dates, keep originals together, photograph everything.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "What is each document for?",
            prompt: "Match each document to its job.",
            items: [
              { id: "1", text: "State ID card", match: "I-9 List B: identity" },
              { id: "2", text: "Social Security card", match: "I-9 List C: work authorization" },
              { id: "3", text: "U.S. passport", match: "I-9 List A: both at once" },
              { id: "4", text: "OSHA 10 card", match: "Shows basic construction safety training" },
              { id: "5", text: "Bank routing number", match: "Direct deposit of your pay" },
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Fill the gaps before you need to." },
      {
        type: "list",
        ordered: true,
        items: [
          "Make a list of your documents with their expiration dates. Circle anything expired or missing.",
          "Look up how to replace each missing document and what it costs.",
          "Download a blank Form I-9 from USCIS and read the list of acceptable documents on its last page.",
        ],
      },
    ],
  },
];

export const cr2: Lesson[] = [
  {
    slug: "apprenticeships-and-pre-apprenticeships",
    title: "Apprenticeships and Pre-Apprenticeships",
    description:
      "The main road into the licensed trades: paid work, classroom training and a pay scale that goes up as you learn.",
    duration: "20 min",
    objectives: [
      "Explain how a registered apprenticeship works",
      "Tell the difference between union and open-shop programs",
      "Explain what a pre-apprenticeship is for",
      "Find current apprenticeship openings in New York",
    ],
    sections: [
      {
        heading: "Earn while you learn",
        blocks: [
          {
            type: "scenario",
            role: "A carpenter on site tells you, \"If you want a career and not just a job, get into the apprenticeship.\"",
            text: "You're not sure what that means, whether it costs money, or how anyone gets in. You've heard the union lists are long and that you need to know somebody.",
            task: "Understand how apprenticeship works and how to start the process.",
          },
          {
            type: "paragraph",
            text: "A registered apprenticeship is a job and a training program at the same time. You work for pay under experienced tradespeople and take related classroom instruction, usually in the evenings. In New York, programs are registered with the State Department of Labor, and depending on the trade they last from one to six years. Apprentices must be at least 18, or 16 or 17 with a parent's approval.",
          },
          {
            type: "table",
            caption: "Two kinds of sponsors",
            columns: ["", "Union programs", "Open-shop programs"],
            rows: [
              ["Run by", "A union and its contractors, often through a joint training fund", "A contractor or contractor association, without a union"],
              ["Getting in", "Application periods, sometimes an aptitude test and interview, then a ranked list", "Often hired by a contractor, then enrolled"],
              ["Pay and benefits", "Set by the union agreement", "Set by the sponsor's registered standards"],
            ],
          },
          {
            type: "paragraph",
            text: "Either way, apprentice pay is usually a percentage of a journeyworker's rate that steps up as you complete hours and classes. That pay scale is written into the program's standards, so you know where you're headed.",
          },
          {
            type: "knowledge-check",
            question: "What does a registered apprentice in New York do?",
            options: [
              "Pays tuition for a full-time trade school",
              "Works for pay while taking related classroom instruction",
              "Volunteers for a year before getting paid",
              "Takes an online course and gets a license",
            ],
            correctIndex: 1,
            explanation: "Apprenticeship combines paid on-the-job training with related instruction.",
            optionRationales: [
              "That's trade school, which is a different path.",
              "Correct.",
              "Apprentices are paid from the start.",
              "No online course issues a trade license.",
            ],
          },
        ],
      },
      {
        heading: "Pre-apprenticeship and finding openings",
        blocks: [
          {
            type: "paragraph",
            text: "A pre-apprenticeship is a shorter training program that prepares you to apply and compete for an apprenticeship: safety cards, math, tools, physical readiness, and help with applications. Many are run by nonprofits and building trades organizations, and some are designed for people coming home from incarceration, women entering the trades, veterans, or young adults. A good one has relationships with apprenticeship programs, so finishing it means something to them.",
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Check the NYS Department of Labor's current apprenticeship opportunities page for open recruitments.",
              "Call your local apprenticeship office at the Department of Labor.",
              "Search the NYS Job Bank for apprentice positions.",
              "Contact sponsors on the state's list of active programs, and ask contractors you've worked for whether they sponsor apprentices.",
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "Application windows for some union programs open only once a year or less, and they can close in days. When you find a program you want, write down when it next recruits and what you need to apply, then check back.",
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "One path into a trade",
            prompt: "Put these steps in a typical order.",
            items: [
              { id: "a", text: "Finish Construction Core and get an OSHA 10 card" },
              { id: "b", text: "Complete a pre-apprenticeship program" },
              { id: "c", text: "Apply during an apprenticeship recruitment" },
              { id: "d", text: "Get accepted and start as a first-year apprentice" },
              { id: "e", text: "Complete hours and classes, with raises along the way" },
              { id: "f", text: "Reach journeyworker status" },
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Find a real opening." },
      {
        type: "list",
        ordered: true,
        items: [
          "Find the NYS DOL page listing current apprenticeship opportunities and pick one trade you're interested in.",
          "Write down that program's next application period, requirements and how to apply.",
          "Find one pre-apprenticeship program near you and write down who it serves and how long it runs.",
        ],
      },
    ],
  },
  {
    slug: "applying-and-following-up",
    title: "Applying and Following Up",
    description:
      "Where trades jobs are posted, how to call a contractor, how to spot a job scam, and why the follow-up call gets people hired.",
    duration: "18 min",
    objectives: [
      "Find trades openings online and in person",
      "Make a short, clear call to a contractor",
      "Recognize common job scams",
      "Follow up without being a pest",
    ],
    sections: [
      {
        heading: "Where the jobs are and how to ask",
        blocks: [
          {
            type: "scenario",
            role: "You've sent your resume to five online postings and heard nothing.",
            text: "A friend who got on with a roofing crew says he never applied online. He called the office, then showed up at the yard at 6:30 one morning.",
            task: "Use the ways trades employers actually hire.",
          },
          {
            type: "paragraph",
            text: "Many small contractors don't post jobs at all. They hire people who call, people their crew vouches for, and people who show up ready. Use online postings, but don't rely on them. Make a list of contractors near you (signs on job sites and trucks are a good start) and call.",
          },
          {
            type: "worked-example",
            title: "A 30-second call to a contractor",
            task: "Call Harborline's office about laborer work.",
            steps: [
              {
                move: "Say who you are and what you want in one sentence: \"Hi, my name is Jordan Price. I'm calling to see if you're hiring laborers.\"",
                why: "Office staff take dozens of calls. A clear first sentence gets you to the right person.",
              },
              {
                move: "Give your two strongest facts: \"I have my OSHA 10 and a driver's license, and I've done two years of demolition and cleanouts.\"",
                why: "Safety card, transportation and experience answer the first questions any foreman has.",
              },
              {
                move: "Ask for the next step: \"Can I send my resume, or is there a good time to come by?\"",
                why: "Ending with a question gets you an action, not a polite goodbye.",
              },
              {
                move: "Write down the name of who you talked to and what they said.",
                why: "When you follow up, \"I spoke with Denise on Tuesday\" gets you further than starting over.",
              },
            ],
            result: "A short call that gets your name and cards in front of the office and a clear next step.",
            takeaway: "Who you are, your two best facts, and a question.",
          },
          {
            type: "knowledge-check",
            question: "What's the best way to end a call to a contractor's office?",
            options: [
              "\"Okay, thanks, bye.\"",
              "Ask for a next step, like where to send your resume or when to come by",
              "Ask how much the job pays before anything else",
              "Tell them you'll call every day until they hire you",
            ],
            correctIndex: 1,
            explanation: "A question about the next step gives you a concrete action and a reason to follow up.",
            optionRationales: [
              "Polite, but it leaves nothing to follow up on.",
              "Correct.",
              "Pay matters, but open with what you offer.",
              "Daily calls push people away.",
            ],
          },
        ],
      },
      {
        heading: "Scams and follow-up",
        blocks: [
          {
            type: "callout",
            variant: "warning",
            text: "A real employer doesn't charge you to get hired. Be very careful with any \"job\" that asks you to pay for training, equipment, a background check or a card up front, sends you a check to deposit and send money back, or asks for your Social Security number before any interview. Look up the company and its address before you go anywhere.",
          },
          {
            type: "paragraph",
            text: "Follow up once about a week after you apply or call, and again a week or two later if you still haven't heard. Keep it short: your name, the job, the date you applied, and that you're still interested and available. Then move on to the next contractor on your list; following up is part of a steady routine, not something you wait on.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Real job or red flag?",
            prompt: "Sort each situation.",
            buckets: [
              { id: "ok", label: "Normal for a real job" },
              { id: "flag", label: "Red flag" },
            ],
            items: [
              { id: "1", text: "The employer asks for your I-9 documents after hiring you", bucket: "ok" },
              { id: "2", text: "A \"recruiter\" wants $300 for a training kit before you start", bucket: "flag" },
              { id: "3", text: "The foreman asks if you have your own work boots", bucket: "ok" },
              { id: "4", text: "They mail you a check and ask you to send part of it back", bucket: "flag" },
              { id: "5", text: "They ask for your SSN in a text before any interview", bucket: "flag" },
              { id: "6", text: "The office asks you to come in and fill out an application", bucket: "ok" },
            ],
          },
          {
            type: "knowledge-check",
            question: "You applied a week ago and haven't heard back. What do you do?",
            options: [
              "Assume they said no",
              "Call or email once: your name, the job, when you applied, and that you're available",
              "Show up and demand an answer",
              "Apply again with a different name",
            ],
            correctIndex: 1,
            explanation: "One short follow-up shows interest and keeps your name in front of them.",
            optionRationales: [
              "Many hires come from the follow-up.",
              "Correct.",
              "Showing up is fine; demanding isn't.",
              "Never misrepresent yourself.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Start a real job search routine." },
      {
        type: "list",
        ordered: true,
        items: [
          "Make a list of ten contractors within an hour of you, with phone numbers.",
          "Write your 30-second call script and practice it out loud three times.",
          "Make a simple tracker: company, date contacted, who you spoke with, next step, follow-up date.",
        ],
      },
    ],
  },
];
