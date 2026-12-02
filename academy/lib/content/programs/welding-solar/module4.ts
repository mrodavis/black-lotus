import { Lesson } from "@/types/lesson";

/**
 * Welding & Solar Install, Module 4: Rooftop install and safety.
 *
 * Checked December 2026:
 * - OSHA Fall Prevention Campaign: falls are the leading cause of death in
 *   construction.
 * - 29 CFR 1926.501(b)(13): residential construction, fall protection at 6
 *   feet. 29 CFR 1926.500(b): a steep roof has a slope greater than 4 in 12.
 *   29 CFR 1926.501(b)(4): protection from falling through holes, including
 *   skylights, more than 6 feet above a lower level.
 * - OSHA Construction eTool, Personal Fall Arrest Systems (1926.502(d)):
 *   anchorage of 5,000 pounds per worker or a system with a safety factor of
 *   two under a qualified person; free fall no more than 6 feet; stop within
 *   3-1/2 feet; no contact with a lower level; body belts not allowed;
 *   inspect before each use; prompt rescue.
 * - 29 CFR 1926.1053: ladder side rails 3 feet above the landing, about 4
 *   to 1 setup (matches Construction Core); (b)(22) no carrying loads that
 *   could make you lose balance.
 * - OSHA keeps unqualified workers and conductive objects at least 10 feet
 *   from overhead lines up to 50 kV.
 * - NEC 690.43: PV module frames and racking must be bonded and grounded,
 *   using listed bonding hardware where used.
 * - Rooftop pathway rules: see Module 3 sources.
 */

export const m4: Lesson[] = [
  {
    slug: "fall-protection-on-roofs",
    title: "Fall Protection on Roofs",
    description:
      "Falls kill more construction workers than anything else. Learn when fall protection is required on a roof and how a personal fall arrest system has to be set up.",
    duration: "22 min",
    objectives: [
      "State when fall protection is required on residential work",
      "Name the three main kinds of fall protection",
      "Set up a personal fall arrest system to OSHA's numbers",
      "Protect skylights and other roof openings",
    ],
    sections: [
      {
        heading: "When and how",
        blocks: [
          {
            type: "scenario",
            role: "Tomorrow's job is a 24-panel install on a two-story colonial in Bellmore with a 6/12 roof.",
            text: "Tasha asks you to pack the fall protection: harnesses, lanyards, rope grabs and roof anchors. A newer installer says he's done roofs for years without tying off.",
            task: "Learn why the rules apply to every roof job and how the gear has to be set up.",
          },
          {
            type: "paragraph",
            text: "Falls are the leading cause of death in construction, and roofs are where many happen. On residential construction, OSHA requires fall protection when a worker could fall 6 feet or more to a lower level. A two-story roof is well past that. A roof with a slope steeper than 4 in 12 counts as a steep roof, where it's harder to stop a slide, and the 6/12 roof on this job is one.",
          },
          {
            type: "table",
            caption: "The main kinds of fall protection",
            columns: ["System", "How it works", "Common on solar jobs?"],
            rows: [
              ["Guardrails", "A rail at the roof edge that stops you before you go over", "Sometimes, on low-slope roofs"],
              ["Safety nets", "Nets below the work that catch a falling worker", "Rarely"],
              ["Personal fall arrest system (PFAS)", "Anchor, lifeline or lanyard, and full-body harness that stop a fall", "Yes, on most pitched roofs"],
            ],
          },
          {
            type: "paragraph",
            text: "Skylights and roof openings are a trap: workers step back onto a skylight and go straight through. Any hole, including a skylight, that someone could fall more than 6 feet through has to be covered, guarded or covered by a personal fall arrest system.",
          },
          {
            type: "knowledge-check",
            question: "At what height does OSHA require fall protection on residential construction?",
            options: ["4 feet", "6 feet", "10 feet", "15 feet"],
            correctIndex: 1,
            explanation: "The construction rule, including residential work, is 6 feet to a lower level.",
            optionRationales: [
              "4 feet is a general industry number, not construction.",
              "Correct.",
              "10 feet applies to scaffolds, not roofs.",
              "Far too high.",
            ],
          },
        ],
      },
      {
        heading: "Setting up a personal fall arrest system",
        blocks: [
          {
            type: "paragraph",
            text: "A personal fall arrest system has three parts: an anchor, a connector (a lanyard, or a rope grab on a lifeline) and a full-body harness. Body belts aren't allowed. OSHA's numbers decide how it's set up, and the anchor is the part people most often get wrong.",
          },
          {
            type: "table",
            caption: "Personal fall arrest numbers (OSHA)",
            columns: ["Requirement", "Number"],
            rows: [
              ["Anchor strength", "5,000 pounds per worker attached, or a system with a safety factor of two designed by a qualified person"],
              ["Free fall", "No more than 6 feet"],
              ["Stopping distance", "No more than 3-1/2 feet"],
              ["Lower level", "The system must stop you before you hit anything below"],
              ["Inspection", "Before every use; anything that has stopped a fall comes out of service"],
              ["Rescue", "A plan to get a fallen worker down promptly"],
            ],
          },
          {
            type: "worked-example",
            title: "Tying off on the Bellmore roof",
            task: "Set up fall arrest for two installers on a 6/12 roof.",
            steps: [
              {
                move: "From the ladder, install a roof anchor near the ridge, fastened into a rafter with the fasteners the manufacturer specifies.",
                why: "Sheathing alone won't hold. The anchor has to go into the framing to reach its rating.",
              },
              {
                move: "Inspect each harness, lanyard and rope grab: webbing, stitching, buckles, D-ring, labels.",
                why: "Damaged gear can fail when it's needed. Inspection happens before every use.",
              },
              {
                move: "Put on the harness snug, with the back D-ring between the shoulder blades.",
                why: "A loose harness can let you slip out or injure you in a fall.",
              },
              {
                move: "Connect a rope grab on a lifeline to the anchor, and keep the slack short.",
                why: "Less slack means a shorter free fall, inside the 6-foot limit.",
              },
              {
                move: "Agree on the rescue plan before anyone climbs: who calls 911, where the ladder goes, how to reach a hanging worker.",
                why: "A worker hanging in a harness needs to be reached quickly.",
              },
            ],
            result: "Both installers are anchored into the framing, in inspected gear, with a rescue plan.",
            takeaway: "Anchor into framing, inspect, fit the harness, minimize slack, plan the rescue.",
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "Tie off in order",
            prompt: "Put the steps in order.",
            items: [
              { id: "a", text: "Inspect the harness and connectors" },
              { id: "b", text: "Put on and adjust the harness" },
              { id: "c", text: "Install the roof anchor into a rafter" },
              { id: "d", text: "Connect the lifeline and rope grab to the anchor" },
              { id: "e", text: "Clip in before moving away from the ladder" },
              { id: "f", text: "Keep the slack short as you work" },
            ],
          },
          {
            type: "knowledge-check",
            question: "Why does a roof anchor have to be fastened into a rafter rather than just the sheathing?",
            options: [
              "Sheathing is too hard to drill",
              "The anchor needs framing behind it to hold the forces of a fall, 5,000 pounds per worker or a designed system",
              "It's easier to find rafters",
              "Sheathing anchors are only for guardrails",
            ],
            correctIndex: 1,
            explanation: "A fall puts huge force on the anchor. Plywood or OSB sheathing alone can tear out.",
            optionRationales: [
              "Drilling isn't the issue.",
              "Correct.",
              "Finding rafters takes effort. It's required because of strength.",
              "Anchors for fall arrest have to be in the framing.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Get familiar with the gear." },
      {
        type: "list",
        ordered: true,
        items: [
          "Look up a full-body harness manufacturer's inspection checklist and list five things to check.",
          "Learn how roof pitch is written (like 6/12) and estimate the pitch of three roofs from the ground or from photos. Which are steep roofs under OSHA's definition?",
          "Write a short rescue plan for a two-person roof crew.",
        ],
      },
    ],
  },
  {
    slug: "ladders-and-moving-panels",
    title: "Ladders and Getting Panels on the Roof",
    description:
      "A solar panel is about the size of a door and acts like a sail in the wind. Learn how to set up the ladder and get panels up and across a roof safely.",
    duration: "20 min",
    objectives: [
      "Set up an extension ladder for roof access",
      "Explain why you never carry a panel up a ladder by hand",
      "Move panels across a roof safely in wind",
      "Keep clear of overhead power lines",
    ],
    sections: [
      {
        heading: "The ladder",
        blocks: [
          {
            type: "scenario",
            role: "Twenty-four panels are stacked in the driveway. The newer installer picks one up, tucks it under his arm and heads for the ladder.",
            text: "Tasha waves him off and points at the ladder hoist on the truck. \"Nobody climbs with a panel,\" she says.",
            task: "Learn the right way to get material onto a roof.",
          },
          {
            type: "paragraph",
            text: "Roof access usually starts with an extension ladder. The rules are the same as on any site: set the base about 1 foot out for every 4 feet of height, extend the side rails at least 3 feet above the roof edge, secure the top so it can't slide, and face the ladder as you climb with three points of contact. Use a nonconductive (fiberglass) ladder anywhere near electrical lines.",
          },
          {
            type: "paragraph",
            text: "OSHA says workers can't carry anything on a ladder that could make them lose their balance. A typical residential panel weighs around 40 to 50 pounds and is about the size of a door. Carried up a ladder, it blocks your view, takes away a hand, and catches the wind. Panels go up with a ladder hoist, a material lift or a rope system, while everyone stays out from underneath.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Look up before you set a ladder. Keep yourself, the ladder and anything you're carrying at least 10 feet from overhead power lines. The line to the house may be lower than you think.",
          },
          {
            type: "knowledge-check",
            question: "What's the right way to get panels onto the roof?",
            options: [
              "Carry one at a time up the ladder",
              "Use a ladder hoist, material lift or rope system, with nobody standing underneath",
              "Hand them up the ladder person to person",
              "Throw them up to someone on the roof",
            ],
            correctIndex: 1,
            explanation: "Mechanical lifting keeps both hands free for climbing and keeps the load off the ladder climber.",
            optionRationales: [
              "Carrying a load that can make you lose your balance on a ladder is prohibited.",
              "Correct.",
              "Still means carrying a load on the ladder.",
              "Dangerous to everyone and to the panel.",
            ],
          },
        ],
      },
      {
        heading: "On the roof",
        blocks: [
          {
            type: "paragraph",
            text: "Once a panel is on the roof, wind is the biggest hazard. A gust can turn a panel into a sail and pull you off balance or off the edge. Carry panels with two people where possible, keep them low, and don't stand at the roof edge with a panel in your hands. Stage panels where they can't slide, and stop work when the wind picks up.",
          },
          {
            type: "list",
            items: [
              "Stay clipped in the whole time you're on the roof.",
              "Wear soft-soled boots with good grip; shingles are slippery when wet, frosty or dusty.",
              "Don't walk on installed panels.",
              "Keep tools tethered or in a bucket so they can't slide off onto people below.",
              "Drink water and take breaks. Dark shingles in summer get very hot.",
              "Mark off the area below the work so nobody walks under it.",
            ],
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
              { id: "1", text: "Using a ladder hoist to lift panels", bucket: "safe" },
              { id: "2", text: "Carrying a panel alone at the roof edge on a windy day", bucket: "unsafe" },
              { id: "3", text: "Coning off the driveway below the work", bucket: "safe" },
              { id: "4", text: "Setting an aluminum ladder near the service drop", bucket: "unsafe" },
              { id: "5", text: "Stepping on installed panels to reach the far side", bucket: "unsafe" },
              { id: "6", text: "Keeping tools in a bucket on the roof", bucket: "safe" },
            ],
          },
          {
            type: "knowledge-check",
            question: "The wind picks up while you're staging panels on the roof. What should the crew do?",
            options: [
              "Work faster to finish before it gets worse",
              "Secure the staged panels and stop handling them until the wind drops",
              "Hold the panels flat over your head",
              "Unclip so you can move more freely",
            ],
            correctIndex: 1,
            explanation: "Wind can rip a panel out of your hands or pull you off balance. Secure what's up there and wait.",
            optionRationales: [
              "Rushing in wind is how accidents happen.",
              "Correct.",
              "That makes the sail effect worse.",
              "Never unclip on a roof.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Plan a lift." },
      {
        type: "list",
        ordered: true,
        items: [
          "Look up a residential solar module's spec sheet and find its weight and dimensions.",
          "Find a ladder hoist made for solar panels online and note its weight capacity.",
          "Walk around a house and point out where the overhead service line is and where you'd set a ladder to stay 10 feet away.",
        ],
      },
    ],
  },
  {
    slug: "racking-and-attachments",
    title: "Racking and Roof Attachments",
    description:
      "The racking holds the array to the house for decades. Learn how attachments go into rafters, how flashing keeps water out, and how rails and clamps go together.",
    duration: "22 min",
    objectives: [
      "Find rafters and lay out attachments from the plan set",
      "Explain how flashing keeps roof attachments watertight",
      "Describe how rails, splices and clamps go together",
      "Explain why torque specs and bonding matter",
    ],
    sections: [
      {
        heading: "Attachments and flashing",
        blocks: [
          {
            type: "scenario",
            role: "Back on the Bellmore roof, Tasha hands you a chalk line and a drill.",
            text: "\"Every lag goes in a rafter,\" she says. \"A lag in plywood is a roof leak and a panel waiting to fly away.\"",
            task: "Learn to place and seal attachments the right way.",
          },
          {
            type: "paragraph",
            text: "The plan set shows where the array goes, the attachment spacing, and the pathways and setbacks to keep clear. Attachments, the feet that hold the rails, are fastened into the rafters with lag screws or structural screws, at the embedment the manufacturer requires. Rafters are usually 16 or 24 inches on center. Find them by measuring from the edge of the roof, using a stud finder, or drilling a small test hole, then snap chalk lines down their centers.",
          },
          {
            type: "paragraph",
            text: "Every hole through the roof is a possible leak. Most attachments use flashing, a metal or composite plate that slides under the shingle course above, so water runs over it instead of into the hole. Sealant goes where the manufacturer says. A poorly flashed attachment can leak into an attic for years before anyone notices.",
          },
          {
            type: "worked-example",
            title: "Installing one attachment",
            task: "Install an attachment on a rafter at the spot marked on the plan.",
            steps: [
              {
                move: "Find the rafter center under the chalk line, and drill a pilot hole into it.",
                why: "A pilot hole centered on the rafter keeps the lag from splitting it or missing it.",
              },
              {
                move: "Lift the shingle above and slide the flashing up under it until it's in position.",
                why: "Water has to flow over the flashing and the shingles, never behind them.",
              },
              {
                move: "Apply sealant as the manufacturer specifies, set the foot, and drive the lag to the required embedment.",
                why: "Embedment depth is what gives the attachment its rated holding strength.",
              },
              {
                move: "Check that the foot is tight and the flashing sits flat, and move to the next mark.",
                why: "A loose foot works free over time.",
              },
            ],
            result: "An attachment fastened into the rafter, with flashing that sheds water.",
            takeaway: "In the rafter, under the shingle, sealed and torqued as specified.",
          },
          {
            type: "knowledge-check",
            question: "Why does the flashing slide under the shingle above the attachment?",
            options: [
              "To hide it from view",
              "So water running down the roof flows over the flashing instead of into the hole",
              "To hold the shingle down",
              "To make the attachment stronger",
            ],
            correctIndex: 1,
            explanation: "Roofs shed water by lapping each layer over the one below. Flashing under the course above keeps that lap working.",
            optionRationales: [
              "Appearance isn't the reason.",
              "Correct.",
              "It may help, but that's not its job.",
              "Strength comes from the lag in the rafter.",
            ],
          },
        ],
      },
      {
        heading: "Rails, clamps, torque and bonding",
        blocks: [
          {
            type: "paragraph",
            text: "Rails bolt to the attachments and run across the roof. Where rails join, splices connect them. Modules sit on the rails and are held by end clamps at the ends of a row and mid clamps between modules. Every bolt has a torque value in the manufacturer's instructions, and installers use a torque wrench to hit it. Too loose and the module can work free in wind; too tight and you can damage the frame or the clamp.",
          },
          {
            type: "paragraph",
            text: "Metal racking and module frames have to be bonded and grounded under the National Electrical Code, so a fault can't leave the metal energized. Many racking systems use listed bonding clamps or integrated bonding that bites through the frame's coating. Use only the parts and methods the racking's listing allows. Wiring runs in clips under the modules and stays off the roof surface.",
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "Build the array in order",
            prompt: "Put the install steps in order.",
            items: [
              { id: "a", text: "Lay out the array and snap rafter lines from the plan set" },
              { id: "b", text: "Install flashed attachments into the rafters" },
              { id: "c", text: "Mount and splice the rails" },
              { id: "d", text: "Run and clip the wiring and bonding" },
              { id: "e", text: "Set the modules and clamp them" },
              { id: "f", text: "Torque every clamp to spec and inspect" },
            ],
          },
          {
            type: "knowledge-check",
            question: "Why use a torque wrench on module clamps instead of just tightening them hard?",
            options: [
              "To work faster",
              "Each clamp has a specified torque; too loose can let modules work free, too tight can damage frames and clamps",
              "Torque wrenches are required for every bolt on a house",
              "So the clamps can be removed easily",
            ],
            correctIndex: 1,
            explanation: "The manufacturer's torque value is what the clamp was tested to hold at. Guessing risks either failure.",
            optionRationales: [
              "Speed isn't the point.",
              "Correct.",
              "It's about this hardware's specification.",
              "Removal isn't the reason.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Study a real racking system." },
      {
        type: "list",
        ordered: true,
        items: [
          "Download the installation manual for any residential racking system and find its attachment spacing and clamp torque.",
          "Find a diagram of roof flashing and draw how water flows over it.",
          "List the parts in a racking system, from the roof attachment to the module clamp.",
        ],
      },
    ],
  },
];
