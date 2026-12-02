import { Lesson } from "@/types/lesson";

/**
 * CDL & Logistics, Module 2: Pre-trip inspection.
 *
 * Checked December 2026:
 * - NYS DMV CDL Manual (CDL-10), Section 2.1: federal and state law require
 *   drivers to inspect their vehicles; seven-step inspection method (vehicle
 *   overview; engine compartment; start engine and inspect inside the cab;
 *   turn off engine and check lights; walk-around; check signal lights;
 *   start the engine and check brakes); required emergency equipment: fire
 *   extinguisher, spare fuses unless the vehicle has circuit breakers, three
 *   reflective warning triangles. Steering play over 10 degrees (about 2
 *   inches at the rim of a 20-inch wheel) is a defect.
 * - CDL Manual Sections 11 to 13: on the vehicle inspection test you point to
 *   or touch each item and explain what you're checking; failing to do the
 *   air brake check correctly is an automatic failure.
 * - 49 CFR 393.75: front tires on trucks at least 4/32 inch tread depth,
 *   other tires at least 2/32; no exposed ply or belt, no tread or sidewall
 *   separation, no flat or audible leak, no cut exposing ply or belt.
 * - 49 CFR 396.11 (DVIR): report at the end of each day's work listing
 *   defects; FMCSA's 2014 rule removed the requirement for property carriers
 *   to submit a report when no defects are found. 49 CFR 396.13: before
 *   driving, the driver must be satisfied the vehicle is in safe operating
 *   condition, review the last report, and sign it where repairs were
 *   certified.
 * - 49 U.S.C. 31105 (Surface Transportation Assistance Act): protects
 *   commercial drivers who refuse to operate a vehicle in violation of
 *   federal safety rules.
 */

export const m2: Lesson[] = [
  {
    slug: "the-seven-step-inspection",
    title: "The Seven-Step Inspection",
    description:
      "Every pre-trip follows the same order, so nothing gets skipped. Learn the seven steps and how the inspection test works.",
    duration: "22 min",
    objectives: [
      "Explain why drivers inspect their vehicles before every trip",
      "Recite the seven steps of the inspection method in order",
      "Check the engine compartment items",
      "Describe how the CDL vehicle inspection test is scored",
    ],
    sections: [
      {
        heading: "Why the pre-trip matters",
        blocks: [
          {
            type: "scenario",
            role: "It's 6:30 a.m. at Harborline's yard in Freeport. Andre hands you a clipboard.",
            text: "\"Fifteen minutes,\" he says. \"Every truck, every morning, same order. The one morning you skip it is the morning a lug nut's loose.\"",
            task: "Learn the order so it becomes habit.",
          },
          {
            type: "paragraph",
            text: "Federal and state law require drivers to inspect their vehicles. Before driving, a driver has to be satisfied that the vehicle is in safe operating condition, and has to review the last inspection report if it listed defects. If a roadside inspector finds a defect you should have caught, it's your record and the company's safety score that take the hit, and a serious defect can put the truck out of service on the spot.",
          },
          {
            type: "paragraph",
            text: "The CDL manual teaches a seven-step method. Following the same order every time means nothing gets skipped, and it's the order examiners expect on the vehicle inspection test.",
          },
          {
            type: "table",
            caption: "The seven-step inspection method (NY CDL Manual)",
            columns: ["Step", "What you do"],
            rows: [
              ["1. Vehicle overview", "Walk up noticing the general condition: leaning, leaks under the truck, damage. Review the last inspection report."],
              ["2. Engine compartment", "With the engine off: fluid levels, belts, hoses, leaks, wiring."],
              ["3. Start engine, inspect the cab", "Gauges, warning lights, mirrors, windshield, wipers, horn, heater, emergency equipment, steering play."],
              ["4. Engine off, check lights", "Turn on headlights and four-way flashers, then get out and check them."],
              ["5. Walk-around", "Front to back on both sides: tires, wheels, brakes, suspension, lights, reflectors, cargo doors."],
              ["6. Check signal lights", "Turn signals and brake lights."],
              ["7. Start engine, check brakes", "Air brake check or hydraulic brake check, parking brake and service brake."],
            ],
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "Seven steps in order",
            prompt: "Put the inspection steps in order.",
            items: [
              { id: "a", text: "Vehicle overview" },
              { id: "b", text: "Check the engine compartment" },
              { id: "c", text: "Start the engine and inspect inside the cab" },
              { id: "d", text: "Turn off the engine and check the lights" },
              { id: "e", text: "Do the walk-around" },
              { id: "f", text: "Check the signal lights" },
              { id: "g", text: "Start the engine and check the brakes" },
            ],
          },
          {
            type: "knowledge-check",
            question: "In step 1, what should you review besides the truck's general condition?",
            options: [
              "The route for the day",
              "The last driver vehicle inspection report, to see whether defects were found and fixed",
              "The fuel receipts",
              "The customer list",
            ],
            correctIndex: 1,
            explanation: "If the last driver reported a defect, you need to see that it was repaired before you take the truck out.",
            optionRationales: [
              "Route planning matters, but it isn't part of the vehicle inspection.",
              "Correct.",
              "Fuel receipts aren't part of the inspection.",
              "Not part of the inspection.",
            ],
          },
        ],
      },
      {
        heading: "Under the hood and on the test",
        blocks: [
          {
            type: "paragraph",
            text: "Step 2 is where many trucks give early warnings. With the engine off and the parking brake set, you check each fluid and look for anything worn, loose or leaking. You won't be asked to crawl under the truck on the test, but you will be expected to point to each item and say what you're checking.",
          },
          {
            type: "worked-example",
            title: "Talking through the engine compartment",
            task: "Inspect the engine compartment the way you'd explain it to an examiner.",
            steps: [
              {
                move: "\"Checking for leaks under the engine and on the ground. No puddles, no fresh drips.\"",
                why: "Fluid on the ground or engine is the first sign of trouble.",
              },
              {
                move: "\"Engine oil is between the add and full marks on the dipstick.\"",
                why: "Low oil can ruin an engine in minutes.",
              },
              {
                move: "\"Coolant is at the proper level in the reservoir.\"",
                why: "Never open a hot radiator cap. Check the see-through reservoir.",
              },
              {
                move: "\"Power steering fluid is at the proper level, and the hoses aren't cracked or leaking.\"",
                why: "Losing power steering makes a heavy truck very hard to control.",
              },
              {
                move: "\"Belts are snug, with no cracks or fraying. Wiring isn't loose or worn.\"",
                why: "A broken belt can take out the alternator, water pump and power steering together.",
              },
            ],
            result: "Every item named, touched and explained, in order.",
            takeaway: "Point, name it, say what good looks like. That's how the test is passed.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "On the New York test, failing to do all three parts of the air brake check correctly is an automatic failure of the whole vehicle inspection.",
          },
          {
            type: "knowledge-check",
            question: "On the CDL vehicle inspection test, what does the examiner expect for each item?",
            options: [
              "That you fix any problems you find",
              "That you point to or touch it and explain what you're checking and why",
              "That you crawl under the truck",
              "That you read the item from a checklist",
            ],
            correctIndex: 1,
            explanation: "The test is about showing you know what to check and what a problem looks like. You explain as you go.",
            optionRationales: [
              "You report problems. You don't repair them on the test.",
              "Correct.",
              "The manual says you won't have to crawl under the vehicle.",
              "You have to explain it in your own words, not read a list.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Make the order a habit." },
      {
        type: "list",
        ordered: true,
        items: [
          "Write the seven steps on a card and keep it in your wallet until you know them cold.",
          "On any vehicle you can safely look at, do steps 1 and 2 out loud as if an examiner were with you.",
          "Read Section 11 of the NY CDL Manual and list the items for your vehicle class.",
        ],
      },
    ],
  },
  {
    slug: "spotting-defects",
    title: "What a Defect Looks Like",
    description:
      "Knowing the order isn't enough. You have to recognize a bad tire, a loose wheel or a broken spring when you see one.",
    duration: "24 min",
    objectives: [
      "Measure tire tread and know the federal minimums",
      "Recognize signs of a loose or damaged wheel",
      "Spot suspension, steering and brake defects",
      "List the emergency equipment a truck must carry",
    ],
    sections: [
      {
        heading: "Tires and wheels",
        blocks: [
          {
            type: "scenario",
            role: "On the walk-around, Andre stops you at the right front wheel of the box truck.",
            text: "\"What do you see?\" Two lug nuts have orange-brown streaks running from them, and the tire's tread looks shallow on one edge.",
            task: "Learn what those clues mean.",
          },
          {
            type: "paragraph",
            text: "Tires carry the whole load, and the front tires steer. Federal rules set minimum tread depths: at least 4/32 inch on the front tires of a truck, and at least 2/32 inch on all other tires, measured in a major groove. A tire is also a defect if it's flat or leaking, if ply or belt material shows through the tread or sidewall, if the tread or sidewall is separating, or if a cut goes deep enough to expose the ply.",
          },
          {
            type: "paragraph",
            text: "Wheels give their own warnings. Rust streaks running from lug nuts mean they may be loose and moving. Look for missing lug nuts, cracked rims, and damage to the rim's edge. Uneven wear on a tire, like one edge worn down, can point to an alignment or suspension problem.",
          },
          {
            type: "table",
            caption: "Tire and wheel checks",
            columns: ["Check", "Defect"],
            rows: [
              ["Front tire tread", "Less than 4/32 inch"],
              ["Other tire tread", "Less than 2/32 inch"],
              ["Sidewalls and tread", "Cuts to the ply, bulges, separation, exposed belts"],
              ["Inflation", "Flat, low, or an audible leak"],
              ["Lug nuts", "Missing, loose, or rust streaks running from them"],
              ["Rims", "Cracks, bends or welding repairs"],
            ],
          },
          {
            type: "knowledge-check",
            question: "What do rust streaks running from a lug nut usually mean?",
            options: [
              "The truck was recently washed",
              "The lug nut may be loose",
              "The tire is overinflated",
              "The brakes are overheating",
            ],
            correctIndex: 1,
            explanation: "A loose nut lets the wheel shift slightly, and the metal wears and rusts, leaving a streak. Report it before the truck moves.",
            optionRationales: [
              "Water doesn't leave rust streaks from tight lug nuts.",
              "Correct.",
              "Pressure doesn't cause rust streaks.",
              "Hot brakes can cause other signs, like a burning smell.",
            ],
          },
          {
            type: "knowledge-check",
            question: "A rear tire measures 3/32 inch of tread. A front tire measures 3/32. Which is a defect?",
            options: ["Neither", "Only the rear", "Only the front", "Both"],
            correctIndex: 2,
            explanation: "Front tires need at least 4/32 inch. Other tires need at least 2/32. So the front fails and the rear passes.",
            optionRationales: [
              "The front is below its minimum.",
              "The rear is above its 2/32 minimum.",
              "Correct.",
              "The rear passes.",
            ],
          },
        ],
      },
      {
        heading: "Suspension, steering, brakes and emergency gear",
        blocks: [
          {
            type: "paragraph",
            text: "Under the sides of the truck, look at the leaf springs for cracked, broken or shifted leaves, and at the spring hangers and mounts for cracks. Shock absorbers shouldn't be leaking. At the brakes, look for cracked drums, worn linings, and air hoses or brake lines that are cut, chafed or leaking.",
          },
          {
            type: "paragraph",
            text: "In the cab, check steering play. With the engine running, turn the wheel until the front tires just start to move. More than 10 degrees of free play, about 2 inches at the rim of a 20-inch steering wheel, makes the truck hard to steer and is a defect.",
          },
          {
            type: "paragraph",
            text: "Every truck must carry emergency equipment: a fire extinguisher that's charged and secured, spare electrical fuses unless the truck uses circuit breakers, and three reflective warning triangles to set out if you have to stop on the shoulder.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Defect or OK?",
            prompt: "Sort each finding.",
            buckets: [
              { id: "defect", label: "Defect, report it" },
              { id: "ok", label: "OK" },
            ],
            items: [
              { id: "1", text: "A cracked leaf in a rear spring", bucket: "defect" },
              { id: "2", text: "Front tire tread at 6/32 inch", bucket: "ok" },
              { id: "3", text: "About 3 inches of steering wheel play before the tires move", bucket: "defect" },
              { id: "4", text: "Only two warning triangles in the cab", bucket: "defect" },
              { id: "5", text: "Fire extinguisher charged and mounted", bucket: "ok" },
              { id: "6", text: "An air hose rubbing through against the frame", bucket: "defect" },
              { id: "7", text: "Rear tire tread at 4/32 inch", bucket: "ok" },
            ],
          },
          {
            type: "knowledge-check",
            question: "How many reflective warning triangles must the truck carry?",
            options: ["One", "Two", "Three", "None, if it has four-way flashers"],
            correctIndex: 2,
            explanation: "Three reflective triangles, so you can mark the road behind and around a stopped truck.",
            optionRationales: [
              "One isn't enough.",
              "Two isn't enough.",
              "Correct.",
              "Flashers don't replace triangles.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Train your eyes." },
      {
        type: "list",
        ordered: true,
        items: [
          "Buy or borrow a tread depth gauge and measure the tires on any vehicle you can. Practice reading 32nds.",
          "Look at the wheels of trucks in a parking lot from a safe distance. Can you spot rust streaks or missing lug nuts?",
          "List the emergency equipment from memory and check it against the lesson.",
        ],
      },
    ],
  },
  {
    slug: "the-dvir",
    title: "Writing Up the Inspection",
    description:
      "The driver vehicle inspection report is how defects get fixed and how you prove you did your job. Learn what goes on it and what happens next.",
    duration: "20 min",
    objectives: [
      "Explain what a driver vehicle inspection report (DVIR) is for",
      "Write a clear defect entry",
      "Describe what the carrier and the next driver must do",
      "Decide when a truck should not be driven",
    ],
    sections: [
      {
        heading: "What the DVIR is",
        blocks: [
          {
            type: "scenario",
            role: "At the end of a long day, you notice the box truck's right rear marker light is out, and the brakes pulled a little to the left on the last stop.",
            text: "Andre is ready to go home and says, \"Write it up. If it's not on the report, it doesn't get fixed.\"",
            task: "Write a report the shop can act on.",
          },
          {
            type: "paragraph",
            text: "Federal rules require drivers of commercial trucks to prepare a written driver vehicle inspection report (DVIR) at the end of each day's work, covering any defect that could affect safety or cause a breakdown. Since a 2014 rule change, drivers of property-carrying trucks don't have to submit a report on days they found no defects. Many companies still want one every day, so follow your company's practice.",
          },
          {
            type: "paragraph",
            text: "Once a defect is reported, the motor carrier has to repair it, or decide it doesn't need repair, and certify that on the report before the truck goes out again. The next driver must review the last report and sign to show the repairs were certified. The DVIR closes the loop between the person who found the problem and the person who fixes it.",
          },
          {
            type: "key-terms",
            terms: [
              { term: "DVIR", definition: "Driver vehicle inspection report: the written record of defects found during or after a trip." },
              { term: "Out of service", definition: "A defect serious enough that the truck may not be driven until it's fixed." },
              { term: "Certify", definition: "When the carrier signs that a reported defect was repaired or didn't need repair." },
              { term: "Pre-trip / post-trip", definition: "Inspections before the first trip and after the last trip of the day." },
            ],
          },
          {
            type: "knowledge-check",
            question: "You found a defect at the end of the day. What happens before the truck goes out tomorrow?",
            options: [
              "The next driver decides whether to drive it",
              "The carrier repairs it, or determines it doesn't need repair, and certifies that on the report; the next driver reviews and signs",
              "Nothing, as long as it's written down",
              "The truck can go out once, then be repaired",
            ],
            correctIndex: 1,
            explanation: "Reporting starts the process. The carrier certifies the repair, and the next driver confirms it before driving.",
            optionRationales: [
              "The driver reviews it, but the carrier has to act on it first.",
              "Correct.",
              "Writing it down is only the first step.",
              "A reported safety defect has to be dealt with first.",
            ],
          },
        ],
      },
      {
        heading: "Writing a useful report",
        blocks: [
          {
            type: "paragraph",
            text: "A mechanic reading your report wasn't there. \"Brakes bad\" doesn't help. Say which part, where it is on the truck, what you saw or felt, and when it happens. Include the truck number, the date and the odometer reading.",
          },
          {
            type: "worked-example",
            title: "Writing up two defects",
            task: "Write the DVIR entries for the marker light and the brake pull.",
            steps: [
              {
                move: "Fill in the truck number, date, odometer reading and your name.",
                why: "The shop has to know exactly which truck and when.",
              },
              {
                move: "Write: \"Right rear upper marker light out.\"",
                why: "Which light and where. A mechanic can walk straight to it.",
              },
              {
                move: "Write: \"Truck pulls to the left when braking at moderate speed, noticed on last two stops this afternoon.\"",
                why: "What happens, when, and since when. That points the mechanic toward a brake adjustment or a contaminated lining on one side.",
              },
              {
                move: "Sign the report and hand it in the way your company requires.",
                why: "Your signature shows you did the inspection and reported what you found.",
              },
            ],
            result: "Two specific entries the shop can find and fix without calling you.",
            takeaway: "Which part, where, what you saw or felt, and when.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Never drive a truck with a defect that makes it unsafe, like brakes that don't hold, a tire that's flat or showing cords, or loose lug nuts. Report it and don't move it. Federal law protects commercial drivers who refuse to drive a truck that violates safety rules.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Useful or not?",
            prompt: "Sort each DVIR entry.",
            buckets: [
              { id: "good", label: "Useful entry" },
              { id: "bad", label: "Too vague" },
            ],
            items: [
              { id: "1", text: "\"Brakes bad\"", bucket: "bad" },
              { id: "2", text: "\"Left front tire, cut in sidewall about 1 inch long, cords visible\"", bucket: "good" },
              { id: "3", text: "\"Light out\"", bucket: "bad" },
              { id: "4", text: "\"Driver's side mirror bracket loose, mirror vibrates above 40 mph\"", bucket: "good" },
              { id: "5", text: "\"Weird noise\"", bucket: "bad" },
              { id: "6", text: "\"Air leak heard at rear axle brake chamber, right side, with brakes applied\"", bucket: "good" },
            ],
          },
          {
            type: "knowledge-check",
            question: "Which DVIR entry is most useful?",
            options: [
              "\"Something wrong with tires\"",
              "\"Check truck\"",
              "\"Right rear outer tire low, about 60 psi versus 95 on the others\"",
              "\"Tire issue, see me\"",
            ],
            correctIndex: 2,
            explanation: "It names the exact tire and gives a measurement the mechanic can act on.",
            optionRationales: [
              "Which tire, and what's wrong?",
              "Says nothing.",
              "Correct.",
              "The report should stand on its own without you there.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Practice writing reports." },
      {
        type: "list",
        ordered: true,
        items: [
          "Write a DVIR entry for each of these: a cracked windshield, a missing mud flap, a slow air leak.",
          "Rewrite \"brakes bad\" into an entry a mechanic could act on.",
          "Look up a blank DVIR form online and fill it out for a vehicle you know.",
        ],
      },
    ],
  },
];
