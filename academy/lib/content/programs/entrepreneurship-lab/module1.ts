import { Lesson } from "@/types/lesson";

/**
 * Entrepreneurship Lab, Module 1: Planning your business.
 *
 * Checked December 2026:
 * - SBA, "Write your business plan": a traditional plan is detailed and
 *   what lenders and investors commonly ask for (executive summary, company
 *   description, market analysis, organization and management, service or
 *   product line, marketing and sales, funding request, financial
 *   projections); a lean startup plan is fast and high level (key
 *   partnerships, activities, resources, value proposition, customer
 *   relationships, customer segments, channels, cost structure, revenue
 *   streams).
 * - Farmingdale State College SBDC page: the Long Island Small Business
 *   Development Center at Farmingdale gives free one-on-one advising to
 *   anyone starting or running a business. SCORE offers free mentoring as an
 *   SBA resource partner.
 * - Scenarios follow Jaylen Brooks, a fictional Black Lotus graduate starting
 *   Brooks Property Services, a cleanout and small-repair business in
 *   Freeport, NY. Prices and counts in examples are invented for teaching.
 */

export const m1: Lesson[] = [
  {
    slug: "finding-an-idea-that-works",
    title: "Finding an Idea That Works",
    description:
      "Good businesses solve a problem people already pay to fix. Learn to start from skills you have, and test an idea before you spend money on it.",
    duration: "22 min",
    objectives: [
      "Describe a business idea as a problem, a customer and a solution",
      "Match an idea to skills, tools and time you already have",
      "Test demand by talking to possible customers before spending money",
      "Tell real interest from polite encouragement",
    ],
    sections: [
      {
        heading: "Start with a problem someone pays to fix",
        blocks: [
          {
            type: "scenario",
            role: "Jaylen Brooks finished Construction Core and spent a year on a hauling crew. He has a pickup, a trailer, a set of tools and about $3,000 saved.",
            text: "His friends tell him to start a clothing line, flip sneakers or open a food truck. Every week on the crew, though, he hears realtors and landlords complain that they can't find anyone reliable to clear out a house and patch the walls before a sale.",
            task: "Decide which idea is worth testing first.",
          },
          {
            type: "paragraph",
            text: "A business idea is three things: a problem, the people who have it, and the way you'll solve it. \"I want to start a business\" isn't an idea yet. \"Realtors in Nassau County need empty, clean, patched houses before listing, and they lose weeks finding three different contractors\" is. The clearer the problem and the customer, the easier everything after it gets.",
          },
          {
            type: "paragraph",
            text: "The best first business usually uses what you already have. Skills you've been trained in, tools and equipment you own, people you know who buy the service, and time you can actually commit. A service business built on trade skills can start with very little money, because the main thing you're selling is your work.",
          },
          {
            type: "table",
            caption: "Scoring Jaylen's ideas",
            columns: ["Idea", "Skills he has", "Money to start", "Customers he knows"],
            rows: [
              ["Clothing line", "None yet", "High: inventory, design, samples", "Friends"],
              ["Food truck", "None yet", "Very high: truck, permits, equipment", "None"],
              ["Cleanouts plus small repairs", "Hauling, basic carpentry, drywall patching", "Low: he has the truck and tools", "Realtors and landlords from the crew"],
            ],
          },
          {
            type: "knowledge-check",
            question: "Which is the clearest business idea?",
            options: [
              "\"I want to be my own boss.\"",
              "\"Something in real estate.\"",
              "\"Landlords in Hempstead need apartments cleaned out and patched fast between tenants, and I can do both in one visit.\"",
              "\"A business that makes a lot of money.\"",
            ],
            correctIndex: 2,
            explanation: "It names the customer, the problem and the solution. That's specific enough to test.",
            optionRationales: [
              "That's a goal, not an idea.",
              "Too vague to test or plan.",
              "Correct.",
              "That's a hope, not a description of what you'll do.",
            ],
          },
        ],
      },
      {
        heading: "Test it before you spend money",
        blocks: [
          {
            type: "paragraph",
            text: "The cheapest way to find out whether an idea works is to talk to the people you think will pay. Not your friends or family, who want to be supportive, but real possible customers. Ask about the problem and what they do about it now. Listen for how much it costs them, how often it happens, and whether they're already paying someone.",
          },
          {
            type: "list",
            items: [
              "Ask about the past, not the future: \"The last time you needed a house cleared out, what did you do?\"",
              "Ask what it cost them, in money and in time.",
              "Ask what they didn't like about whoever they used.",
              "Don't pitch. You're there to learn, not to sell.",
              "Count what people do, not what they say. A request for a price is worth more than \"great idea.\"",
            ],
          },
          {
            type: "worked-example",
            title: "Jaylen's ten conversations",
            task: "Test the cleanout-plus-repairs idea with possible customers in two weeks.",
            steps: [
              {
                move: "List 15 realtors, property managers and landlords he has met on jobs, and call or visit 10 of them.",
                why: "These are the people who would actually pay. Ten conversations is enough to see a pattern.",
              },
              {
                move: "Ask each about the last time a property needed clearing and fixing before a sale or a new tenant.",
                why: "Real past events show the real problem, not a guess.",
              },
              {
                move: "Write down what they used, what it cost, how long it took and what went wrong.",
                why: "Notes turn conversations into evidence he can compare.",
              },
              {
                move: "Count the results: 7 of 10 described the same headache, 4 asked when he could start, and 2 offered a job next month.",
                why: "Requests for prices and real jobs are the strongest signal there is.",
              },
            ],
            result: "Strong evidence that the idea solves a real, paid problem, before he spent anything on a logo or a website.",
            takeaway: "Talk to buyers, ask about the past, and count actions, not compliments.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Real interest or polite encouragement?",
            prompt: "Sort each response.",
            buckets: [
              { id: "real", label: "Real interest" },
              { id: "polite", label: "Polite encouragement" },
            ],
            items: [
              { id: "1", text: "\"Can you look at a house on Tuesday?\"", bucket: "real" },
              { id: "2", text: "\"That sounds like a great idea!\"", bucket: "polite" },
              { id: "3", text: "\"What would you charge for a three-bedroom?\"", bucket: "real" },
              { id: "4", text: "\"I'd probably use something like that someday.\"", bucket: "polite" },
              { id: "5", text: "\"I'll give your number to the other agents in my office.\"", bucket: "real" },
              { id: "6", text: "\"You should totally go for it.\"", bucket: "polite" },
            ],
          },
          {
            type: "knowledge-check",
            question: "Why ask \"What did you do the last time?\" instead of \"Would you use my service?\"",
            options: [
              "It's more polite",
              "People's past actions show the real problem and what they pay; guesses about the future are often wrong",
              "It makes the conversation shorter",
              "It gets them to sign up faster",
            ],
            correctIndex: 1,
            explanation: "Almost everyone says yes to a hypothetical. What they actually did, and paid, is evidence.",
            optionRationales: [
              "Politeness isn't the point.",
              "Correct.",
              "It may make it longer, which is fine.",
              "You're learning, not selling.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Test an idea of your own." },
      {
        type: "list",
        ordered: true,
        items: [
          "Write one business idea as a sentence: who has the problem, what the problem is, and how you'll solve it.",
          "List the skills, tools and contacts you already have that fit it.",
          "Have three real conversations with possible customers using past-tense questions. Write down what they said and did.",
        ],
      },
    ],
  },
  {
    slug: "customers-and-competition",
    title: "Your Customer and Your Competition",
    description:
      "Know exactly who you're selling to, what they care about, and who they'd hire if not you. Then decide what makes you the better choice.",
    duration: "22 min",
    objectives: [
      "Describe a target customer in detail",
      "Research competitors using free sources",
      "Read competitor reviews for gaps you can fill",
      "Write a one-sentence reason a customer should choose you",
    ],
    sections: [
      {
        heading: "Who exactly is your customer?",
        blocks: [
          {
            type: "scenario",
            role: "Jaylen tells a mentor his customers are \"anyone with a house.\"",
            text: "The mentor laughs. \"Then you'll spend money talking to everyone and convince no one. Who called you back?\"",
            task: "Narrow \"everyone\" down to the customers who need you most.",
          },
          {
            type: "paragraph",
            text: "Your target customer is the specific group most likely to buy, buy again and send you others. Describe them as a real person: what they do, what they're worried about, how they find help, and what makes them say yes. A business that tries to sell to everyone usually has a message that fits no one.",
          },
          {
            type: "table",
            caption: "Jaylen's two best customer groups",
            columns: ["", "Real estate agents", "Small landlords"],
            rows: [
              ["What they need", "An empty, clean, patched house before photos and listing", "A unit turned over fast between tenants"],
              ["What they worry about", "Delays that push back the listing", "Lost rent while the unit sits empty"],
              ["How they find help", "Referrals from other agents", "Word of mouth and online search"],
              ["Why they'd buy again", "They list houses every month", "Tenants move out every year or two"],
            ],
          },
          {
            type: "knowledge-check",
            question: "Why is \"anyone with a house\" a weak target customer?",
            options: [
              "Homeowners don't need cleanouts",
              "It's too broad to aim your message, pricing and marketing at anyone in particular",
              "The law doesn't allow it",
              "It leaves out apartments",
            ],
            correctIndex: 1,
            explanation: "A specific customer lets you say exactly what they care about. Agents care about listing dates; landlords care about lost rent.",
            optionRationales: [
              "Some do, which is why they might still be customers later.",
              "Correct.",
              "Not a legal question.",
              "The problem is that it's too broad, not too narrow.",
            ],
          },
        ],
      },
      {
        heading: "Research the competition",
        blocks: [
          {
            type: "paragraph",
            text: "Every business has competition, even if it's \"the customer does it themselves\" or \"they call three separate contractors.\" Look up who your customers would hire instead. Search on Google Maps for your service in your town, and read the company websites and reviews. Free public data, like the Census Bureau's QuickFacts, can tell you how many households and rental units an area has.",
          },
          {
            type: "paragraph",
            text: "Reviews are a gold mine. Read the one-, two- and three-star reviews of your competitors. They tell you exactly what customers hate: no-shows, surprise charges, mess left behind, slow replies. Every repeated complaint is a promise you can make and keep.",
          },
          {
            type: "worked-example",
            title: "Jaylen's competitor check",
            task: "Size up three local competitors in an afternoon.",
            steps: [
              {
                move: "Search \"junk removal Freeport NY\" and \"handyman Freeport NY\" on Google Maps and pick the three most-reviewed companies of each.",
                why: "These are who his customers find first.",
              },
              {
                move: "Note what each offers, any prices they post, and how fast they say they respond.",
                why: "That shows the standard he has to meet or beat.",
              },
              {
                move: "Read their low-star reviews and tally the complaints.",
                why: "The most common complaints were \"didn't show up,\" \"price changed on the day\" and \"left a mess.\"",
              },
              {
                move: "Notice that none of them offers cleanout and repairs in one visit.",
                why: "That's a gap his idea fills.",
              },
            ],
            result: "A clear picture of the market: reliable, upfront-priced, one-visit service is what's missing.",
            takeaway: "Competitors' bad reviews are your list of promises to keep.",
          },
          {
            type: "paragraph",
            text: "Put it together in one sentence that says why a customer should choose you. Jaylen's: \"Brooks Property Services clears out and patches a house in one visit, at the price we quote, and leaves it broom clean, so agents can list on schedule.\" That sentence drives his flyers, his website and what he says on the phone.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Turn complaints into promises",
            prompt: "Match each common competitor complaint to the promise that answers it.",
            items: [
              { id: "1", text: "\"They never showed up.\"", match: "Text confirmation the day before, and on time or we call" },
              { id: "2", text: "\"The price went up on the day.\"", match: "Written price before we start, and we stick to it" },
              { id: "3", text: "\"They left a mess.\"", match: "Broom clean when we leave, every time" },
              { id: "4", text: "\"Took days to call back.\"", match: "Reply the same business day" },
            ],
          },
          {
            type: "knowledge-check",
            question: "What's the most useful thing to read when researching competitors?",
            options: [
              "Their five-star reviews only",
              "Their low-star reviews, to find repeated complaints you can solve",
              "Their logo and colors",
              "Their social media follower counts",
            ],
            correctIndex: 1,
            explanation: "Complaints show what the market is missing. Solving them is a reason to choose you.",
            optionRationales: [
              "Good reviews show what's expected, but complaints show the gaps.",
              "Correct.",
              "Branding matters less than service.",
              "Followers don't tell you what customers want.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Research your own market." },
      {
        type: "list",
        ordered: true,
        items: [
          "Describe your target customer in five sentences: who they are, what they need, what they worry about, how they find help, why they'd buy again.",
          "Find three competitors on Google Maps and read ten low-star reviews for each. List the repeated complaints.",
          "Write your one-sentence reason a customer should choose you.",
        ],
      },
    ],
  },
  {
    slug: "the-one-page-plan",
    title: "The One-Page Business Plan",
    description:
      "You don't need a 40-page document to start. You need a clear page that says what you sell, to whom, how you'll reach them, what it costs and how you'll make money.",
    duration: "20 min",
    objectives: [
      "Explain the difference between a traditional and a lean business plan",
      "Write a one-page plan for a service business",
      "List realistic startup costs",
      "Find free help writing and checking a plan",
    ],
    sections: [
      {
        heading: "Two kinds of plans",
        blocks: [
          {
            type: "scenario",
            role: "Jaylen downloads a business plan template. It's 38 pages long and asks for five-year financial projections.",
            text: "He closes it and almost gives up. A friend who runs a landscaping company tells him she started with one page taped to her fridge.",
            task: "Pick the right kind of plan for where he is now.",
          },
          {
            type: "paragraph",
            text: "The Small Business Administration describes two kinds of business plans. A traditional plan is detailed and takes time to write; lenders and investors commonly ask for it. A lean plan is fast and high level, covering only the key pieces. If you're starting small with your own money, a lean, one-page plan is the right tool. You can write the long version later if you apply for a loan.",
          },
          {
            type: "table",
            caption: "Traditional versus lean (SBA)",
            columns: ["", "Traditional plan", "Lean plan"],
            rows: [
              ["Length", "Many pages", "One page or a chart"],
              ["Time to write", "Days or weeks", "An afternoon"],
              ["Best for", "Bank loans and investors", "Starting and testing a small business"],
              ["Includes", "Market analysis, management, funding request, financial projections", "Customers, value, channels, costs, revenue"],
            ],
          },
          {
            type: "knowledge-check",
            question: "Jaylen is starting with $3,000 of his own money and no loan. Which plan makes most sense now?",
            options: [
              "A traditional plan with five-year projections",
              "A lean, one-page plan he can update as he learns",
              "No plan at all",
              "Whatever a template website sells him",
            ],
            correctIndex: 1,
            explanation: "A lean plan keeps him focused without slowing him down. He can expand it if he ever needs a loan.",
            optionRationales: [
              "That's for lenders and investors, which he doesn't need yet.",
              "Correct.",
              "Even one page keeps decisions clear.",
              "Free templates from the SBA work fine.",
            ],
          },
        ],
      },
      {
        heading: "Writing the page",
        blocks: [
          {
            type: "worked-example",
            title: "Jaylen's one-page plan",
            task: "Fill in each part of a lean plan for Brooks Property Services.",
            steps: [
              {
                move: "Customer: real estate agents and small landlords in southern Nassau County.",
                why: "The specific groups his conversations pointed to.",
              },
              {
                move: "Problem and value: \"Cleared, patched and broom clean in one visit, at the quoted price.\"",
                why: "The reason to choose him, from the competitor research.",
              },
              {
                move: "Channels: visits to real estate offices, a Google Business Profile, and referrals.",
                why: "How his customers actually find help.",
              },
              {
                move: "Revenue: cleanouts priced by how much of the trailer a job fills, and repairs priced per job.",
                why: "How money comes in. Pricing gets its own module.",
              },
              {
                move: "Costs: dump fees, fuel, insurance, trailer maintenance, a phone line and a helper on big jobs.",
                why: "What he spends to deliver the service.",
              },
              {
                move: "Goal: 8 paid jobs a month by the end of month three.",
                why: "A specific target he can check against.",
              },
            ],
            result: "One page that fits on the fridge, and that he updates every month.",
            takeaway: "Customer, value, channels, revenue, costs, goal. One page, updated often.",
          },
          {
            type: "paragraph",
            text: "List your startup costs honestly: the one-time things you need before the first job, like insurance, registration fees, a few tools, business cards or a domain name, plus enough money to cover a couple of months of running costs. Keep the list short; buy only what the first jobs require.",
          },
          {
            type: "callout",
            variant: "info",
            text: "Free help: on Long Island, the Small Business Development Center hosted at Farmingdale State College gives free one-on-one advising to anyone starting or running a business. SCORE offers free mentoring too. Bring your one-page plan.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Fill in the plan",
            prompt: "Match each plan section to Jaylen's entry.",
            items: [
              { id: "1", text: "Customer", match: "Real estate agents and small landlords in southern Nassau" },
              { id: "2", text: "Value", match: "Cleared and patched in one visit, at the quoted price" },
              { id: "3", text: "Channels", match: "Office visits, Google Business Profile, referrals" },
              { id: "4", text: "Costs", match: "Dump fees, fuel, insurance, phone, helper" },
              { id: "5", text: "Goal", match: "8 paid jobs a month by month three" },
            ],
          },
          {
            type: "knowledge-check",
            question: "Which goal is most useful in a business plan?",
            options: [
              "\"Be successful.\"",
              "\"Get a lot of customers.\"",
              "\"8 paid jobs a month by the end of month three.\"",
              "\"Grow fast.\"",
            ],
            correctIndex: 2,
            explanation: "A specific number and date tells you whether you're on track.",
            optionRationales: [
              "Can't be measured.",
              "How many, and by when?",
              "Correct.",
              "How fast, and measured how?",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Write your page." },
      {
        type: "list",
        ordered: true,
        items: [
          "Write a one-page plan for your idea with all six parts: customer, value, channels, revenue, costs and goal.",
          "List your startup costs and circle the ones you could skip for the first month.",
          "Find the nearest Small Business Development Center or SCORE chapter and note how to book a free session.",
        ],
      },
    ],
  },
];
