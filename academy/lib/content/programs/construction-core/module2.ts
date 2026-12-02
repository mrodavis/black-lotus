import { Lesson } from "@/types/lesson";

/**
 * Construction Core, Module 2: Tools and materials.
 *
 * Checked December 2026:
 * - OSHA Nail Gun Safety page (osha.gov/doc/topics/nailgun): injury risk
 *   "twice as high" with a multi-shot contact trigger than a single-shot
 *   sequential trigger; about 37,000 ER visits a year, 68% of them workers.
 * - 29 CFR 1926.404(b)(1): GFCIs or an assured equipment grounding conductor
 *   program for temporary 120-volt, 15- and 20-amp receptacles on sites.
 * - American Softwood Lumber Standard (PS 20) dressed dry sizes: 2x4 is
 *   1-1/2 x 3-1/2 in; 2x6 5-1/2; 2x8 7-1/4; 2x10 9-1/4; 2x12 11-1/4.
 * - Penny sizes (common nails): 8d 2-1/2 in, 10d 3 in, 16d 3-1/2 in.
 * - Precut studs for 8-ft walls: 92-5/8 in.
 */

export const m2: Lesson[] = [
  {
    slug: "reading-a-tape-measure",
    title: "Reading a Tape Measure",
    description:
      "Every trade runs on the tape. Read it to the sixteenth, use its built-in layout marks, and check for square with nothing but the tape.",
    duration: "22 min",
    objectives: [
      "Read a measurement to the nearest 1/16 inch",
      "Write and say measurements the way the trades do",
      "Explain what the highlighted 16-inch marks and the small diamonds on a tape are for",
      "Check a corner for square with the 3-4-5 method",
    ],
    sections: [
      {
        heading: "Inches, sixteenths and how to say them",
        blocks: [
          {
            type: "scenario",
            role: "Marcus is cutting blocking and calls down to you: \"Give me fourteen and a half, short.\"",
            text: "You hook the tape on a board and look at the blade. Between 14 and 15 there are fifteen little lines of different lengths. You're not sure which one is a half, and you don't know what \"short\" means.",
            task: "Learn to read the tape fast enough that you never have to guess.",
          },
          {
            type: "paragraph",
            text: "Most tape measures used in U.S. construction divide each inch into 16 parts. The lines are different lengths so you can find them quickly: the longest line in the middle of an inch is 1/2, the next longest are the quarters, then the eighths, and the shortest lines are the sixteenths.",
          },
          {
            type: "table",
            caption: "Reading the lines between two inch marks",
            columns: ["Line length", "Marks", "Count from the inch"],
            rows: [
              ["Longest (middle)", "1/2", "8 sixteenths"],
              ["Second longest", "1/4 and 3/4", "4 and 12 sixteenths"],
              ["Third longest", "1/8, 3/8, 5/8, 7/8", "2, 6, 10, 14 sixteenths"],
              ["Shortest", "1/16, 3/16, 5/16 and so on", "Every odd sixteenth"],
            ],
          },
          {
            type: "paragraph",
            text: "Carpenters say measurements in the simplest fraction: \"fourteen and a half,\" not \"fourteen and eight sixteenths.\" On paper it is written 14-1/2\", where the \" mark means inches and ' means feet. Longer lengths are said in feet and inches: 92-5/8\" is \"seven foot eight and five-eighths\" on some crews and \"ninety-two and five-eighths\" on others. Listen to how your crew says it and match them.",
          },
          {
            type: "key-terms",
            terms: [
              { term: "Strong (or fat)", definition: "A hair longer than the mark, usually less than 1/16. \"Fourteen and a half strong.\"" },
              { term: "Short (or shy)", definition: "A hair shorter than the mark. \"Fourteen and a half short.\"" },
              { term: "On center (OC)", definition: "Measured from the center of one framing member to the center of the next. 16\" OC is the most common wall stud spacing." },
              { term: "Hook", definition: "The metal tab at the end of the tape. It slides a little on purpose so inside and outside measurements both start at true zero." },
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Don't bend or \"fix\" a loose tape hook. It moves the thickness of the hook itself, so the reading is right whether you hook the end of a board or push the tape against a wall.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Say it the way the crew says it",
            prompt: "Match each reading to the simplest way to say it.",
            items: [
              { id: "1", text: "23 and 8/16", match: "Twenty-three and a half" },
              { id: "2", text: "23 and 4/16", match: "Twenty-three and a quarter" },
              { id: "3", text: "23 and 12/16", match: "Twenty-three and three-quarters" },
              { id: "4", text: "23 and 6/16", match: "Twenty-three and three-eighths" },
              { id: "5", text: "23 and 14/16", match: "Twenty-three and seven-eighths" },
            ],
          },
          {
            type: "knowledge-check",
            question: "The end of a board lines up with the third-longest line after the 31-inch mark, the one past the quarter. What is the measurement?",
            options: ["31-1/8\"", "31-3/8\"", "31-3/16\"", "31-5/8\""],
            correctIndex: 1,
            explanation:
              "The third-longest lines are the eighths: 1/8, 3/8, 5/8, 7/8. The one just past the 1/4 line is 3/8.",
            optionRationales: [
              "1/8 comes before the quarter line, not after it.",
              "Correct.",
              "Sixteenths are the shortest lines, not the third longest.",
              "5/8 is past the half-inch line.",
            ],
          },
        ],
      },
      {
        heading: "Layout marks and checking for square",
        blocks: [
          {
            type: "paragraph",
            text: "Look along most tape blades and you'll see every 16 inches highlighted, often in red: 16, 32, 48, 64 and so on. Those are stud and joist layout marks, so you can mark 16\" OC down a wall without doing math. Many tapes also have small black diamonds every 19.2 inches. That spacing puts five evenly spaced framing members in every 8 feet, which is used for some floor joists and trusses.",
          },
          {
            type: "paragraph",
            text: "The other job a tape does is check for square. A corner is square when it is exactly 90 degrees, and you can prove it with a triangle whose sides are 3, 4 and 5. If one side measures 3 feet and the other 4 feet, the diagonal between those two points will be exactly 5 feet when the corner is square. For bigger layouts use multiples: 6-8-10 or 9-12-15.",
          },
          {
            type: "worked-example",
            title: "Squaring the corner of a shed slab form",
            task: "Check that the corner of a 10-by-12-foot form is square before the concrete truck shows up.",
            steps: [
              {
                move: "From the corner, measure 6 feet along one side and make a mark.",
                why: "6 feet is twice 3, so you're using the 6-8-10 version of the triangle. Bigger numbers make small errors easier to see.",
              },
              {
                move: "From the same corner, measure 8 feet along the other side and mark it.",
                why: "Twice 4. Both marks have to start from the exact same corner point.",
              },
              {
                move: "Measure diagonally between the two marks.",
                why: "If the corner is square, that diagonal is exactly 10 feet, twice 5.",
              },
              {
                move: "It reads 10 feet 3/4 inch, so push the long side in until the diagonal reads 10 feet even.",
                why: "A diagonal that's too long means the corner is open past 90 degrees; too short means it's closed. Adjust one side, not both.",
              },
              {
                move: "Double-check by measuring the two full diagonals of the form corner to corner.",
                why: "In any rectangle that's square, the two diagonals are equal. It's a second check that catches a mistake in the first.",
              },
            ],
            result: "The form is square, confirmed two ways, before any concrete is poured.",
            takeaway: "3-4-5 (or 6-8-10) proves one corner; equal diagonals prove the whole rectangle.",
          },
          {
            type: "knowledge-check",
            question: "Using 6-8-10, the diagonal between your 6-foot and 8-foot marks reads 9 feet 11 inches. What does that tell you?",
            options: [
              "The corner is square",
              "The corner is less than 90 degrees and needs to open up",
              "The corner is more than 90 degrees and needs to close in",
              "Your tape is broken",
            ],
            correctIndex: 1,
            explanation:
              "A diagonal shorter than 10 feet means the two sides are closer together than square. Open the corner until the diagonal reads 10 feet.",
            optionRationales: [
              "It would read exactly 10 feet if it were square.",
              "Correct.",
              "A corner past 90 degrees gives a diagonal longer than 10 feet.",
              "Possible, but check the layout before blaming the tape.",
            ],
          },
          {
            type: "knowledge-check",
            question: "What are the highlighted marks every 16 inches on most tape measures for?",
            options: [
              "Marking where to cut sheets of plywood in half",
              "Laying out studs and joists 16 inches on center",
              "Showing where the tape is weakest",
              "Measuring in centimeters",
            ],
            correctIndex: 1,
            explanation:
              "16 inches on center is the most common spacing for wall studs and many floor joists, so tapes highlight it to make layout fast.",
            optionRationales: [
              "Plywood is 48 inches wide, and its center is 24.",
              "Correct.",
              "Nothing about the tape's strength is marked.",
              "Metric tapes and scales are marked separately.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Get the tape into your hands." },
      {
        type: "list",
        ordered: true,
        items: [
          "Measure ten objects at home to the nearest sixteenth, write each down, then say it out loud the simplest way.",
          "Find the 16-inch marks and the 19.2-inch diamonds on your tape, if it has them. Count how many diamonds fall in 8 feet.",
          "Check a doorway, a table or a rug for square using 3-4-5 or by comparing diagonals. Write down what you found.",
        ],
      },
    ],
  },
  {
    slug: "hand-and-power-tools",
    title: "Hand and Power Tools, Safely",
    description:
      "Saws and nail guns put more construction workers in the emergency room than almost anything. The habits that prevent it are simple.",
    duration: "24 min",
    objectives: [
      "Inspect a power tool and cord before use",
      "Explain why construction sites use GFCI protection",
      "Set up a circular saw cut to prevent kickback",
      "Explain why a sequential-trigger nail gun is safer than a contact trigger",
    ],
    sections: [
      {
        heading: "Before you pull the trigger",
        blocks: [
          {
            type: "scenario",
            role: "You're handed a circular saw to cut sheathing.",
            text: "The cord has electrical tape wrapped around a spot near the plug. The lower blade guard sticks and someone has wedged it open with a nail so it doesn't slow the cut down. The saw is plugged into a cord running from the temporary power panel.",
            task: "Spot what's wrong before you cut anything.",
          },
          {
            type: "paragraph",
            text: "Every power tool gets the same check before use, and it takes less than a minute. Most tool injuries come from a guard that was removed, a cord that was damaged, or a tool used for a job it wasn't built for.",
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Look at the cord and plug: no cuts, no exposed wire, no missing ground prong, no tape repairs.",
              "Check that every guard is in place and moves freely. A blade guard that is pinned, wedged or removed means the tool is out of service.",
              "Make sure the blade or bit is the right one for the material and isn't dull or cracked.",
              "Unplug the tool, or take out the battery, before you change a blade, a bit or make an adjustment.",
              "Know where everyone around you is standing before you start.",
            ],
          },
          {
            type: "paragraph",
            text: "Construction sites run tools off temporary power, out in the weather, on cords that get run over and stepped on. That's why OSHA requires temporary 120-volt, 15- and 20-amp outlets on sites to be protected by a ground-fault circuit interrupter (GFCI), or covered by an assured grounding program. A GFCI cuts power in a fraction of a second if current starts leaking to ground, which is what happens when it's flowing through a person.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Pinning a guard open to make cutting faster is one of the most common ways carpenters lose fingers. If a guard sticks, the saw needs cleaning or repair, not a nail.",
          },
          {
            type: "knowledge-check",
            question: "In the scenario, which problems mean the saw should not be used?",
            options: [
              "Only the wedged guard",
              "Only the taped cord",
              "Both the taped cord and the wedged guard",
              "Neither, if you're careful",
            ],
            correctIndex: 2,
            explanation:
              "A taped cord can hide exposed wire, and a pinned guard leaves the blade uncovered after the cut. Either one takes the tool out of service.",
            optionRationales: [
              "The cord is also a problem.",
              "The guard is also a problem.",
              "Correct.",
              "Being careful doesn't cover a blade with no guard or a cord with no insulation.",
            ],
          },
        ],
      },
      {
        heading: "Circular saws and nail guns",
        blocks: [
          {
            type: "paragraph",
            text: "Kickback is when a spinning blade binds in the cut and the saw jumps back toward you. It happens when the wood pinches the blade, usually because the piece is supported in a way that lets the cut close up, or because the saw is twisted mid-cut.",
          },
          {
            type: "worked-example",
            title: "Cutting a sheet of plywood without kickback",
            task: "Rip an 8-foot sheet of 3/4-inch plywood down the middle on sawhorses.",
            steps: [
              {
                move: "Support the sheet on both sides of the cut line, not just at the ends.",
                why: "A sheet supported only at the ends sags in the middle, the kerf closes as you cut, and the blade binds. Extra boards under both halves keep the cut open.",
              },
              {
                move: "Set the blade depth so it sticks out about 1/4 inch below the plywood.",
                why: "Less exposed blade means less to bind and less to cut you if something goes wrong.",
              },
              {
                move: "Stand to the side of the saw, not directly behind it.",
                why: "If it kicks back, it comes straight back along the cut line. You don't want to be there.",
              },
              {
                move: "Let the blade reach full speed before it touches the wood, and push straight without twisting.",
                why: "Starting a cut slow or steering the saw mid-cut both twist the blade in the kerf.",
              },
              {
                move: "Let the guard close and the blade stop before you set the saw down.",
                why: "A coasting blade with the guard stuck open is how saws cut through benches and legs.",
              },
            ],
            result: "A clean rip with the cut open the whole way and nobody in the kickback path.",
            takeaway: "Support both sides, shallow blade, stand aside, straight push.",
          },
          {
            type: "paragraph",
            text: "Nail guns are behind an estimated 37,000 emergency room visits a year in the U.S., about two-thirds of them workers. The biggest single factor is the trigger. A contact (or \"bump\") trigger fires every time the nose is pressed against something while the trigger is held down, which is fast but means a nail fires if you bump your leg or the gun recoils. A full sequential trigger only fires when you press the nose first and then pull the trigger, one nail at a time. OSHA and NIOSH report that the risk of injury is about twice as high with a contact trigger.",
          },
          {
            type: "list",
            items: [
              "Use a sequential-trigger nailer whenever you can, especially while you're learning.",
              "Keep your finger off the trigger when you're not nailing, and never carry the gun with the trigger held.",
              "Keep your other hand at least 12 inches from where you're nailing.",
              "Never point a nail gun at anyone, and disconnect the air or battery before clearing a jam.",
              "Watch for knots and metal: nails can ricochet or blow through thin stock.",
            ],
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Good habit or bad habit?",
            prompt: "Sort each one.",
            buckets: [
              { id: "good", label: "Good habit" },
              { id: "bad", label: "Bad habit" },
            ],
            items: [
              { id: "1", text: "Unplugging the saw before changing the blade", bucket: "good" },
              { id: "2", text: "Carrying a nail gun with your finger on the trigger", bucket: "bad" },
              { id: "3", text: "Standing directly behind the saw while cutting", bucket: "bad" },
              { id: "4", text: "Supporting plywood on both sides of the cut", bucket: "good" },
              { id: "5", text: "Wedging the blade guard open", bucket: "bad" },
              { id: "6", text: "Plugging tools into GFCI-protected outlets", bucket: "good" },
              { id: "7", text: "Holding the board with your hand right next to the nail", bucket: "bad" },
            ],
          },
          {
            type: "knowledge-check",
            question: "Why is a sequential-trigger nail gun safer than a contact trigger?",
            options: [
              "It shoots smaller nails",
              "It only fires when you press the nose first and then pull the trigger, one nail at a time",
              "It has a weaker motor",
              "It can't be used on roofs",
            ],
            correctIndex: 1,
            explanation:
              "A contact trigger fires whenever the nose touches something with the trigger held, so a bump or a recoil can fire a second nail. Sequential triggers prevent that.",
            optionRationales: [
              "Nail size has nothing to do with the trigger type.",
              "Correct.",
              "Power isn't the difference.",
              "Both kinds are used on roofs.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Read the source material yourself." },
      {
        type: "list",
        ordered: true,
        items: [
          "Find the free NIOSH and OSHA guide \"Nail Gun Safety: A Guide for Construction Contractors\" and read the section on trigger types.",
          "Look at a circular saw in a store or at a friend's house. Find the blade depth adjustment, the lower guard and the spindle lock.",
          "Press the test button on a GFCI outlet at home and watch it trip, then reset it. Write down where the GFCI outlets in your home are.",
        ],
      },
    ],
  },
  {
    slug: "lumber-sheet-goods-and-fasteners",
    title: "Lumber, Sheet Goods and Fasteners",
    description:
      "Why a 2x4 isn't 2 by 4, how to read a grade stamp, and which nail goes where.",
    duration: "20 min",
    objectives: [
      "Give the actual size of common dimensional lumber",
      "Read a lumber grade stamp",
      "Explain when pressure-treated lumber is used",
      "Name common sheet goods and nail sizes",
    ],
    sections: [
      {
        heading: "Nominal size, actual size and the grade stamp",
        blocks: [
          {
            type: "scenario",
            role: "Andre sends you to the lumber yard pickup window with a list: \"twelve 2x6x12, twenty studs, eight sheets of half-inch CDX, a box of 16s.\"",
            text: "You can read the list, but you're not sure what a stud is, what CDX means, or what a box of 16s is. The yard worker is waiting.",
            task: "Understand the language of a lumber order so you can pick it up and check it.",
          },
          {
            type: "paragraph",
            text: "Lumber is named by its rough-sawn size, before it's dried and planed smooth. That name is the nominal size. What you actually get is smaller. Every carpenter knows these numbers by heart, because every layout depends on them.",
          },
          {
            type: "table",
            caption: "Nominal and actual sizes of dry dimensional lumber",
            columns: ["Nominal", "Actual (inches)"],
            rows: [
              ["1x4", "3/4 x 3-1/2"],
              ["2x4", "1-1/2 x 3-1/2"],
              ["2x6", "1-1/2 x 5-1/2"],
              ["2x8", "1-1/2 x 7-1/4"],
              ["2x10", "1-1/2 x 9-1/4"],
              ["2x12", "1-1/2 x 11-1/4"],
            ],
          },
          {
            type: "paragraph",
            text: "Length is written last and is the real length, in feet: a 2x6x12 is a 2x6 that is 12 feet long. A \"stud\" in a lumber order usually means a precut stud, a 2x4 cut to 92-5/8 inches. With one bottom plate and two top plates, that makes a wall just over 8 feet tall, so 8-foot drywall fits with a little room at the floor.",
          },
          {
            type: "paragraph",
            text: "Every piece of structural lumber has a grade stamp. It shows the grading agency, the mill number, the species (such as SPF for spruce-pine-fir, or DF for Douglas fir), the grade (such as No. 2 or Stud), and the moisture content when it was surfaced: S-DRY or KD means dried, S-GRN means it was surfaced green and will shrink.",
          },
          {
            type: "callout",
            variant: "info",
            text: "Pressure-treated lumber is used where wood touches concrete, masonry or the ground, such as sill plates on a foundation, deck posts and ledgers. The plans and the building code say exactly where it's required. Wear gloves when handling it, wear a dust mask when cutting it, and never burn the scraps.",
          },
          {
            type: "knowledge-check",
            question: "What is the actual width of a 2x10?",
            options: ["10 inches", "9-1/2 inches", "9-1/4 inches", "9 inches"],
            correctIndex: 2,
            explanation: "Dry 2x8s and wider lose 3/4 inch from their nominal width: a 2x10 is 9-1/4 inches wide.",
            optionRationales: [
              "That's the nominal size, not the actual size.",
              "Close, but 2x8 and wider lose 3/4 inch, not 1/2.",
              "Correct.",
              "Too narrow.",
            ],
          },
        ],
      },
      {
        heading: "Sheet goods and fasteners",
        blocks: [
          {
            type: "paragraph",
            text: "Sheet goods come in 4-by-8-foot sheets. That size is why studs and joists are spaced 16 or 24 inches on center: both divide evenly into 48 and 96, so the edge of every sheet lands on a framing member.",
          },
          {
            type: "table",
            caption: "Common sheet goods",
            columns: ["Material", "What it's for"],
            rows: [
              ["Plywood (such as CDX)", "Wall and roof sheathing, subfloors. CDX is a common sheathing grade: C and D faces, made with exterior-rated glue."],
              ["OSB (oriented strand board)", "Wall and roof sheathing and subfloors. Made of pressed wood strands; very common because it costs less."],
              ["Drywall (gypsum board)", "Interior walls and ceilings. Most often 1/2 inch or 5/8 inch thick, with fire-rated and moisture-resistant types."],
            ],
          },
          {
            type: "paragraph",
            text: "Sheathing thicknesses are sold by a rounded name. \"Half-inch\" plywood or OSB is usually 15/32 inch thick, \"five-eighths\" is 19/32, and \"three-quarter\" is 23/32. The label on the sheet shows both.",
          },
          {
            type: "paragraph",
            text: "Nails are sized in pennies, written with a d. The bigger the number, the longer the nail. \"A box of 16s\" means 16-penny nails, the standard framing nail. The plans or a nailing schedule say which nail goes where; when in doubt, ask instead of guessing.",
          },
          {
            type: "table",
            caption: "Common nail sizes",
            columns: ["Size", "Length", "Typical use"],
            rows: [
              ["8d", "2-1/2\"", "Nailing sheathing to framing"],
              ["10d", "3\"", "Some framing connections; check the nailing schedule"],
              ["16d", "3-1/2\"", "Framing walls: through plates into studs"],
            ],
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Decode the lumber order",
            prompt: "Match each item on Andre's list to what it means.",
            items: [
              { id: "1", text: "2x6x12", match: "A 2x6 (1-1/2 x 5-1/2) that is 12 feet long" },
              { id: "2", text: "Stud", match: "A 2x4 precut to 92-5/8 inches" },
              { id: "3", text: "Half-inch CDX", match: "Exterior-glue sheathing plywood, about 15/32 thick" },
              { id: "4", text: "A box of 16s", match: "16-penny framing nails, 3-1/2 inches long" },
            ],
          },
          {
            type: "knowledge-check",
            question: "Why are studs usually spaced 16 or 24 inches on center?",
            options: [
              "It's the law in every state",
              "Both numbers divide evenly into the 4-by-8 sheets that cover them, so sheet edges land on framing",
              "It makes walls lighter",
              "It's the width of a tape measure",
            ],
            correctIndex: 1,
            explanation:
              "48 and 96 inches divide evenly by 16 and by 24, so every sheet of sheathing or drywall breaks on a stud.",
            optionRationales: [
              "Spacing comes from the plans and the code, but the reason is the sheet size.",
              "Correct.",
              "Wider spacing is lighter, but that's not why 16 is the standard.",
              "Not related.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Go see it in person." },
      {
        type: "list",
        ordered: true,
        items: [
          "Visit a lumber yard or home center. Find a 2x4 and measure it. Find a grade stamp and write down every part of it.",
          "Find a sheet of plywood and a sheet of OSB. Write down the thickness printed on each and the name they're sold under.",
          "Write the lumber order from this lesson's scenario on a card, then write what each item actually is next to it.",
        ],
      },
    ],
  },
];
