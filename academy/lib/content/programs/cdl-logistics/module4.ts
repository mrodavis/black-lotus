import { Lesson } from "@/types/lesson";

/**
 * CDL & Logistics, Module 4: Hauling and junk removal operations.
 *
 * Checked December 2026:
 * - One cubic yard = 27 cubic feet. Normal-weight concrete weighs roughly
 *   4,000 pounds (about two tons) per cubic yard.
 * - 49 CFR 393.110: minimum tiedowns for articles not blocked against
 *   forward movement: one for 5 ft or less and 1,100 lb or less; two for 5
 *   ft or less over 1,100 lb, or over 5 ft up to 10 ft; two plus one per
 *   additional 10 ft. 49 CFR 393.106: aggregate working load limit at least
 *   half the weight of the cargo.
 * - NY Vehicle and Traffic Law 380-a: open trucks and trailers carrying
 *   loose substances on a public highway must be covered so nothing can
 *   fall or blow out, unless the load is arranged so it can't.
 * - NYS DEC Electronic Waste Recycling page: the Electronic Equipment
 *   Recycling and Reuse Act requires manufacturers to provide free
 *   recycling to most consumers; covered equipment includes computers,
 *   peripherals, TVs, small servers and small electronic equipment. Waste
 *   Dive (2014): consumer disposal ban took effect January 1, 2015.
 * - EPA Section 608 Appliance Disposal page: the final disposer of
 *   refrigerators, freezers, window AC units and dehumidifiers is responsible
 *   for recovering the refrigerant; if someone else recovered it, the final
 *   disposer needs a signed statement with that person's name and address
 *   and the date of recovery.
 * - Lifting guidance matches Construction Core Module 1.
 */

export const m4: Lesson[] = [
  {
    slug: "estimating-a-load",
    title: "Estimating a Load",
    description:
      "Junk removal is priced by how much of the truck a job fills. Learn to measure in cubic yards, and why heavy material runs out of weight before it runs out of space.",
    duration: "20 min",
    objectives: [
      "Convert cubic feet to cubic yards",
      "Work out how much a truck's cargo area holds",
      "Estimate a job's volume by measuring the piles",
      "Explain payload and why heavy debris limits a load by weight",
    ],
    sections: [
      {
        heading: "Measuring in cubic yards",
        blocks: [
          {
            type: "scenario",
            role: "Rosa sends you with Andre to give a customer in Seaford a price on cleaning out a two-car garage.",
            text: "The customer wants a number before you leave. Andre says, \"Tell me how much of the truck it'll take,\" and hands you a tape.",
            task: "Turn a messy garage into a number.",
          },
          {
            type: "paragraph",
            text: "Hauling volume is measured in cubic yards. A cubic yard is a cube 3 feet on each side, which is 27 cubic feet. To find cubic yards, multiply length × width × height in feet, then divide by 27. Dumpsters are sold the same way: a 20-yard dumpster holds 20 cubic yards.",
          },
          {
            type: "worked-example",
            title: "How much does the box truck hold?",
            task: "Harborline's box truck has a cargo area about 14 feet long, 7 feet wide and 7 feet high inside.",
            steps: [
              {
                move: "Multiply: 14 × 7 × 7 = 686 cubic feet.",
                why: "Length × width × height gives volume in cubic feet.",
              },
              {
                move: "Divide by 27: 686 ÷ 27 = about 25 cubic yards.",
                why: "27 cubic feet make one cubic yard.",
              },
              {
                move: "Note that a half truck is about 12 yards and a quarter is about 6.",
                why: "Many companies price by fractions of a truck. Knowing the yards behind each fraction lets you estimate fast.",
              },
            ],
            result: "The truck holds about 25 cubic yards.",
            takeaway: "Feet × feet × feet ÷ 27 = cubic yards.",
          },
          {
            type: "paragraph",
            text: "To estimate a job, mentally push everything into rough boxes and measure those. A pile 8 feet long, 4 feet wide and 4 feet high is 128 cubic feet, about 4.7 yards. Bulky items like sofas and mattresses take more space than you expect, because they don't stack tight. Prices come from the company's price list, never from a guess at the door.",
          },
          {
            type: "knowledge-check",
            question: "A pile of debris measures 9 feet long, 6 feet wide and 3 feet high. About how many cubic yards is it?",
            options: ["6", "18", "54", "162"],
            correctIndex: 0,
            explanation: "9 × 6 × 3 = 162 cubic feet. 162 ÷ 27 = 6 cubic yards.",
            optionRationales: [
              "Correct.",
              "That divides by 9 instead of 27.",
              "That's 9 × 6, ignoring height.",
              "That's cubic feet, not yards.",
            ],
          },
        ],
      },
      {
        heading: "Weight and payload",
        blocks: [
          {
            type: "paragraph",
            text: "A truck can fill up by weight before it fills up by space. Its payload is how much it can carry: the GVWR minus the empty weight. A box truck rated at 26,000 pounds that weighs about 16,000 pounds empty can carry about 10,000 pounds. Furniture and household junk are bulky but light. Concrete, dirt, brick, tile and roofing shingles are the opposite.",
          },
          {
            type: "table",
            caption: "Space or weight: which runs out first?",
            columns: ["Material", "Usually limited by"],
            rows: [
              ["Furniture, mattresses, boxes, household junk", "Space"],
              ["Yard waste and branches", "Space"],
              ["Concrete, brick, block, stone", "Weight (about two tons per cubic yard for concrete)"],
              ["Dirt, sand, gravel", "Weight"],
              ["Roofing shingles, tile, plaster", "Weight"],
            ],
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Space or weight?",
            prompt: "Sort each load by what will limit it first.",
            buckets: [
              { id: "space", label: "Fills the space first" },
              { id: "weight", label: "Hits the weight limit first" },
            ],
            items: [
              { id: "1", text: "A sectional sofa and three mattresses", bucket: "space" },
              { id: "2", text: "A broken-up concrete patio", bucket: "weight" },
              { id: "3", text: "Forty bags of leaves", bucket: "space" },
              { id: "4", text: "A tear-off of old roof shingles", bucket: "weight" },
              { id: "5", text: "An attic full of boxes and old toys", bucket: "space" },
              { id: "6", text: "Soil from a garden bed", bucket: "weight" },
            ],
          },
          {
            type: "knowledge-check",
            question: "The box truck can carry about 10,000 pounds. Concrete weighs about 4,000 pounds per cubic yard. How many cubic yards of concrete can it legally carry?",
            options: ["About 2-1/2", "About 10", "About 25", "As much as fits"],
            correctIndex: 0,
            explanation: "10,000 ÷ 4,000 = 2.5 cubic yards. That's about a tenth of the truck's space, which is why heavy debris is priced differently.",
            optionRationales: [
              "Correct.",
              "That treats each yard as 1,000 pounds.",
              "That's the truck's space, not its weight limit.",
              "Filling the box with concrete would put the truck far over its GVWR.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Practice estimating." },
      {
        type: "list",
        ordered: true,
        items: [
          "Measure a closet, a garage or a pile of stuff and work out its volume in cubic yards.",
          "Look up the GVWR and empty weight of a common 26-foot box truck and work out its payload.",
          "Estimate how many cubic yards a full-size sofa takes up, then check by measuring one.",
        ],
      },
    ],
  },
  {
    slug: "lifting-loading-securing",
    title: "Lifting, Loading and Securing",
    description:
      "Hauling is heavy work. Lift without getting hurt, load a truck so it drives safely, and keep the load from shifting or flying off.",
    duration: "22 min",
    objectives: [
      "Lift and move heavy items safely, alone or as a team",
      "Load a truck with the weight low, forward and balanced",
      "Secure cargo with the right number of tiedowns",
      "Explain New York's rule for covering loose loads",
    ],
    sections: [
      {
        heading: "Moving heavy things without getting hurt",
        blocks: [
          {
            type: "scenario",
            role: "The Seaford customer said yes. The garage holds a chest freezer, a treadmill, a workbench, dozens of boxes and a pile of broken patio pavers.",
            text: "Andre points at the freezer. \"Nobody carries that alone. And nobody lifts with their back.\"",
            task: "Get everything into the truck without anyone getting hurt.",
          },
          {
            type: "paragraph",
            text: "Back injuries are the most common way haulers get hurt. The basics are the same as on any job site: plan the path first, bend your knees and keep your back straight, keep the load close to your body, lift with your legs, and turn with your feet instead of twisting. If an item is heavy, awkward or bigger than you can see around, it's a team lift or a dolly job.",
          },
          {
            type: "list",
            items: [
              "Walk the path first: clear trip hazards, prop doors and measure tight spots.",
              "Use an appliance dolly with a strap for refrigerators, freezers and washers.",
              "On stairs, move one step at a time with a partner, and agree on every move before you make it.",
              "Wear gloves and safety-toe boots. Debris has nails, glass and sharp metal.",
              "Protect the customer's floors and door frames with runners and pads.",
            ],
          },
          {
            type: "knowledge-check",
            question: "What's the right way to move a chest freezer out of a garage?",
            options: [
              "One person carries it on their back",
              "Two people with an appliance dolly and strap, along a path cleared first",
              "Drag it across the floor",
              "Tip it on its side and roll it",
            ],
            correctIndex: 1,
            explanation: "Heavy, awkward items get a team and the right equipment, and the path is cleared before anyone lifts.",
            optionRationales: [
              "That's how backs get hurt.",
              "Correct.",
              "Dragging damages floors and strains backs.",
              "Rolling an appliance is uncontrolled and can injure someone.",
            ],
          },
        ],
      },
      {
        heading: "Loading the truck and securing the load",
        blocks: [
          {
            type: "paragraph",
            text: "How you load decides how the truck drives. Heavy items go in first, low and against the front wall of the box. Spread weight evenly side to side. Stand tall flat items like mattresses and tabletops against the walls, fill gaps with boxes and soft items, and build in sections from front to back, securing each section as you go. A load that can shift will shift the first time you brake hard.",
          },
          {
            type: "worked-example",
            title: "Loading the garage job",
            task: "Load the freezer, treadmill, workbench, boxes and pavers into the box truck.",
            steps: [
              {
                move: "Put the pavers in first, on the floor against the front wall, spread across the width.",
                why: "They're the heaviest thing on the job. Low and forward keeps the truck stable.",
              },
              {
                move: "Load the freezer and treadmill next, against the front, and strap them to the wall tracks.",
                why: "Heavy items stay forward and low, and straps keep them from sliding.",
              },
              {
                move: "Set the workbench on its side along one wall, then fill the gaps with boxes.",
                why: "Filling gaps keeps items from shifting into each other.",
              },
              {
                move: "Strap off the section, then load the lightest boxes last at the back.",
                why: "Building and securing in sections means nothing comes loose when you brake.",
              },
              {
                move: "Walk around the truck, close and latch the door, and check that nothing rests against it.",
                why: "A load leaning on the door can spill when it opens.",
              },
            ],
            result: "A load that's heavy in front, low, balanced side to side and strapped in sections.",
            takeaway: "Heavy, low and forward; fill the gaps; secure each section.",
          },
          {
            type: "paragraph",
            text: "Federal cargo securement rules apply to commercial vehicles. Articles that aren't blocked against moving forward need at least one tiedown if they're 5 feet long or less and weigh 1,100 pounds or less, two if they're heavier or up to 10 feet long, and one more for every additional 10 feet. The working load limits of all the tiedowns together must add up to at least half the weight of the cargo. On open trucks, New York law requires loose loads to be covered with a tarp or other cover so nothing can fall or blow out, unless the load is arranged so it can't.",
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "Load it right",
            prompt: "Put the loading steps in order.",
            items: [
              { id: "a", text: "Clear the path from the items to the truck" },
              { id: "b", text: "Load the heaviest items low against the front wall" },
              { id: "c", text: "Strap the heavy items in place" },
              { id: "d", text: "Fill gaps with boxes and soft items" },
              { id: "e", text: "Load the lightest items at the back" },
              { id: "f", text: "Check the load and close the door" },
            ],
          },
          {
            type: "knowledge-check",
            question: "You're hauling loose brush and branches in an open dump truck on a public road. What does New York law require?",
            options: [
              "Nothing, as long as you drive slowly",
              "Cover the load with a tarp or other cover so nothing can fall or blow out",
              "Only cover it on highways",
              "Cover it only if it's raining",
            ],
            correctIndex: 1,
            explanation: "Vehicle and Traffic Law 380-a requires open trucks carrying loose material to be covered so nothing falls or blows out.",
            optionRationales: [
              "Speed doesn't keep debris from blowing out.",
              "Correct.",
              "It applies on any public highway, which includes local roads.",
              "Weather doesn't change the rule.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Practice safe habits." },
      {
        type: "list",
        ordered: true,
        items: [
          "Practice the lifting steps with an empty box until they feel natural.",
          "Sketch a loading plan for a truck carrying a refrigerator, a sofa, ten boxes and a pile of bricks.",
          "Look at a ratchet strap's label and find its working load limit. How many would you need for a 1,200-pound load?",
        ],
      },
    ],
  },
  {
    slug: "disposal-and-the-customer",
    title: "Disposal, Recycling and the Customer",
    description:
      "Not everything can go to the transfer station. Learn what has to be recycled or handled separately, and how to run the job from walkthrough to sign-off.",
    duration: "22 min",
    objectives: [
      "Identify items that can't go in the trash in New York",
      "Explain the refrigerant rule for appliance disposal",
      "Sort a job's items to the right destination",
      "Run a customer walkthrough before and after the job",
    ],
    sections: [
      {
        heading: "Where it all goes",
        blocks: [
          {
            type: "scenario",
            role: "A basement cleanout in Massapequa includes a sofa, an old TV, a dehumidifier, a dresser in good shape, six half-empty paint cans and a pile of broken boxes.",
            text: "It would be fastest to throw everything in the truck and dump it all at the transfer station. Andre says that would get you fined, and turned away at the scale.",
            task: "Sort the load before it goes in the truck.",
          },
          {
            type: "paragraph",
            text: "Since January 1, 2015, New York has banned throwing covered electronics in the trash. That includes TVs, computers, monitors, printers and other small electronics. Under the state's Electronic Equipment Recycling and Reuse Act, manufacturers have to provide free recycling to most consumers, so there are drop-off programs for these items.",
          },
          {
            type: "paragraph",
            text: "Refrigerators, freezers, window air conditioners and dehumidifiers contain refrigerant. Federal rules make whoever finally disposes of the appliance responsible for getting the refrigerant recovered. If someone else recovered it, the final disposer needs a signed statement with that person's name and address and the date. Check how your company handles these appliances before one goes in the truck.",
          },
          {
            type: "paragraph",
            text: "Leftover paint, solvents, pesticides, pool chemicals, propane tanks and car batteries are household hazardous waste. They don't go in the truck with ordinary junk. Towns on Long Island run drop-off programs for them, and New York City's Department of Sanitation holds drop-off events. Furniture and household goods in good condition can often be donated, which keeps them out of the waste stream.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Sort the basement",
            prompt: "Send each item where it belongs.",
            buckets: [
              { id: "transfer", label: "Transfer station" },
              { id: "ewaste", label: "Electronics recycling" },
              { id: "refrig", label: "Refrigerant recovery first" },
              { id: "hhw", label: "Household hazardous waste program" },
              { id: "donate", label: "Donation" },
            ],
            items: [
              { id: "1", text: "Worn-out sofa", bucket: "transfer" },
              { id: "2", text: "Old tube TV", bucket: "ewaste" },
              { id: "3", text: "Dehumidifier", bucket: "refrig" },
              { id: "4", text: "Half-empty cans of oil-based paint", bucket: "hhw" },
              { id: "5", text: "Solid wood dresser in good shape", bucket: "donate" },
              { id: "6", text: "Broken cardboard boxes", bucket: "transfer" },
              { id: "7", text: "Laptop and printer", bucket: "ewaste" },
            ],
            explanation: "Check what your local transfer station accepts. Many recycle cardboard separately, and rules on paint vary by product and town.",
          },
          {
            type: "knowledge-check",
            question: "A customer wants an old window air conditioner hauled away. What has to happen before it's finally disposed of?",
            options: [
              "Nothing, it's just metal",
              "The refrigerant has to be recovered, and the final disposer needs proof of who did it and when",
              "Cut the copper lines to drain it",
              "Leave it out in the sun until the refrigerant evaporates",
            ],
            correctIndex: 1,
            explanation: "Refrigerant has to be recovered, not released. Cutting lines or letting it leak out is venting, which is illegal.",
            optionRationales: [
              "It holds refrigerant, which is regulated.",
              "Correct.",
              "Cutting the lines releases refrigerant into the air, which is illegal venting.",
              "Same problem: that's releasing it.",
            ],
          },
        ],
      },
      {
        heading: "The customer, start to finish",
        blocks: [
          {
            type: "paragraph",
            text: "Junk removal happens in people's homes, often during hard moments: a move, a death in the family, a house being sold. How you treat the customer and their things matters as much as how fast you load.",
          },
          {
            type: "worked-example",
            title: "Running the Massapequa job",
            task: "Handle the basement cleanout from arrival to sign-off.",
            steps: [
              {
                move: "Walk through with the customer and have them point to every item that's going.",
                why: "Never assume. The customer decides what leaves, not the crew.",
              },
              {
                move: "Confirm the price from the company's price list before anything moves, and get it in writing.",
                why: "A price agreed up front prevents arguments when the truck is full.",
              },
              {
                move: "Ask whether there's anything to keep, and check drawers, pockets and boxes as you go.",
                why: "Crews find cash, jewelry, photos and important papers. Hand everything you find to the customer.",
              },
              {
                move: "Protect floors and door frames, load carefully, and sort the items for their destinations.",
                why: "Damage to the home wipes out the value of the job.",
              },
              {
                move: "Sweep the area, do a final walkthrough with the customer, and get their sign-off.",
                why: "The customer sees the result and confirms nothing was missed or taken by mistake.",
              },
            ],
            result: "An empty basement, a happy customer, found items returned, and every item headed to the right place.",
            takeaway: "Walkthrough, price in writing, check for valuables, protect the home, clean up, sign-off.",
          },
          {
            type: "knowledge-check",
            question: "While emptying a dresser, you find an envelope of cash and old family photos. What do you do?",
            options: [
              "Throw the photos out, since the customer is getting rid of the dresser",
              "Give everything to the customer right away",
              "Keep the cash as a tip",
              "Leave it in the dresser for the transfer station",
            ],
            correctIndex: 1,
            explanation: "Anything personal or valuable you find goes straight to the customer. Getting rid of a dresser doesn't mean getting rid of what's inside.",
            optionRationales: [
              "Photos can't be replaced. The customer decides.",
              "Correct.",
              "That's theft.",
              "The customer may not know it's there.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Learn your local options." },
      {
        type: "list",
        ordered: true,
        items: [
          "Find the nearest electronics recycling drop-off and household hazardous waste program for your town or borough.",
          "Find out what your local transfer station charges and what it won't accept.",
          "Write a short script for the walkthrough you'd do with a customer before a cleanout.",
        ],
      },
    ],
  },
];
