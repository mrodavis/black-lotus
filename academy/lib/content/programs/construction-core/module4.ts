import { Lesson } from "@/types/lesson";

/**
 * Construction Core, Module 4: Carpentry and framing basics.
 *
 * Checked December 2026 against the International Residential Code (IRC),
 * the model code New York State's residential code is built on:
 * - R602.3.2: double top plates, end joints offset at least 24 inches.
 * - R602.3(5): stud spacing of 16 or 24 inches on center, depending on
 *   stud size, height and load.
 * - Table R602.3(1): wood structural panel wall sheathing commonly nailed
 *   6 inches at panel edges and 12 inches in the field.
 * The lessons always defer to the plans and the local code for header
 * sizes, nailing and spacing, which vary by job.
 */

export const m4: Lesson[] = [
  {
    slug: "parts-of-a-framed-wall",
    title: "The Parts of a Framed Wall",
    description:
      "Plates, studs, kings, jacks, headers and cripples: what each piece does and why it's there.",
    duration: "20 min",
    objectives: [
      "Name every member in a framed wall with a window opening",
      "Explain why the top plate is doubled",
      "Explain how a header carries the load over an opening",
      "Describe how walls are tied together at corners and intersections",
    ],
    sections: [
      {
        heading: "A wall is a frame for carrying weight",
        blocks: [
          {
            type: "scenario",
            role: "Marcus is cutting a wall package and calling out pieces for you to hand him.",
            text: "\"Hand me a king. Now two jacks. Now the header, then three cripples.\" You're holding a pile of 2x4s and a doubled 2x10 and you have no idea which is which.",
            task: "Learn the names, because on a framing crew the names are the instructions.",
          },
          {
            type: "paragraph",
            text: "A wood-frame wall carries the weight of everything above it, the floors, the roof, snow on the roof, down to the foundation. Studs do most of that work. Wherever a door or window interrupts the studs, the frame has to carry the load around the opening instead.",
          },
          {
            type: "table",
            caption: "The members of a framed wall",
            columns: ["Member", "What it is", "What it does"],
            rows: [
              ["Bottom plate (sole plate)", "The horizontal piece at the bottom", "Anchors the wall to the floor and holds the studs in line"],
              ["Top plate", "Two horizontal pieces at the top", "Ties the studs together and spreads the load from above"],
              ["Stud", "The vertical pieces, usually 16\" OC", "Carry the load down to the bottom plate"],
              ["King stud", "A full-height stud on each side of an opening", "Stiffens the opening and holds the header in place"],
              ["Jack stud (trimmer)", "A shorter stud nailed to the king", "Holds up the end of the header"],
              ["Header", "A beam over the opening", "Carries the load from above across the opening to the jacks"],
              ["Cripple stud", "Short studs above a header or below a window sill", "Keep the 16\" OC layout going for sheathing and drywall"],
              ["Rough sill", "The horizontal piece under a window opening", "Forms the bottom of the window opening"],
            ],
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Name the member",
            prompt: "Match each description to the name a framer would use.",
            items: [
              { id: "1", text: "Full-height stud on each side of a window", match: "King stud" },
              { id: "2", text: "Shorter stud that holds up the header", match: "Jack stud" },
              { id: "3", text: "The beam over the opening", match: "Header" },
              { id: "4", text: "Short studs above the header", match: "Cripples" },
              { id: "5", text: "Horizontal piece at the bottom of the wall", match: "Bottom plate" },
              { id: "6", text: "Bottom of the window opening", match: "Rough sill" },
            ],
          },
          {
            type: "knowledge-check",
            question: "What holds up the ends of a header?",
            options: ["The king studs", "The jack studs", "The cripples", "The top plate"],
            correctIndex: 1,
            explanation:
              "The header sits on the jack studs, which carry its load down to the bottom plate. The kings stand beside the jacks to keep everything rigid.",
            optionRationales: [
              "Kings run full height beside the jacks; they don't sit under the header ends.",
              "Correct.",
              "Cripples are short studs above the header or below the sill.",
              "The top plate is above the header.",
            ],
          },
        ],
      },
      {
        heading: "Top plates, corners and intersections",
        blocks: [
          {
            type: "paragraph",
            text: "The top plate is doubled for three reasons. It spreads the load from floor joists or rafters that don't land right on a stud. It ties walls together where they meet, because the second plate laps over the joint. And it lets plate splices be staggered so there's no weak spot: the residential code requires the end joints in the two layers to be offset by at least 24 inches.",
          },
          {
            type: "paragraph",
            text: "Where two walls meet at a corner, or one wall runs into the middle of another (a T intersection), the framing has to give the drywall something to attach to on the inside and keep the walls locked together. Crews build these with an extra stud, blocking, or a ladder of short pieces, depending on how the plans and the crew do it. The point is the same: solid backing on every inside surface.",
          },
          {
            type: "callout",
            variant: "info",
            text: "Header sizes are not a guess and not a rule of thumb. They depend on the opening width, the load above, and the code. The plans or the framing schedule give the size for each opening. If a header isn't specified, ask.",
          },
          {
            type: "key-terms",
            terms: [
              { term: "Load-bearing wall", definition: "A wall that carries weight from above. Openings in it need properly sized headers." },
              { term: "Non-bearing partition", definition: "An interior wall that only divides space and carries no load from above." },
              { term: "Blocking", definition: "Short pieces between studs for backing, fire blocking or to stiffen the wall." },
              { term: "Splice", definition: "The joint where two pieces of plate meet end to end." },
            ],
          },
          {
            type: "knowledge-check",
            question: "Why are the splices in the two layers of a top plate staggered?",
            options: [
              "To use up short pieces of lumber",
              "So there's no single weak point; the code requires at least 24 inches of offset",
              "So the wall is easier to lift",
              "It doesn't matter where they fall",
            ],
            correctIndex: 1,
            explanation:
              "If both splices landed in the same place, the plate would have a hinge there. Offsetting them keeps one continuous piece over every joint.",
            optionRationales: [
              "Using offcuts is nice, but it's not the reason.",
              "Correct.",
              "Splice location doesn't change the weight.",
              "It matters; the code sets a minimum offset.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Learn it on real walls." },
      {
        type: "list",
        ordered: true,
        items: [
          "Find photos of a framed wall with a window (search \"framed window opening\"). Label the king, jacks, header, cripples and rough sill.",
          "If you can safely look at an unfinished basement or garage wall, count the studs and measure the spacing.",
          "Draw a framed wall with one door and one window from memory, and label every member.",
        ],
      },
    ],
  },
  {
    slug: "laying-out-and-building-a-wall",
    title: "Laying Out and Building a Wall",
    description:
      "Marking the plates, nailing the wall together flat on the deck, squaring it, and standing it up safely.",
    duration: "24 min",
    objectives: [
      "Lay out stud locations 16 inches on center on a pair of plates",
      "Explain why many framers start the layout at 15-1/4 inches",
      "Square a wall on the deck using its diagonals",
      "Raise and brace a wall safely",
    ],
    sections: [
      {
        heading: "Marking the plates",
        blocks: [
          {
            type: "scenario",
            role: "Marcus hands you two 16-foot plates and a framing square and says, \"Lay these out sixteen on center, start from the left.\"",
            text: "You know 16 inches on center means the studs are 16 inches apart. But you don't know where the first mark goes, what to mark, or how the marks on two boards stay lined up.",
            task: "Lay out the plates so every stud, and every sheet of sheathing, lands where it should.",
          },
          {
            type: "paragraph",
            text: "Framers lay out the top and bottom plates together, side by side, so every mark on one is exactly across from the mark on the other. The marks tell whoever nails the wall where each piece goes.",
          },
          {
            type: "worked-example",
            title: "Laying out plates at 16 inches on center",
            task: "Lay out a pair of 16-foot plates for an exterior wall that will get 4-by-8 sheathing.",
            steps: [
              {
                move: "Tack the two plates together edge to edge with their ends flush.",
                why: "Marking both at once guarantees the studs will be plumb and the marks can't drift apart.",
              },
              {
                move: "Hook the tape on the left end and make your first mark at 15-1/4 inches.",
                why: "A stud is 1-1/2 inches thick. Putting its edge at 15-1/4 puts its center at 16, so the edge of the first 4-foot sheet (and every sheet after it) lands on the center of a stud.",
              },
              {
                move: "Mark every 16 inches from there: 31-1/4, 47-1/4, 63-1/4 and so on, using the highlighted marks on the tape.",
                why: "The highlighted 16-inch marks on the tape do the math for you. Always measure from the same end; don't step off 16 inches one at a time, or small errors add up.",
              },
              {
                move: "Square a line across both plates at each mark, and put an X on the side where the stud goes.",
                why: "The line is the edge; the X shows which side of the line the stud sits on. Without it, half the studs end up 1-1/2 inches off.",
              },
              {
                move: "Mark openings from the plans: K for king, J for jack, C for cripple, and mark the opening's center.",
                why: "Openings break the regular layout. Marking them on the plates means the nailer doesn't have to read the plans.",
              },
            ],
            result: "Two plates with matching marks, every stud and opening located, sheathing edges landing on stud centers.",
            takeaway: "Mark both plates together, start at 15-1/4, measure from one end, and X the side the stud goes on.",
          },
          {
            type: "knowledge-check",
            question: "Why do many framers make the first layout mark at 15-1/4 inches instead of 16?",
            options: [
              "To save lumber",
              "So the center of the stud falls at 16 inches and each sheet of sheathing breaks on a stud center",
              "Because tape measures are slightly off",
              "So the first stud is easier to nail",
            ],
            correctIndex: 1,
            explanation:
              "The mark is the stud's edge. 15-1/4 plus half of 1-1/2 is 16, so the stud's center is at 16, 32, 48 and so on, right where the 4-foot sheet edges fall.",
            optionRationales: [
              "It uses the same lumber either way.",
              "Correct.",
              "A good tape is accurate; this is about where the sheet edges land.",
              "Nailing is the same either way.",
            ],
          },
        ],
      },
      {
        heading: "Nailing, squaring and standing it up",
        blocks: [
          {
            type: "paragraph",
            text: "Walls are usually built flat on the floor deck, then stood up. Separate the plates, set the studs, kings, jacks and headers on their marks, and nail through the plates into each stud, two 16d nails at each end is common, though the nailing schedule on the plans is what counts. Before nailing, sight down each stud and turn the crowns (the slight bow) the same way so the wall face stays flat.",
          },
          {
            type: "paragraph",
            text: "Before the sheathing goes on, the wall has to be square. The test is the same one you learned with the tape: in a rectangle that's square, the two diagonals are the same length. Measure corner to corner both ways and push the wall until they match.",
          },
          {
            type: "worked-example",
            title: "Squaring a wall on the deck",
            task: "Square a 16-foot wall before nailing sheathing to it.",
            steps: [
              {
                move: "Line the bottom plate up with the chalk line on the deck and tack it down.",
                why: "Fixing one edge gives you something to push against. The line also puts the wall exactly where it belongs when it stands.",
              },
              {
                move: "Measure both diagonals, corner to corner.",
                why: "Equal diagonals mean square. If they differ, the wall is racked into a parallelogram.",
              },
              {
                move: "They read 17'-11-1/2\" and 18'-0-1/2\". Slide the top plate so the top corner at the end of the long diagonal moves in toward the middle of the wall.",
                why: "That shortens the long diagonal and lengthens the short one by the same amount. Move it about half the difference, then measure again until they match.",
              },
              {
                move: "When the diagonals match, tack the top plate so it can't move, then sheathe.",
                why: "Sheathing locks the wall in whatever shape it's in when it's nailed. Square it first or it stays out of square.",
              },
            ],
            result: "A square wall, sheathed, with matching diagonals.",
            takeaway: "Tack the bottom, compare the diagonals, move the top corner at the end of the long diagonal in toward the middle of the wall, then sheathe.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Raising a wall is a team lift. Have enough people for its weight, lift with your legs, keep your feet out from under the bottom plate, and brace it the moment it's plumb. A sheathed wall caught by wind can come back down fast. Never leave a raised wall unbraced.",
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "Build the wall in order",
            prompt: "Drag the steps into the right order.",
            items: [
              { id: "a", text: "Lay out the top and bottom plates together" },
              { id: "b", text: "Separate the plates and set studs and openings on the marks" },
              { id: "c", text: "Nail the plates to the studs" },
              { id: "d", text: "Square the wall by matching the diagonals" },
              { id: "e", text: "Nail on the sheathing" },
              { id: "f", text: "Raise the wall as a team" },
              { id: "g", text: "Plumb it and brace it" },
            ],
            explanation: "Layout, assembly, square, sheathe, raise, brace. Squaring has to come before sheathing, and bracing comes the moment the wall stands.",
          },
          {
            type: "knowledge-check",
            question: "Your diagonals read 15'-6\" and 15'-6-3/4\". What does that mean?",
            options: [
              "The wall is square",
              "The wall is racked and needs to be pushed until the diagonals match",
              "The wall is too long",
              "The studs are the wrong size",
            ],
            correctIndex: 1,
            explanation: "Unequal diagonals mean the wall isn't square. Slide the top plate so the top corner at the end of the longer diagonal moves in toward the middle of the wall, until the diagonals match.",
            optionRationales: [
              "Square only when both diagonals are equal.",
              "Correct.",
              "Length is checked against the plans, not the diagonals.",
              "Stud size doesn't change the diagonals.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Do the layout on paper first." },
      {
        type: "list",
        ordered: true,
        items: [
          "On a strip of paper or a scrap board, lay out 8 feet of plate starting at 15-1/4 and marking every 16 inches. Check that 47-1/4 and 95-1/4 are on your list.",
          "Find a rectangle at home (a door frame, a window, a table) and compare its diagonals.",
          "Watch a wall-framing video from a reputable trade source and count how many people raise the wall and how it's braced.",
        ],
      },
    ],
  },
  {
    slug: "openings-sheathing-and-checking-your-work",
    title: "Openings, Sheathing and Checking Your Work",
    description:
      "Framing rough openings to size, nailing sheathing to the schedule, and checking plumb, level and square before anyone else does.",
    duration: "22 min",
    objectives: [
      "Find the rough opening size for a door or window",
      "Nail sheathing to a typical schedule and know when the plans require more",
      "Check work for plumb, level, square and straight",
      "Explain why a framer checks their own work before the foreman does",
    ],
    sections: [
      {
        heading: "Rough openings and sheathing",
        blocks: [
          {
            type: "scenario",
            role: "Marcus lets you frame your first window opening while he works on the next wall.",
            text: "The window schedule says W3 is a 36-by-48-inch window. You frame an opening exactly 36 by 48. When the window arrives, it doesn't fit.",
            task: "Learn the difference between a window size and a rough opening, and frame it right the first time.",
          },
          {
            type: "paragraph",
            text: "A rough opening (RO) is the framed hole a door or window goes into. It's always a little bigger than the unit, so there's room to set it plumb and level with shims and to insulate around it. The amount varies by manufacturer and product, which is why the window schedule or the manufacturer's literature lists the rough opening. Frame to the RO, never to the nominal size of the unit.",
          },
          {
            type: "paragraph",
            text: "Sheathing goes on after the wall is square. It stiffens the wall against wind and racking, so the nailing pattern matters. A common pattern for structural panel sheathing is nails every 6 inches along the panel edges and every 12 inches in the field (the studs in the middle of the sheet). Shear walls, which brace the building against wind and earthquakes, often call for tighter spacing and specific nails. The plans' nailing schedule is the rule; the common pattern is just what you'll see most often.",
          },
          {
            type: "list",
            items: [
              "Land every sheet edge on the center of a stud. That's what the 15-1/4 layout was for.",
              "Leave a small gap between sheets (often about 1/8 inch) so they can expand without buckling. Check the panel's printed instructions.",
              "Drive nails flush, not overdriven. A nail sunk through the face of the sheet doesn't hold like it should.",
              "Stay about 3/8 inch in from panel edges so the nail doesn't split the edge or miss the stud.",
            ],
          },
          {
            type: "knowledge-check",
            question: "The schedule says a window is 36 by 48 and lists the RO as 36-1/2 by 48-1/2. What size do you frame the opening?",
            options: ["36 by 48", "36-1/2 by 48-1/2", "38 by 50", "Whatever looks right"],
            correctIndex: 1,
            explanation: "Frame to the rough opening listed on the schedule or by the manufacturer. The extra room is for shimming the unit plumb and level.",
            optionRationales: [
              "That's the unit size. It won't fit, as the scenario showed.",
              "Correct.",
              "Too big a gap means extra shimming and air leaks. Use the listed RO.",
              "Never guess an opening.",
            ],
          },
        ],
      },
      {
        heading: "Plumb, level, square and straight",
        blocks: [
          {
            type: "paragraph",
            text: "Every trade that follows the framers depends on the frame being right. Drywall hangers need straight studs, cabinet installers need plumb walls and square corners, and window installers need openings that are the right size and square. A framer who checks their own work saves everyone downstream hours of fixing.",
          },
          {
            type: "table",
            caption: "The four checks",
            columns: ["Check", "Means", "Tool"],
            rows: [
              ["Plumb", "Perfectly vertical", "Level held on the edge of a stud or wall, or a plumb bob or laser"],
              ["Level", "Perfectly horizontal", "Level on a plate, header or sill"],
              ["Square", "Corners at exactly 90 degrees", "Framing square, 3-4-5, or matching diagonals"],
              ["Straight", "No bow or bulge along its length", "A string line or a long straightedge"],
            ],
          },
          {
            type: "worked-example",
            title: "Checking a window opening before the window shows up",
            task: "Make sure the W3 opening is ready for the installer.",
            steps: [
              {
                move: "Measure the width at the top, middle and bottom, and the height at both sides.",
                why: "An opening can be the right size in one place and pinched in another. All measurements should match the RO.",
              },
              {
                move: "Compare the diagonals of the opening.",
                why: "Equal diagonals mean a square opening. An out-of-square opening makes the window bind or leave uneven gaps.",
              },
              {
                move: "Put a level on the rough sill and on each jack.",
                why: "A sill that slopes or a jack that leans means the installer has to shim more and the window may not operate right.",
              },
              {
                move: "Fix anything that's off now and tell Marcus what you found.",
                why: "Fixing it before the window arrives takes minutes. Fixing it after costs the installer's time and maybe the window.",
              },
            ],
            result: "An opening that's the right size, square, level and plumb, checked before anyone else has to find the problem.",
            takeaway: "Check size, diagonals, level and plumb on every opening before you call it done.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Which check catches it?",
            prompt: "Match each problem to the check that finds it.",
            items: [
              { id: "1", text: "A stud leans to one side", match: "Plumb" },
              { id: "2", text: "A window sill slopes", match: "Level" },
              { id: "3", text: "An opening is shaped like a parallelogram", match: "Square" },
              { id: "4", text: "A wall bulges out in the middle", match: "Straight" },
            ],
          },
          {
            type: "knowledge-check",
            question: "Why should a framer check their own openings before the window installer arrives?",
            options: [
              "Because the foreman might be watching",
              "Because fixing framing before the window arrives is fast, and fixing it after costs everyone time and money",
              "Because the window installer can't measure",
              "It's not the framer's job",
            ],
            correctIndex: 1,
            explanation: "Every trade after the framers builds on the frame. Mistakes caught early are cheap; mistakes caught late are expensive.",
            optionRationales: [
              "Checking your work is about the building, not about being watched.",
              "Correct.",
              "They can, but they shouldn't have to fix the framer's mistakes.",
              "Getting the frame right is exactly the framer's job.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Put the whole track together." },
      {
        type: "list",
        ordered: true,
        items: [
          "Pick a window from a manufacturer's website and find its rough opening in the product literature.",
          "Use a level to check whether a door frame in your home is plumb and its head is level. Write down what you find.",
          "Go back through this track and write a one-page checklist you could carry on your first framing job.",
        ],
      },
    ],
  },
];
