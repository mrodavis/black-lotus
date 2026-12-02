import { Lesson } from "@/types/lesson";

/**
 * Welding & Solar Install, Module 1: Welding safety and processes.
 *
 * Checked December 2026:
 * - AWS electrode classification (E7018): E electrode, 70 = 70,000 psi
 *   minimum tensile strength, 1 = all positions, 8 = low-hydrogen coating
 *   and current type.
 * - OSHA fact sheet "Eye Protection against Radiant Energy during Welding
 *   and Cutting": minimum shades by process and amperage (SMAW 60-160 A
 *   shade 8, ANSI/AWS suggests 10; GMAW/FCAW 60-160 A shade 10; GTAW 50-150
 *   A shade 8, suggested 12); start too dark and go lighter, never below the
 *   minimum; observers and fire watches need protection too.
 * - OSHA Fact Sheet FS-3647, "Controlling Hazardous Fume and Gases during
 *   Welding": chromium in stainless steel becomes hexavalent chromium (PEL 5
 *   µg/m³, 8-hour TWA) and can cause cancer; manganese can cause
 *   Parkinson's-like symptoms; metal fume fever; keep extraction close to
 *   the plume, keep your head out of it, clean coatings off first;
 *   respirators where controls aren't enough.
 * - 29 CFR 1910.252(a): combustibles moved at least 35 feet where
 *   practicable or protected; fire watchers where more than a minor fire
 *   could start; fire watch kept at least a half hour after welding or
 *   cutting; extinguishers ready; helpers need eye protection.
 * - 29 CFR 1910.253(b): oxygen cylinders in storage separated from fuel gas
 *   by 20 feet or a noncombustible barrier at least 5 feet high with a
 *   half-hour fire rating; valve caps on when not in use; acetylene stored
 *   valve end up.
 */

export const m1: Lesson[] = [
  {
    slug: "welding-processes",
    title: "The Four Arc Welding Processes",
    description:
      "Stick, MIG, flux-core and TIG all melt metal with an electric arc, but they work differently and show up on different jobs.",
    duration: "22 min",
    objectives: [
      "Explain how arc welding joins metal",
      "Tell stick, MIG, flux-core and TIG apart",
      "Explain why molten weld metal has to be shielded",
      "Read a stick electrode classification like E7018",
    ],
    sections: [
      {
        heading: "How arc welding works",
        blocks: [
          {
            type: "scenario",
            role: "Your first week as a helper in Harborline's fabrication shop in Freeport, you watch three welders at work.",
            text: "One is burning sticks of rod on a trailer hitch outside, one is running a gun off a spool of wire on a stair stringer, and one is moving slowly with a torch in one hand and a thin rod in the other on a stainless railing. Somebody asks you which one is \"MIG.\"",
            task: "Learn to tell the processes apart and why each fits its job.",
          },
          {
            type: "paragraph",
            text: "Arc welding uses electricity to make an arc, a sustained spark that jumps from an electrode to the metal. The arc is hot enough to melt steel. The welder melts the edges of two pieces together, usually adding filler metal, and as the puddle cools it becomes one solid piece.",
          },
          {
            type: "paragraph",
            text: "Molten metal reacts with the air. Oxygen and nitrogen get into the puddle and leave the weld full of holes (porosity) and brittle. Every arc process protects the puddle with shielding: either a gas blown over the weld, or a flux that melts and makes its own protective gas and a crust of slag on top of the weld.",
          },
          {
            type: "table",
            caption: "The four common arc processes",
            columns: ["Process", "Shop name", "Shielding", "Where you'll see it"],
            rows: [
              ["Shielded metal arc welding (SMAW)", "Stick", "Flux coating on the rod", "Outdoors, repairs, structural steel, thick or dirty metal"],
              ["Gas metal arc welding (GMAW)", "MIG", "Gas from a cylinder", "Fabrication shops, fast production on clean steel"],
              ["Flux-cored arc welding (FCAW)", "Flux-core", "Flux inside a hollow wire, sometimes plus gas", "Outdoor and structural work, thicker steel"],
              ["Gas tungsten arc welding (GTAW)", "TIG", "Argon gas", "Stainless, aluminum, thin metal, work that has to look clean"],
            ],
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Name the process",
            prompt: "Match each description to its process.",
            items: [
              { id: "1", text: "Consumable rod with a flux coating, leaves slag", match: "Stick (SMAW)" },
              { id: "2", text: "Wire fed from a spool through a gun, shielded by gas from a cylinder", match: "MIG (GMAW)" },
              { id: "3", text: "Hollow wire with flux inside, good outdoors", match: "Flux-core (FCAW)" },
              { id: "4", text: "Tungsten electrode that doesn't melt, filler added by hand", match: "TIG (GTAW)" },
            ],
          },
          {
            type: "knowledge-check",
            question: "Why is MIG welding with shielding gas a poor choice outdoors on a windy day?",
            options: [
              "MIG doesn't work on steel",
              "Wind blows the shielding gas away, leaving the weld exposed to air and full of porosity",
              "The arc goes out in cold weather",
              "Gas cylinders can't be used outdoors",
            ],
            correctIndex: 1,
            explanation: "Gas shielding only works if the gas stays over the puddle. Stick and self-shielded flux-core make their shielding from the flux, so wind bothers them much less.",
            optionRationales: [
              "MIG is used on steel every day.",
              "Correct.",
              "Temperature isn't the problem.",
              "Cylinders are used outdoors all the time, secured properly.",
            ],
          },
        ],
      },
      {
        heading: "Electrodes, wire and gas",
        blocks: [
          {
            type: "paragraph",
            text: "Stick electrodes carry a classification printed on the rod. The most common in structural work is E7018. The E means electrode. The first two digits, 70, mean the weld metal has a minimum tensile strength of 70,000 psi. The third digit, 1, means it can be used in all positions. The last digit, 8, describes the coating and current: 7018 is a low-hydrogen rod, which is why it's kept in a heated rod oven once the can is opened.",
          },
          {
            type: "paragraph",
            text: "MIG on carbon steel usually runs solid wire with a mix of argon and carbon dioxide, often 75 percent argon and 25 percent CO₂. TIG uses a tungsten electrode that doesn't melt, pure argon for shielding, and a separate filler rod fed by hand. TIG is the slowest of the four and takes the most skill, but it gives the most control.",
          },
          {
            type: "worked-example",
            title: "Reading a can of rod",
            task: "A can on the shelf says E6011 and another says E7018. Explain the difference.",
            steps: [
              {
                move: "Compare the first two digits: 60 and 70.",
                why: "E6011 weld metal is rated at 60,000 psi minimum tensile strength, E7018 at 70,000.",
              },
              {
                move: "Check the third digit: both are 1.",
                why: "Both can be run in all positions: flat, horizontal, vertical and overhead.",
              },
              {
                move: "Compare the last digit: 1 and 8.",
                why: "E6011 has a coating that digs through rust and dirt; E7018 is a low-hydrogen rod for strong, crack-resistant structural welds and has to be kept dry.",
              },
            ],
            result: "6011 for dirty repair work and deep penetration; 7018 for structural welds that have to pass inspection.",
            takeaway: "E, strength in thousands of psi, position, then coating and current.",
          },
          {
            type: "knowledge-check",
            question: "In E7018, what does \"70\" tell you?",
            options: [
              "The rod is 70 inches long",
              "The weld metal has a minimum tensile strength of 70,000 psi",
              "It runs at 70 amps",
              "It's for 70-degree joints",
            ],
            correctIndex: 1,
            explanation: "The first two digits give the minimum tensile strength in thousands of pounds per square inch.",
            optionRationales: [
              "Rods are usually 14 inches or less.",
              "Correct.",
              "Amperage depends on rod diameter and position, not the classification.",
              "The classification doesn't describe joint angle.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "See the processes for yourself." },
      {
        type: "list",
        ordered: true,
        items: [
          "Watch videos of stick, MIG, flux-core and TIG welding. Write one way each looks or sounds different.",
          "At a hardware or welding supply store, read the labels on two kinds of stick electrode and decode them.",
          "List three things around you that were probably welded, and guess which process was used.",
        ],
      },
    ],
  },
  {
    slug: "arc-and-fume-hazards",
    title: "Light, Fumes and Shock",
    description:
      "The arc can burn your eyes and skin, the smoke can damage your lungs and nerves, and the machine can shock you. Here's how each is controlled.",
    duration: "22 min",
    objectives: [
      "Choose a filter shade for a welding job",
      "Explain the hazards in welding fume, including hexavalent chromium and manganese",
      "Describe how to keep fumes out of your breathing zone",
      "Dress and set up to avoid burns and electric shock",
    ],
    sections: [
      {
        heading: "Protecting your eyes and skin",
        blocks: [
          {
            type: "scenario",
            role: "You're holding a piece in place for a welder and glance at the arc for a second without a hood.",
            text: "That night your eyes feel full of sand, they water, and light hurts. The welder tells you the next morning that you got \"flashed.\"",
            task: "Learn why it happened and how to make sure it doesn't again.",
          },
          {
            type: "paragraph",
            text: "A welding arc gives off intense ultraviolet and infrared light. Even a few seconds of unprotected viewing can burn the surface of the eye, which welders call arc eye or welder's flash: it often shows up hours later as pain, tearing and a gritty feeling. The same light burns exposed skin like a sunburn. Helpers, fire watches and anyone else nearby need eye protection too, and screens keep the light from reaching people walking by.",
          },
          {
            type: "table",
            caption: "Minimum filter shades, OSHA, with ANSI/AWS suggestions",
            columns: ["Process", "Current", "OSHA minimum", "Suggested"],
            rows: [
              ["Stick (SMAW)", "60 to 160 amps", "8", "10"],
              ["Stick (SMAW)", "160 to 250 amps", "10", "12"],
              ["MIG and flux-core", "60 to 160 amps", "10", "11"],
              ["TIG", "50 to 150 amps", "8", "12"],
              ["Oxygen cutting", "Under 1 inch thick", "3", "4"],
            ],
          },
          {
            type: "tip",
            text: "OSHA's rule of thumb: start with a shade too dark to see the weld zone, then go lighter until you can see clearly, but never below the minimum.",
          },
          {
            type: "paragraph",
            text: "For your skin, wear flame-resistant clothing: cotton or wool, or FR-rated work wear, with long sleeves and no frayed edges. Synthetic fabrics like polyester melt into burns. Add a leather jacket or sleeves, leather gloves and boots, and keep pant cuffs and shirt pockets closed so sparks can't land in them.",
          },
          {
            type: "knowledge-check",
            question: "You're MIG welding at about 120 amps. What's the lowest shade OSHA allows?",
            options: ["Shade 3", "Shade 5", "Shade 8", "Shade 10"],
            correctIndex: 3,
            explanation: "For MIG and flux-core from 60 to 160 amps, OSHA's minimum is shade 10, and ANSI/AWS suggests 11.",
            optionRationales: [
              "That's for light oxygen cutting.",
              "Far too light for arc welding.",
              "That's the minimum for stick at this range, not MIG.",
              "Correct.",
            ],
          },
        ],
      },
      {
        heading: "Fumes and electric shock",
        blocks: [
          {
            type: "paragraph",
            text: "Welding smoke is metal vaporized by the arc, plus gases from the shielding and from any coating on the metal. Short exposure can irritate the eyes, nose and throat and cause dizziness and nausea. Years of exposure can damage the lungs and cause cancer. What's in the fume depends on what you're welding.",
          },
          {
            type: "table",
            caption: "Fume hazards by material",
            columns: ["Material", "What's in the fume", "Why it matters"],
            rows: [
              ["Stainless steel", "Hexavalent chromium", "Can cause cancer. OSHA's limit is 5 micrograms per cubic meter over 8 hours."],
              ["Many steels and rods", "Manganese", "Long exposure can cause Parkinson's-like symptoms."],
              ["Galvanized (zinc-coated) steel", "Zinc oxide", "Metal fume fever: flu-like chills, fever and aches."],
              ["Painted or oily metal", "Burned coatings and solvents", "Toxic gases. Clean coatings off before welding."],
            ],
          },
          {
            type: "list",
            items: [
              "Keep your head out of the plume. Position yourself so the smoke rises away from your face.",
              "Use local exhaust, like a fume extractor or a fume-extracting gun, close to the arc.",
              "Clean paint, oil, galvanizing and solvent residue off the weld area first.",
              "Wear a respirator when ventilation and work practices aren't enough. Your employer has to evaluate that.",
            ],
          },
          {
            type: "paragraph",
            text: "Welding machines can shock you. Keep gloves and clothing dry, don't weld standing in water or on wet ground without insulation, inspect cables for damaged insulation, and never wrap a welding cable around your body. Turn the machine off before working on it or changing its connections.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Safe or unsafe?",
            prompt: "Sort each practice.",
            buckets: [
              { id: "safe", label: "Safe" },
              { id: "unsafe", label: "Unsafe" },
            ],
            items: [
              { id: "1", text: "Grinding the galvanizing off before welding", bucket: "safe" },
              { id: "2", text: "Welding in a polyester hoodie", bucket: "unsafe" },
              { id: "3", text: "Positioning the fume extractor nozzle close to the arc", bucket: "safe" },
              { id: "4", text: "Leaning over the work with your face in the smoke", bucket: "unsafe" },
              { id: "5", text: "Wearing wet leather gloves while stick welding", bucket: "unsafe" },
              { id: "6", text: "Setting up screens so passers-by don't see the arc", bucket: "safe" },
            ],
          },
          {
            type: "knowledge-check",
            question: "A welder feels like he has the flu, with chills and a fever, the evening after welding galvanized pipe all day. What's the likely cause?",
            options: [
              "Arc eye",
              "Metal fume fever from zinc oxide fume",
              "Electric shock",
              "Hexavalent chromium",
            ],
            correctIndex: 1,
            explanation: "Welding galvanized steel releases zinc oxide fume, which causes metal fume fever. Removing the coating and using exhaust prevents it.",
            optionRationales: [
              "Arc eye affects the eyes, not the whole body.",
              "Correct.",
              "Shock causes immediate effects, not a fever that night.",
              "Chromium fume comes mainly from stainless steel.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Gear up on paper first." },
      {
        type: "list",
        ordered: true,
        items: [
          "Look up an auto-darkening welding helmet. What shade range does it offer, and does it cover the jobs in the table?",
          "Check the labels on your work clothes. Which would be safe for welding, and which would melt?",
          "Find the safety data sheet for an E7018 electrode online and read the section on fume hazards.",
        ],
      },
    ],
  },
  {
    slug: "fire-watch-and-hot-work",
    title: "Fire Watch, Hot Work and Gas Cylinders",
    description:
      "Sparks travel farther than you'd think and fires can smolder for an hour. Learn the hot work rules and how to handle compressed gas cylinders.",
    duration: "20 min",
    objectives: [
      "Prepare an area for hot work",
      "Explain the job of a fire watch and how long it lasts",
      "Store and handle oxygen and fuel gas cylinders safely",
      "Explain what a hot work permit is for",
    ],
    sections: [
      {
        heading: "Preparing for hot work",
        blocks: [
          {
            type: "scenario",
            role: "The shop is sending a welder to repair a steel beam bracket in the basement of an old house in Hempstead. You're going as the fire watch.",
            text: "The basement has a wood ceiling, cardboard boxes against one wall and a gap in the floor where sparks could fall into a crawl space.",
            task: "Get the space ready and know your job while the welding happens.",
          },
          {
            type: "paragraph",
            text: "Hot work means any work that makes sparks, flame or heat: welding, cutting, brazing, grinding. Sparks and slag can fly 35 feet or more and fall through cracks into places you can't see. OSHA's rule is to move combustibles at least 35 feet away where you can. Where you can't, cover them with fire-resistant blankets or shield them, and close off openings in floors and walls.",
          },
          {
            type: "paragraph",
            text: "A fire watch is required when welding where more than a minor fire could start, or where combustibles, wall and floor openings, or hidden spaces are nearby. The fire watch has an extinguisher ready, watches for sparks and fires during the work, and stays for at least half an hour after the welding is done, because fires often start smoldering out of sight and flare up later. Many sites and permits require longer.",
          },
          {
            type: "worked-example",
            title: "Setting up the basement",
            task: "Prepare the basement for welding on the beam bracket.",
            steps: [
              {
                move: "Move the cardboard boxes out of the basement, or at least 35 feet away.",
                why: "The easiest fire to prevent is the one with nothing to burn.",
              },
              {
                move: "Cover the wood ceiling around the work with a welding blanket.",
                why: "You can't move the ceiling, so protect it.",
              },
              {
                move: "Cover the gap in the floor so sparks can't drop into the crawl space.",
                why: "Hidden spaces are where smoldering fires start and grow unseen.",
              },
              {
                move: "Set a charged extinguisher within reach and confirm everyone knows how to get out.",
                why: "The fire watch has to be able to act in seconds.",
              },
              {
                move: "Watch during the work, and stay at least 30 minutes after, checking the ceiling, floor and crawl space.",
                why: "Smoldering fires show up after the welder has packed up.",
              },
            ],
            result: "A protected work area and a fire watch that stays until the risk has passed.",
            takeaway: "Move it, cover it, close the gaps, extinguisher ready, and watch for at least half an hour after.",
          },
          {
            type: "knowledge-check",
            question: "The welding is finished. How long does the fire watch stay, at minimum, under OSHA's rule?",
            options: ["Until the welder leaves", "5 minutes", "At least half an hour", "Until the next morning"],
            correctIndex: 2,
            explanation: "OSHA requires the fire watch to be maintained at least a half hour after welding or cutting is complete. Some permits require longer.",
            optionRationales: [
              "Fires often start after the welder leaves.",
              "Too short to catch a smoldering fire.",
              "Correct.",
              "Not required by OSHA, though a site may set a longer watch.",
            ],
          },
        ],
      },
      {
        heading: "Cylinders and permits",
        blocks: [
          {
            type: "paragraph",
            text: "Oxy-fuel cutting and welding use two cylinders: oxygen and a fuel gas such as acetylene. A cylinder is a pressure vessel, and if its valve breaks off it can become a projectile. Oxygen makes anything burn hotter and faster, and must never touch oil or grease.",
          },
          {
            type: "list",
            items: [
              "Keep cylinders upright and secured, chained or strapped, so they can't fall.",
              "Keep valve protection caps on whenever a cylinder isn't in use, including when moving it.",
              "Store acetylene valve end up.",
              "In storage, keep oxygen at least 20 feet from fuel gas cylinders, or separate them with a noncombustible barrier at least 5 feet high with a half-hour fire rating.",
              "Never use oxygen to blow off clothing or dust, and keep oil and grease away from oxygen fittings.",
            ],
          },
          {
            type: "paragraph",
            text: "Many job sites and buildings require a hot work permit before anyone welds or cuts. The permit is a checklist signed before work starts: combustibles moved or covered, extinguisher in place, fire watch assigned, sprinklers and detectors handled as the building requires. It makes sure someone checked the area instead of assuming.",
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "Hot work from start to finish",
            prompt: "Put the steps in order.",
            items: [
              { id: "a", text: "Get the hot work permit" },
              { id: "b", text: "Move or cover combustibles and close openings" },
              { id: "c", text: "Place an extinguisher and assign the fire watch" },
              { id: "d", text: "Weld or cut" },
              { id: "e", text: "Fire watch stays at least 30 minutes after" },
              { id: "f", text: "Close out the permit" },
            ],
          },
          {
            type: "knowledge-check",
            question: "In storage, how must oxygen cylinders be separated from acetylene cylinders?",
            options: [
              "They can be chained together",
              "At least 20 feet apart, or a noncombustible barrier at least 5 feet high with a half-hour fire rating",
              "At least 5 feet apart",
              "Only in separate buildings",
            ],
            correctIndex: 1,
            explanation: "OSHA requires 20 feet of separation or a 5-foot-high noncombustible barrier rated for at least half an hour.",
            optionRationales: [
              "Stored oxygen and fuel gas must be separated.",
              "Correct.",
              "5 feet is the barrier height, not the distance.",
              "A barrier or 20 feet in the same area is allowed.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Think like a fire watch." },
      {
        type: "list",
        ordered: true,
        items: [
          "Pick a room or garage you know and list everything that would need to move or be covered before welding there.",
          "Find a sample hot work permit online and list the items it asks you to check.",
          "Look at how cylinders are stored at a welding supply store or gas station. Are they secured and capped?",
        ],
      },
    ],
  },
];
