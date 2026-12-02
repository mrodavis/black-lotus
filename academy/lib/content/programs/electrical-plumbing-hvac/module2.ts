import { Lesson } from "@/types/lesson";

/**
 * Electrical, Plumbing & HVAC, Module 2: Residential plumbing systems.
 *
 * Checked December 2026:
 * - Drain slope: 1/4 inch per foot for pipe 2-1/2 inches and smaller, 1/8
 *   inch per foot for 3 to 6 inches (ICC, 2018 IPC Essentials, Table 5-2;
 *   IRC P3005.3 uses the same values).
 * - Trap seal not less than 2 and not more than 4 inches (IRC P3201.2);
 *   S-traps are prohibited (IRC P3201.5).
 * - Static water pressure not greater than 80 psi, otherwise a pressure-
 *   reducing valve (IRC P2903.3.1).
 * - EPA, "Use of Lead Free Pipes, Fittings, Fixtures, Solder, and Flux":
 *   lead free means a weighted average of 0.25% lead on wetted surfaces,
 *   and 0.2% lead for solder and flux (Reduction of Lead in Drinking Water
 *   Act, 2011).
 * - ICC Building Safety Journal, "Water heater safety in the International
 *   Codes" (2018 IPC 504.6 / IRC P2804.6.1): relief valve discharge pipe not
 *   smaller than the valve outlet, terminates not more than 6 inches above
 *   the floor or receptor, no valves or tees, no threads at the end, drains
 *   by gravity, rated 100 psi at 180°F.
 * - CPSC "Tap Water Scalds" (5098): set water heaters to 120°F; water at
 *   140°F can burn in about six seconds.
 */

export const m2: Lesson[] = [
  {
    slug: "supply-and-dwv",
    title: "Supply, Drain, Waste and Vent",
    description:
      "A house has two plumbing systems that never touch: one that brings clean water in under pressure, and one that carries waste out by gravity.",
    duration: "22 min",
    objectives: [
      "Explain the difference between the supply system and the DWV system",
      "Explain why drain lines slope and what the vent pipes do",
      "Work out the drop of a drain line over a given run",
      "Explain how a trap stops sewer gas",
    ],
    sections: [
      {
        heading: "Water in, waste out",
        blocks: [
          {
            type: "scenario",
            role: "Luis Ferreira, the licensed plumber on Harborline's service crew, takes you into the basement of a split-level in Merrick.",
            text: "He points at the ceiling. \"Copper, PEX, PVC, cast iron. In ten minutes I want you to tell me which pipes bring water in, which ones take it away, and which ones carry nothing at all.\"",
            task: "Learn to trace a house's plumbing by what each pipe does.",
          },
          {
            type: "paragraph",
            text: "The supply system brings clean water into the house under pressure, from the city main or a well. It comes through a meter and a main shutoff, splits into cold lines, and sends one line to the water heater, which feeds the hot lines. Because supply water is under pressure, the pipes can run up, down and sideways. Under the residential code, static pressure in the house can't be more than 80 psi; above that, a pressure-reducing valve is required.",
          },
          {
            type: "paragraph",
            text: "The drain, waste and vent (DWV) system takes used water out. It has no pressure. Everything moves by gravity, so every horizontal drain has to slope downhill toward the sewer or septic tank. DWV pipe is much bigger than supply pipe: a supply line to a sink might be 1/2 inch, while the sink's drain is 1-1/2 inches and the main building drain is usually 3 or 4 inches.",
          },
          {
            type: "table",
            caption: "Supply and DWV side by side",
            columns: ["", "Supply", "DWV"],
            rows: [
              ["What it carries", "Clean water", "Waste water and air"],
              ["What moves it", "Pressure", "Gravity"],
              ["Typical sizes in a house", "1/2 to 1 inch", "1-1/2 to 4 inches"],
              ["Common materials", "Copper, PEX, CPVC", "PVC, ABS, cast iron"],
              ["Has to slope?", "No", "Yes, every horizontal run"],
            ],
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Supply or DWV?",
            prompt: "Sort each part into the system it belongs to.",
            buckets: [
              { id: "supply", label: "Supply" },
              { id: "dwv", label: "DWV" },
            ],
            items: [
              { id: "1", text: "Water meter", bucket: "supply" },
              { id: "2", text: "P-trap under a sink", bucket: "dwv" },
              { id: "3", text: "Pressure-reducing valve", bucket: "supply" },
              { id: "4", text: "Vent pipe through the roof", bucket: "dwv" },
              { id: "5", text: "Main shutoff valve", bucket: "supply" },
              { id: "6", text: "Cleanout plug", bucket: "dwv" },
              { id: "7", text: "1/2-inch PEX to a shower valve", bucket: "supply" },
              { id: "8", text: "4-inch building drain", bucket: "dwv" },
            ],
          },
          {
            type: "knowledge-check",
            question: "Why can a supply line run uphill but a drain line can't?",
            options: [
              "Supply pipe is made of stronger material",
              "Supply water is pushed by pressure, while drains rely on gravity alone",
              "Drain lines are too big to bend",
              "The code doesn't allow supply lines to slope",
            ],
            correctIndex: 1,
            explanation: "Water pressure pushes supply water wherever the pipe goes. Waste has no pressure behind it, so it only moves downhill.",
            optionRationales: [
              "Material isn't the reason. It's what moves the water.",
              "Correct.",
              "Size isn't what stops drains from running uphill.",
              "Supply lines can run in any direction.",
            ],
          },
        ],
      },
      {
        heading: "Slope, vents and traps",
        blocks: [
          {
            type: "paragraph",
            text: "A drain has to slope enough to carry solids along with the water, but the minimum is set by the code. The usual rule, used by both the International Plumbing Code and the International Residential Code, depends on pipe size.",
          },
          {
            type: "table",
            caption: "Minimum slope of horizontal drains",
            columns: ["Pipe size", "Minimum slope"],
            rows: [
              ["2-1/2 inches and smaller", "1/4 inch per foot"],
              ["3 to 6 inches", "1/8 inch per foot"],
            ],
          },
          {
            type: "worked-example",
            title: "How much drop does the line need?",
            task: "A 2-inch laundry drain runs 18 feet across the basement ceiling to the main stack. How much lower does the far end have to be?",
            steps: [
              {
                move: "Find the slope for the pipe size: 2 inches is under 2-1/2, so 1/4 inch per foot.",
                why: "Smaller pipe needs more slope to keep waste moving.",
              },
              {
                move: "Multiply: 18 feet × 1/4 inch = 4-1/2 inches.",
                why: "Slope times length gives the total drop.",
              },
              {
                move: "Check that 4-1/2 inches of drop fits between the starting point and where the line has to tie in.",
                why: "Running out of room is the most common drain-layout problem. Plan the drop before you cut anything.",
              },
            ],
            result: "The stack end of the line sits 4-1/2 inches lower than the laundry end.",
            takeaway: "Slope × run = drop. Plan it before you hang the first strap.",
          },
          {
            type: "paragraph",
            text: "Every fixture has a trap, a U-shaped bend that stays full of water. That water is called the trap seal, and it blocks sewer gas from coming back into the house. The code requires a seal of at least 2 inches and no more than 4 inches. S-shaped traps are not allowed, because water rushing down the drain can siphon them dry.",
          },
          {
            type: "paragraph",
            text: "Vents are the pipes that carry nothing but air. They connect the drain system to the outside, usually through the roof. When water runs down a drain it pushes air ahead and pulls air behind. Without a vent, that suction would pull the water out of the traps. Vents let air in so the traps keep their seal, and they carry sewer gas safely out above the roof.",
          },
          {
            type: "key-terms",
            terms: [
              { term: "Trap seal", definition: "The water standing in a trap that blocks sewer gas. 2 to 4 inches deep." },
              { term: "Stack", definition: "A vertical drain or vent pipe that runs through one or more floors." },
              { term: "Cleanout", definition: "A removable plug that gives access to clear a blockage." },
              { term: "Building drain", definition: "The lowest horizontal drain inside the building, which carries everything to the sewer or septic line." },
            ],
          },
          {
            type: "knowledge-check",
            question: "A customer smells sewer gas from a guest bathroom shower that nobody has used in months. What is the most likely cause?",
            options: [
              "The supply pressure is too high",
              "The trap seal has evaporated, so nothing is blocking sewer gas",
              "The water heater is set too hot",
              "The drain has too much slope",
            ],
            correctIndex: 1,
            explanation: "Trap water evaporates when a fixture sits unused. Running water for a minute refills the trap and usually stops the smell.",
            optionRationales: [
              "Supply pressure doesn't affect sewer gas.",
              "Correct.",
              "The water heater has nothing to do with drain odors.",
              "Slope affects how waste moves, not whether gas gets through a full trap.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Trace your own plumbing." },
      {
        type: "list",
        ordered: true,
        items: [
          "Find the main water shutoff and the water meter where you live. Know how to close it in an emergency.",
          "Look under a sink. Identify the supply lines, the shutoff valves, the trap and the drain.",
          "Work out the drop for a 3-inch drain running 24 feet, and for a 1-1/2-inch drain running 10 feet.",
        ],
      },
    ],
  },
  {
    slug: "pipe-materials-and-joining",
    title: "Pipe Materials and Joining",
    description:
      "Copper, PEX, PVC, ABS and cast iron: what each is for, how each is joined, and the lead rules for drinking water.",
    duration: "22 min",
    objectives: [
      "Identify the common supply and DWV pipe materials",
      "Tell copper types K, L and M apart",
      "Explain what \"lead free\" means for plumbing products",
      "Describe the steps to solder a copper joint",
    ],
    sections: [
      {
        heading: "What the pipe is made of",
        blocks: [
          {
            type: "scenario",
            role: "Luis hands you a list for the supply house.",
            text: "It says: \"10 ft 3/4 L, 1/2 PEX-A 100 ft coil, 2 in PVC DWV 20 ft, primer and cement, lead-free solder.\" The counter person asks if you want type M instead of L because it's cheaper.",
            task: "Know what you're buying and why the list says what it says.",
          },
          {
            type: "table",
            caption: "Common residential pipe",
            columns: ["Material", "Used for", "How it's joined"],
            rows: [
              ["Copper", "Water supply", "Soldered, press fittings, or push-to-connect fittings"],
              ["PEX (cross-linked polyethylene)", "Water supply", "Crimp or clamp rings, expansion fittings, push-to-connect"],
              ["CPVC", "Water supply, hot and cold", "Solvent cement"],
              ["PVC (white)", "Drains and vents", "Primer and solvent cement"],
              ["ABS (black)", "Drains and vents", "ABS cement"],
              ["Cast iron", "Drains, especially older houses and where noise matters", "No-hub couplings with bands"],
            ],
          },
          {
            type: "paragraph",
            text: "Copper tube for water comes in three common wall thicknesses, and each is printed in its own color. Type K (green) has the thickest wall and is used underground. Type L (blue) is the everyday choice for supply lines in a house. Type M (red) is the thinnest and cheapest. Some jurisdictions and many plumbers prefer L, and the plumber's list is the plumber's call, so don't substitute without asking.",
          },
          {
            type: "paragraph",
            text: "Anything that carries drinking water has to be lead free. Under the Safe Drinking Water Act, as tightened by the Reduction of Lead in Drinking Water Act in 2011, \"lead free\" means pipe, fittings and fixtures with a weighted average of no more than 0.25 percent lead on the surfaces that touch water, and solder and flux with no more than 0.2 percent lead. Old 50/50 lead solder still turns up in toolboxes. It can't be used on water lines.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Match the pipe to the job",
            prompt: "Match each material to where you'd normally find it.",
            items: [
              { id: "1", text: "Type K copper", match: "Underground water service" },
              { id: "2", text: "Type L copper", match: "Everyday water supply in a house" },
              { id: "3", text: "PEX", match: "Flexible supply runs through walls and joists" },
              { id: "4", text: "PVC", match: "Plastic drain and vent lines" },
              { id: "5", text: "Cast iron", match: "Older drain stacks, or quieter drains" },
            ],
          },
          {
            type: "knowledge-check",
            question: "The counter person offers type M copper instead of the type L on your list. What should you do?",
            options: [
              "Take the M, since it's cheaper and it's all copper",
              "Stick with L or call the plumber, because L has a thicker wall and the plumber chose it",
              "Switch to type K, since thicker is always better",
              "Buy PVC instead, since it's even cheaper",
            ],
            correctIndex: 1,
            explanation: "Wall thickness matters for durability and sometimes for local code. Substituting material is the plumber's decision, not the helper's.",
            optionRationales: [
              "M has a thinner wall. The plumber may have chosen L on purpose.",
              "Correct.",
              "K costs more and isn't what was ordered.",
              "PVC isn't used for water supply inside a house.",
            ],
          },
        ],
      },
      {
        heading: "Making joints that don't leak",
        blocks: [
          {
            type: "paragraph",
            text: "Each material has its own joining method, and most leaks come from skipping a step. Plastic DWV joints are glued: PVC gets a primer that softens the surface and then solvent cement, which fuses the pipe and fitting together. ABS uses its own cement and no primer. PEX is joined mechanically with rings or fittings made for that type of PEX. Copper is soldered (plumbers say \"sweated\") or joined with press fittings using a press tool.",
          },
          {
            type: "worked-example",
            title: "Sweating a 1/2-inch copper joint",
            task: "Solder a coupling onto a length of 1/2-inch type L copper.",
            steps: [
              {
                move: "Cut the tube square with a tubing cutter, then ream the burr off the inside edge.",
                why: "A burr disturbs water flow and wears through the pipe over time. A square cut seats fully in the fitting.",
              },
              {
                move: "Clean the outside of the tube end and the inside of the fitting until they're bright, with emery cloth and a fitting brush.",
                why: "Solder won't stick to oxidized or dirty copper.",
              },
              {
                move: "Brush a thin coat of flux on both cleaned surfaces and push the joint together.",
                why: "Flux keeps the copper clean as it heats and helps the solder flow.",
              },
              {
                move: "Set a heat shield behind the joint, then heat the fitting, not the solder, with the torch.",
                why: "The shield protects the framing. Solder flows toward heat, so the fitting has to be hot enough to melt it on contact.",
              },
              {
                move: "Touch lead-free solder to the joint opposite the flame and let it draw in all the way around.",
                why: "Capillary action pulls melted solder into the gap between tube and fitting.",
              },
              {
                move: "Wipe the joint while it's warm, let it cool on its own, and stay with it for a while to watch for smoldering.",
                why: "Wiping removes extra flux. Torches start fires in walls that show up after the crew has moved on.",
              },
            ],
            result: "A clean, fully filled joint, and no scorched framing.",
            takeaway: "Cut square, clean bright, flux, heat the fitting, feed the solder, then watch for fire.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Keep a fire extinguisher within reach whenever you're using a torch. On commercial jobs you'll often need a hot work permit and a fire watch.",
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "Sweat a joint",
            prompt: "Put the soldering steps in order.",
            items: [
              { id: "a", text: "Cut the tube square" },
              { id: "b", text: "Ream the burr" },
              { id: "c", text: "Clean tube and fitting until bright" },
              { id: "d", text: "Apply flux and assemble" },
              { id: "e", text: "Heat the fitting" },
              { id: "f", text: "Feed solder into the joint" },
              { id: "g", text: "Wipe and let it cool" },
            ],
          },
          {
            type: "knowledge-check",
            question: "Solder keeps balling up and dripping off a joint instead of flowing in. What's the most likely cause?",
            options: [
              "The solder is lead free",
              "The copper wasn't cleaned or fluxed, or the fitting isn't hot enough",
              "Type L copper can't be soldered",
              "The torch is too close to the solder",
            ],
            correctIndex: 1,
            explanation: "Solder flows into clean, fluxed copper that's hot enough to melt it. Dirty copper or a cold fitting makes it bead up.",
            optionRationales: [
              "Lead-free solder flows fine when the joint is prepared right.",
              "Correct.",
              "All three types of copper tube are soldered every day.",
              "You heat the fitting, not the solder. Melting the solder with the flame is the mistake, not the cause.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Look closely at real pipe." },
      {
        type: "list",
        ordered: true,
        items: [
          "Visit a home center plumbing aisle. Find copper tube and read the printing to identify its type.",
          "Find three kinds of PEX fittings (crimp, expansion, push-to-connect) and note which PEX type each works with.",
          "Look at the PVC primer and cement labels and write down the safety warnings.",
        ],
      },
    ],
  },
  {
    slug: "fixtures-traps-water-heaters",
    title: "Fixtures, Backflow and Water Heaters",
    description:
      "How clean water is kept from being contaminated, and how to tell a safe water heater installation from a dangerous one.",
    duration: "22 min",
    objectives: [
      "Explain backflow and how an air gap prevents it",
      "Explain what the temperature and pressure relief valve does",
      "Check a relief valve discharge pipe against the code rules",
      "Explain why water heaters are usually set to 120°F",
    ],
    sections: [
      {
        heading: "Keeping clean water clean",
        blocks: [
          {
            type: "scenario",
            role: "On a remodel in Oceanside, the homeowner wants a hose sprayer clipped into the laundry sink so it hangs down into the basin.",
            text: "Luis shakes his head and starts talking about backflow. You're not sure why a sprayer in a sink is a problem.",
            task: "Understand why the supply system has to be protected from what's in the fixtures.",
          },
          {
            type: "paragraph",
            text: "Backflow is water flowing backward from a fixture into the drinking water supply. It happens when supply pressure drops, for example when the city opens a hydrant or a main breaks, and the drop pulls water back into the pipes. If a hose or sprayer is sitting in a sink full of dirty water, chemicals or detergent, that water can be pulled right into the house's supply.",
          },
          {
            type: "paragraph",
            text: "The simplest protection is an air gap: open air between the end of the faucet and the highest level water can reach in the fixture. Nothing can be siphoned back across open air. That's why faucet spouts sit above the rim of the sink. Where an air gap isn't practical, such as a hose bib or a boiler fill line, the code calls for a backflow preventer, like a vacuum breaker or a reduced-pressure valve, chosen by how hazardous the connection is.",
          },
          {
            type: "key-terms",
            terms: [
              { term: "Backflow", definition: "Water flowing backward into the potable supply." },
              { term: "Back-siphonage", definition: "Backflow caused by a drop in supply pressure that pulls water backward." },
              { term: "Air gap", definition: "Open vertical space between a water outlet and the flood level of a fixture. At least twice the diameter of the outlet opening." },
              { term: "Flood level rim", definition: "The top edge of a fixture, where water would spill over." },
              { term: "Potable water", definition: "Water that is safe to drink." },
            ],
          },
          {
            type: "knowledge-check",
            question: "Why is a sprayer hanging down into a laundry sink a problem?",
            options: [
              "It will scratch the sink",
              "If supply pressure drops, dirty water in the sink can be siphoned back into the drinking water",
              "It raises the water pressure",
              "Laundry sinks can't have sprayers at all",
            ],
            correctIndex: 1,
            explanation: "With the sprayer below the flood level rim there's no air gap. A pressure drop could pull contaminated water back through it.",
            optionRationales: [
              "Scratches aren't the concern.",
              "Correct.",
              "It doesn't change pressure. The risk is backward flow.",
              "Sprayers are fine when they're installed with proper backflow protection.",
            ],
          },
        ],
      },
      {
        heading: "Water heater safety",
        blocks: [
          {
            type: "paragraph",
            text: "A tank water heater holds dozens of gallons of hot water under pressure. If the controls failed and the burner or element kept heating, temperature and pressure would keep rising until the tank burst. The temperature and pressure relief valve, or T&P valve, is what prevents that. It opens and dumps water if the temperature or pressure gets too high, and it has to drain somewhere safe.",
          },
          {
            type: "table",
            caption: "Rules for the T&P discharge pipe (IPC 504.6 and IRC P2804.6.1, as summarized by the ICC)",
            columns: ["Rule", "Why"],
            rows: [
              ["Not smaller than the valve outlet, full size all the way", "A restricted pipe can't relieve pressure fast enough"],
              ["Ends no more than 6 inches above the floor, a floor drain or a receptor", "Scalding water is aimed down, away from people"],
              ["No valve and no tee anywhere on it", "Nobody can shut it off or tie anything else into it"],
              ["No threads on the open end", "So nobody can cap it"],
              ["Drains by gravity, with no sags or traps", "Water can't sit in the pipe and block it"],
              ["Material rated at least 100 psi at 180°F", "It has to survive the water it carries"],
            ],
          },
          {
            type: "paragraph",
            text: "Temperature is a safety setting too. The Consumer Product Safety Commission recommends setting water heaters to 120°F. At 140°F, water can cause a serious burn in about six seconds, and young children and older adults are most at risk.",
          },
          {
            type: "worked-example",
            title: "Checking a water heater install",
            task: "Look over a gas water heater in a basement and note anything that wouldn't pass.",
            steps: [
              {
                move: "Follow the T&P discharge pipe from the valve to its end.",
                why: "You find that it ends 18 inches above the floor with a threaded adapter on the end. Both are violations.",
              },
              {
                move: "Check for any valve or tee on the discharge pipe.",
                why: "There's none. Good.",
              },
              {
                move: "Look for sags or high spots that could trap water.",
                why: "It runs straight down. Good.",
              },
              {
                move: "Read the thermostat setting on the gas valve.",
                why: "It's turned to the highest mark. Recommend about 120°F to the customer.",
              },
              {
                move: "Write it up for the plumber, without touching the gas controls or venting yourself.",
                why: "Gas piping, venting and combustion air are licensed work. Your job is to spot and report.",
              },
            ],
            result: "Two code problems and a scald risk reported clearly to the licensed plumber.",
            takeaway: "Follow the discharge pipe end to end, check the temperature, and report what you find.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Pass or fail?",
            prompt: "Sort each T&P discharge pipe detail.",
            buckets: [
              { id: "pass", label: "Meets the rule" },
              { id: "fail", label: "Fails the rule" },
            ],
            items: [
              { id: "1", text: "Ends 4 inches above a floor drain", bucket: "pass" },
              { id: "2", text: "Has a ball valve so it can be shut off", bucket: "fail" },
              { id: "3", text: "Same size as the valve outlet all the way down", bucket: "pass" },
              { id: "4", text: "Threaded cap on the end to stop drips", bucket: "fail" },
              { id: "5", text: "Runs uphill to an exterior wall", bucket: "fail" },
              { id: "6", text: "Serves only this one relief valve", bucket: "pass" },
            ],
          },
          {
            type: "knowledge-check",
            question: "The T&P valve is dripping, so the homeowner wants to cap the discharge pipe. What do you tell him?",
            options: [
              "Capping it is fine if the drip is small",
              "Never cap it. A dripping T&P valve is a warning that something needs to be checked, and a capped valve can't protect the tank",
              "Turn the temperature to the highest setting to stop the drip",
              "Replace the discharge pipe with a smaller one",
            ],
            correctIndex: 1,
            explanation: "The valve may be worn, or it may be relieving real excess pressure, such as from thermal expansion. Either way it needs a plumber, not a cap.",
            optionRationales: [
              "Capping a relief valve removes the tank's last line of protection.",
              "Correct.",
              "A higher temperature makes the problem worse and adds scald risk.",
              "The pipe has to stay full size.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Inspect a real water heater, without touching any controls." },
      {
        type: "list",
        ordered: true,
        items: [
          "Find the water heater where you live. Read its label for capacity and fuel type.",
          "Follow the T&P discharge pipe and check it against the six rules in the table.",
          "Look for an air gap at a kitchen or bathroom faucet, and find any hose connections with a vacuum breaker.",
        ],
      },
    ],
  },
];
