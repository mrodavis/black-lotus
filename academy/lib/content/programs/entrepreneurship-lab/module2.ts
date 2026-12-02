import { Lesson } from "@/types/lesson";

/**
 * Entrepreneurship Lab, Module 2: Getting customers.
 *
 * Checked December 2026:
 * - Google Business Profile is free to create and manage.
 * - FTC, August 14, 2024 press release on the final rule banning fake
 *   reviews and testimonials: bans fake reviews (including AI-generated),
 *   incentives conditioned on a particular sentiment, undisclosed insider
 *   reviews, and suppressing negative reviews through threats; civil
 *   penalties for knowing violations.
 * - FTC CAN-SPAM Act Compliance Guide: no misleading headers or subject
 *   lines, identify the message as an ad, include a valid physical postal
 *   address, explain how to opt out, honor opt-outs within 10 business days;
 *   penalties up to $53,088 per email.
 * - FCC TCPA orders (FCC 24-24): consumers can revoke consent to texts in
 *   any reasonable way, including replying STOP. Lessons say only that
 *   marketing texts need the customer's permission and must stop when asked,
 *   since the details are still changing.
 * - NY Attorney General Home Improvement Fact Sheet: most home improvements
 *   over $500 need a written, plain-English contract given to the customer
 *   before work starts, with the contractor's name, address and phone,
 *   approximate start and finish dates, a specific description of work and
 *   materials with the price, and a notice of the three-business-day right
 *   to cancel; deposits before substantial completion go into an escrow
 *   account at a NY bank within five business days or are covered by a bond.
 */

export const m2: Lesson[] = [
  {
    slug: "getting-found-online",
    title: "Getting Found Online",
    description:
      "Most customers search before they call. A free Google Business Profile, real photos and honest reviews do more for a small service business than an expensive website.",
    duration: "22 min",
    objectives: [
      "Set up a Google Business Profile for a service business",
      "Explain what makes a profile show up and get calls",
      "Ask for reviews the right way",
      "Explain what the FTC's rule on fake reviews bans",
    ],
    sections: [
      {
        heading: "Your profile is your storefront",
        blocks: [
          {
            type: "scenario",
            role: "A landlord who got Jaylen's card at a real estate office searches \"Brooks Property Services\" before calling.",
            text: "Nothing comes up. She calls the company at the top of Google Maps instead, the one with 140 reviews and photos of finished jobs.",
            task: "Make sure the next customer who searches finds Jaylen.",
          },
          {
            type: "paragraph",
            text: "For a local service business, a Google Business Profile is often worth more than a website. It's free, it puts you on Google Maps and in local search results, and it shows your phone number, hours, service area, photos and reviews in one place. Many customers decide whether to call based on that box alone.",
          },
          {
            type: "list",
            items: [
              "Use your real business name, exactly as you'd write it on an invoice.",
              "Choose the most accurate category and list the specific services you offer.",
              "Set a service area instead of a street address if customers don't come to you.",
              "Add real photos: your truck, your team, and before-and-after shots of jobs.",
              "Keep hours and phone number current, and answer messages fast.",
            ],
          },
          {
            type: "paragraph",
            text: "A simple website helps too, especially for showing your services and taking quote requests. It doesn't need to be fancy. It needs your name, what you do, where you work, real photos, reviews, and a clear way to call or request a quote.",
          },
          {
            type: "knowledge-check",
            question: "Jaylen works out of his truck and customers never come to his home. What should his profile show?",
            options: [
              "His home address, so it looks established",
              "A service area covering the towns he works in",
              "A fake storefront address",
              "No location at all",
            ],
            correctIndex: 1,
            explanation: "Service-area businesses can show the area they cover instead of a street address, which keeps his home private and is accurate.",
            optionRationales: [
              "That publishes his home address for no reason.",
              "Correct.",
              "A fake address is misleading and can get the profile removed.",
              "Customers need to know where he works.",
            ],
          },
        ],
      },
      {
        heading: "Reviews, honestly",
        blocks: [
          {
            type: "paragraph",
            text: "Reviews are what convince a stranger to call. The best way to get them is simple: do good work, then ask every happy customer, right after the job, with a direct link. Most satisfied customers will leave one if you make it easy. Reply to every review, including the bad ones, calmly and briefly.",
          },
          {
            type: "paragraph",
            text: "Since 2024, a Federal Trade Commission rule bans fake reviews and the tricks around them, and the FTC can seek civil penalties against businesses that knowingly break it. That includes reviews written by people who don't exist, including AI-written ones; paying or rewarding customers only if they leave a positive review; reviews from employees or family that don't disclose the connection; and threatening people to get negative reviews removed.",
          },
          {
            type: "worked-example",
            title: "Asking for a review the right way",
            task: "Jaylen finishes a cleanout, and the agent is happy. Ask for a review.",
            steps: [
              {
                move: "Ask in person before leaving: \"Would you mind leaving a quick review? It really helps a small business.\"",
                why: "People are most willing right after they see the finished work.",
              },
              {
                move: "Text the direct review link that evening with a thank-you.",
                why: "A direct link removes every step between them and the review.",
              },
              {
                move: "Don't offer a discount for a five-star review, and don't write one for them.",
                why: "Rewards tied to a positive review and reviews written by the business are banned by the FTC rule.",
              },
              {
                move: "Reply to the review within a day and thank them by name.",
                why: "Future customers read your replies too.",
              },
            ],
            result: "An honest review, from a real customer, that helps the next one decide.",
            takeaway: "Great work, ask right away, send the link, never fake or buy it.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Allowed or banned?",
            prompt: "Sort each review practice under the FTC rule.",
            buckets: [
              { id: "ok", label: "Allowed" },
              { id: "banned", label: "Banned" },
            ],
            items: [
              { id: "1", text: "Texting every customer a link to leave an honest review", bucket: "ok" },
              { id: "2", text: "Giving $20 off only to customers who leave five stars", bucket: "banned" },
              { id: "3", text: "Having AI write reviews from made-up customers", bucket: "banned" },
              { id: "4", text: "Replying politely to a negative review", bucket: "ok" },
              { id: "5", text: "Your cousin reviewing the business without saying he's related", bucket: "banned" },
              { id: "6", text: "Threatening to sue a customer unless they remove a bad review", bucket: "banned" },
            ],
          },
          {
            type: "knowledge-check",
            question: "A competitor offers customers a free gutter cleaning in exchange for a five-star review. Is that allowed?",
            options: [
              "Yes, if the customer was happy",
              "No. The FTC rule bans incentives conditioned on writing a review with a particular sentiment",
              "Yes, as long as it's under $50",
              "Only on Google, not Yelp",
            ],
            correctIndex: 1,
            explanation: "Rewarding only positive reviews is exactly what the rule bans. Asking for honest reviews is fine.",
            optionRationales: [
              "Happiness doesn't make a conditioned reward legal.",
              "Correct.",
              "There's no dollar exception for this.",
              "The rule isn't platform-specific.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Look at local search like a customer." },
      {
        type: "list",
        ordered: true,
        items: [
          "Search for your type of service in your town. Write down what the top three profiles have in common.",
          "Draft the business name, category, services, service area and description for your own profile.",
          "Write the text message you'd send a happy customer asking for an honest review.",
        ],
      },
    ],
  },
  {
    slug: "marketing-that-pays",
    title: "Marketing That Pays for Itself",
    description:
      "Spend marketing money where jobs actually come from. Track every lead, build referral partners, and follow the rules for emails and texts.",
    duration: "22 min",
    objectives: [
      "Track where leads come from",
      "Work out cost per job for a marketing channel",
      "Build referral partnerships",
      "Follow the basic rules for marketing emails and texts",
    ],
    sections: [
      {
        heading: "Know where your jobs come from",
        blocks: [
          {
            type: "scenario",
            role: "Three months in, Jaylen has spent $600 on door hangers, $300 on online ads and a few afternoons visiting real estate offices.",
            text: "He's busy, but he has no idea which of those brought in the jobs, and he's about to spend another $600 on door hangers.",
            task: "Find out what's working before spending more.",
          },
          {
            type: "paragraph",
            text: "Ask every new caller one question: \"How did you hear about us?\" Write the answer down with the lead. After a month or two, you'll know which channels bring in jobs and which only bring in calls. The number that matters is cost per job: what you spent on a channel divided by the paid jobs it produced.",
          },
          {
            type: "worked-example",
            title: "Which channel earns its money?",
            task: "Compare Jaylen's three channels over three months.",
            steps: [
              {
                move: "Door hangers: $600 spent, 2 paid jobs. $600 ÷ 2 = $300 per job.",
                why: "Cost per job, not per call, is what matters.",
              },
              {
                move: "Online ads: $300 spent, 3 paid jobs. $300 ÷ 3 = $100 per job.",
                why: "Cheaper per job than the door hangers.",
              },
              {
                move: "Real estate office visits: about $50 in gas and coffee, 9 paid jobs. About $6 per job.",
                why: "Time costs something, but the cash cost is tiny and the jobs repeat.",
              },
              {
                move: "Compare to his average job, which brings in about $250 after direct costs.",
                why: "A channel costing $300 per job loses money on every job it brings in.",
              },
            ],
            result: "Stop the door hangers, keep a small ad budget, and double down on office visits and referrals.",
            takeaway: "Ask every lead where they heard about you, then divide spend by paid jobs.",
          },
          {
            type: "paragraph",
            text: "Referral partners are the cheapest customers you'll ever get. For a trades business, think about who sees your customers first: real estate agents, property managers, landlords, contractors in other trades, estate sale companies. Do great work for them, make them look good to their clients, and stay in touch.",
          },
          {
            type: "knowledge-check",
            question: "An ad channel cost $400 and brought 8 calls but only 2 paid jobs. What's the cost per job?",
            options: ["$50", "$100", "$200", "$400"],
            correctIndex: 2,
            explanation: "Divide spend by paid jobs, not calls: $400 ÷ 2 = $200 per job.",
            optionRationales: [
              "That's cost per call.",
              "That divides by 4.",
              "Correct.",
              "That's the total spend.",
            ],
          },
        ],
      },
      {
        heading: "Rules for emails and texts",
        blocks: [
          {
            type: "paragraph",
            text: "Email and text are great for following up with past customers, but marketing messages come with rules. Under the federal CAN-SPAM Act, every marketing email must have accurate sender information and subject lines, say it's an ad, include your physical postal address, and explain how to opt out. You must honor opt-outs within 10 business days. Penalties can reach $53,088 per email.",
          },
          {
            type: "paragraph",
            text: "Texts are stricter. Get a customer's permission before sending marketing texts, keep a record of it, and stop right away when they reply STOP or ask in any other reasonable way. Customer service texts about a job they booked are different from marketing, but the safe habit is the same: only text people who expect to hear from you.",
          },
          {
            type: "table",
            caption: "Marketing email checklist (CAN-SPAM)",
            columns: ["Requirement", "What it means for you"],
            rows: [
              ["Honest sender and subject line", "Use your business name and a subject that matches the message"],
              ["Identify it as an ad", "Make clear it's a promotion"],
              ["Physical postal address", "A real mailing address for the business"],
              ["Clear opt-out", "An easy way to unsubscribe in every email"],
              ["Honor opt-outs fast", "Within 10 business days, and don't email them again"],
            ],
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Good practice or a problem?",
            prompt: "Sort each marketing habit.",
            buckets: [
              { id: "good", label: "Good practice" },
              { id: "bad", label: "Problem" },
            ],
            items: [
              { id: "1", text: "Asking \"How did you hear about us?\" on every call", bucket: "good" },
              { id: "2", text: "Emailing a promotion with no way to unsubscribe", bucket: "bad" },
              { id: "3", text: "Texting a past customer who replied STOP last month", bucket: "bad" },
              { id: "4", text: "Thanking a referral partner after every job they send", bucket: "good" },
              { id: "5", text: "Buying a list of phone numbers and texting them promotions", bucket: "bad" },
              { id: "6", text: "Including the business mailing address in marketing emails", bucket: "good" },
            ],
          },
          {
            type: "knowledge-check",
            question: "A customer replies \"please stop texting me\" instead of STOP. What do you do?",
            options: [
              "Keep texting, since they didn't use the keyword",
              "Stop marketing texts to them, since they clearly asked",
              "Call them instead",
              "Ask them to reply STOP exactly",
            ],
            correctIndex: 1,
            explanation: "Consumers can opt out in any reasonable way. A clear request is enough.",
            optionRationales: [
              "A clear request counts even without the keyword.",
              "Correct.",
              "Switching channels doesn't respect what they asked.",
              "You can't require a specific word.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Plan your marketing." },
      {
        type: "list",
        ordered: true,
        items: [
          "Make a simple lead log with columns for date, name, how they heard about you, quoted price and whether they booked.",
          "List ten possible referral partners for your business and how you'd introduce yourself to each.",
          "Draft a marketing email to past customers that meets every item in the CAN-SPAM checklist.",
        ],
      },
    ],
  },
  {
    slug: "quotes-and-closing",
    title: "Quotes, Contracts and Closing the Job",
    description:
      "Win the job with a clear written quote, protect yourself with a proper contract, and follow up without being pushy.",
    duration: "22 min",
    objectives: [
      "Run a site visit that uncovers what the customer really needs",
      "Write a clear quote with scope, price, exclusions and terms",
      "Explain New York's rules for home improvement contracts",
      "Follow up on open quotes",
    ],
    sections: [
      {
        heading: "The site visit and the quote",
        blocks: [
          {
            type: "scenario",
            role: "A landlord in Baldwin asks Jaylen to clear out a basement apartment and patch the walls.",
            text: "On the phone she says it's \"a few things.\" When he gets there, there's a broken refrigerator, a mattress, 30 bags of clothes, two holes in the drywall and a water stain on the ceiling.",
            task: "Turn what he sees into a quote she understands and he can live with.",
          },
          {
            type: "paragraph",
            text: "Quote from what you see, not what you're told on the phone. Walk the job with the customer, ask what they want done and by when, and point out anything that could change the price, like a water stain that means a leak. The goal of the visit is to understand the job well enough that there are no surprises later.",
          },
          {
            type: "table",
            caption: "What a clear quote includes",
            columns: ["Part", "Example"],
            rows: [
              ["Scope", "Remove all contents from basement unit, including refrigerator and mattress; patch two drywall holes; sweep"],
              ["Exclusions", "Ceiling stain not included; source of the leak must be repaired first"],
              ["Price", "$1,150 total, including disposal"],
              ["Timing", "One day, Thursday, starting 8 a.m."],
              ["Terms", "Payment due on completion; quote good for 14 days"],
            ],
          },
          {
            type: "paragraph",
            text: "Exclusions protect both sides. If the quote says the ceiling stain isn't included, nobody argues later about whether \"patch the walls\" meant the ceiling too. Disposal of items with special rules, like a refrigerator that still has refrigerant, should be called out and priced.",
          },
          {
            type: "knowledge-check",
            question: "Why list exclusions on a quote?",
            options: [
              "To make the quote look longer",
              "So both sides agree on what isn't included, preventing arguments later",
              "Because the law requires a list of exclusions on every quote",
              "To raise the price",
            ],
            correctIndex: 1,
            explanation: "Clear exclusions prevent the most common dispute in service work: \"I thought that was included.\"",
            optionRationales: [
              "Length isn't the point.",
              "Correct.",
              "It's good practice rather than a universal legal requirement.",
              "Exclusions clarify scope; they don't change the price.",
            ],
          },
        ],
      },
      {
        heading: "Contracts and follow-up",
        blocks: [
          {
            type: "paragraph",
            text: "New York has specific rules for home improvement work. For most home improvements over $500, the contract must be in writing, in plain English, and given to the customer before work begins. It must include your name, address and phone number, approximate start and finish dates, a specific description of the work and materials with the price, and a notice that the customer can cancel until midnight of the third business day after signing.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Deposits are regulated too. Under New York's home improvement law, money paid before the work is substantially complete has to go into an escrow account at a New York bank within five business days, or be covered by a bond. Many counties and New York City also require a home improvement license before you take the job. Check with the licensing office where the work is.",
          },
          {
            type: "worked-example",
            title: "From quote to booked job",
            task: "Jaylen sends the Baldwin quote and wants the job.",
            steps: [
              {
                move: "Email the written quote the same day, with photos of what's included.",
                why: "Speed wins jobs, and photos show you listened.",
              },
              {
                move: "Because the job includes repair work on a home and the total is over $500, use a written home improvement contract with every required item, including the cancellation notice.",
                why: "When work may count as a home improvement, the safe choice is to meet the law's requirements. It also protects him in a dispute.",
              },
              {
                move: "Follow up by phone two days later: \"Do you have any questions about the quote?\"",
                why: "Many jobs are lost simply because nobody followed up.",
              },
              {
                move: "When she agrees, book the date in writing and send a reminder the day before.",
                why: "Confirming in writing prevents no-shows on both sides.",
              },
            ],
            result: "A booked job with a written contract that meets New York's rules.",
            takeaway: "Quote fast, put it in writing, follow up once or twice, confirm the date.",
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "From first call to booked job",
            prompt: "Put the steps in order.",
            items: [
              { id: "a", text: "Answer the call and set up a site visit" },
              { id: "b", text: "Walk the job with the customer" },
              { id: "c", text: "Send a written quote with scope, exclusions, price and timing" },
              { id: "d", text: "Follow up two days later" },
              { id: "e", text: "Sign a written contract" },
              { id: "f", text: "Confirm the date and send a reminder" },
            ],
          },
          {
            type: "knowledge-check",
            question: "A homeowner signs a $2,400 home improvement contract on Monday. Under New York law, until when can she cancel?",
            options: [
              "She can't cancel once she signs",
              "Until midnight of the third business day after signing",
              "Until the work starts",
              "Within 30 days",
            ],
            correctIndex: 1,
            explanation: "New York's home improvement law gives the customer until midnight of the third business day after signing, and the contract must tell her so.",
            optionRationales: [
              "New York gives a cancellation window for home improvement contracts.",
              "Correct.",
              "The window is set by business days after signing.",
              "It's three business days, not 30.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Practice quoting." },
      {
        type: "list",
        ordered: true,
        items: [
          "Walk a room in your home as if it were a job. Write a quote with scope, exclusions, price, timing and terms.",
          "Read the New York Attorney General's home improvement fact sheet and list what a contract has to include.",
          "Write a short, friendly follow-up message for a customer who hasn't answered a quote.",
        ],
      },
    ],
  },
];
