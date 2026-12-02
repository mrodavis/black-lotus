import { Lesson } from "@/types/lesson";

/**
 * Entrepreneurship Lab, Module 6: Project management.
 *
 * Checked December 2026:
 * - Purdue University, "CAPM vs PMP certification": PMI's Certified
 *   Associate in Project Management (CAPM) requires a high school diploma,
 *   GED or equivalent and at least 23 contact hours of project management
 *   education, with no work experience requirement; the PMP requires 36 to
 *   60 months of experience leading projects, depending on education.
 * - Scope, schedule and budget (the "triple constraint"), work breakdown,
 *   dependencies, critical path, task boards, change orders and punch lists
 *   follow standard project management and construction practice. The New
 *   York home improvement contract rules referenced here are covered and
 *   sourced in Module 2.
 * - Job figures and the three-day project are invented for teaching.
 */

export const m6: Lesson[] = [
  {
    slug: "scope-schedule-budget",
    title: "Scope, Schedule and Budget",
    description:
      "Every job is a small project. Break it into tasks, put them in order, estimate time and cost, and find the tasks that decide when you finish.",
    duration: "22 min",
    objectives: [
      "Explain how scope, schedule and budget affect each other",
      "Break a job into tasks",
      "Identify which tasks depend on others",
      "Find the critical path that sets the finish date",
    ],
    sections: [
      {
        heading: "The three things every job balances",
        blocks: [
          {
            type: "scenario",
            role: "Jaylen lands his biggest job yet: an estate cleanout in Oceanside, then patching and painting three rooms and replacing a door, all done before the house is listed in two weeks.",
            text: "On small jobs he just shows up and works. This one involves a dumpster, a painter friend, a door that has to be ordered and an agent who needs a firm date.",
            task: "Plan it like a project so it finishes on time and on budget.",
          },
          {
            type: "paragraph",
            text: "Project managers talk about three constraints: scope (what work gets done), schedule (when) and budget (for how much). Change one and the others move. Add a room to paint and either the job takes longer, costs more, or both. Most project trouble starts when one of the three changes and nobody adjusts the other two.",
          },
          {
            type: "paragraph",
            text: "Start by breaking the job into tasks small enough to estimate and assign. A good task has a clear finish line: \"Remove all contents from the basement\" is a task; \"Work on the house\" isn't. Then note which tasks have to wait for others. You can't paint until the walls are patched, and you can't patch until the rooms are empty.",
          },
          {
            type: "table",
            caption: "The Oceanside job, broken into tasks",
            columns: ["Task", "Time", "Waits for"],
            rows: [
              ["A. Order the replacement door", "1 hour, then 7 days for delivery", "Nothing"],
              ["B. Clear out the house into the dumpster", "2 days", "Nothing"],
              ["C. Patch the drywall", "1 day", "B"],
              ["D. Paint three rooms", "2 days", "C"],
              ["E. Install the door", "Half a day", "A and B"],
              ["F. Final clean and walkthrough", "Half a day", "D and E"],
            ],
          },
          {
            type: "knowledge-check",
            question: "The agent asks Jaylen to also paint the hallway, but the listing date can't move. What has to change?",
            options: [
              "Nothing; scope changes don't affect anything else",
              "The budget, the crew size or both, since more work must fit in the same time",
              "Only the paint color",
              "The listing date has to move",
            ],
            correctIndex: 1,
            explanation: "More scope with a fixed schedule usually means more resources: more people, more hours or more money. The next section shows when slack in the schedule can absorb it.",
            optionRationales: [
              "Scope, schedule and budget always affect each other.",
              "Correct.",
              "Color doesn't change the time or cost of the work.",
              "The agent said the date can't move.",
            ],
          },
        ],
      },
      {
        heading: "Finding the critical path",
        blocks: [
          {
            type: "paragraph",
            text: "The critical path is the longest chain of tasks that depend on each other. It sets the earliest possible finish date. A delay on a critical task delays the whole job; a delay on a task off the path may not matter at all. Knowing which is which tells you where to put your attention.",
          },
          {
            type: "worked-example",
            title: "The Oceanside critical path",
            task: "Work out the earliest finish and which tasks can't slip.",
            steps: [
              {
                move: "Trace the clear, patch, paint chain: B (2 days) + C (1 day) + D (2 days) = 5 days, then F (half a day) = 5.5 days.",
                why: "Each task waits for the one before it.",
              },
              {
                move: "Trace the door chain: A (7 days for delivery) + E (half a day) + F (half a day) = about 8 days.",
                why: "The door can't be installed until it arrives.",
              },
              {
                move: "Compare: the door chain, about 8 days, is longer than the painting chain, 5.5 days.",
                why: "The longest chain is the critical path.",
              },
              {
                move: "Order the door on day one, before anything else.",
                why: "Ordering it late would push the whole finish date back day for day.",
              },
            ],
            result: "The door order, not the painting, decides the finish date. Ordered on day one, the job can finish in about 8 working days, inside the two-week deadline.",
            takeaway: "Find the longest chain of dependent tasks, and start it first.",
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "Order the Oceanside job",
            prompt: "Put the tasks in a workable order, starting with the one on the critical path.",
            items: [
              { id: "a", text: "Order the replacement door" },
              { id: "b", text: "Clear out the house" },
              { id: "c", text: "Patch the drywall" },
              { id: "d", text: "Paint three rooms" },
              { id: "e", text: "Install the door when it arrives" },
              { id: "f", text: "Final clean and walkthrough" },
            ],
            explanation: "Order the door first because its delivery is the longest wait. Painting can happen while the door is on its way.",
          },
          {
            type: "knowledge-check",
            question: "The painter is a day late, but the door won't arrive for three more days anyway. Does the painter's delay push back the finish date?",
            options: [
              "Yes, any delay pushes the finish",
              "Not necessarily. Painting isn't on the critical path, so there's slack before it affects the finish",
              "Yes, painting always comes last",
              "Only if it rains",
            ],
            correctIndex: 1,
            explanation: "Tasks off the critical path have slack. As long as painting finishes before the door is installed, the finish date holds.",
            optionRationales: [
              "Only critical-path delays automatically push the finish.",
              "Correct.",
              "In this job, the final walkthrough comes last.",
              "Weather isn't the issue here.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Plan a project." },
      {
        type: "list",
        ordered: true,
        items: [
          "Pick a multi-step job in your business idea and list every task with a time estimate.",
          "Note which tasks wait for others.",
          "Find the critical path and write down which task you'd start first.",
        ],
      },
    ],
  },
  {
    slug: "scheduling-crews-and-materials",
    title: "Scheduling Crews, Tools and Materials",
    description:
      "A good schedule puts the right people, tools and materials in the right place on the right day, with a buffer for the things that always go wrong.",
    duration: "22 min",
    objectives: [
      "Build a weekly schedule for jobs and crew",
      "Use a task board to track work in progress",
      "Plan around material lead times, rentals and inspections",
      "Add buffer time and confirm schedules ahead",
    ],
    sections: [
      {
        heading: "The weekly schedule",
        blocks: [
          {
            type: "scenario",
            role: "Jaylen now has two helpers, the Oceanside project and three regular cleanouts in the same week.",
            text: "On Monday, both helpers show up at the wrong house, the dumpster arrives a day late, and the painter has no paint because nobody ordered it.",
            task: "Build a schedule that prevents a repeat.",
          },
          {
            type: "paragraph",
            text: "A weekly schedule answers four questions for every day: which job, which people, which tools and vehicles, and which materials or rentals. Put it somewhere everyone can see, like a shared calendar or field service app, not in one person's head. Then look ahead: anything with a lead time, like a special-order door, a dumpster rental or an inspection, gets booked as soon as the job is sold.",
          },
          {
            type: "list",
            items: [
              "Book rentals and deliveries the day the job is sold, then confirm them the day before.",
              "Order materials early enough for the lead time, plus a little extra.",
              "Leave buffer time in the week for jobs that run long, weather and surprises.",
              "Text each crew member tomorrow's address, start time and what to bring the evening before.",
              "Group nearby jobs on the same day to cut drive time.",
            ],
          },
          {
            type: "worked-example",
            title: "Rebuilding the week",
            task: "Schedule Oceanside plus three cleanouts for two helpers and Jaylen.",
            steps: [
              {
                move: "Put the fixed dates in first: the agent's walkthrough and the door delivery.",
                why: "Fixed dates are the frame everything else fits around.",
              },
              {
                move: "Book the dumpster for the first Oceanside day and confirm it the day before.",
                why: "The cleanout can't start without somewhere for the debris to go.",
              },
              {
                move: "Assign one helper to Oceanside all week and the other to the regular cleanouts with Jaylen.",
                why: "Keeping one person on the project avoids handoff mistakes.",
              },
              {
                move: "Order the paint for delivery the day before painting starts.",
                why: "Materials arrive just ahead of the task that needs them.",
              },
              {
                move: "Leave Friday afternoon open as a buffer.",
                why: "Something always runs over. A buffer absorbs it without moving the finish date.",
              },
            ],
            result: "Everyone knows where to be, materials and rentals arrive before they're needed, and there's room for surprises.",
            takeaway: "Fixed dates first, lead times booked early, people assigned, buffer left open.",
          },
          {
            type: "knowledge-check",
            question: "Why leave buffer time in a weekly schedule?",
            options: [
              "To give the crew a day off",
              "Because jobs run long, weather changes and deliveries are late; a buffer absorbs it without moving deadlines",
              "Because customers like waiting",
              "It isn't necessary with good planning",
            ],
            correctIndex: 1,
            explanation: "Even good plans meet surprises. Buffer is planned time for them.",
            optionRationales: [
              "It may become free time if nothing goes wrong, but that's not its purpose.",
              "Correct.",
              "They don't.",
              "Good planning includes buffer.",
            ],
          },
        ],
      },
      {
        heading: "Tracking the work",
        blocks: [
          {
            type: "paragraph",
            text: "A task board is the simplest way to see where everything stands. Make columns for To do, Doing and Done, and move each task across as it happens. It can be sticky notes on a wall or a free online board. At a glance, anyone can see what's stuck, what's next and what's finished. Five minutes at the start of each day reviewing the board keeps everyone on the same page.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Where does each task go on Wednesday morning?",
            prompt: "Sort the Oceanside tasks onto the board.",
            buckets: [
              { id: "todo", label: "To do" },
              { id: "doing", label: "Doing" },
              { id: "done", label: "Done" },
            ],
            items: [
              { id: "1", text: "Order the replacement door (ordered Monday)", bucket: "done" },
              { id: "2", text: "Clear out the house (finished Tuesday)", bucket: "done" },
              { id: "3", text: "Patch the drywall (crew started this morning)", bucket: "doing" },
              { id: "4", text: "Paint three rooms", bucket: "todo" },
              { id: "5", text: "Install the door", bucket: "todo" },
              { id: "6", text: "Final walkthrough", bucket: "todo" },
            ],
          },
          {
            type: "knowledge-check",
            question: "What's the main benefit of a To do, Doing, Done board?",
            options: [
              "It replaces the need to talk to the crew",
              "Anyone can see at a glance what's stuck, what's in progress and what's finished",
              "It's required by law",
              "It makes tasks go faster by itself",
            ],
            correctIndex: 1,
            explanation: "A visible board makes problems obvious early and keeps everyone working from the same information.",
            optionRationales: [
              "It supports communication; it doesn't replace it.",
              "Correct.",
              "Not a legal requirement.",
              "It shows the work; people still do it.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Schedule a week." },
      {
        type: "list",
        ordered: true,
        items: [
          "Make a one-week schedule for three jobs in your business idea, with people, tools and materials for each day.",
          "Mark every item with a lead time and the day you'd order or book it.",
          "Set up a free online task board with To do, Doing and Done, and add the tasks for one job.",
        ],
      },
    ],
  },
  {
    slug: "changes-communication-closeout",
    title: "Changes, Communication and Closeout",
    description:
      "Jobs change. Put every change in writing before doing it, keep the customer informed, and finish with a punch list and a closeout that earns the next job.",
    duration: "20 min",
    objectives: [
      "Write a change order before doing extra work",
      "Keep customers informed with short, regular updates",
      "Use a punch list to finish a job completely",
      "Close out a project and capture lessons learned",
    ],
    sections: [
      {
        heading: "Change orders and updates",
        blocks: [
          {
            type: "scenario",
            role: "Halfway through Oceanside, the agent walks in and asks Jaylen to also paint the hallway and haul away a shed in the backyard.",
            text: "His painter friend says, \"Sure, we'll squeeze it in.\" On the last job, a request like this turned into an argument about price when the invoice went out.",
            task: "Handle the change so nobody is surprised at the end.",
          },
          {
            type: "paragraph",
            text: "A change order is a short written agreement to change the scope of a job. It describes the added or removed work, the change in price, and any change to the schedule, and both sides sign it before the work is done. It turns \"I thought that was included\" into a clear record. For home improvement work in New York, the original contract describes the work and price in detail, so changes to either belong in writing too.",
          },
          {
            type: "worked-example",
            title: "Writing the Oceanside change order",
            task: "Document the hallway and shed before doing them.",
            steps: [
              {
                move: "Describe the added work: paint hallway walls and trim, one coat of primer and two of paint; remove the backyard shed and debris.",
                why: "Specific scope prevents disagreements later.",
              },
              {
                move: "Price it from the same cost method: $480 for the hallway, $650 for the shed.",
                why: "Pricing changes the same way as the original job keeps it fair and profitable.",
              },
              {
                move: "State the schedule effect: about one extra crew day, which fits in the slack while the door is on its way, so the finish stays on day 8.",
                why: "The agent needs to know whether the date moves. Here the critical path is the door, so it doesn't.",
              },
              {
                move: "Get the agent's signature before starting, and add the change to the project board.",
                why: "Signed first means no surprises on the invoice.",
              },
            ],
            result: "An extra $1,130 of agreed work, a known finish date and no argument at the end.",
            takeaway: "Describe it, price it, state the time, sign it, then do it.",
          },
          {
            type: "paragraph",
            text: "Customers worry when they don't hear from you. A short update at the end of each day, \"Rooms cleared and dumpster swapped. Patching starts tomorrow, still on track for the 18th,\" prevents most anxious calls. When something goes wrong, tell them early, with what happened and what you're doing about it.",
          },
          {
            type: "knowledge-check",
            question: "The agent asks for extra work mid-job. What should happen before the crew does it?",
            options: [
              "Just do it and add it to the final invoice",
              "Write a change order with the work, price and schedule effect, and get it signed",
              "Do it for free to keep the customer happy",
              "Tell the agent you'll talk about it at the end",
            ],
            correctIndex: 1,
            explanation: "A signed change order before the work prevents surprises and disputes at the end.",
            optionRationales: [
              "That's how invoice arguments start.",
              "Correct.",
              "Giving away work hurts the business and sets an expectation.",
              "Waiting until the end makes the price a surprise.",
            ],
          },
        ],
      },
      {
        heading: "Punch list and closeout",
        blocks: [
          {
            type: "paragraph",
            text: "A punch list is the list of small items left to fix or finish before a job is truly done: a paint drip, a missing outlet cover, a door that sticks. Walk the job yourself first and make your own list, then walk it with the customer. Finish every item before calling the job complete.",
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "Close out the job",
            prompt: "Put the closeout steps in order.",
            items: [
              { id: "a", text: "Walk the job yourself and write a punch list" },
              { id: "b", text: "Fix every punch list item" },
              { id: "c", text: "Walk the job with the customer and get sign-off" },
              { id: "d", text: "Take after photos" },
              { id: "e", text: "Send the final invoice, including signed change orders" },
              { id: "f", text: "Ask for a review and note lessons learned" },
            ],
          },
          {
            type: "paragraph",
            text: "After the customer signs off, close the loop inside the business. Compare the actual time and costs to the estimate. Write down what went well and what you'd do differently, like ordering doors on day one or booking dumpsters two days early. Those notes make every next estimate and schedule better.",
          },
          {
            type: "callout",
            variant: "info",
            text: "Want to go further? The Project Management Institute's Certified Associate in Project Management (CAPM) is an entry-level credential. It requires a high school diploma or equivalent and at least 23 hours of project management education, with no work experience required.",
          },
          {
            type: "knowledge-check",
            question: "Why compare actual costs and time to the estimate after a job?",
            options: [
              "To blame the crew",
              "To make future estimates and schedules more accurate",
              "Because the customer asks for it",
              "It doesn't help once the job is done",
            ],
            correctIndex: 1,
            explanation: "Every finished job is data. Comparing estimate to actual is how estimates get better.",
            optionRationales: [
              "The goal is learning, not blame.",
              "Correct.",
              "It's for the business, not the customer.",
              "It's the most useful time to learn.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Practice the paperwork." },
      {
        type: "list",
        ordered: true,
        items: [
          "Write a change order for an imaginary request on one of your jobs: the work, the price and the schedule effect.",
          "Write three end-of-day update texts for a three-day job.",
          "Make a closeout checklist you could use on every job.",
        ],
      },
    ],
  },
];
