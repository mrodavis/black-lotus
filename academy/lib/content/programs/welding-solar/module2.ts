import { Lesson } from "@/types/lesson";

/**
 * Welding & Solar Install, Module 2: Metal fabrication basics.
 *
 * Written December 2026. Steel shape designations follow AISC conventions
 * (W8x31: nominal 8-inch depth, 31 pounds per foot; L3x3x1/4: equal-leg
 * angle; HSS for tube). Weld symbol elements follow AWS A2.4: reference
 * line and arrow; symbol below the line for the arrow side, above for the
 * other side; size to the left of the symbol and length and pitch to the
 * right (2-6 means 2-inch welds at 6 inches center to center); circle for
 * weld all around; flag for field weld; tail for process or notes.
 * Grinder practice follows standard manufacturer and OSHA guarding
 * guidance: guard in place, wheel rated at or above the tool's speed.
 * Lifting and tape reading match Construction Core.
 */

export const m2: Lesson[] = [
  {
    slug: "steel-shapes-and-cutting",
    title: "Steel Shapes, Layout and Cutting",
    description:
      "Angle, channel, tube and beam each have a name and a way of being written down. Learn to read an order, mark steel and cut it safely.",
    duration: "22 min",
    objectives: [
      "Identify common steel shapes and read their designations",
      "Mark and measure steel for cutting",
      "Choose a cutting tool for the job",
      "Use an angle grinder safely",
    ],
    sections: [
      {
        heading: "Shapes and how they're named",
        blocks: [
          {
            type: "scenario",
            role: "The shop foreman hands you a material list for a set of steel stairs.",
            text: "It reads: \"C8x11.5, 2 @ 12'-0\". L2x2x1/4, 24 @ 10\". PL 1/4 x 11 x 36, 12.\" He asks you to pull it from the rack and mark it for cutting.",
            task: "Learn to read a steel list and find the right pieces.",
          },
          {
            type: "table",
            caption: "Common steel shapes",
            columns: ["Shape", "Written as", "How to read it"],
            rows: [
              ["Angle", "L2x2x1/4", "Two legs, each 2 inches, 1/4 inch thick"],
              ["Channel", "C8x11.5", "8 inches deep, 11.5 pounds per foot"],
              ["Wide-flange beam", "W8x31", "About 8 inches deep, 31 pounds per foot"],
              ["Square or rectangular tube", "HSS4x4x1/4", "4 by 4 inches, 1/4-inch wall"],
              ["Plate", "PL 1/4 x 11 x 36", "1/4 inch thick, 11 inches wide, 36 inches long"],
              ["Flat bar", "FB 2 x 1/4", "2 inches wide, 1/4 inch thick"],
            ],
          },
          {
            type: "paragraph",
            text: "For beams and channels, the second number is weight per foot, not a size. That number matters when you're figuring out what a piece weighs and how many people or what equipment it takes to move it. A 12-foot length of C8x11.5 weighs about 12 × 11.5 = 138 pounds: a two-person carry or a hoist.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Read the designation",
            prompt: "Match each designation to the shape.",
            items: [
              { id: "1", text: "L3x3x3/8", match: "Angle with 3-inch legs" },
              { id: "2", text: "W10x22", match: "Beam about 10 inches deep" },
              { id: "3", text: "HSS2x2x1/8", match: "2-inch square tube" },
              { id: "4", text: "PL 1/2 x 6 x 6", match: "Square plate, 1/2 inch thick" },
              { id: "5", text: "C6x8.2", match: "6-inch channel" },
            ],
          },
          {
            type: "knowledge-check",
            question: "What does the \"31\" in W8x31 mean?",
            options: [
              "31 inches long",
              "31 pounds per foot",
              "31 pieces in the order",
              "3/1 inch flanges",
            ],
            correctIndex: 1,
            explanation: "For wide-flange beams, the first number is the nominal depth in inches and the second is the weight in pounds per foot.",
            optionRationales: [
              "Length is listed separately.",
              "Correct.",
              "Quantity is listed separately.",
              "Flange thickness isn't in the designation.",
            ],
          },
        ],
      },
      {
        heading: "Marking and cutting",
        blocks: [
          {
            type: "paragraph",
            text: "Steel is marked with soapstone or a paint marker for rough lines, and a scribe for precise ones. A combination square or framing square sets a line square to the edge. Measure from the same end every time, and mark which side of the line to cut on, because every saw blade removes material. That width is called the kerf.",
          },
          {
            type: "table",
            caption: "Cutting tools",
            columns: ["Tool", "Best for", "Watch out for"],
            rows: [
              ["Band saw", "Accurate, square cuts on bar, tube and angle", "Keep hands clear of the blade, let it cut at its own pace"],
              ["Cold saw", "Clean, accurate cuts with little burr", "Clamp the work tight"],
              ["Abrasive chop saw", "Fast rough cuts", "Sparks, heat, a big burr, wheel breakage"],
              ["Plasma cutter", "Plate and shapes, curves", "Arc light, fumes, electric shock"],
              ["Angle grinder", "Small cuts, beveling, cleaning", "Kickback, wheel breakage, flying sparks"],
            ],
          },
          {
            type: "worked-example",
            title: "Setting up an angle grinder to cut",
            task: "Cut a notch in a piece of angle with a 4-1/2-inch grinder.",
            steps: [
              {
                move: "Check that the wheel's maximum speed rating is equal to or higher than the grinder's rpm on its nameplate.",
                why: "A wheel spun faster than it's rated can burst.",
              },
              {
                move: "Use a cutoff wheel for cutting, not a grinding disc, and check it for cracks or chips.",
                why: "Each wheel is built for one kind of load. A damaged wheel can shatter.",
              },
              {
                move: "Make sure the guard is on and positioned between the wheel and you.",
                why: "The guard catches pieces if the wheel breaks.",
              },
              {
                move: "Clamp the work, put on a face shield over safety glasses, and hold the grinder with both hands.",
                why: "Loose work and one-handed grinding lead to kickback.",
              },
              {
                move: "Start the grinder pointed away from you and anyone else, let it reach full speed, then cut with steady pressure.",
                why: "A defective wheel usually fails at startup. Point it where no one is standing.",
              },
            ],
            result: "A clean notch, with the guard in place and no one in the line of fire.",
            takeaway: "Rated wheel, right wheel, guard on, work clamped, two hands, start it pointed away.",
          },
          {
            type: "knowledge-check",
            question: "A grinder runs at 11,000 rpm. Which wheel can you put on it?",
            options: [
              "A wheel rated for 8,500 rpm",
              "A wheel rated for 13,300 rpm",
              "Any wheel that fits the arbor",
              "A wheel rated for 6,000 rpm, used gently",
            ],
            correctIndex: 1,
            explanation: "The wheel's rating has to be equal to or higher than the grinder's speed. 13,300 is higher than 11,000.",
            optionRationales: [
              "Rated below the grinder's speed. It could burst.",
              "Correct.",
              "Fitting the arbor doesn't make it safe at that speed.",
              "Light pressure doesn't lower the rpm.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Learn the shapes around you." },
      {
        type: "list",
        ordered: true,
        items: [
          "Find steel angle, tube and channel at a hardware store, fence, or trailer. Write down what each would be called.",
          "Look up a steel weight chart and find the weight per foot of HSS2x2x1/8 and L2x2x1/4.",
          "Read the warning label on an angle grinder and a cutoff wheel. Write down the speed ratings.",
        ],
      },
    ],
  },
  {
    slug: "reading-weld-symbols",
    title: "Reading Weld Symbols",
    description:
      "Every weld on a drawing is described by a symbol: which side, what kind, how big and how long. Learn to read the common ones.",
    duration: "22 min",
    objectives: [
      "Name the parts of a welding symbol",
      "Tell arrow side from other side",
      "Read fillet weld size, length and pitch",
      "Recognize the weld-all-around and field weld marks",
    ],
    sections: [
      {
        heading: "The parts of a welding symbol",
        blocks: [
          {
            type: "scenario",
            role: "The foreman points at a detail on the stair drawing.",
            text: "There's an arrow pointing at the joint between a tread angle and the stringer, a horizontal line, a small triangle under it, \"1/4\" to the left and \"2-6\" to the right. \"Weld it like it says,\" he tells the welder, and asks you to read it back.",
            task: "Decode the symbol.",
          },
          {
            type: "paragraph",
            text: "Weld symbols on U.S. drawings follow the American Welding Society's standard, AWS A2.4. Every symbol is built on a reference line, a horizontal line with an arrow that points at the joint. The weld symbol itself, like the triangle for a fillet weld, sits on the reference line. Numbers and marks around it tell you size, length, spacing and any special instructions.",
          },
          {
            type: "table",
            caption: "Parts of a welding symbol",
            columns: ["Part", "What it tells you"],
            rows: [
              ["Arrow", "Points to the joint. The side it touches is the arrow side."],
              ["Reference line", "The horizontal line everything else is attached to."],
              ["Symbol below the line", "Weld on the arrow side of the joint."],
              ["Symbol above the line", "Weld on the other side of the joint."],
              ["Number left of the symbol", "Weld size, such as a 1/4-inch fillet."],
              ["Numbers right of the symbol", "Length, and pitch for intermittent welds (2-6)."],
              ["Circle where arrow meets line", "Weld all around the joint."],
              ["Flag where arrow meets line", "Field weld: done on site, not in the shop."],
              ["Tail at the end of the line", "Process, specification or other notes."],
            ],
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Parts of the symbol",
            prompt: "Match each mark to what it means.",
            items: [
              { id: "1", text: "Triangle below the reference line", match: "Fillet weld on the arrow side" },
              { id: "2", text: "Triangle above the reference line", match: "Fillet weld on the other side" },
              { id: "3", text: "Circle at the arrow's elbow", match: "Weld all around" },
              { id: "4", text: "Flag at the arrow's elbow", match: "Weld in the field" },
              { id: "5", text: "Number left of the triangle", match: "Weld size" },
            ],
          },
          {
            type: "knowledge-check",
            question: "A fillet weld triangle sits above the reference line. Where do you weld?",
            options: [
              "On the side of the joint the arrow touches",
              "On the side of the joint opposite the arrow",
              "On both sides",
              "Wherever is easiest",
            ],
            correctIndex: 1,
            explanation: "Below the line means arrow side. Above the line means the other side. A symbol on both sides of the line means weld both sides.",
            optionRationales: [
              "That's what a symbol below the line means.",
              "Correct.",
              "Both sides would show a symbol above and below the line.",
              "The symbol tells you exactly where.",
            ],
          },
        ],
      },
      {
        heading: "Size, length and pitch",
        blocks: [
          {
            type: "paragraph",
            text: "A fillet weld is the triangle-shaped weld that joins two pieces meeting at a corner or a T. Its size is the length of its legs: a 1/4-inch fillet has legs 1/4 inch long. If there's no length on the right, the weld runs the full length of the joint. If there are two numbers, like 2-6, the weld is intermittent: 2-inch-long welds spaced 6 inches apart, center to center.",
          },
          {
            type: "worked-example",
            title: "Reading the stair detail",
            task: "Read the symbol: arrow to the tread angle joint, triangle below the line, \"1/4\" on the left, \"2-6\" on the right.",
            steps: [
              {
                move: "Triangle: a fillet weld.",
                why: "The triangle is the fillet weld symbol.",
              },
              {
                move: "Below the line: on the arrow side of the joint.",
                why: "Below means arrow side.",
              },
              {
                move: "1/4 on the left: a 1/4-inch fillet.",
                why: "Size is always to the left of the symbol.",
              },
              {
                move: "2-6 on the right: 2-inch welds, 6 inches center to center.",
                why: "Length, then pitch. The gaps between welds are 4 inches.",
              },
              {
                move: "No flag and no circle: shop weld, not all around.",
                why: "Missing marks mean the default applies.",
              },
            ],
            result: "\"A 1/4-inch fillet on the arrow side, 2 inches long every 6 inches, done in the shop.\"",
            takeaway: "Symbol, side, size left, length and pitch right, then check for a flag or circle.",
          },
          {
            type: "knowledge-check",
            question: "What does \"3-12\" to the right of a fillet symbol mean?",
            options: [
              "A 3-inch weld size, 12 inches long",
              "3-inch-long welds spaced 12 inches center to center",
              "Weld 3 joints out of 12",
              "A 3/12-inch fillet",
            ],
            correctIndex: 1,
            explanation: "Numbers to the right give length and pitch. Each weld is 3 inches long, and their centers are 12 inches apart.",
            optionRationales: [
              "Size goes on the left.",
              "Correct.",
              "It describes one joint, not a count of joints.",
              "Size goes on the left, and isn't written as a ratio.",
            ],
          },
          {
            type: "knowledge-check",
            question: "A symbol has a small flag where the arrow meets the reference line. What does it mean?",
            options: [
              "The weld is critical",
              "Weld it in the field, on site",
              "Weld all around",
              "Grind the weld flush",
            ],
            correctIndex: 1,
            explanation: "The flag marks a field weld, made on site during installation rather than in the shop.",
            optionRationales: [
              "Notes about inspection go in the tail.",
              "Correct.",
              "Weld all around is a circle.",
              "Finish symbols are different.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Practice reading symbols." },
      {
        type: "list",
        ordered: true,
        items: [
          "Find a free weld symbol chart online and draw five symbols from it, writing out what each means.",
          "Draw the symbol for a 3/16-inch fillet on the other side, welded all around, in the field.",
          "Quiz a friend: draw a symbol and have them read it back, then switch.",
        ],
      },
    ],
  },
  {
    slug: "fit-up-and-distortion",
    title: "Fit-Up, Tacking and Distortion",
    description:
      "A good weld on a bad fit-up is still bad work. Learn to fit, square and tack a frame, and how to keep heat from pulling it out of shape.",
    duration: "20 min",
    objectives: [
      "Fit and square a frame before welding",
      "Explain what tack welds are for",
      "Explain why welding distorts steel",
      "Use welding sequence to control distortion",
    ],
    sections: [
      {
        heading: "Fitting and tacking",
        blocks: [
          {
            type: "scenario",
            role: "You're helping a welder build a 4-by-6-foot gate frame from 2-inch square tube.",
            text: "He tacks one corner, then welds it out completely before moving on. When he finishes, the frame is out of square by almost half an inch and the far corner won't sit flat on the table.",
            task: "Learn the order that would have kept it square.",
          },
          {
            type: "paragraph",
            text: "Fit-up means putting the pieces in their exact positions before welding: lengths checked, joints tight, everything square and flat. Tack welds are short welds that hold the parts in place while you check and adjust. They have to be strong enough to hold, small enough to be welded over, and placed so they don't get in the way of the final weld.",
          },
          {
            type: "paragraph",
            text: "To check a rectangle for square, measure both diagonals, corner to corner. In a square frame, they're equal. If one is longer, push gently on the corners of the long diagonal until they match. It's the same check carpenters use on walls.",
          },
          {
            type: "worked-example",
            title: "Fitting the gate frame",
            task: "Fit and tack a rectangular frame so it stays square.",
            steps: [
              {
                move: "Cut all four pieces, check their lengths, and deburr the ends.",
                why: "Pieces that are off in length can't make a square frame.",
              },
              {
                move: "Lay them on a flat table, clamp them, and put one small tack at each corner.",
                why: "Tacking every corner lightly first holds the shape without locking in an error.",
              },
              {
                move: "Measure both diagonals and adjust until they match.",
                why: "Small tacks still let you move the frame.",
              },
              {
                move: "Add tacks on the opposite face of each corner, and check the diagonals again.",
                why: "Tacks on both faces balance the pull before the full welds go in.",
              },
              {
                move: "Weld out the corners in a balanced sequence, checking square as you go.",
                why: "Full welds pull hardest. Spreading them around the frame keeps it straight.",
              },
            ],
            result: "A frame that stays square and flat after welding.",
            takeaway: "Tack all corners, square it, tack the other side, then weld in a balanced order.",
          },
          {
            type: "knowledge-check",
            question: "Two diagonals on a frame measure 86-1/4 and 86-3/4 inches. What do you do?",
            options: [
              "Weld it out, since it's close",
              "Push the corners on the 86-3/4 diagonal toward each other until both read the same",
              "Cut a piece shorter",
              "Weld a cross brace in to hold it as it is",
            ],
            correctIndex: 1,
            explanation: "Shortening the longer diagonal brings the frame into square. When both diagonals match, it's square.",
            optionRationales: [
              "Half an inch off gets worse after welding, not better.",
              "Correct.",
              "If the pieces are the right length, cutting won't fix the shape.",
              "A brace would lock the frame in its out-of-square shape.",
            ],
          },
        ],
      },
      {
        heading: "Why steel moves, and how to stop it",
        blocks: [
          {
            type: "paragraph",
            text: "Steel expands when heated and shrinks when it cools. A weld puts a lot of heat in one place, and as the weld metal cools it shrinks and pulls the pieces toward it. That's distortion. Welding one corner completely before the others lets that corner pull the whole frame out of square, which is what happened to the gate.",
          },
          {
            type: "list",
            items: [
              "Tack every joint before fully welding any of them.",
              "Balance the welds: weld on opposite sides and opposite corners in turn.",
              "Use short welds and skip around instead of running one long weld in one direction.",
              "Clamp the work to a flat table while it cools.",
              "Don't put in more weld than the drawing calls for. Oversized welds add heat and pull.",
            ],
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "Build the frame in order",
            prompt: "Put the steps in order.",
            items: [
              { id: "a", text: "Cut, measure and deburr all pieces" },
              { id: "b", text: "Clamp on a flat table" },
              { id: "c", text: "Tack each corner lightly" },
              { id: "d", text: "Check diagonals and adjust" },
              { id: "e", text: "Tack the opposite face of each corner" },
              { id: "f", text: "Weld out in a balanced sequence" },
              { id: "g", text: "Check square and flat once cool" },
            ],
          },
          {
            type: "knowledge-check",
            question: "Why did welding one corner completely first pull the gate out of square?",
            options: [
              "The welder used the wrong rod",
              "That corner's weld shrank as it cooled and pulled the frame before the other corners were locked in",
              "Square tube can't be welded square",
              "The table was too cold",
            ],
            correctIndex: 1,
            explanation: "Shrinking weld metal pulls the parts toward it. With only one corner fully welded, nothing balanced that pull.",
            optionRationales: [
              "Filler choice doesn't cause this kind of distortion.",
              "Correct.",
              "Square frames are made from tube every day.",
              "Table temperature isn't the cause.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "See distortion without a welder." },
      {
        type: "list",
        ordered: true,
        items: [
          "Check a door frame, a picture frame or a table top for square by measuring both diagonals.",
          "Sketch a rectangular frame and number the order you'd weld its eight corner faces to balance the heat.",
          "Watch a video on weld distortion control and write down two techniques that weren't in this lesson.",
        ],
      },
    ],
  },
];
