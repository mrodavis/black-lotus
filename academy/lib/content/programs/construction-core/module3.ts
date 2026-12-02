import { Lesson } from "@/types/lesson";

/**
 * Construction Core, Module 3: Blueprint reading.
 *
 * Conventions taught here follow the U.S. National CAD Standard sheet
 * discipline letters (G, C, S, A, P, M, E, FP and so on) and standard
 * architectural scales (1/4" = 1'-0" is 1:48; 1/8" = 1'-0" is 1:96).
 * Drawing conventions vary between firms; the lessons say so and send the
 * learner to the set's own legend and general notes.
 */

export const m3: Lesson[] = [
  {
    slug: "how-a-set-of-plans-is-organized",
    title: "How a Set of Plans Is Organized",
    description:
      "A set of drawings can run to hundreds of sheets. Once you know how it's organized, you can find anything in a minute.",
    duration: "20 min",
    objectives: [
      "Use the cover sheet and drawing index to find a sheet",
      "Read a title block",
      "Name the common sheet discipline letters",
      "Recognize a revision cloud and know which drawing is current",
    ],
    sections: [
      {
        heading: "The cover sheet, the index and the title block",
        blocks: [
          {
            type: "scenario",
            role: "The super, Denise, hands you a roll of drawings and says, \"Find me the window schedule and the second-floor framing plan.\"",
            text: "The set is 40 sheets. The pages have codes like A-201, S-102 and M-001. You start flipping one page at a time.",
            task: "Learn how the set is organized so you go straight to the right sheet.",
          },
          {
            type: "paragraph",
            text: "A set of construction drawings is organized by trade, called discipline. The first sheet is usually the cover sheet, with the project name, address, the design team, and a drawing index that lists every sheet by number and title. Start there every time.",
          },
          {
            type: "table",
            caption: "Common sheet discipline letters",
            columns: ["Letter", "Discipline", "What you'll find"],
            rows: [
              ["G", "General", "Cover sheet, drawing index, code notes, symbols legend"],
              ["C", "Civil", "Site grading, utilities, driveways"],
              ["S", "Structural", "Foundations, framing plans, beams, connections"],
              ["A", "Architectural", "Floor plans, elevations, sections, door and window schedules"],
              ["P", "Plumbing", "Fixtures, piping, drains"],
              ["M", "Mechanical", "Heating, cooling, ductwork"],
              ["E", "Electrical", "Power, lighting, panels"],
              ["FP", "Fire protection", "Sprinklers and standpipes"],
            ],
          },
          {
            type: "paragraph",
            text: "The number after the letter usually tells you more: on many sets the 100s are plans, the 200s are elevations, the 300s are sections and the 500s are details, so A-201 would be an architectural elevation. Firms vary, so treat that as a pattern to check, not a rule.",
          },
          {
            type: "paragraph",
            text: "Every sheet has a title block, usually along the right side or bottom. It tells you the project, the sheet number and title, the scale, the date, who drew and checked it, the professional stamp, and the revision history. If two people are looking at what seem to be different versions of the same drawing, the title block settles it.",
          },
          {
            type: "key-terms",
            terms: [
              { term: "Drawing index", definition: "The list of every sheet in the set, usually on the cover sheet." },
              { term: "Title block", definition: "The box on each sheet with the project, sheet number, scale, date and revisions." },
              { term: "Specifications (specs)", definition: "The written book that goes with the drawings: materials, products and how the work must be done." },
              { term: "RFI (request for information)", definition: "A formal written question to the design team when the drawings are unclear or conflict." },
            ],
          },
          {
            type: "knowledge-check",
            question: "Denise wants the second-floor framing plan. Which sheet prefix should you look under first?",
            options: ["A (architectural)", "S (structural)", "E (electrical)", "G (general)"],
            correctIndex: 1,
            explanation:
              "Framing plans show the structure: joists, beams and headers. They're in the structural sheets. Check the drawing index to find the exact sheet number.",
            optionRationales: [
              "The architectural floor plan shows rooms and walls, but framing members are on the structural sheets.",
              "Correct.",
              "Electrical sheets show power and lighting.",
              "General sheets hold the index and notes, which will point you to the S sheet.",
            ],
          },
        ],
      },
      {
        heading: "Revisions: building from the current drawing",
        blocks: [
          {
            type: "paragraph",
            text: "Drawings change during a job. When a sheet is revised, the change is usually circled with a wavy line called a revision cloud, with a small triangle (a delta) holding the revision number next to it. The title block lists each revision with its number, date and a short description.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Building from an old drawing is one of the most expensive mistakes on a job, because the work gets torn out. Before you lay anything out, check that the revision on your sheet matches the latest one the super has. Old sets should be marked VOID or removed from the site.",
          },
          {
            type: "worked-example",
            title: "Finding the window schedule",
            task: "Find the window schedule in a 40-sheet set and confirm it's current.",
            steps: [
              {
                move: "Open the cover sheet and read the drawing index.",
                why: "The index lists every sheet's title. Schedules are usually on architectural sheets and often named \"Door and Window Schedules.\"",
              },
              {
                move: "Go to the sheet it lists, for example A-601.",
                why: "Going straight there beats flipping through 40 pages, and it means you won't miss a second schedule on a different sheet.",
              },
              {
                move: "Read the title block's revision list.",
                why: "If the window sizes changed in Revision 2, you need to know that before anyone orders or frames an opening.",
              },
              {
                move: "Look for clouds on the schedule itself.",
                why: "Clouds show exactly which rows changed, so you know which windows to double-check.",
              },
            ],
            result: "You hand Denise the current window schedule and point out the two rows that changed in the latest revision.",
            takeaway: "Index first, sheet second, revision block third.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Where would you find it?",
            prompt: "Match each item to the sheet type where you'd look first.",
            items: [
              { id: "1", text: "Footing sizes", match: "S (structural)" },
              { id: "2", text: "Kitchen sink and drain line", match: "P (plumbing)" },
              { id: "3", text: "Room names and wall locations", match: "A (architectural)" },
              { id: "4", text: "Where the ductwork runs", match: "M (mechanical)" },
              { id: "5", text: "The symbols legend", match: "G (general)" },
            ],
          },
          {
            type: "knowledge-check",
            question: "Your sheet shows a revision cloud with a triangle marked 3. The super's set is at revision 4. What do you do?",
            options: [
              "Build from your sheet; revision 3 is close enough",
              "Get the revision 4 sheet before you lay out any work from it",
              "Ask a coworker what changed",
              "Ignore the clouds; they're only notes",
            ],
            correctIndex: 1,
            explanation:
              "Only the current revision should be built from. Get the latest sheet and check what changed before you start.",
            optionRationales: [
              "Revision 4 may change exactly what you're about to build.",
              "Correct.",
              "A coworker's memory isn't the drawing.",
              "Clouds mark changes to the work, not side notes.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Look at a real set." },
      {
        type: "list",
        ordered: true,
        items: [
          "Search online for a free sample residential construction drawing set (many architecture schools and code offices post them). Find the drawing index.",
          "On that set, find one sheet from each of three disciplines and copy down its title block information.",
          "Write a one-sentence RFI about anything in the set that seems unclear to you.",
        ],
      },
    ],
  },
  {
    slug: "scale-and-dimensions",
    title: "Scale and Dimensions",
    description:
      "How a drawing shrinks a building onto paper, why you read dimensions instead of measuring the drawing, and how to add up a dimension string.",
    duration: "22 min",
    objectives: [
      "Read an architectural scale like 1/4\" = 1'-0\"",
      "Explain why the written dimension wins over a measurement of the drawing",
      "Add feet-and-inch dimensions correctly",
      "Know what a dimension is measured to, and where to find out",
    ],
    sections: [
      {
        heading: "What scale means",
        blocks: [
          {
            type: "scenario",
            role: "Marcus asks you how long the back wall of the garage is.",
            text: "On the floor plan the wall measures 6 inches with your tape. The plan says SCALE: 1/4\" = 1'-0\" in the title block. There is no dimension written on that wall, but there is a dimension string along the side of the plan.",
            task: "Turn the drawing into a real number, and know when you can trust it.",
          },
          {
            type: "paragraph",
            text: "Drawings are made to scale: every distance on paper stands for a larger real distance. On a plan drawn at 1/4\" = 1'-0\" (said \"quarter-inch scale\"), each quarter inch on the paper equals one foot on the building. One inch on paper is four feet.",
          },
          {
            type: "table",
            caption: "Common architectural scales",
            columns: ["Scale", "1 inch on paper equals", "Typical use"],
            rows: [
              ["1/8\" = 1'-0\"", "8 feet", "Large floor plans, site plans"],
              ["1/4\" = 1'-0\"", "4 feet", "House floor plans, elevations"],
              ["1/2\" = 1'-0\"", "2 feet", "Enlarged plans, stairs, kitchens"],
              ["1-1/2\" = 1'-0\"", "8 inches", "Construction details"],
              ["3\" = 1'-0\"", "4 inches", "Small details such as trim or flashing"],
            ],
          },
          {
            type: "paragraph",
            text: "So the garage wall that measures 6 inches on a quarter-inch plan is about 6 × 4 = 24 feet. That's useful for a quick estimate. It is not a number to cut or lay out from.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Many drawing sets carry the note DO NOT SCALE DRAWINGS. Paper copies shrink or stretch when they're printed, and details aren't always drawn exactly. Build from the written dimensions. If a dimension you need is missing or two dimensions don't agree, ask the super or send an RFI instead of measuring the paper.",
          },
          {
            type: "knowledge-check",
            question: "On a plan drawn at 1/8\" = 1'-0\", a wall measures 3 inches. About how long is it?",
            options: ["12 feet", "24 feet", "30 feet", "3 feet"],
            correctIndex: 1,
            explanation: "At eighth-inch scale, 1 inch equals 8 feet, so 3 inches is about 24 feet.",
            optionRationales: [
              "That would be quarter-inch scale.",
              "Correct.",
              "Not a multiple that matches this scale.",
              "Scale means the paper is smaller than the building.",
            ],
          },
        ],
      },
      {
        heading: "Reading and adding dimension strings",
        blocks: [
          {
            type: "paragraph",
            text: "Dimensions are written in feet and inches, like 12'-4\" (twelve feet four inches). A dimension string is a row of dimensions that add up along a wall, usually with an overall dimension on the outside line. The pieces should always add up to the overall. When they don't, that's a mistake in the drawing, and it's worth catching before framing.",
          },
          {
            type: "worked-example",
            title: "Checking a dimension string",
            task: "The garage side wall has a string reading 3'-6\", 9'-0\", 11'-8-1/2\" with an overall of 24'-2-1/2\". Check it.",
            steps: [
              {
                move: "Add the feet: 3 + 9 + 11 = 23 feet.",
                why: "Feet and inches are added separately because 12 inches, not 10, make a foot.",
              },
              {
                move: "Add the inches: 6 + 0 + 8-1/2 = 14-1/2 inches.",
                why: "Keep fractions with the inches they belong to.",
              },
              {
                move: "Convert: 14-1/2 inches = 1 foot 2-1/2 inches.",
                why: "Anything 12 inches or more carries over as a foot.",
              },
              {
                move: "Total: 23 feet + 1'-2-1/2\" = 24'-2-1/2\". It matches the overall.",
                why: "If it hadn't matched, you would flag it before anyone laid out the wall.",
              },
            ],
            result: "The string adds up, so the layout can start from it.",
            takeaway: "Add feet and inches separately, carry every 12 inches, and check against the overall.",
          },
          {
            type: "paragraph",
            text: "Before you measure, find out what the dimensions are measured to. Some plans dimension to the face of the stud, some to the face of the finished wall, and some to the centerline of a wall or opening. The general notes on the plans say which. Getting it wrong puts every wall off by the thickness of the drywall or half a stud.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Convert to feet and inches",
            prompt: "Match each total in inches to feet and inches.",
            items: [
              { id: "1", text: "30 inches", match: "2'-6\"" },
              { id: "2", text: "100 inches", match: "8'-4\"" },
              { id: "3", text: "92-5/8 inches", match: "7'-8-5/8\"" },
              { id: "4", text: "147 inches", match: "12'-3\"" },
            ],
          },
          {
            type: "knowledge-check",
            question: "Add 5'-9\" and 4'-7\".",
            options: ["9'-16\"", "10'-4\"", "10'-6\"", "9'-4\""],
            correctIndex: 1,
            explanation: "5 + 4 = 9 feet; 9 + 7 = 16 inches = 1'-4\". Total 10'-4\".",
            optionRationales: [
              "Right numbers, but 16 inches has to carry over as 1 foot 4 inches.",
              "Correct.",
              "Check the inches: 9 + 7 is 16, which is 1'-4\".",
              "This drops the carried foot.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Practice until it's automatic." },
      {
        type: "list",
        ordered: true,
        items: [
          "Draw your bedroom at 1/4\" = 1'-0\" on graph paper (four squares to the inch makes each square one foot).",
          "Write a dimension string for one wall of the drawing and check that the pieces add to the overall.",
          "Add these and check your work with a calculator in inches: 7'-10\" + 6'-5-1/2\" + 2'-8\".",
        ],
      },
    ],
  },
  {
    slug: "plans-elevations-sections-and-symbols",
    title: "Plans, Elevations, Sections and Symbols",
    description:
      "The three ways a drawing looks at a building, and the symbols that connect one sheet to another.",
    duration: "22 min",
    objectives: [
      "Explain the difference between a plan, an elevation and a section",
      "Follow a section or detail callout to the right sheet",
      "Read door and window tags against their schedules",
      "Use grid lines to describe a location on site",
    ],
    sections: [
      {
        heading: "Three views of the same building",
        blocks: [
          {
            type: "scenario",
            role: "You're helping Marcus frame a wall with a window in it.",
            text: "The floor plan shows the wall and a small hexagon with W3 in it. Next to the wall there's a circle split in half with 2 on top and A-301 below it. Marcus asks how high the window sits off the floor.",
            task: "Figure out which drawings answer that question and how to get to them.",
          },
          {
            type: "paragraph",
            text: "A floor plan is a view from above, as if the building were sliced horizontally, usually about 4 feet above the floor, with the top lifted off. It shows walls, doors, windows and rooms, but not heights. An elevation is a straight-on view of one side of the building or one wall, showing heights, windows and finishes. A section is a vertical slice through the building, showing how the floors, walls and roof are stacked and built.",
          },
          {
            type: "table",
            caption: "What each view answers",
            columns: ["View", "Looks at", "Answers questions like"],
            rows: [
              ["Plan", "From above, sliced horizontally", "Where is this wall? How long is this room? Which way does the door swing?"],
              ["Elevation", "Straight at one face", "How tall is the wall? Where do the windows sit? What's the siding?"],
              ["Section", "A vertical slice", "How is the wall built, layer by layer? How do the floor and wall meet?"],
              ["Detail", "A small area, enlarged", "Exactly how is this corner flashed? Which fasteners?"],
            ],
          },
          {
            type: "paragraph",
            text: "Drawings point to each other with callout symbols. A section or detail callout is usually a circle split by a line: the top number is the drawing number and the bottom is the sheet it's on. A section callout also has an arrow or flag showing which way you're looking. So 2 over A-301 means \"drawing 2 on sheet A-301.\"",
          },
          {
            type: "knowledge-check",
            question: "Marcus wants to know how high the window sits off the floor. Which view is most likely to show it?",
            options: ["The floor plan", "An elevation or a wall section", "The drawing index", "The site plan"],
            correctIndex: 1,
            explanation:
              "Heights show up in vertical views: elevations and sections. The floor plan is a horizontal slice and doesn't show how high anything is.",
            optionRationales: [
              "Plans show location and width, not height.",
              "Correct.",
              "The index lists sheets; it doesn't show the window.",
              "Site plans show the building on the lot.",
            ],
          },
        ],
      },
      {
        heading: "Tags, schedules and grid lines",
        blocks: [
          {
            type: "paragraph",
            text: "Doors and windows are marked on the plans with tags, small numbered symbols such as W3 or 104. The tag points to a row in the door or window schedule, which lists the size, type, rough opening, hardware and any notes. The shape of the tag (circle, hexagon, square) differs from firm to firm; the legend on the general sheets explains it.",
          },
          {
            type: "paragraph",
            text: "Larger buildings use grid lines: lines running across the plans, labeled with letters one direction and numbers the other. Columns and walls sit on or near them. On site, \"grid C-4\" means the place where line C crosses line 4, which is how a crew describes a location without confusion.",
          },
          {
            type: "worked-example",
            title: "Answering Marcus's question",
            task: "Find the height of window W3 off the floor.",
            steps: [
              {
                move: "Look up W3 in the window schedule on the sheet the index lists.",
                why: "The schedule gives the window size and rough opening, which you need to frame it, and sometimes the head height.",
              },
              {
                move: "Follow the 2 over A-301 callout to sheet A-301, drawing 2.",
                why: "That section cuts through the wall and will show the sill and head heights above the floor.",
              },
              {
                move: "Read the dimension from the floor to the window head or sill.",
                why: "Many sets dimension the head height so window tops line up across a wall; the sill height follows from the window size.",
              },
              {
                move: "Check the elevation of that wall to confirm.",
                why: "Two drawings that agree means you can frame with confidence. If they disagree, ask before cutting.",
              },
            ],
            result: "You give Marcus the head height and rough opening, from the current drawings, checked twice.",
            takeaway: "Tags lead to schedules; callouts lead to sections. Confirm with a second drawing.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Read the symbol",
            prompt: "Match each symbol to what it means.",
            items: [
              { id: "1", text: "A circle reading 5 over A-502", match: "Detail 5 is on sheet A-502" },
              { id: "2", text: "A hexagon reading W3", match: "Window type W3; see the window schedule" },
              { id: "3", text: "An arc from the edge of a door", match: "The way the door swings" },
              { id: "4", text: "A wavy cloud with a triangle 2", match: "Changed in revision 2" },
              { id: "5", text: "Grid lines C and 4 crossing", match: "A location on site called C-4" },
            ],
          },
          {
            type: "knowledge-check",
            question: "Where do you find a door's size and rough opening once you've found its tag on the plan?",
            options: ["In the door schedule", "On the cover sheet", "In the structural notes", "On the site plan"],
            correctIndex: 0,
            explanation: "The tag points to a row in the door schedule, which lists size, type, rough opening and hardware.",
            optionRationales: ["Correct.", "The cover sheet has the index, not door sizes.", "Structural notes cover the structure.", "The site plan shows the lot."],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Read a real set from start to finish." },
      {
        type: "list",
        ordered: true,
        items: [
          "On a sample drawing set, pick one window. Find its tag, its row in the schedule, and a section or elevation that shows its height.",
          "Find one section callout on a floor plan and follow it to the section drawing.",
          "Sketch the floor plan, one elevation and a simple section of a room in your home.",
        ],
      },
    ],
  },
];
