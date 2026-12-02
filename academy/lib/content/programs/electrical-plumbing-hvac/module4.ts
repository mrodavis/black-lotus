import { Lesson } from "@/types/lesson";

/**
 * Electrical, Plumbing & HVAC, Module 4: Troubleshooting and service calls.
 *
 * Written December 2026. This module teaches a general method and customer
 * practice rather than code or regulatory facts. Safety statements repeat
 * Module 1 (lockout, live-dead-live) and Module 3 (carbon monoxide). The
 * point that licensed work stays with licensed workers follows the track's
 * credential note: electrical and plumbing licenses in New York are issued
 * locally.
 */

export const m4: Lesson[] = [
  {
    slug: "systematic-troubleshooting",
    title: "A Systematic Way to Find the Fault",
    description:
      "Good technicians don't guess and swap parts. They follow the same steps every time, starting with the simple things.",
    duration: "22 min",
    objectives: [
      "Follow a step-by-step troubleshooting method",
      "Check the simple causes before the complicated ones",
      "Use half-splitting to narrow down where a fault is",
      "Explain why you confirm a repair before leaving",
    ],
    sections: [
      {
        heading: "The method",
        blocks: [
          {
            type: "scenario",
            role: "It's January, and Keisha sends you ahead to a \"no heat\" call in Freeport while she finishes another job.",
            text: "\"Don't touch the furnace,\" she says. \"Just find out everything you can before I get there.\" The homeowner meets you at the door and says the furnace \"just died.\"",
            task: "Gather the facts a technician needs, in an order that finds simple problems first.",
          },
          {
            type: "paragraph",
            text: "Troubleshooting is a method, not a talent. The technicians who fix things fastest are the ones who follow the same steps every time. Swapping parts until the problem goes away is slow, expensive for the customer, and often leaves the real cause in place.",
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Listen to the customer. When did it start? What changed? Has it happened before?",
              "Verify the complaint yourself. \"No heat\" might be no heat at all, heat in some rooms only, or heat that cycles on and off.",
              "Check the simple things first: settings, power, switches, filters and supplies.",
              "Narrow it down by testing, splitting the system into sections until you find the one that's failing.",
              "Find the cause, not just the failed part. Why did it fail?",
              "Repair, then verify the whole system works through a full cycle.",
            ],
          },
          {
            type: "worked-example",
            title: "The \"no heat\" call, before the tech arrives",
            task: "Gather information on a gas furnace that isn't heating, without opening or adjusting anything on the furnace.",
            steps: [
              {
                move: "Ask the homeowner when it stopped, whether anything happened before (a storm, a power outage, a new thermostat), and whether it's done this before.",
                why: "A power outage last night or a new thermostat points somewhere very different from a furnace that has been short-cycling for a week.",
              },
              {
                move: "Look at the thermostat: is it set to heat, set above room temperature, and showing a display?",
                why: "A thermostat set to cool, or with dead batteries and a blank screen, is one of the most common \"no heat\" causes.",
              },
              {
                move: "Check the furnace's service switch, which often looks like a light switch on or near the unit, and the breaker in the panel.",
                why: "Someone may have flipped the switch thinking it was a light, or a breaker may have tripped.",
              },
              {
                move: "Look at the filter and check whether other gas appliances, like the stove, are working.",
                why: "A badly clogged filter can make a furnace overheat and shut down. If the stove has no gas either, the problem is the gas supply, not the furnace.",
              },
              {
                move: "Look through the small window on the furnace door for a blinking light, and find the code chart printed on the door.",
                why: "Most modern furnaces report a fault code with a flashing LED. Writing it down saves the tech time.",
              },
            ],
            result: "When Keisha arrives, you tell her: thermostat set to heat at 70, house at 58, switch and breaker on, filter fairly clean, stove lights, LED flashing three times.",
            takeaway: "Simple things first, and write everything down. Facts, not guesses.",
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "Troubleshoot in order",
            prompt: "Put the troubleshooting steps in order.",
            items: [
              { id: "a", text: "Listen to the customer's description" },
              { id: "b", text: "Verify the problem yourself" },
              { id: "c", text: "Check settings, power, switches and filters" },
              { id: "d", text: "Test to narrow down the failing section" },
              { id: "e", text: "Find out why it failed" },
              { id: "f", text: "Repair and verify a full cycle" },
            ],
          },
          {
            type: "knowledge-check",
            question: "A customer reports no heat. The thermostat screen is blank. What should you check before anything on the furnace?",
            options: [
              "The gas valve",
              "The thermostat's batteries or power",
              "The heat exchanger",
              "The ductwork",
            ],
            correctIndex: 1,
            explanation: "A blank thermostat can't call for heat. Batteries or a lost power supply to the thermostat is a quick check that often solves the call.",
            optionRationales: [
              "Gas valves are a licensed technician's job and much less likely than a dead thermostat.",
              "Correct.",
              "The heat exchanger has nothing to do with a blank thermostat.",
              "Ducts don't explain why the thermostat is dark.",
            ],
          },
        ],
      },
      {
        heading: "Narrowing it down",
        blocks: [
          {
            type: "paragraph",
            text: "When the simple checks don't find it, technicians narrow the problem down by splitting the system in half. Pick a point near the middle and test there. If things are right at that point, the problem is downstream; if they're wrong, it's upstream. Then split the remaining half again. Each test cuts the search area in half.",
          },
          {
            type: "paragraph",
            text: "Electricians do this along a circuit: is there voltage at the panel? At the first outlet? At the dead one? Plumbers do it along a drain: does the kitchen sink back up, or just one bathroom? If only one fixture is slow, the clog is in that fixture's branch; if everything backs up, it's in the main.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Testing a live circuit is energized work. As a helper, you don't do it. You can watch, hold the light and record readings, but the licensed worker holds the meter.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Where's the problem?",
            prompt: "Match each finding to where the problem most likely is.",
            items: [
              { id: "1", text: "Every drain in the house is backing up", match: "The main building drain or sewer line" },
              { id: "2", text: "Only the upstairs bathroom sink drains slowly", match: "That sink's trap or branch line" },
              { id: "3", text: "One bedroom's outlets are dead and the breaker hasn't tripped", match: "A tripped GFCI or a loose connection on that circuit" },
              { id: "4", text: "Cool air everywhere, but weak, and ice on the indoor coil", match: "Airflow, starting with the filter" },
            ],
          },
          {
            type: "knowledge-check",
            question: "The kitchen sink, dishwasher and basement floor drain all back up at once. Where do you start?",
            options: [
              "The kitchen sink trap",
              "The dishwasher pump",
              "The main drain, since several fixtures are affected",
              "The water heater",
            ],
            correctIndex: 2,
            explanation: "When several fixtures back up together, the blockage is downstream of where they all join, usually in the main building drain or sewer line.",
            optionRationales: [
              "A sink trap clog wouldn't back up the floor drain.",
              "A dishwasher problem wouldn't affect other fixtures.",
              "Correct.",
              "The water heater is part of the supply system, not the drains.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Practice the method on something you own." },
      {
        type: "list",
        ordered: true,
        items: [
          "Think of something that broke at home recently: a lamp, a toilet that runs, a slow drain. Write out the six steps for it.",
          "List three simple checks for an air conditioner that isn't cooling, before anyone opens the unit.",
          "Explain half-splitting to someone else using a string of holiday lights.",
        ],
      },
    ],
  },
  {
    slug: "the-customer-and-the-home",
    title: "The Customer and the Home",
    description:
      "You're a guest in someone's house. How you arrive, protect the home and explain the problem decides whether they call back.",
    duration: "20 min",
    objectives: [
      "Arrive and introduce yourself professionally",
      "Protect the customer's home while you work",
      "Explain a problem in plain language",
      "Get approval before doing extra work",
    ],
    sections: [
      {
        heading: "Arriving and working in someone's home",
        blocks: [
          {
            type: "scenario",
            role: "Luis sends you to a leaking toilet supply line in Rockville Centre.",
            text: "The homeowner opens the door looking worried. There's a white carpet in the hallway, a dog barking behind a gate, and a toddler watching from the stairs.",
            task: "Do the job and leave the customer glad they called Harborline.",
          },
          {
            type: "paragraph",
            text: "Customers judge the whole company by the first two minutes. Arrive in the time window you were given, or call ahead if you're running late. Introduce yourself by name and company, and wear your company shirt or ID so they know who you are. Ask before you come in, and ask where the problem is rather than heading for it.",
          },
          {
            type: "list",
            items: [
              "Put on shoe covers, or take your boots off if that's the company's practice.",
              "Lay drop cloths from the door to the work area, and under the work itself.",
              "Ask about pets and children and keep doors and gates the way you found them.",
              "Keep tools in one place and never leave a tool, a chemical or an open hole unattended where a child could reach it.",
              "Don't use the customer's bathroom, phone or kitchen unless they offer.",
              "Don't take photos of the home except of the work, and tell the customer when you do.",
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Never criticize the last contractor or the homeowner's own repair. Describe what you see and what it needs. Customers trust technicians who stick to facts.",
          },
          {
            type: "knowledge-check",
            question: "Which is the best way to start the visit?",
            options: [
              "Ask where the bathroom is and go straight in",
              "Introduce yourself and the company, ask to come in, and ask the customer to show you the problem",
              "Wait for the customer to explain everything at the door",
              "Start by telling them the price of the service call",
            ],
            correctIndex: 1,
            explanation: "Introducing yourself and letting the customer lead you to the problem shows respect and gets you their description of what's wrong.",
            optionRationales: [
              "Walking in without being shown is presumptuous.",
              "Correct.",
              "Standing at the door wastes time. Ask to come in.",
              "Price matters, but it isn't the first thing.",
            ],
          },
        ],
      },
      {
        heading: "Explaining the problem and the options",
        blocks: [
          {
            type: "paragraph",
            text: "When the problem is found, the customer wants to know three things: what's wrong, what it takes to fix it, and what it costs. Explain in plain words, show them the failed part if you can, and give them the options. Prices come from the company's price list or the technician, never from a guess.",
          },
          {
            type: "worked-example",
            title: "Explaining a corroded supply line",
            task: "Tell the homeowner what you found at the toilet and what the choices are.",
            steps: [
              {
                move: "Show her the supply line and the corroded shutoff valve, and point to where the drip starts.",
                why: "Seeing the problem builds trust and makes the explanation easier.",
              },
              {
                move: "Explain simply: \"The line is leaking at the valve, and the valve itself is corroded, so it may not shut off fully.\"",
                why: "Short sentences without jargon. Say \"valve,\" not \"quarter-turn angle stop.\"",
              },
              {
                move: "Give the options from the price list: replace just the supply line, or the line and the valve together.",
                why: "Options let the customer decide. Explain what each one fixes and what it doesn't.",
              },
              {
                move: "Wait for her answer, and confirm it in writing on the work order before you start.",
                why: "Approval in writing protects the customer and the company.",
              },
            ],
            result: "The customer chooses the line and valve together, signs the work order, and understands what she's paying for.",
            takeaway: "Show, explain plainly, give options with prices, and get approval before you start.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "If you find something else while you're working, like a second leak or a code problem, stop and tell the customer and your lead. Never do extra work without approval, and never ignore a safety problem because it isn't on the ticket.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Professional or not?",
            prompt: "Sort each behavior.",
            buckets: [
              { id: "pro", label: "Professional" },
              { id: "not", label: "Unprofessional" },
            ],
            items: [
              { id: "1", text: "Laying drop cloths before starting", bucket: "pro" },
              { id: "2", text: "Saying \"whoever did this was a hack\"", bucket: "not" },
              { id: "3", text: "Showing the customer the failed part", bucket: "pro" },
              { id: "4", text: "Replacing an extra valve without asking because it looked old", bucket: "not" },
              { id: "5", text: "Calling ahead when you're running late", bucket: "pro" },
              { id: "6", text: "Guessing a price to keep the customer happy", bucket: "not" },
            ],
          },
          {
            type: "knowledge-check",
            question: "While replacing a faucet, you notice the water heater's relief valve pipe ends a foot and a half above the floor. What do you do?",
            options: [
              "Fix it quietly, since it's quick",
              "Ignore it, since it's not on the ticket",
              "Tell your lead and point it out to the customer, so they can decide about a repair",
              "Tell the customer the water heater is about to explode",
            ],
            correctIndex: 2,
            explanation: "It's a code and safety issue worth reporting, but it's extra work that needs the plumber's assessment and the customer's approval. Describe it calmly and accurately.",
            optionRationales: [
              "Extra work always needs approval, even quick work.",
              "Safety problems should be reported even when they're not on the ticket.",
              "Correct.",
              "Exaggerating frightens the customer and isn't accurate.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Practice the conversation." },
      {
        type: "list",
        ordered: true,
        items: [
          "Write a 30-second introduction you'd use at a customer's door.",
          "Explain a simple problem, like a running toilet, out loud to a friend in plain language, with two options.",
          "List what you'd keep in a kit for protecting a customer's home.",
        ],
      },
    ],
  },
  {
    slug: "writing-up-the-work",
    title: "Writing Up the Work",
    description:
      "If it isn't written down, it didn't happen. A clear work order protects the customer, the company and you.",
    duration: "20 min",
    objectives: [
      "List what belongs on a service work order",
      "Turn rough notes into a clear write-up",
      "Record readings, parts and recommendations",
      "Explain why photos and records matter",
    ],
    sections: [
      {
        heading: "What goes on the ticket",
        blocks: [
          {
            type: "scenario",
            role: "Back at the shop, the office manager hands you a ticket from yesterday.",
            text: "Under \"Work performed\" it says only: \"fixed.\" A week later the customer calls to say the problem is back, and nobody can tell what was done, what parts were used or what the readings were.",
            task: "Learn to write a ticket that answers every question someone will ask later.",
          },
          {
            type: "paragraph",
            text: "Every service call ends with a work order, sometimes called a ticket or invoice. It's the record of what the customer reported, what you found, what you did and what you recommend. The office uses it to bill. The next technician uses it to pick up where you left off. And if there's ever a dispute or a warranty claim, it's the evidence.",
          },
          {
            type: "table",
            caption: "The parts of a good work order",
            columns: ["Section", "What to write"],
            rows: [
              ["Customer complaint", "The problem in the customer's words, and when it started"],
              ["Findings", "What you saw and measured, with readings"],
              ["Work performed", "What you did, step by step"],
              ["Parts and materials", "Each part with quantity and model or part number"],
              ["Recommendations", "Anything else you found, and what you advised"],
              ["Time and approval", "Arrival and departure times, and the customer's signature"],
            ],
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Does it belong on the ticket?",
            prompt: "Sort each item.",
            buckets: [
              { id: "yes", label: "Belongs on the ticket" },
              { id: "no", label: "Leave it off" },
            ],
            items: [
              { id: "1", text: "Supply line replaced, 12-inch braided stainless", bucket: "yes" },
              { id: "2", text: "Your opinion of the homeowner's decorating", bucket: "no" },
              { id: "3", text: "Water pressure measured at 92 psi", bucket: "yes" },
              { id: "4", text: "Recommended a pressure-reducing valve; customer declined", bucket: "yes" },
              { id: "5", text: "Complaints about your schedule that day", bucket: "no" },
              { id: "6", text: "Customer's signature approving the work", bucket: "yes" },
            ],
          },
          {
            type: "knowledge-check",
            question: "Why write down a recommendation the customer declined?",
            options: [
              "It doesn't need to be written down if they said no",
              "It shows the problem was found and explained, which protects everyone if it causes trouble later",
              "So you can charge for it anyway",
              "Only accepted work goes on a ticket",
            ],
            correctIndex: 1,
            explanation: "A declined recommendation on the record shows the customer was informed. If that problem causes damage later, the record shows what was advised.",
            optionRationales: [
              "Declined recommendations are exactly what protects the company later.",
              "Correct.",
              "You never charge for work that wasn't done.",
              "Tickets record findings and advice too, not just billed work.",
            ],
          },
        ],
      },
      {
        heading: "From notes to a clear write-up",
        blocks: [
          {
            type: "paragraph",
            text: "Write the ticket before you leave the house, while the details are fresh. Use complete, plain sentences. Someone who has never seen the job should be able to read it and know exactly what happened. Take before and after photos of the work, and attach them in the company's app or system.",
          },
          {
            type: "worked-example",
            title: "Turning rough notes into a ticket",
            task: "Your notes say: \"toilet leak, line + valve bad, replaced both, PSI high 92, told her PRV, no.\" Write it up.",
            steps: [
              {
                move: "Complaint: \"Customer reports water on the floor around the upstairs toilet, noticed this morning.\"",
                why: "Start with what the customer said and when.",
              },
              {
                move: "Findings: \"Supply line leaking at the shutoff valve. Valve corroded and not shutting off fully. Static water pressure measured at 92 psi at the laundry hose bib.\"",
                why: "Include the reading and where you took it.",
              },
              {
                move: "Work performed: \"With the customer's approval, replaced the shutoff valve and the 12-inch braided supply line. Turned the water on and checked for leaks. No leaks after 15 minutes.\"",
                why: "Say what was done and how you verified it.",
              },
              {
                move: "Recommendations: \"Pressure is above 80 psi. Recommended a pressure-reducing valve at the main. Customer declined for now.\"",
                why: "Record the advice and the customer's answer. Above 80 psi, the code calls for a pressure-reducing valve.",
              },
              {
                move: "List the parts with quantities and part numbers, add times, attach photos and get the customer's signature.",
                why: "The office bills from this, and the next tech starts from it.",
              },
            ],
            result: "A ticket anyone at the company could pick up and understand completely.",
            takeaway: "Complaint, findings with readings, work and verification, recommendations, parts, signature.",
          },
          {
            type: "callout",
            variant: "info",
            text: "Some work has its own record rules. Refrigerant recovery gets logged, and electrical and plumbing work that needs a permit is filed by the licensed contractor. Follow your company's process every time.",
          },
          {
            type: "knowledge-check",
            question: "Which \"work performed\" entry is best?",
            options: [
              "\"Fixed.\"",
              "\"Fixed toilet, all good.\"",
              "\"Replaced shutoff valve and 12-inch braided supply line at upstairs toilet. Checked for leaks; none after 15 minutes.\"",
              "\"Replaced parts as needed.\"",
            ],
            correctIndex: 2,
            explanation: "It says exactly what was replaced, where, and how the repair was verified.",
            optionRationales: [
              "Says nothing about what was done.",
              "Better, but still doesn't say what was done or how it was checked.",
              "Correct.",
              "Doesn't say which parts or whether the repair was tested.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Write a real ticket." },
      {
        type: "list",
        ordered: true,
        items: [
          "Take a small repair you've done or watched, and write a full work order for it with all six sections.",
          "Swap tickets with someone else. Can each of you understand exactly what the other did?",
          "Rewrite a vague entry like \"fixed leak\" three times, adding more useful detail each time.",
        ],
      },
    ],
  },
];
