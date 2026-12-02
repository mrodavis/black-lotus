import { Lesson } from "@/types/lesson";

/**
 * Construction Core, Module 1: Your first day on site.
 *
 * Checked December 2026:
 * - NYC DOB SST card page (nyc.gov/site/buildings/safety/sst-worker-information.page):
 *   Local Law 196 of 2017; card needed on sites with a Construction
 *   Superintendent, Site Safety Coordinator or Site Safety Manager; worker
 *   card 40 hours (Option 1: OSHA 30 + 8-hour Fall Prevention + 2-hour Mental
 *   Health Awareness); supervisor card 62 hours; valid five years.
 * - 29 CFR 1926.1053 (ladders): side rails 3 ft above the upper landing;
 *   base about 1/4 of the working length out; top step of a stepladder not
 *   used as a step; face the ladder; no loads that could cause a fall;
 *   nonconductive side rails near exposed energized equipment.
 * - 29 CFR 1926.451(g)(1): scaffolds, fall protection above 10 ft.
 * - 29 CFR 1926.501(b)(1): construction fall protection at 6 ft.
 * - 29 CFR 1926.502(i): hole covers secured and marked "HOLE" or "COVER".
 * - 29 CFR 1926.1153 Table 1: handheld power saws (any blade size) need an
 *   integrated water system feeding the blade continuously; APF 10
 *   respirator outdoors over 4 hours a shift, and indoors at any duration.
 *   Vacuum dust collection is listed for drills, grinders and jackhammers.
 * - 29 CFR 1926.95(d): employer pays for required PPE, including hard hats;
 *   exceptions include everyday safety-toe footwear and prescription glasses.
 *
 * Harborline Builders and everyone at it are fictional.
 */

export const m1: Lesson[] = [
  {
    slug: "showing-up-ready",
    title: "Showing Up Ready",
    description:
      "What to bring, who is who on a job site, and how the first morning usually goes.",
    duration: "20 min",
    objectives: [
      "List the basic PPE a laborer is expected to have on day one",
      "Name the people in charge on a site and what each one decides",
      "Explain what an SST card is and which New York City sites require one",
      "Describe what happens at a site orientation and a toolbox talk",
    ],
    sections: [
      {
        heading: "The first morning decides a lot",
        blocks: [
          {
            type: "scenario",
            role: "You start Monday as a laborer for Harborline Builders, a general contractor on Long Island.",
            text: "The foreman, Andre, told you to be at a three-story job in Hempstead at 7:00. You have never worked a site before. You don't know what to bring, where to stand, or who you answer to, and you don't want to ask questions that make you look green.",
            task: "Know what is expected before you get there, so your first impression is that you came ready to work.",
          },
          {
            type: "paragraph",
            text: "Nobody expects a first-day laborer to know the trade. Every foreman expects three things: you show up early, you show up dressed for the site, and you listen. Getting those right buys you the patience you need while you learn everything else.",
          },
          {
            type: "table",
            caption: "What to have with you on day one",
            columns: ["Item", "Why"],
            rows: [
              ["Hard hat", "Required on almost every site. The employer has to provide it, but many workers bring their own that fits well."],
              ["Safety glasses", "Dust, chips and nails fly. Glasses go on when you walk through the gate, not when you start cutting."],
              ["High-visibility vest or shirt", "Equipment operators need to see you. Many sites require it everywhere."],
              ["Work boots", "Sturdy, ankle-high, and usually safety-toe. Sneakers will get you sent home."],
              ["Work gloves", "For carrying lumber, rebar and debris. Bring a spare pair."],
              ["ID, and your SST card if the site needs one", "You may be checked in at the gate. No card, no entry on SST sites."],
              ["Water and lunch", "There may be no store nearby, and you may not get time to leave."],
              ["Pencil and a small notebook", "To write down measurements, names and instructions so you are not asked twice."],
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Most PPE an OSHA standard requires is the employer's to pay for. The common exceptions are everyday safety-toe boots and prescription safety glasses you wear off the job. Ask what the company provides before you buy, but never wait on it to go through the gate unprotected.",
          },
          {
            type: "key-terms",
            terms: [
              { term: "General contractor (GC)", definition: "The company hired to build the whole project. It hires the subcontractors and runs the site." },
              { term: "Subcontractor (sub)", definition: "A company hired by the GC for one trade, such as electrical, plumbing or drywall." },
              { term: "Superintendent (super)", definition: "The GC's person in charge of the site day to day: schedule, trades, deliveries, inspections." },
              { term: "Foreman", definition: "Runs one crew. This is the person you answer to and the person who decides your tasks." },
              { term: "Site safety manager or coordinator", definition: "On larger NYC jobs, the person responsible for the site safety plan. Report hazards to them or to your foreman." },
              { term: "Toolbox talk", definition: "A short safety meeting, often at the start of a shift, about one hazard on that site." },
            ],
          },
          {
            type: "knowledge-check",
            question: "Who decides what you work on during the day?",
            options: ["The site safety manager", "Your foreman", "Whoever is closest to you", "The building owner"],
            correctIndex: 1,
            explanation:
              "Your foreman runs your crew and assigns your work. If someone else asks you to do something, it is fine to say you will check with your foreman first.",
            optionRationales: [
              "The safety manager can stop unsafe work, but does not run your crew's tasks.",
              "Correct. The foreman assigns the work.",
              "Taking direction from anyone on site is how people end up doing work they were not trained or insured for.",
              "The owner deals with the GC, not with individual laborers.",
            ],
          },
        ],
      },
      {
        heading: "SST cards, orientation and the toolbox talk",
        blocks: [
          {
            type: "paragraph",
            text: "In New York City, Local Law 196 of 2017 requires construction and demolition workers to carry a Site Safety Training (SST) card on job sites that have a Construction Superintendent, a Site Safety Coordinator or a Site Safety Manager. Those are the larger and more complex jobs. The Department of Buildings keeps a map of these sites, and contractors check cards at the gate.",
          },
          {
            type: "table",
            caption: "NYC SST cards (NYC Department of Buildings)",
            columns: ["Card", "Training hours", "One common route"],
            rows: [
              ["Worker card", "40 hours", "OSHA 30 + 8-hour Fall Prevention + 2-hour Mental Health Awareness"],
              ["Supervisor card", "62 hours", "Worker training plus supervisor courses"],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "SST cards are valid for five years, and they only come from DOB-registered course providers. A card sold without the training is worthless and can get a worker and a contractor fined. If a site outside the city doesn't ask for SST, the OSHA 10 or OSHA 30 card is still what most contractors want to see.",
          },
          {
            type: "paragraph",
            text: "Your first stop on a new site is the orientation. Someone walks you through the site safety plan, where the exits and first aid kit are, where you may and may not go, how materials move on and off the site, and who to tell when something is wrong. Pay attention: the orientation is where you learn which floor has open edges and which crane picks are happening that day.",
          },
          {
            type: "worked-example",
            title: "Getting through the first hour",
            task: "Arrive at the Hempstead job and get to work without getting in anyone's way.",
            steps: [
              {
                move: "Get there 15 minutes early and find the foreman before the shift starts.",
                why: "Crews often start right at the scheduled time. Being early is the only way to get instructions before the work begins without holding anyone up.",
              },
              {
                move: "Put on all your PPE before you walk through the gate.",
                why: "Walking in without glasses or a hard hat is the first thing a super notices, and it reads as not taking the job seriously.",
              },
              {
                move: "Sign in, show your ID and card, and do the orientation.",
                why: "Sign-in sheets are how the site knows who is on it in an emergency. Skipping them is a real safety problem, not paperwork.",
              },
              {
                move: "Stand in on the toolbox talk and repeat back your first task.",
                why: "Saying 'so you want me to stack the 2x10s by the east wall, crown up' catches a misunderstanding before it costs an hour.",
              },
              {
                move: "Write down names and anything with a number in it.",
                why: "Measurements, quantities and names are what new workers forget. A notebook means you don't ask twice.",
              },
            ],
            result: "You are signed in, oriented, and working on the right task by 7:15.",
            takeaway: "Early, dressed and listening covers most of what a foreman judges on day one.",
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "Put the first morning in order",
            prompt: "Drag these into the order they should happen on your first day.",
            items: [
              { id: "a", text: "Put on hard hat, glasses, vest and boots" },
              { id: "b", text: "Sign in at the gate and show your ID and card" },
              { id: "c", text: "Complete the site orientation" },
              { id: "d", text: "Join the toolbox talk" },
              { id: "e", text: "Repeat back your first task to the foreman" },
              { id: "f", text: "Start work" },
            ],
            explanation:
              "PPE goes on before you enter. Sign-in comes before orientation because the site needs to know you are there. The toolbox talk and a repeated-back task come before you touch any material.",
          },
          {
            type: "knowledge-check",
            question: "Which NYC sites require workers to have an SST card?",
            options: [
              "Every job in the five boroughs, including a single-family deck",
              "Sites with a Construction Superintendent, Site Safety Coordinator or Site Safety Manager",
              "Only city-funded projects",
              "Only sites taller than ten stories",
            ],
            correctIndex: 1,
            explanation:
              "Local Law 196 ties the SST requirement to sites with a Construction Superintendent, Site Safety Coordinator or Site Safety Manager. Those designations depend on the size and type of job, and DOB publishes a map of them.",
            optionRationales: [
              "Small jobs without those designations are not covered by the SST requirement.",
              "Correct.",
              "Funding source is not what triggers it.",
              "Height is part of what triggers a site safety manager, but it is not the rule on its own.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Get your day-one kit and paperwork in order before you need them." },
      {
        type: "list",
        ordered: true,
        items: [
          "Write a list of the PPE you already own and what you still need. Price the missing items at a supply store near you.",
          "Look up the NYC DOB Site Safety Construction Map and find one active SST site near where you live.",
          "Find two DOB-registered SST course providers and write down what each charges for OSHA 30 and the 8-hour Fall Prevention course.",
          "Practice saying back a task out loud: pick any job instruction and repeat it in your own words, with every number in it.",
        ],
      },
    ],
  },
  {
    slug: "ladders-scaffolds-and-openings",
    title: "Ladders, Scaffolds and Openings",
    description:
      "Falls kill more construction workers than anything else. These are the rules for the three places new workers fall from most.",
    duration: "24 min",
    objectives: [
      "Set up an extension ladder at the right angle and height",
      "State the fall protection heights for general construction and for scaffolds",
      "Recognize a scaffold that is not safe to climb onto",
      "Explain how floor holes must be covered and marked",
    ],
    sections: [
      {
        heading: "Ladders: most falls happen at the bottom and the top",
        blocks: [
          {
            type: "scenario",
            role: "Andre asks you to carry a box of roofing nails up to the second-floor deck.",
            text: "There is a 24-foot extension ladder leaning on the building. It sits close to the wall, almost straight up, and it stops right at the edge of the deck. You could carry the box in one hand and climb with the other. It would take thirty seconds.",
            task: "Decide whether that ladder is safe to climb and how to get the box up.",
          },
          {
            type: "paragraph",
            text: "OSHA's ladder standard for construction is 29 CFR 1926.1053. You don't need to memorize the number, but you do need four of its rules in your head every time you climb, because a ladder set up wrong fails the moment your weight goes on it.",
          },
          {
            type: "table",
            caption: "Four ladder rules from 29 CFR 1926.1053",
            columns: ["Rule", "What it means on site"],
            rows: [
              ["Extend 3 feet above the landing", "The side rails must reach at least 3 feet past the deck or roof edge, so you have something to hold while you step off and back on."],
              ["One out for every four up", "The base sits about one-quarter of the ladder's working length away from the wall. A ladder touching 16 feet up has its feet about 4 feet out."],
              ["Face the ladder", "Climb and come down facing the rungs. Never turn around on a ladder."],
              ["Don't carry loads that throw off your balance", "Use a rope, a bucket line, a hoist or a helper. Both hands are for the ladder."],
            ],
          },
          {
            type: "worked-example",
            title: "Fixing the ladder before anyone climbs it",
            task: "The deck edge is 16 feet up. The ladder is standing almost straight and ends at the edge.",
            steps: [
              {
                move: "Work out where the feet should be: 16 ÷ 4 = 4 feet from the wall.",
                why: "Too steep and the ladder tips backward when you lean out. Too shallow and the feet kick out. The 4-to-1 ratio puts your weight where the ladder is strongest.",
              },
              {
                move: "Extend it so the rails reach 3 feet past the deck, about 19 and a half feet of ladder against the building.",
                why: "Stepping off a ladder that ends at the edge means letting go with nothing to hold. The extra 3 feet is your handrail for the most dangerous step.",
              },
              {
                move: "Check the feet are on firm, level ground and tie off the top if you can.",
                why: "Mud, loose gravel and plywood scraps are what ladder feet slide on. A tied ladder can't walk sideways.",
              },
              {
                move: "Send the box up with a rope and bucket, or hand it to someone at the top.",
                why: "Climbing with one hand turns a slip into a fall. Thirty seconds saved is not worth the risk.",
              },
            ],
            result: "The ladder is at about 4 to 1, extends 3 feet above the deck, and you climb with both hands free.",
            takeaway: "Set it at 4 to 1, extend it 3 feet, face it, and keep your hands on it.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Near power lines or any exposed electrical work, use a fiberglass ladder. Aluminum conducts. OSHA requires nonconductive side rails anywhere the worker or the ladder could touch exposed energized equipment.",
          },
          {
            type: "knowledge-check",
            question: "An extension ladder touches the wall 20 feet up. About how far from the wall should its feet be?",
            options: ["2 feet", "5 feet", "10 feet", "As close as possible"],
            correctIndex: 1,
            explanation: "One out for every four up: 20 ÷ 4 = 5 feet.",
            optionRationales: [
              "Too steep. The ladder can tip backward.",
              "Correct. 20 divided by 4.",
              "Too shallow. The feet can slide out.",
              "Close to the wall is the setup in the scenario, and it tips backward.",
            ],
          },
          {
            type: "knowledge-check",
            question: "Can you stand on the top step of a stepladder to reach a little higher?",
            options: [
              "Yes, if someone holds the ladder",
              "Yes, if it's only for a moment",
              "No. OSHA says the top step of a stepladder can't be used as a step",
              "Only on a fiberglass ladder",
            ],
            correctIndex: 2,
            explanation:
              "The top step has nothing above it to hold or brace against, and the ladder is least stable there. Get a taller ladder or a lift.",
            optionRationales: [
              "A person holding the base doesn't stop you from going over the top.",
              "Most falls take only a moment.",
              "Correct.",
              "Fiberglass helps with electricity, not balance.",
            ],
          },
        ],
      },
      {
        heading: "Scaffolds, open edges and holes in the floor",
        blocks: [
          {
            type: "paragraph",
            text: "In construction, fall protection is generally required at 6 feet above a lower level. Scaffolds have their own rule: protection is required for workers more than 10 feet up. That protection is usually a guardrail system, and on some scaffolds a personal fall arrest system. Either way, the scaffold is inspected by a competent person before each shift and after anything that could damage it.",
          },
          {
            type: "list",
            items: [
              "Climb a scaffold by its built-in ladder or stair tower, never by the cross braces.",
              "Don't step on a scaffold with missing guardrails, missing planks, or a tag that says do not use.",
              "Never move a rolling scaffold with someone on it, and lock the wheels before you climb.",
              "Keep the platform clear. Tools and scrap left on planks are trip hazards 20 feet in the air.",
            ],
          },
          {
            type: "paragraph",
            text: "Holes in floors and roofs are the hazard new workers walk into without seeing. A stairwell opening, a skylight, a chase for ductwork: each one has to be covered with something strong enough to hold twice the weight that could be put on it, secured so it can't slide, and marked with the word HOLE or COVER. A loose sheet of plywood lying over a hole is not a cover. It is a trap.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Never lift a hole cover to see what's under it or to use the plywood for something else. If you find a cover that is loose, unmarked or damaged, stay off it and tell your foreman right away.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Safe to use, or stop and report?",
            prompt: "Sort each situation.",
            buckets: [
              { id: "ok", label: "Safe to use" },
              { id: "stop", label: "Stop and report" },
            ],
            items: [
              { id: "1", text: "Extension ladder at 4 to 1, rails 3 feet above the deck", bucket: "ok" },
              { id: "2", text: "Scaffold with a red 'Do Not Use' tag", bucket: "stop" },
              { id: "3", text: "Plywood over a stair opening, screwed down and marked HOLE", bucket: "ok" },
              { id: "4", text: "Loose plywood lying over a skylight opening", bucket: "stop" },
              { id: "5", text: "Scaffold platform 14 feet up with no guardrail on one side", bucket: "stop" },
              { id: "6", text: "Rolling scaffold with wheels locked and full guardrails", bucket: "ok" },
              { id: "7", text: "Aluminum ladder set up next to an open electrical panel", bucket: "stop" },
            ],
            explanation:
              "A missing guardrail above 10 feet, an unsecured or unmarked cover, a tagged-out scaffold and a metal ladder near live electrical work all mean stop. Report it instead of working around it.",
          },
          {
            type: "knowledge-check",
            question: "At what height does a scaffold need fall protection?",
            options: ["4 feet", "6 feet", "More than 10 feet", "20 feet"],
            correctIndex: 2,
            explanation:
              "Scaffold work needs fall protection for workers more than 10 feet above a lower level. Most other construction work triggers at 6 feet.",
            optionRationales: [
              "Four feet is the general industry number, not construction.",
              "Six feet is the general construction trigger, but scaffolds have their own rule.",
              "Correct.",
              "Far too high. Falls from 10 feet are often fatal.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Practice the setup with real numbers before you're on a ladder." },
      {
        type: "list",
        ordered: true,
        items: [
          "For roof edges at 8, 12, 16 and 24 feet, work out how far the ladder feet go from the wall and how long the ladder needs to be to extend 3 feet past the edge.",
          "Find OSHA's free fact sheet on portable ladder safety and write down two rules this lesson didn't cover.",
          "Next time you pass a building under construction, look for hole covers, guardrails and scaffold tags from the sidewalk. Write down what you saw.",
        ],
      },
    ],
  },
  {
    slug: "dust-noise-and-your-body",
    title: "Dust, Noise and Your Body",
    description:
      "The hazards that don't hurt today: silica dust, noise and lifting. They decide whether you can still work at fifty.",
    duration: "20 min",
    objectives: [
      "Explain why cutting concrete, brick and stone is dangerous and how the dust is controlled",
      "Use a simple test to tell when noise is loud enough to damage hearing",
      "Lift and carry material without injuring your back",
      "Know when heat is becoming dangerous for you or a coworker",
    ],
    sections: [
      {
        heading: "Silica: the dust you can't see is the part that hurts",
        blocks: [
          {
            type: "scenario",
            role: "Marcus, a journeyman carpenter, hands you a cut-off saw to trim concrete block.",
            text: "There's no water hookup on the saw and no vacuum attached. Marcus says to just cut it outside and stand upwind. A gray cloud comes off the first cut and settles on everything.",
            task: "Understand what is in that cloud and what the law says has to happen instead.",
          },
          {
            type: "paragraph",
            text: "Concrete, brick, block, stone, mortar and engineered countertops contain crystalline silica. Cutting, grinding or drilling them throws off particles small enough to reach deep into the lungs. Over years, breathing that dust causes silicosis, an incurable scarring of the lungs, and raises the risk of lung cancer and kidney disease. The visible cloud is a warning; the most dangerous particles are the ones too small to see.",
          },
          {
            type: "paragraph",
            text: "OSHA's construction silica standard, 29 CFR 1926.1153, lists common tasks in its Table 1 along with the controls that must be used for each. For a handheld power saw cutting masonry, the required control is a water system built into the saw that feeds water to the blade the whole time it cuts. On top of that, a respirator is required if you cut indoors, or outdoors for more than four hours in a shift. Drills, grinders and jackhammers have their own listed controls, which often use a shroud connected to a dust-collecting vacuum.",
          },
          {
            type: "table",
            caption: "How silica dust is controlled",
            columns: ["Control", "How it works"],
            rows: [
              ["Wet cutting", "Water fed to the blade turns dust into slurry before it gets into the air. Required for handheld masonry saws."],
              ["Vacuum dust collection", "A shroud connected to a filtered vacuum captures dust at the source. Listed for tools like drills, grinders and jackhammers."],
              ["Respirator", "Required for some tasks and durations, on top of the engineering control, and it has to fit properly to work."],
              ["Housekeeping", "The standard restricts dry sweeping and compressed air for silica dust. Wet it down or use a HEPA-filtered vacuum."],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "Standing upwind is not a control in the standard. If a saw that should have water feeding the blade doesn't have it, ask your foreman for one that does before you make the cut. Your lungs don't heal.",
          },
          {
            type: "knowledge-check",
            question: "What is the main way OSHA expects dust to be controlled when cutting concrete block with a handheld saw?",
            options: [
              "Standing upwind",
              "Wearing a paper dust mask",
              "Water fed continuously to the blade, plus a respirator indoors or for long cutting",
              "Cutting quickly to make less dust",
            ],
            correctIndex: 2,
            explanation:
              "Table 1 of the silica standard lists an integrated water system for handheld power saws, and adds a respirator when you cut indoors or for more than four hours outdoors.",
            optionRationales: [
              "Wind direction changes and does nothing about the dust you breathe at the blade.",
              "A loose paper mask is not a fit-tested respirator.",
              "Correct.",
              "Speed doesn't change how much silica is in the dust.",
            ],
          },
        ],
      },
      {
        heading: "Noise, lifting and heat",
        blocks: [
          {
            type: "paragraph",
            text: "Hearing loss from noise is permanent and it happens slowly, so most people don't notice until it's done. A simple field test: if you have to raise your voice to be heard by someone an arm's length away, the noise is likely loud enough to damage your hearing over time. Saws, jackhammers, compressors and nail guns all qualify. Foam earplugs, rolled tight and pushed in deep, or earmuffs, solve it.",
          },
          {
            type: "paragraph",
            text: "Back injuries are the other slow one. Laborers lift all day: lumber, block, bags of mix, debris. One bad lift can put you out for weeks, and years of bad lifts add up.",
          },
          {
            type: "worked-example",
            title: "Moving a stack of 2x10s",
            task: "Carry twenty 16-foot 2x10s from the delivery pile to the second-floor stair landing.",
            steps: [
              {
                move: "Look at the route first: trip hazards, doorways, the stairs.",
                why: "Most carrying injuries happen when you trip or have to twist around something you didn't see.",
              },
              {
                move: "Team-carry anything long or heavy, one person at each end.",
                why: "A 16-foot board is awkward even when it isn't heavy. Two people control the swing and split the weight.",
              },
              {
                move: "Bend your knees, keep your back straight, and lift with your legs, keeping the load close.",
                why: "Holding a load away from your body multiplies the strain on your lower back.",
              },
              {
                move: "Turn with your feet, not your waist.",
                why: "Twisting while you hold a load is one of the most common ways backs get hurt.",
              },
              {
                move: "Use a cart, dolly or hoist when the site has one.",
                why: "Equipment exists so your body isn't the tool. Nobody gets credit for carrying more than they had to.",
              },
            ],
            result: "Twenty boards moved with no strain and nothing dropped on the stairs.",
            takeaway: "Plan the route, share the weight, keep it close, and turn with your feet.",
          },
          {
            type: "paragraph",
            text: "Heat is a real danger on summer sites, especially in the first week of hot weather and the first week on a new job, before your body adjusts. Drink water often, before you are thirsty, take breaks in the shade, and watch your crew. Heavy sweating, dizziness, headache and nausea are signs to stop and cool down. Confusion, slurred speech, fainting or seizures can mean heat stroke, which is a medical emergency. The skin may be hot and dry or still sweating heavily. Call 911 and cool the person right away.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Match the hazard to its control",
            prompt: "Drag each control onto the hazard it protects against.",
            items: [
              { id: "1", text: "Cutting concrete block", match: "Water fed to the blade" },
              { id: "2", text: "Running a jackhammer", match: "Earplugs or earmuffs" },
              { id: "3", text: "Moving a 16-foot beam", match: "Team carry, lift with your legs" },
              { id: "4", text: "A 92°F afternoon on the roof", match: "Water, shade and rest breaks" },
              { id: "5", text: "Sweeping up masonry dust", match: "Wet it down or use a filtered vacuum" },
            ],
          },
          {
            type: "knowledge-check",
            question: "A coworker on a hot roof is confused and slurring words. What do you do?",
            options: [
              "Give them water and let them keep working slowly",
              "Tell them to take the rest of the day off",
              "Call 911, get them to shade and start cooling them right away",
              "Wait to see if it passes",
            ],
            correctIndex: 2,
            explanation:
              "Confusion and slurred speech in the heat can mean heat stroke, which can kill. Call 911, move the person to shade, and cool them with water and ice while you wait.",
            optionRationales: [
              "These are emergency signs, not tiredness.",
              "Sending them off alone can be fatal.",
              "Correct.",
              "Heat stroke gets worse fast. Waiting is the dangerous choice.",
            ],
          },
          {
            type: "link",
            href: "/learning-paths/programs/osha-30",
            label: "Go deeper in OSHA 30 prep",
            description: "The Focus Four hazards, hazard communication, PPE and work zone flagging.",
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Build the habits now, when nobody is watching." },
      {
        type: "list",
        ordered: true,
        items: [
          "Find OSHA's silica standard for construction and look up Table 1. Write down the required control for a handheld power saw cutting masonry.",
          "Buy a box of foam earplugs and practice inserting them properly: roll, pull the top of your ear up and back, push in, hold for 20 seconds.",
          "Look up OSHA's heat illness prevention page and write down the warning signs of heat exhaustion and heat stroke on a card for your wallet.",
        ],
      },
    ],
  },
];
