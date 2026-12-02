import { Lesson } from "@/types/lesson";

/**
 * Electrical, Plumbing & HVAC, Module 1: Electrical fundamentals and code basics.
 *
 * Checked December 2026:
 * - NEC 240.4(D) small-conductor limits for copper: 14 AWG 15 A, 12 AWG 20 A,
 *   10 AWG 30 A (open-exam-prep.com NEC study guide; Mike Holt and EC&M
 *   references agree).
 * - OSHA (osha.gov GFCI fact sheet): a GFCI trips at about 5 mA and can cut
 *   power in as little as 1/40 of a second.
 * - elcosh.org, "Effects of Electrical Current on the Body": 1 mA faint
 *   tingle; 5 mA slight shock; 6-25 mA (women) and 9-30 mA (men) painful,
 *   may not be able to let go; 50-150 mA respiratory arrest, death possible;
 *   1,000-4,300 mA ventricular fibrillation; 15 A is the lowest current at
 *   which a typical fuse or breaker opens.
 * - 29 CFR 1926.417 (construction): de-energized circuits rendered
 *   inoperative and tagged; 29 CFR 1910.147 (general industry) lockout/tagout.
 * - NEC conductor colors: grounded conductor white or gray (200.6); equipment
 *   grounding conductor bare, green, or green with yellow stripes (250.119).
 * - NFPA 70 is revised on a three-year cycle; the 2026 edition is published
 *   and renumbered Article 220 (load calculations) as Article 120
 *   (IAEI Magazine, "NEC 2026 significant code changes").
 * - NYC DOB: the 2025 NYC Electrical Code is based on the 2020 NEC and became
 *   fully operative December 21, 2025.
 */

export const m1: Lesson[] = [
  {
    slug: "voltage-current-resistance",
    title: "Voltage, Current and Resistance",
    description:
      "Why a circuit trips, what the numbers on a breaker and an appliance mean, and how to work out whether a circuit can carry a load.",
    duration: "22 min",
    objectives: [
      "Explain voltage, current and resistance in plain words",
      "Use Ohm's law and the power formula to find the current an appliance draws",
      "Describe a 120/240-volt residential service",
      "Match common copper wire sizes to the breaker that protects them",
    ],
    sections: [
      {
        heading: "Three numbers that run every circuit",
        blocks: [
          {
            type: "scenario",
            role: "Dana Okafor, the journeyman electrician on Harborline's service crew, takes you on a call in Baldwin.",
            text: "The homeowner says the kitchen breaker trips every morning. It happens when the space heater under the table is running and someone starts the microwave. She wants to know if the breaker is bad.",
            task: "Work out whether the breaker is doing its job before anyone replaces it.",
          },
          {
            type: "paragraph",
            text: "Electricity is easiest to understand with three numbers. Voltage is the push, the pressure that drives electricity through a wire. Current is how much electricity is actually flowing. Resistance is how hard the path pushes back. A garden hose is a fair picture: water pressure is voltage, the amount of water coming out is current, and a kink in the hose is resistance.",
          },
          {
            type: "table",
            caption: "The units you will hear every day",
            columns: ["Quantity", "Unit", "Symbol", "Hose comparison"],
            rows: [
              ["Voltage", "Volt", "V", "Water pressure"],
              ["Current", "Ampere (amp)", "A", "How much water flows"],
              ["Resistance", "Ohm", "Ω", "A narrow or kinked hose"],
              ["Power", "Watt", "W", "How much work the water does"],
            ],
          },
          {
            type: "paragraph",
            text: "Two formulas tie them together. Ohm's law says voltage equals current times resistance (V = I × R). The power formula says watts equal volts times amps (W = V × A). On the job you will use the power formula far more often, because appliances are labeled in watts and breakers are rated in amps. Turn it around and you get amps = watts ÷ volts.",
          },
          {
            type: "worked-example",
            title: "Why the kitchen breaker trips",
            task: "Find out whether a 1,500-watt space heater and a 1,000-watt microwave can share one 15-amp, 120-volt circuit.",
            steps: [
              {
                move: "Read the heater's nameplate: 1,500 watts at 120 volts. Divide: 1,500 ÷ 120 = 12.5 amps.",
                why: "Amps = watts ÷ volts. The nameplate on the back or bottom of an appliance gives you both numbers.",
              },
              {
                move: "Do the same for the microwave: 1,000 ÷ 120 = about 8.3 amps.",
                why: "Use the input watts on the label, not the cooking power, which is always lower.",
              },
              {
                move: "Add them: 12.5 + 8.3 = 20.8 amps.",
                why: "Everything on the same circuit adds up on the same breaker and the same wire.",
              },
              {
                move: "Compare to the breaker: 20.8 amps on a 15-amp breaker.",
                why: "The breaker trips because the load is more than the wire is allowed to carry.",
              },
            ],
            result: "The breaker is working. The fix is to move the heater to a different circuit, not to install a bigger breaker.",
            takeaway: "A breaker that trips under a heavy load is usually protecting the wire. Find the load before you blame the breaker.",
          },
          {
            type: "knowledge-check",
            question: "A hair dryer is labeled 1,800 watts at 120 volts. About how much current does it draw?",
            options: ["1.5 amps", "15 amps", "18 amps", "216 amps"],
            correctIndex: 1,
            explanation: "Amps = watts ÷ volts. 1,800 ÷ 120 = 15 amps, which is the entire capacity of a 15-amp circuit by itself.",
            optionRationales: [
              "That divides by 1,200. Check where the decimal point goes.",
              "Correct.",
              "That just drops two zeros from the watts. Divide by the voltage.",
              "That multiplies watts by volts and divides by 1,000. Amps come from dividing watts by volts.",
            ],
          },
        ],
      },
      {
        heading: "The service, the breakers and the wire",
        blocks: [
          {
            type: "paragraph",
            text: "Most houses in the U.S. get a 120/240-volt single-phase service from the utility. Three wires come in: two \"hot\" legs and a neutral. Between either hot leg and the neutral you get 120 volts, which runs lights and ordinary outlets. Between the two hot legs you get 240 volts, which runs big loads like an electric range, a dryer, a well pump or a central air conditioner. That is why a 240-volt breaker is a double breaker that takes up two spaces in the panel.",
          },
          {
            type: "paragraph",
            text: "Here is the rule that surprises most beginners: a breaker protects the wire, not the appliance. Wire heats up as current flows through it, and too much current can melt the insulation and start a fire inside a wall. The breaker is sized to trip before the wire gets that hot. That's why you never \"fix\" a tripping breaker by putting in a bigger one.",
          },
          {
            type: "table",
            caption: "Common copper branch-circuit wire and its maximum breaker (NEC 240.4(D))",
            columns: ["Copper wire size", "Maximum breaker", "Typical use"],
            rows: [
              ["14 AWG", "15 amps", "Lighting and general outlets"],
              ["12 AWG", "20 amps", "Kitchen counters, bathrooms, laundry"],
              ["10 AWG", "30 amps", "Electric dryer, some water heaters"],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "Wire gauge numbers run backward: the smaller the number, the thicker the wire. 10 AWG is thicker than 14 AWG and can safely carry more current.",
          },
          {
            type: "key-terms",
            terms: [
              { term: "Circuit", definition: "A complete loop from the panel, through a load, and back. Break the loop anywhere and current stops." },
              { term: "Load", definition: "Anything that uses electricity: a light, a motor, a heater." },
              { term: "Short circuit", definition: "Current takes a path with almost no resistance, such as a hot wire touching the neutral. Current spikes and the breaker trips instantly." },
              { term: "Overload", definition: "More load than the circuit is rated for, like the heater and microwave. The breaker trips after a short delay." },
              { term: "AWG", definition: "American Wire Gauge, the U.S. system for wire size." },
            ],
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Wire to breaker",
            prompt: "Match each copper wire size to the largest breaker that can protect it on an ordinary branch circuit.",
            items: [
              { id: "1", text: "14 AWG", match: "15 amps" },
              { id: "2", text: "12 AWG", match: "20 amps" },
              { id: "3", text: "10 AWG", match: "30 amps" },
            ],
            explanation: "These limits come from NEC 240.4(D). Thicker wire (a smaller gauge number) can be protected by a larger breaker.",
          },
          {
            type: "knowledge-check",
            question: "A homeowner's 15-amp bedroom circuit, wired with 14 AWG copper, keeps tripping. Her brother offers to swap in a 20-amp breaker. What's the problem?",
            options: [
              "Nothing, as long as the breaker fits the panel",
              "The 14 AWG wire could overheat before a 20-amp breaker trips",
              "A 20-amp breaker would trip even more often",
              "Only 240-volt circuits can use 20-amp breakers",
            ],
            correctIndex: 1,
            explanation: "14 AWG copper is limited to a 15-amp breaker. A 20-amp breaker would let the wire carry more current than it is allowed to, which is a fire hazard inside the wall.",
            optionRationales: [
              "Fitting the panel has nothing to do with protecting the wire.",
              "Correct.",
              "A larger breaker trips less often, which is exactly the danger.",
              "20-amp, 120-volt circuits are common in kitchens and bathrooms.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Read the labels in your own home." },
      {
        type: "list",
        ordered: true,
        items: [
          "Find the nameplate on five appliances (a toaster, a hair dryer, a microwave, a TV, a vacuum) and work out the amps each draws at 120 volts.",
          "Look at your panel without opening it. Count the single and double breakers and write down their amp ratings.",
          "Pick one 15-amp circuit and list what you think is on it. Would it trip if everything ran at once?",
        ],
      },
    ],
  },
  {
    slug: "grounding-gfci-lockout",
    title: "Grounding, GFCI and Lockout",
    description:
      "How electricity hurts people, the devices that stop it, and the steps that make a circuit safe to touch.",
    duration: "24 min",
    objectives: [
      "Describe what different levels of current do to the human body",
      "Explain the difference between the neutral and the ground wire",
      "Explain what a GFCI and an AFCI each protect against",
      "Lock out a circuit and prove it dead with the live-dead-live test",
    ],
    sections: [
      {
        heading: "How shock happens and what stops it",
        blocks: [
          {
            type: "scenario",
            role: "Dana hands you a receptacle tester and a voltage tester on your second day.",
            text: "\"Before you touch anything in this trade,\" she says, \"you need to know what a little current does to a person. It's less than you think.\"",
            task: "Learn the numbers that explain why electricians treat every wire as live.",
          },
          {
            type: "paragraph",
            text: "It is current flowing through your body that injures you, and it takes very little. A 15-amp breaker won't trip until current reaches 15 amps, which is 15,000 milliamps (mA). Your heart can be thrown out of rhythm by a small fraction of that. A breaker protects the wire. It does not protect you.",
          },
          {
            type: "table",
            caption: "Effects of current on the body (from elcosh.org)",
            columns: ["Current", "Likely effect"],
            rows: [
              ["1 mA", "Faint tingle"],
              ["5 mA", "Slight shock, not painful, but disturbing"],
              ["6 to 30 mA", "Painful shock; you may not be able to let go"],
              ["50 to 150 mA", "Breathing can stop; death is possible"],
              ["1,000 to 4,300 mA", "The heart stops pumping normally (ventricular fibrillation)"],
              ["15,000 mA (15 A)", "Lowest current at which a typical household breaker or fuse opens"],
            ],
          },
          {
            type: "paragraph",
            text: "A normal 120-volt circuit has a hot wire (usually black or red), a neutral (white or gray), and an equipment grounding conductor (bare copper or green). The neutral carries current back to the panel every time the circuit is used. The ground wire carries nothing in normal use. It is there for when something goes wrong: if a hot wire touches the metal case of a tool or a box, the ground gives that fault current an easy path back, so the breaker trips instead of the metal staying live and waiting for someone to touch it.",
          },
          {
            type: "paragraph",
            text: "A ground-fault circuit interrupter (GFCI) goes further. It compares the current going out on the hot wire with the current coming back on the neutral. If about 5 mA goes missing, it assumes the current is leaking through something it shouldn't, possibly a person, and cuts the power in as little as 1/40 of a second. An arc-fault circuit interrupter (AFCI) does a different job: it watches for the electrical signature of arcing, like a loose connection or a nail through a cable, which can start fires.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Which protection does what?",
            prompt: "Match each device or wire to the job it does.",
            items: [
              { id: "1", text: "Breaker", match: "Trips on overloads and short circuits to protect the wire" },
              { id: "2", text: "GFCI", match: "Trips when about 5 mA leaks to ground, to protect people" },
              { id: "3", text: "AFCI", match: "Trips on arcing, to prevent fires" },
              { id: "4", text: "Equipment ground", match: "Gives fault current a path so the breaker trips" },
            ],
          },
          {
            type: "knowledge-check",
            question: "Why can a 15-amp breaker fail to protect a person who touches a live wire?",
            options: [
              "Breakers only work on 240-volt circuits",
              "A dangerous current through the body is far less than 15 amps, so the breaker never sees enough to trip",
              "Breakers only trip when the ground wire is missing",
              "A person's body has no resistance",
            ],
            correctIndex: 1,
            explanation: "Current as low as 50 to 150 mA can stop breathing. That's about 1 percent of what it takes to trip a 15-amp breaker. GFCIs exist to catch those small leaks.",
            optionRationales: [
              "Breakers protect 120- and 240-volt circuits alike.",
              "Correct.",
              "A breaker trips on overloads and shorts whether or not there's a ground wire.",
              "The body does have resistance, which is why the current through it is small. Small is still deadly.",
            ],
          },
        ],
      },
      {
        heading: "Lockout, tagout and live-dead-live",
        blocks: [
          {
            type: "paragraph",
            text: "The safest way to work on a circuit is with the power off, and OSHA requires it. On construction work, 29 CFR 1926.417 says circuits that have been shut off must be made inoperative and tagged at every point where they could be turned back on. In general industry, the lockout/tagout standard (29 CFR 1910.147) requires a written procedure, a personal lock and a tag. Work on energized equipment falls under NFPA 70E, which requires special training, PPE and permits. As a helper, you don't work on anything live.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Turning off a breaker is not the same as proving a circuit is dead. Panels are mislabeled, circuits get shared, and someone may flip the breaker back on. Lock it, tag it, and test it every time.",
          },
          {
            type: "worked-example",
            title: "Making a receptacle safe to replace",
            task: "Replace a cracked receptacle in a bedroom with the power off.",
            steps: [
              {
                move: "Tell the homeowner and anyone else in the house that the power to that room is going off.",
                why: "People turn breakers back on when the lights go out. Telling them first prevents it.",
              },
              {
                move: "Turn off the breaker, put your lock on it with a breaker lockout device, and hang your tag with your name.",
                why: "Your lock means only you can turn it back on. The tag tells everyone who is working and why.",
              },
              {
                move: "Test your voltage tester on a receptacle you know is live.",
                why: "This is the first \"live.\" It proves the tester works before you trust it.",
              },
              {
                move: "Test the receptacle you're replacing: hot to neutral, hot to ground, and neutral to ground.",
                why: "This is the \"dead\" test. Checking all three combinations catches a miswired circuit.",
              },
              {
                move: "Test the tester again on the known live receptacle.",
                why: "The second \"live\" proves the tester didn't fail in the middle of the test.",
              },
              {
                move: "Only now remove the cover and the receptacle.",
                why: "You have proved the circuit dead with a working tester.",
              },
            ],
            result: "The receptacle is replaced on a circuit that you locked, tagged and proved dead.",
            takeaway: "Test before touch: live, dead, live.",
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "Lock it, tag it, prove it",
            prompt: "Put the steps in order.",
            items: [
              { id: "a", text: "Tell everyone affected that the power is going off" },
              { id: "b", text: "Turn off the breaker" },
              { id: "c", text: "Apply your lock and tag" },
              { id: "d", text: "Test the tester on a known live source" },
              { id: "e", text: "Test the circuit you'll work on" },
              { id: "f", text: "Test the tester on the known live source again" },
              { id: "g", text: "Start the work" },
            ],
            explanation: "Notify, shut off, lock and tag, then live-dead-live. Work starts only after the second live test.",
          },
          {
            type: "knowledge-check",
            question: "Your tester shows no voltage at the receptacle. Why test it on a known live outlet again before you start?",
            options: [
              "OSHA requires three readings for the record",
              "To prove the tester didn't stop working during the test, which would give a false \"dead\" reading",
              "To recharge the tester",
              "It isn't necessary if the first live test passed",
            ],
            correctIndex: 1,
            explanation: "A tester with a dead battery or a broken lead reads zero everywhere. The second live test proves the zero you got was real.",
            optionRationales: [
              "It's about trusting the reading, not paperwork.",
              "Correct.",
              "Testing doesn't recharge anything.",
              "Testers can fail between readings. That's the whole reason for the last step.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Find the protection in your home." },
      {
        type: "list",
        ordered: true,
        items: [
          "Find every GFCI receptacle or GFCI breaker in your home. Press TEST, confirm the power goes off, then press RESET.",
          "Check whether your panel has any AFCI breakers. They usually have a test button and are labeled.",
          "Write out the live-dead-live steps from memory, then check them against the lesson.",
        ],
      },
    ],
  },
  {
    slug: "how-the-nec-works",
    title: "How the National Electrical Code Works",
    description:
      "Who writes the NEC, who enforces it, how it is organized, and how to find a rule in it without reading all 900 pages.",
    duration: "20 min",
    objectives: [
      "Explain what the NEC is and how it becomes law",
      "Name the chapters of the NEC and what each covers",
      "Read an NEC section number",
      "Look up a requirement starting from the right article",
    ],
    sections: [
      {
        heading: "What the NEC is and who enforces it",
        blocks: [
          {
            type: "scenario",
            role: "During lunch, Dana slides a thick paperback across the tailgate.",
            text: "\"That's the code book,\" she says. \"You don't need to memorize it. You need to know how to find things in it, because the inspector will.\"",
            task: "Learn how the code is built so you can find a rule when someone asks.",
          },
          {
            type: "paragraph",
            text: "The National Electrical Code, officially NFPA 70, is written by the National Fire Protection Association. It is a model code: on its own it isn't law. It becomes law when a state or city adopts it, often with its own changes. A new edition comes out every three years (2020, 2023 and 2026 are recent ones), and each place decides when to adopt the new one, so neighboring towns can be on different editions at the same time.",
          },
          {
            type: "paragraph",
            text: "New York City writes its own electrical code based on the NEC. The 2025 NYC Electrical Code is based on the 2020 NEC and became fully operative on December 21, 2025. Most of the rest of New York State follows the NEC through the state's Uniform Code. The person who decides what the code means on your job is the authority having jurisdiction (AHJ), usually the electrical inspector.",
          },
          {
            type: "key-terms",
            terms: [
              { term: "NFPA 70", definition: "The official name of the National Electrical Code." },
              { term: "AHJ", definition: "Authority having jurisdiction: the office or inspector who enforces the code where you're working." },
              { term: "Adoption", definition: "When a state or city makes a code edition law, often with local amendments." },
              { term: "Shall", definition: "In the code, \"shall\" means it's required. \"Shall not\" means it's forbidden." },
              { term: "Informational note", definition: "Explanatory text in the code. It helps you understand a rule but is not itself a requirement." },
            ],
          },
          {
            type: "knowledge-check",
            question: "Two towns next to each other require different NEC editions. How is that possible?",
            options: [
              "One of them must be breaking the law",
              "The NEC is a model code, and each jurisdiction adopts an edition on its own schedule",
              "The NEC only applies in New York City",
              "Only the newest edition is valid anywhere",
            ],
            correctIndex: 1,
            explanation: "NFPA publishes a new edition every three years, but it only becomes law where it's adopted, and each jurisdiction picks its own timing and amendments.",
            optionRationales: [
              "Adopting different editions is normal and legal.",
              "Correct.",
              "The NEC is used across the country.",
              "An older edition stays in force until the jurisdiction adopts a newer one.",
            ],
          },
        ],
      },
      {
        heading: "Finding your way around the book",
        blocks: [
          {
            type: "paragraph",
            text: "The NEC is divided into chapters, the chapters into articles, and the articles into sections. Chapters 1 through 4 apply to almost every installation. Chapters 5, 6 and 7 cover special occupancies, special equipment and special conditions, and they add to or change the first four. Chapter 9 holds tables, like conductor and conduit dimensions.",
          },
          {
            type: "table",
            caption: "The articles a first-year helper hears about most",
            columns: ["Article", "Topic", "Chapter"],
            rows: [
              ["100", "Definitions", "1: General"],
              ["110", "General requirements, like working space around panels", "1: General"],
              ["210", "Branch circuits, including where GFCI and AFCI are required", "2: Wiring and protection"],
              ["240", "Overcurrent protection: breakers and fuses", "2: Wiring and protection"],
              ["250", "Grounding and bonding", "2: Wiring and protection"],
              ["310", "Conductors for general wiring", "3: Wiring methods and materials"],
              ["406", "Receptacles", "4: Equipment for general use"],
            ],
          },
          {
            type: "paragraph",
            text: "A section number reads from big to small. In 210.8(A), \"210\" is the article (branch circuits), \".8\" is the section (GFCI protection), and \"(A)\" is the first subdivision (dwelling units). Numbers further in, like (A)(1), are list items. Article numbers mostly stay put from edition to edition, but they do move: the 2026 edition, for example, moved load calculations from Article 220 to Article 120. Always check which edition your job is under.",
          },
          {
            type: "worked-example",
            title: "Finding the GFCI rule for a kitchen",
            task: "The homeowner asks whether her kitchen counter outlets need GFCI protection.",
            steps: [
              {
                move: "Decide what kind of rule it is: GFCI protection on outlets, which are fed by branch circuits.",
                why: "Naming the topic tells you the chapter. Branch circuits are in Chapter 2, Article 210.",
              },
              {
                move: "Use the index or table of contents to find GFCI protection in Article 210. It's 210.8.",
                why: "The index is faster than flipping pages. Look up \"ground-fault circuit interrupters.\"",
              },
              {
                move: "Go to 210.8(A), which covers dwelling units, and read the list of locations.",
                why: "A house is a dwelling unit. Kitchens are on that list.",
              },
              {
                move: "Check the edition and any local amendments for where the house is.",
                why: "The details of the list have changed from edition to edition, and the AHJ enforces the adopted version.",
              },
            ],
            result: "Yes. Under the editions used in New York, kitchen counter receptacles in a home need GFCI protection.",
            takeaway: "Name the topic, find the article, read the section, confirm the edition.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Which article would you open?",
            prompt: "Match each question to the article that covers it.",
            items: [
              { id: "1", text: "What does \"readily accessible\" mean?", match: "Article 100" },
              { id: "2", text: "How much clear space is needed in front of a panel?", match: "Article 110" },
              { id: "3", text: "Does this bathroom outlet need a GFCI?", match: "Article 210" },
              { id: "4", text: "What size breaker can protect 12 AWG wire?", match: "Article 240" },
              { id: "5", text: "How is the service bonded to a ground rod?", match: "Article 250" },
            ],
          },
          {
            type: "knowledge-check",
            question: "In the section number 250.119, what does \"250\" tell you?",
            options: [
              "The page number",
              "The article, which covers grounding and bonding",
              "The year of the code",
              "The maximum voltage allowed",
            ],
            correctIndex: 1,
            explanation: "The number before the decimal point is the article. Article 250 is grounding and bonding, and 250.119 is the section on identifying equipment grounding conductors.",
            optionRationales: [
              "Section numbers aren't page numbers.",
              "Correct.",
              "Editions are named by year, like the 2023 NEC, but that's not part of a section number.",
              "Section numbers don't encode voltage.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Get to know the book." },
      {
        type: "list",
        ordered: true,
        items: [
          "NFPA offers free read-only online access to its codes after you register. Open NFPA 70 and find Article 100.",
          "Look up the definitions of \"branch circuit\" and \"ground fault\" and write them in your own words.",
          "Find out which NEC edition is enforced where you live. Search for your city or county building department.",
        ],
      },
    ],
  },
];
