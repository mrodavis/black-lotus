import { Lesson } from "@/types/lesson";

/**
 * Entrepreneurship Lab, Module 3: Pricing, cash and taxes.
 *
 * Checked December 2026:
 * - IRS, "Self-employment tax": 15.3% (12.4% Social Security, 2.9%
 *   Medicare); Schedule SE required with net self-employment earnings of
 *   $400 or more; part of the tax is deductible; estimated taxes may be due
 *   quarterly. IRS estimated tax guidance: generally required if you expect
 *   to owe $1,000 or more; due April 15, June 15, September 15 and January
 *   15 (next business day when a date falls on a weekend or holiday).
 * - IRS, "Get an EIN": free, never a fee; beware sites that charge.
 * - CPA Practice Advisor (Sept 2026) on OBBBA reporting changes: Form
 *   1099-NEC/1099-MISC threshold is $2,000 for payments made after December
 *   31, 2025 (inflation-adjusted after 2026); Form 1099-K required only above
 *   $20,000 and 200 transactions; reporting thresholds don't change what is
 *   taxable.
 * - NYS Tax Department, "Do I Need to Register for Sales Tax?": anyone making
 *   taxable sales needs a Certificate of Authority, applied for at least 20
 *   days before starting. "Contractors: Repair, Maintenance, and
 *   Installation Services to Real Property": repair, maintenance and
 *   installation work is taxable, capital improvements are not, and
 *   contractors must be registered; worked billing example ($130 materials +
 *   $250 labor, 8% tax = $30.40).
 * - Markup and margin arithmetic is standard; job figures are invented for
 *   teaching. Lessons say this is not tax advice and point to a tax
 *   professional and the SBDC.
 */

export const m3: Lesson[] = [
  {
    slug: "pricing-for-profit",
    title: "Pricing for Profit",
    description:
      "Most new businesses charge too little because they forget costs, including their own pay. Build a price from the bottom up and know the difference between markup and margin.",
    duration: "22 min",
    objectives: [
      "List the direct costs and overhead behind a job",
      "Pay yourself as part of the cost of the job",
      "Calculate a price from a target profit margin",
      "Explain the difference between markup and margin",
    ],
    sections: [
      {
        heading: "What a job really costs",
        blocks: [
          {
            type: "scenario",
            role: "Jaylen has been charging $350 for a typical one-day cleanout, because a competitor's website says \"starting at $349.\"",
            text: "He's busy every week, but at the end of the month there's almost nothing left after dump fees, gas, his helper and the insurance bill.",
            task: "Find out what a job actually costs him, and what he should charge.",
          },
          {
            type: "paragraph",
            text: "Every price has three layers. Direct costs are what a specific job uses up: materials, dump fees, fuel, and labor, including your own. Overhead is what the business costs to run whether or not you work that day: insurance, phone, software, truck payments and upkeep, marketing. Profit is what's left for the business to grow, save and survive slow months.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Pay yourself as labor. If you leave your own hours out of the price, you're working for free, and the business will look profitable on paper while you go broke.",
          },
          {
            type: "worked-example",
            title: "Costing a one-day cleanout",
            task: "Work out what Jaylen's typical cleanout really costs.",
            steps: [
              {
                move: "Direct costs: dump fees $120, fuel $25, helper 5 hours × $25 = $125, Jaylen 5 hours × $35 = $175. Total $445.",
                why: "Every cost the job itself uses, including Jaylen's own time at a fair wage.",
              },
              {
                move: "Overhead: insurance $250, phone and software $80, trailer upkeep $150, marketing $100 = $580 a month.",
                why: "Costs that exist even when he isn't working.",
              },
              {
                move: "Spread overhead across his jobs: $580 ÷ 10 jobs a month = $58 per job.",
                why: "Each job has to carry its share of running the business.",
              },
              {
                move: "Total cost per job: $445 + $58 = $503.",
                why: "That's his break-even. Charging $350 loses about $150 on every job.",
              },
            ],
            result: "The real cost of a typical job is about $503, not the $145 in dump fees and gas he'd been thinking about.",
            takeaway: "Direct costs, including your pay, plus a share of overhead, equals break-even.",
          },
          {
            type: "knowledge-check",
            question: "Which of these is overhead rather than a direct cost?",
            options: [
              "Dump fees for a specific job",
              "The helper's pay for a specific job",
              "The monthly insurance bill",
              "Fuel driving to a specific job",
            ],
            correctIndex: 2,
            explanation: "Insurance is paid every month no matter how many jobs you do. The others are used up by a specific job.",
            optionRationales: [
              "Dump fees belong to the job.",
              "The helper's pay belongs to the job.",
              "Correct.",
              "Fuel to that job belongs to the job.",
            ],
          },
        ],
      },
      {
        heading: "Setting the price",
        blocks: [
          {
            type: "paragraph",
            text: "Once you know the cost, add profit. Two words get mixed up here. Markup is profit as a percentage of cost. Margin is profit as a percentage of the price. They are not the same: a 25 percent markup gives only a 20 percent margin. To hit a target margin, divide cost by (1 minus the margin).",
          },
          {
            type: "table",
            caption: "Markup versus margin on a $503 cost",
            columns: ["Method", "Calculation", "Price", "Profit", "Margin"],
            rows: [
              ["25% markup", "$503 × 1.25", "$629", "$126", "20%"],
              ["25% margin", "$503 ÷ 0.75", "$671", "$168", "25%"],
            ],
          },
          {
            type: "worked-example",
            title: "Pricing with a 20 percent margin",
            task: "Jaylen wants a 20 percent profit margin on the $503 job.",
            steps: [
              {
                move: "Divide cost by (1 − 0.20): $503 ÷ 0.80 = $628.75.",
                why: "Dividing by one minus the margin makes profit 20 percent of the final price.",
              },
              {
                move: "Round to a clean number: $630.",
                why: "Clean prices are easier to quote and remember.",
              },
              {
                move: "Check: $630 − $503 = $127 profit. $127 ÷ $630 = about 20 percent.",
                why: "Always check the math the other way.",
              },
              {
                move: "Compare to the market. Competitors' \"starting at\" prices often climb on the day; his price is all-in and written.",
                why: "Competitors set expectations, but your costs set your floor.",
              },
            ],
            result: "A $630 all-in price that pays Jaylen, his helper and the business, with profit left over.",
            takeaway: "Cost ÷ (1 − margin) = price. Know your floor before you look at competitors.",
          },
          {
            type: "knowledge-check",
            question: "A job costs $400. What price gives a 20 percent margin?",
            options: ["$420", "$480", "$500", "$800"],
            correctIndex: 2,
            explanation: "$400 ÷ 0.80 = $500. Profit is $100, which is 20 percent of $500.",
            optionRationales: [
              "That's only a 5 percent markup.",
              "That's a 20 percent markup, which is about a 17 percent margin.",
              "Correct.",
              "That doubles the cost.",
            ],
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Pricing terms",
            prompt: "Match each term to its meaning.",
            items: [
              { id: "1", text: "Direct cost", match: "What a specific job uses up" },
              { id: "2", text: "Overhead", match: "What the business costs to run every month" },
              { id: "3", text: "Break-even", match: "The price where you make no profit and lose nothing" },
              { id: "4", text: "Markup", match: "Profit as a percentage of cost" },
              { id: "5", text: "Margin", match: "Profit as a percentage of price" },
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Price a real job." },
      {
        type: "list",
        ordered: true,
        items: [
          "List every direct cost for one typical job in your business idea, including your own hours at a fair wage.",
          "List your monthly overhead and divide it by the number of jobs you expect a month.",
          "Calculate the price for a 20 percent margin, then compare it to two competitors.",
        ],
      },
    ],
  },
  {
    slug: "cash-flow-and-bookkeeping",
    title: "Cash Flow and Bookkeeping",
    description:
      "Profit on paper doesn't pay the bills; cash does. Keep business money separate, record everything, and plan for the gap between doing the work and getting paid.",
    duration: "22 min",
    objectives: [
      "Explain the difference between profit and cash flow",
      "Set up separate business banking and get a free EIN",
      "Keep simple, complete records of income and expenses",
      "Plan for slow months and late payments",
    ],
    sections: [
      {
        heading: "Profit isn't cash",
        blocks: [
          {
            type: "scenario",
            role: "In April, Jaylen books $5,000 in jobs, his best month ever.",
            text: "On May 1st his insurance payment bounces. Two property managers haven't paid yet, and a big dump bill came due before their checks did.",
            task: "Understand how a profitable month left him short of cash.",
          },
          {
            type: "paragraph",
            text: "Cash flow is the timing of money coming in and going out. You can earn a profit and still run out of cash if you pay your costs before customers pay you. That's common in service businesses that bill property managers or contractors, who may pay 30 days or more after the work.",
          },
          {
            type: "table",
            caption: "Jaylen's April, in cash",
            columns: ["Item", "Amount"],
            rows: [
              ["Cash at the start of April", "$1,200"],
              ["Jobs paid in April", "+ $3,000"],
              ["Jobs done but not paid until May", "($2,000 owed to him)"],
              ["Dump fees, fuel, helper, supplies paid in April", "− $2,900"],
              ["Cash at the end of April", "$1,300"],
              ["Insurance due May 1st", "− $1,500"],
            ],
          },
          {
            type: "list",
            items: [
              "Ask for payment on completion, and accept cards and digital payments so customers can pay on the spot.",
              "For business customers, agree on payment terms in writing before the job, and send invoices the same day.",
              "Keep a cash cushion of at least one month of overhead before taking on slow-paying clients.",
              "Remember New York's home improvement deposit rules before collecting money upfront on that kind of work.",
            ],
          },
          {
            type: "knowledge-check",
            question: "How did Jaylen's best month leave him short on May 1st?",
            options: [
              "He wasn't profitable",
              "He paid his costs before $2,000 of his customers paid him",
              "His bank made a mistake",
              "Insurance isn't a business expense",
            ],
            correctIndex: 1,
            explanation: "The work was profitable, but the cash arrived later than the bills. That's a cash flow gap.",
            optionRationales: [
              "The month was profitable on paper.",
              "Correct.",
              "Nothing in the scenario points to the bank.",
              "Insurance is a normal business expense.",
            ],
          },
        ],
      },
      {
        heading: "Keeping the books",
        blocks: [
          {
            type: "paragraph",
            text: "Bookkeeping is just recording every dollar in and out of the business, with proof. Start by opening a separate bank account for the business, so business and personal money never mix. Many banks ask for an Employer Identification Number (EIN) to open one. An EIN is free from the IRS online; never pay a website to get one.",
          },
          {
            type: "worked-example",
            title: "Jaylen's weekly money routine",
            task: "Set up a 20-minute weekly habit that keeps the books clean.",
            steps: [
              {
                move: "Pay every business expense from the business account or business card only.",
                why: "One account makes every business dollar easy to find at tax time.",
              },
              {
                move: "Snap a photo of every receipt and dump ticket the day he gets it.",
                why: "Faded or lost receipts are lost deductions.",
              },
              {
                move: "Every Friday, enter or categorize the week's income and expenses in a bookkeeping app or spreadsheet.",
                why: "Twenty minutes a week beats a shoebox of receipts in April.",
              },
              {
                move: "Move a set percentage of every payment into a separate savings account for taxes.",
                why: "Tax money set aside can't get spent on fuel by accident.",
              },
              {
                move: "Check who owes him money and send reminders for anything past due.",
                why: "Unpaid invoices are the most common cash flow problem.",
              },
            ],
            result: "Up-to-date books, every receipt saved, taxes set aside, and no surprises.",
            takeaway: "Separate account, receipts every day, books every week, taxes set aside every payment.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Good habit or risky habit?",
            prompt: "Sort each money habit.",
            buckets: [
              { id: "good", label: "Good habit" },
              { id: "risky", label: "Risky habit" },
            ],
            items: [
              { id: "1", text: "Paying for groceries from the business account", bucket: "risky" },
              { id: "2", text: "Photographing receipts the day you get them", bucket: "good" },
              { id: "3", text: "Paying a website $200 for an EIN", bucket: "risky" },
              { id: "4", text: "Moving a percentage of each payment into a tax account", bucket: "good" },
              { id: "5", text: "Waiting until April to sort a year of receipts", bucket: "risky" },
              { id: "6", text: "Sending invoices the same day the job is done", bucket: "good" },
            ],
          },
          {
            type: "knowledge-check",
            question: "What does an EIN cost from the IRS?",
            options: ["$50", "$200", "Nothing; it's free", "It depends on your state"],
            correctIndex: 2,
            explanation: "The IRS never charges for an EIN. Sites that charge are not the IRS.",
            optionRationales: [
              "There's no fee.",
              "That's a third-party site's charge, not the IRS.",
              "Correct.",
              "It's a federal number, and free everywhere.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Set up your system." },
      {
        type: "list",
        ordered: true,
        items: [
          "Make a one-month cash flow table for your business idea: starting cash, money in, money out, ending cash.",
          "Compare two free or low-cost bookkeeping tools and pick one.",
          "Write your own weekly money routine with a day and time for each step.",
        ],
      },
    ],
  },
  {
    slug: "taxes-for-the-self-employed",
    title: "Taxes for the Self-Employed",
    description:
      "Nobody withholds taxes for you when you work for yourself. Learn self-employment tax, quarterly payments, 1099s and New York sales tax before they surprise you.",
    duration: "22 min",
    objectives: [
      "Explain self-employment tax and when it applies",
      "Plan quarterly estimated tax payments",
      "Explain the current 1099 reporting thresholds",
      "Explain when a New York contractor must collect sales tax",
    ],
    sections: [
      {
        heading: "Federal taxes on your profit",
        blocks: [
          {
            type: "scenario",
            role: "Jaylen's first year brings in $48,000 of profit after expenses.",
            text: "As an employee, taxes always came out of his paycheck. This year nobody took anything out, and in March he learns he owes thousands, plus a penalty for not paying during the year.",
            task: "Understand what he owes and how to pay as he goes.",
          },
          {
            type: "callout",
            variant: "info",
            text: "This lesson explains how the system works. It isn't tax advice. A tax professional, or free advising through the Small Business Development Center, can help with your own situation.",
          },
          {
            type: "paragraph",
            text: "When you work for yourself, you pay self-employment tax: Social Security and Medicare for yourself. The rate is 15.3 percent (12.4 percent Social Security plus 2.9 percent Medicare), figured on most of your net profit. You have to file Schedule SE once net self-employment earnings reach $400 in a year. Part of the tax is deductible. On top of that, your profit is subject to regular income tax.",
          },
          {
            type: "paragraph",
            text: "Because no employer withholds for you, the IRS expects you to pay during the year. If you expect to owe $1,000 or more when you file, you generally need to make quarterly estimated payments, due around April 15, June 15, September 15 and January 15. Skipping them can mean a penalty, even if you pay everything in April.",
          },
          {
            type: "worked-example",
            title: "Setting aside enough",
            task: "Plan how Jaylen pays as he goes next year.",
            steps: [
              {
                move: "Estimate next year's profit from this year's: about $48,000.",
                why: "Last year's numbers are the best starting point.",
              },
              {
                move: "Set aside a percentage of every payment. Many self-employed people use 25 to 30 percent; a tax professional can give him a better number.",
                why: "Self-employment tax alone is 15.3 percent, before income tax.",
              },
              {
                move: "Pay a quarter of his estimated tax by each quarterly due date, through the IRS online payment system.",
                why: "Paying through the year avoids the underpayment penalty.",
              },
              {
                move: "Track business expenses all year so his profit, and tax, are as low as the law allows.",
                why: "Every legitimate expense he records reduces taxable profit.",
              },
            ],
            result: "No surprise bill in April, and no penalty.",
            takeaway: "Set aside from every payment, pay quarterly, record every expense.",
          },
          {
            type: "knowledge-check",
            question: "What is the self-employment tax rate?",
            options: ["2.9 percent", "7.65 percent", "12.4 percent", "15.3 percent"],
            correctIndex: 3,
            explanation: "15.3 percent: 12.4 percent for Social Security and 2.9 percent for Medicare. Employees split this with their employer; the self-employed pay both halves.",
            optionRationales: [
              "That's only the Medicare part.",
              "That's the employee share when you work for someone else.",
              "That's only the Social Security part.",
              "Correct.",
            ],
          },
        ],
      },
      {
        heading: "1099s and New York sales tax",
        blocks: [
          {
            type: "paragraph",
            text: "Business customers report what they pay you on Form 1099-NEC. For payments made after December 31, 2025, the reporting threshold rose from $600 to $2,000 in a year. Payment apps and card processors send Form 1099-K only when you have more than $20,000 and more than 200 transactions. These rules change who gets a form, not what's taxable: all business income is taxable, whether or not anyone sends you a 1099.",
          },
          {
            type: "paragraph",
            text: "Sales tax is a state matter. In New York, anyone making taxable sales must register with the Tax Department for a Certificate of Authority at least 20 days before starting. For trades businesses, the rule that matters most: repair, maintenance and installation work on real property is taxable, while a capital improvement is not. Contractors doing that work must be registered. Some projects have to be judged case by case, so check before your first job.",
          },
          {
            type: "table",
            caption: "The NYS Tax Department's own billing example (8% rate)",
            columns: ["Line", "Amount"],
            rows: [
              ["Materials", "$130.00"],
              ["Labor", "$250.00"],
              ["Subtotal", "$380.00"],
              ["Sales tax at 8%", "$30.40"],
              ["Total billed", "$410.40"],
            ],
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Tax numbers",
            prompt: "Match each item to its number.",
            items: [
              { id: "1", text: "Self-employment tax rate", match: "15.3 percent" },
              { id: "2", text: "Net earnings that require Schedule SE", match: "$400" },
              { id: "3", text: "Expected tax owed that usually triggers quarterly payments", match: "$1,000" },
              { id: "4", text: "1099-NEC threshold for payments after 2025", match: "$2,000" },
              { id: "5", text: "Days before starting to apply for a NY Certificate of Authority", match: "20" },
            ],
          },
          {
            type: "knowledge-check",
            question: "A customer paid Jaylen $1,500 this year and won't send a 1099. Is that income taxable?",
            options: [
              "No, because it's under the 1099 threshold",
              "Yes. All business income is taxable whether or not a 1099 is issued",
              "Only if he was paid by check",
              "Only if it's over $600",
            ],
            correctIndex: 1,
            explanation: "The 1099 threshold decides who has to file a form, not what counts as income. He reports it either way.",
            optionRationales: [
              "The threshold is about reporting, not taxability.",
              "Correct.",
              "Payment method doesn't matter.",
              "There's no taxable minimum for business income.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Plan your taxes." },
      {
        type: "list",
        ordered: true,
        items: [
          "Estimate a year of profit for your business idea and calculate 15.3 percent of it.",
          "Put the four quarterly estimated tax dates for next year in your calendar.",
          "Read the NYS Tax Department's page on repair, maintenance and installation services, and decide whether your main service is taxable.",
        ],
      },
    ],
  },
];
