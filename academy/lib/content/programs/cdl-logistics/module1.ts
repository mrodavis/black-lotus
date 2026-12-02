import { Lesson } from "@/types/lesson";

/**
 * CDL & Logistics, Module 1: CDL permit prep.
 *
 * Checked December 2026:
 * - NYS DMV CDL Manual (CDL-10), Section 1: Class A (combination, GCWR
 *   26,001 lb or more, towed unit over 10,000 lb GVWR), Class B (single
 *   vehicle over 26,000 lb GVWR), Class C (15 or more passengers, placarded
 *   hazmat, or stretch limousine); minimum age 21, ages 18 to 20 intrastate
 *   only, no hazmat, no school bus; endorsements H, N, P, S, T, X (plus NY's
 *   F, G, M, R, W); CLP at 18 with a NYS license, CDL holder riding along,
 *   no placarded hazmat, 14 days before the skills test; general knowledge
 *   test needs 80 percent; non-excepted drivers need a medical certificate
 *   from an examiner on FMCSA's National Registry, normally valid 24 months.
 * - NYS DMV Entry-Level Driver Training page: required since February 7,
 *   2022 for first Class A or B, upgrades to A or B, and first P, S or H;
 *   providers must be on FMCSA's Training Provider Registry and be licensed
 *   NY driving schools; finished at least 7 days before the skills test.
 * - CDL Manual Section 2: 419 feet minimum stopping distance at 55 mph
 *   (142 perception, 61 reaction, 216 braking); doubling speed makes braking
 *   distance four times longer; following distance one second per 10 feet
 *   of length below 40 mph, plus one second above 40 mph; look 12 to 15
 *   seconds ahead.
 * - CDL Manual Section 5 (air brakes): governor cut-out about 125 psi, cut-in
 *   about 100 psi; safety valve about 150 psi; low air warning before 60 psi;
 *   spring brakes come on at about 20 to 45 psi; build-up from 85 to 100 psi
 *   within 45 seconds (dual systems); applied leakage no more than 3 psi a
 *   minute (single) or 4 (combination); brake lag adds about 32 feet at 55
 *   mph; drain manual tanks at the end of each day.
 * - FMCSA Summary of Hours of Service (property-carrying): 11 hours driving
 *   after 10 off; 14-hour window; 30-minute break after 8 cumulative hours
 *   driving; 60/70 hours in 7/8 days; 34-hour restart; short-haul exception
 *   within 150 air miles and 14 hours.
 */

export const m1: Lesson[] = [
  {
    slug: "cdl-classes-and-the-permit",
    title: "CDL Classes and Your Learner Permit",
    description:
      "Which trucks need a CDL, what each class and endorsement allows, and the steps from a regular license to a commercial learner permit.",
    duration: "22 min",
    objectives: [
      "Tell Class A, B and C apart, and know when no CDL is needed",
      "Name the common endorsements",
      "List New York's requirements for a commercial learner permit",
      "Explain Entry-Level Driver Training and when it must be done",
    ],
    sections: [
      {
        heading: "Do you need a CDL?",
        blocks: [
          {
            type: "scenario",
            role: "You've been riding as a helper on Harborline's hauling crew for a month. Andre Wallace, the lead driver, has a Class B.",
            text: "\"You could drive the box truck tomorrow with the license you've got,\" he says. \"The dump truck is another story.\" Both trucks look about the same size to you.",
            task: "Learn the line between a regular license and a CDL.",
          },
          {
            type: "paragraph",
            text: "Whether you need a commercial driver license depends on weight, not length. The number that matters is the gross vehicle weight rating (GVWR), the most the truck is rated to weigh fully loaded, printed on a label in the driver's door frame. A single truck rated at 26,000 pounds or less doesn't need a CDL, which is why so many moving and hauling companies run box trucks rated right at 26,000. Go over that line and you need at least a Class B.",
          },
          {
            type: "table",
            caption: "CDL classes in New York",
            columns: ["Class", "What it covers", "Example"],
            rows: [
              ["A", "Combinations with a combined rating of 26,001 lb or more, where the towed unit is rated over 10,000 lb", "Tractor-trailer"],
              ["B", "Single vehicles rated over 26,000 lb", "Dump truck, heavy box truck, city bus"],
              ["C", "Smaller vehicles that carry 15 or more people, placarded hazardous materials, or are stretch limousines", "Large passenger van"],
            ],
          },
          {
            type: "paragraph",
            text: "Endorsements add permission for special kinds of driving, and each needs its own knowledge test. The common ones are H for hazardous materials, N for tank vehicles, P for passengers, S for school bus, T for double and triple trailers, and X for tank and hazmat combined. New York also has a few of its own, such as W for tow trucks.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Which license?",
            prompt: "Match each truck to what you need to drive it.",
            items: [
              { id: "1", text: "Box truck rated at 26,000 lb", match: "A regular license is enough" },
              { id: "2", text: "Dump truck rated at 33,000 lb", match: "Class B" },
              { id: "3", text: "Tractor pulling a 53-foot trailer", match: "Class A" },
              { id: "4", text: "Tanker hauling fuel", match: "CDL with an X endorsement" },
            ],
          },
          {
            type: "knowledge-check",
            question: "What decides whether a single truck needs a CDL?",
            options: [
              "Its length",
              "Its gross vehicle weight rating: over 26,000 lb needs at least a Class B",
              "How many axles it has",
              "Whether it has a sleeper cab",
            ],
            correctIndex: 1,
            explanation: "For a single vehicle the line is the GVWR. Over 26,000 pounds is Class B. You'll find the rating on the label in the driver's door frame.",
            optionRationales: [
              "Length doesn't set the class.",
              "Correct.",
              "Axles matter for NYC truck routes, not for the CDL class.",
              "Cab type has nothing to do with the license.",
            ],
          },
        ],
      },
      {
        heading: "From permit to license",
        blocks: [
          {
            type: "paragraph",
            text: "The first step is a commercial learner permit (CLP). In New York you must be at least 18, hold a valid New York driver license, and apply in person at a DMV office. You pass the general knowledge test, which needs 80 percent, plus any others your class needs, like air brakes or combination vehicles. Most drivers also need a USDOT medical exam from an examiner on FMCSA's National Registry; the certificate is usually good for 24 months.",
          },
          {
            type: "list",
            items: [
              "With a CLP you may drive only with a CDL holder of the same or higher class riding with you.",
              "You may not haul placarded hazardous materials on a permit.",
              "You must hold the CLP at least 14 days before taking the skills (road) test.",
              "Drivers under 21 can drive commercially only within New York, can't haul hazmat and can't drive a school bus.",
            ],
          },
          {
            type: "paragraph",
            text: "Since February 7, 2022, anyone getting a Class A or B for the first time, upgrading to A or B, or adding a P, S or H endorsement for the first time must complete Entry-Level Driver Training (ELDT). It has to come from a provider on FMCSA's Training Provider Registry, and in New York the provider must also be a licensed driving school. It must be finished at least 7 days before the skills test. This course is not on that registry. It prepares you for the knowledge tests and for the training itself.",
          },
          {
            type: "worked-example",
            title: "Planning the path to a Class B",
            task: "Lay out the steps from a regular license to a Class B with air brakes.",
            steps: [
              {
                move: "Get the DOT medical exam from a certified examiner.",
                why: "Without a current medical certificate on file, the DMV won't issue or keep a commercial privilege.",
              },
              {
                move: "Study the CDL manual sections for general knowledge and air brakes, then pass both tests at the DMV.",
                why: "Those two tests earn the CLP for a Class B truck with air brakes.",
              },
              {
                move: "Complete ELDT theory and behind-the-wheel training with a registered provider.",
                why: "Required for a first-time Class B, and the DMV checks for it before the road test.",
              },
              {
                move: "Practice with a Class B driver in the truck while you hold the CLP for at least 14 days.",
                why: "The waiting period is the minimum. Most people need more practice than that.",
              },
              {
                move: "Take the skills test: pre-trip inspection, basic control and the road test.",
                why: "Pass all three and the DMV issues the CDL.",
              },
            ],
            result: "A clear sequence: medical, knowledge tests, CLP, ELDT, practice, skills test.",
            takeaway: "Knowledge tests get you the permit; training and practice get you through the skills test.",
          },
          {
            type: "knowledge-check",
            question: "You passed your knowledge tests and got a CLP on March 1. What is the earliest you can take the skills test?",
            options: ["March 2", "March 8", "March 15", "June 1"],
            correctIndex: 2,
            explanation: "You must hold the CLP at least 14 days. March 1 plus 14 days is March 15, and ELDT has to be finished at least 7 days before the test date.",
            optionRationales: [
              "Too soon. There's a 14-day minimum.",
              "That's 7 days, which is the ELDT deadline before the test, not the CLP waiting period.",
              "Correct.",
              "There's no three-month wait.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Start your own plan." },
      {
        type: "list",
        ordered: true,
        items: [
          "Download the New York CDL Manual from the DMV website and find Sections 1, 2, 3 and 5.",
          "Find the GVWR label on a truck you can safely look at. Would it need a CDL?",
          "Search FMCSA's Training Provider Registry for ELDT providers near you and note two.",
        ],
      },
    ],
  },
  {
    slug: "space-speed-and-stopping",
    title: "Space, Speed and Stopping",
    description:
      "A loaded truck needs the length of a football field or more to stop. Following distance, scanning and hours of service keep you out of situations you can't stop from.",
    duration: "22 min",
    objectives: [
      "Explain the three parts of stopping distance",
      "Explain how speed changes braking distance",
      "Work out safe following distance for your vehicle",
      "Describe the federal hours-of-service limits for property carriers",
    ],
    sections: [
      {
        heading: "How far it takes to stop",
        blocks: [
          {
            type: "scenario",
            role: "You're riding with Andre on the Long Island Expressway, loaded, in the dump truck.",
            text: "A car cuts in front of you and slows down. Andre is already off the gas and leaving room. \"If I'd been on his bumper,\" he says, \"we'd be in his back seat.\"",
            task: "Learn why trucks need so much space.",
          },
          {
            type: "paragraph",
            text: "Stopping distance has three parts. Perception distance is how far you travel between when a hazard appears and when your brain recognizes it. Reaction distance is how far you travel while your foot moves to the brake. Braking distance is how far the truck travels once the brakes are working. The CDL manual's figures for 55 mph in ideal conditions add up to at least 419 feet.",
          },
          {
            type: "table",
            caption: "Stopping at 55 mph, ideal conditions (NY CDL Manual)",
            columns: ["Part", "Distance"],
            rows: [
              ["Perception", "About 142 feet"],
              ["Reaction", "About 61 feet"],
              ["Braking", "About 216 feet"],
              ["Total", "At least 419 feet"],
              ["Air brake lag adds", "About 32 feet more, for over 450 feet"],
            ],
          },
          {
            type: "paragraph",
            text: "Speed changes everything. When you double your speed, braking distance becomes about four times longer. Going from 20 to 40 mph doesn't double the distance you need; it quadruples it. Wet roads, a heavier load and worn brakes all add more.",
          },
          {
            type: "knowledge-check",
            question: "You speed up from 30 mph to 60 mph. What happens to your braking distance?",
            options: [
              "It stays the same",
              "It doubles",
              "It becomes about four times longer",
              "It becomes about eight times longer",
            ],
            correctIndex: 2,
            explanation: "Doubling speed makes braking distance about four times longer. That's why a little extra speed costs a lot of stopping room.",
            optionRationales: [
              "Faster always means more distance to stop.",
              "It's more than double.",
              "Correct.",
              "Four times, not eight.",
            ],
          },
        ],
      },
      {
        heading: "Following distance and hours of service",
        blocks: [
          {
            type: "paragraph",
            text: "The CDL manual's rule for following distance: below 40 mph, leave at least one second for every 10 feet of vehicle length. Above 40 mph, add one more second. To measure it, watch the vehicle ahead pass a fixed point, like a sign or an overpass shadow, and count \"one thousand and one, one thousand and two\" until your front bumper reaches the same point. Look 12 to 15 seconds ahead too, about a quarter mile at highway speed, so you see trouble before you're in it.",
          },
          {
            type: "worked-example",
            title: "Following distance for the dump truck",
            task: "Andre's dump truck is about 30 feet long. Work out his following distance in town and on the expressway.",
            steps: [
              {
                move: "Divide the length by 10: 30 ÷ 10 = 3.",
                why: "One second for every 10 feet of vehicle length.",
              },
              {
                move: "In town, below 40 mph: 3 seconds.",
                why: "That's the base rule at lower speeds.",
              },
              {
                move: "On the expressway, above 40 mph: 3 + 1 = 4 seconds.",
                why: "Add one second when you're over 40 mph.",
              },
              {
                move: "Add more in rain, snow, fog or heavy traffic.",
                why: "The rule is a minimum for good conditions.",
              },
            ],
            result: "At least 3 seconds in town and 4 on the highway, more in bad weather.",
            takeaway: "Length ÷ 10 = seconds. Add one above 40 mph, and more when conditions are bad.",
          },
          {
            type: "paragraph",
            text: "Tired drivers stop late. Federal hours-of-service rules limit how long commercial drivers can work. For drivers carrying property: no more than 11 hours of driving after 10 hours in a row off duty; no driving after the 14th hour since coming on duty; a 30-minute break after 8 hours of driving; and no driving after 60 hours on duty in 7 days or 70 in 8 days, which resets after 34 hours off in a row. Local drivers who stay within 150 air miles and get back within 14 hours qualify for a short-haul exception from some of the record-keeping.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Hours-of-service numbers",
            prompt: "Match each limit to its number.",
            items: [
              { id: "1", text: "Maximum driving after 10 hours off", match: "11 hours" },
              { id: "2", text: "On-duty window for driving", match: "14 hours" },
              { id: "3", text: "Break required after 8 hours of driving", match: "30 minutes" },
              { id: "4", text: "Time off that resets the 60/70-hour limit", match: "34 hours" },
              { id: "5", text: "Short-haul radius", match: "150 air miles" },
            ],
          },
          {
            type: "knowledge-check",
            question: "What is the minimum following distance for a 40-foot truck at 50 mph in good weather?",
            options: ["2 seconds", "4 seconds", "5 seconds", "8 seconds"],
            correctIndex: 2,
            explanation: "40 ÷ 10 = 4 seconds, plus 1 because you're over 40 mph, for 5 seconds.",
            optionRationales: [
              "That's a common car rule, and too short for a truck.",
              "That's the figure below 40 mph.",
              "Correct.",
              "More room is fine, but the minimum is 5.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Practice from the passenger seat." },
      {
        type: "list",
        ordered: true,
        items: [
          "As a passenger, count the following distance of the car you're in against fixed points for ten minutes.",
          "Work out the following distance for a 22-foot, 35-foot and 60-foot vehicle, below and above 40 mph.",
          "Write out a 14-hour day for a driver who starts at 6 a.m. When is the last moment they can drive?",
        ],
      },
    ],
  },
  {
    slug: "air-brake-basics",
    title: "Air Brake Basics",
    description:
      "Most Class A and B trucks stop on air. How the system works, the numbers on the air brakes test, and the three-part check that's an automatic fail if you skip it.",
    duration: "24 min",
    objectives: [
      "Name the main parts of an air brake system",
      "Recall the key pressures: governor, safety valve, warning and spring brakes",
      "Perform the three-part air brake check in order",
      "Explain why air tanks are drained",
    ],
    sections: [
      {
        heading: "How air brakes work",
        blocks: [
          {
            type: "scenario",
            role: "Before the first run of the morning, Andre lets you sit in the driver's seat of the dump truck with the engine running.",
            text: "Two needles on the dash climb as the engine idles, a buzzer stops, and then you hear a loud hiss. \"That's the governor,\" he says. \"Now you know your compressor works.\"",
            task: "Understand what you're hearing and seeing.",
          },
          {
            type: "paragraph",
            text: "Air brakes use compressed air instead of fluid. An engine-driven compressor pumps air into storage tanks. When you press the brake pedal, air flows to the brake chambers at each wheel and pushes the brakes on. Because air takes time to travel through the lines, there's a brake lag of at least half a second before the brakes begin to work.",
          },
          {
            type: "table",
            caption: "The numbers to know (NY CDL Manual, Section 5)",
            columns: ["Part", "What it does", "Typical pressure"],
            rows: [
              ["Governor cut-out", "Stops the compressor from pumping", "About 125 psi"],
              ["Governor cut-in", "Starts the compressor pumping again", "About 100 psi"],
              ["Safety valve", "Releases air if the tank pressure gets too high", "About 150 psi"],
              ["Low air warning", "Buzzer, light or flag", "Must come on before pressure drops below 60 psi"],
              ["Spring brakes", "Apply automatically if air is lost", "About 20 to 45 psi"],
            ],
          },
          {
            type: "paragraph",
            text: "Spring brakes are the fail-safe. Powerful springs are held back by air pressure. If the air leaks away, the springs push the brakes on by themselves. They're also the parking brake: pulling the yellow parking brake knob lets the air out so the springs hold the truck.",
          },
          {
            type: "callout",
            variant: "info",
            text: "Air tanks collect water and compressor oil, which can freeze in winter and damage the brakes. Manually drained tanks must be drained at the end of each day of driving.",
          },
          {
            type: "knowledge-check",
            question: "What happens if a truck loses most of its air pressure?",
            options: [
              "The brakes stop working entirely",
              "The spring brakes come on by themselves, at about 20 to 45 psi",
              "The safety valve refills the tanks",
              "Nothing until the pressure reaches zero",
            ],
            correctIndex: 1,
            explanation: "Springs held off by air pressure apply the brakes when the air is gone. That can stop the truck suddenly, which is why the warning comes on well before that, by 60 psi.",
            optionRationales: [
              "The spring brakes are designed to prevent exactly that.",
              "Correct.",
              "The safety valve releases excess pressure. It doesn't add air.",
              "The springs apply well above zero.",
            ],
          },
        ],
      },
      {
        heading: "The three-part air brake check",
        blocks: [
          {
            type: "paragraph",
            text: "On New York's pre-trip inspection test, not doing all three parts of the air brake check correctly is an automatic failure. It's also how drivers confirm the system is sound every day. You build pressure to governor cut-out, shut the engine off, and work through the checks.",
          },
          {
            type: "worked-example",
            title: "Doing the check on the dump truck",
            task: "Perform the air brake check on a single-unit truck.",
            steps: [
              {
                move: "With the engine running, watch the pressure climb, and confirm the governor cuts out at about 125 psi.",
                why: "This proves the compressor and governor work. On a dual system, pressure should go from 85 to 100 psi within 45 seconds at operating rpm.",
              },
              {
                move: "Chock the wheels, release the parking brake, shut off the engine, and fully apply the foot brake. Hold it for one minute.",
                why: "This is the applied leakage test. For a single vehicle, pressure shouldn't drop more than 3 psi in that minute (4 for a combination).",
              },
              {
                move: "Turn the key on without starting the engine, and pump the brake pedal to drain off air.",
                why: "The low air warning must come on before pressure falls below 60 psi.",
              },
              {
                move: "Keep pumping until the parking brake knob pops out.",
                why: "That's the spring brakes applying automatically, at about 20 to 45 psi. On a tractor-trailer, the tractor protection valve pops out too.",
              },
            ],
            result: "Leakage, low air warning and spring brakes all confirmed. The truck is safe to move.",
            takeaway: "Leakage, warning, spring brakes. Skip one and you fail the test.",
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "Air brake check in order",
            prompt: "Put the steps in order.",
            items: [
              { id: "a", text: "Build pressure to governor cut-out" },
              { id: "b", text: "Chock the wheels and release the parking brake" },
              { id: "c", text: "Shut off the engine and hold the foot brake for one minute" },
              { id: "d", text: "Turn the key on and pump the brakes to drop the pressure" },
              { id: "e", text: "Confirm the low air warning comes on before 60 psi" },
              { id: "f", text: "Confirm the parking brake knob pops out" },
            ],
          },
          {
            type: "knowledge-check",
            question: "During the applied leakage test on a single-unit truck, pressure drops 5 psi in one minute. What does that mean?",
            options: [
              "That's normal",
              "There's too much leakage. The limit is 3 psi for a single vehicle, so the truck needs repair before it goes out",
              "The governor is set wrong",
              "The spring brakes have applied",
            ],
            correctIndex: 1,
            explanation: "More than 3 psi in a minute with the brakes applied (4 for a combination) means excessive leakage. It goes on the inspection report and gets fixed.",
            optionRationales: [
              "5 psi is over the limit.",
              "Correct.",
              "The governor controls when the compressor runs, not leakage.",
              "Spring brakes come on at a much lower pressure.",
            ],
          },
          {
            type: "knowledge-check",
            question: "The low air warning must come on before pressure falls below what?",
            options: ["20 psi", "60 psi", "100 psi", "125 psi"],
            correctIndex: 1,
            explanation: "The warning has to come on before 60 psi, giving you time to stop safely before the spring brakes apply.",
            optionRationales: [
              "That's near where spring brakes apply. Too late for a warning.",
              "Correct.",
              "That's about where the governor cuts back in.",
              "That's about governor cut-out.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Lock in the numbers." },
      {
        type: "list",
        ordered: true,
        items: [
          "Read Section 5 of the NY CDL Manual and make flash cards for every pressure in this lesson.",
          "Say the three-part air brake check out loud from memory, as if an examiner were listening.",
          "Take a free air brakes practice test and review every question you miss.",
        ],
      },
    ],
  },
];
