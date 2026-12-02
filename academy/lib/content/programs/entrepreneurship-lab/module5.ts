import { Lesson } from "@/types/lesson";

/**
 * Entrepreneurship Lab, Module 5: Apps and technology for your business.
 *
 * Checked December 2026:
 * - Apple Developer Program, "Membership Details": 99 USD per membership
 *   year to publish on the App Store.
 * - Google Play Console Help: US$25 one-time registration fee for a
 *   developer account.
 * - NY Attorney General, SHIELD Act page: any person or business that
 *   maintains private information of New York residents must adopt
 *   administrative, technical and physical safeguards (examples: designate
 *   a coordinator, train employees, erase media before disposal); private
 *   information now includes a username or email address with a password,
 *   plus biometric data, alongside Social Security, driver's license and
 *   account numbers; breaches must be reported to affected consumers in the
 *   most expedient time possible and to the Attorney General, Department of
 *   State and State Police.
 * - Terms like MVP, user story, front end, back end and database follow
 *   common software practice. No software prices are quoted because they
 *   change; lessons compare the kinds of cost instead.
 */

export const m5: Lesson[] = [
  {
    slug: "do-you-need-an-app",
    title: "Do You Need an App?",
    description:
      "Most small businesses need tools, not a custom app. Learn when to buy software, when to build with no-code tools, and when custom code is worth it.",
    duration: "22 min",
    objectives: [
      "List the jobs software can do for a small service business",
      "Compare off-the-shelf software, no-code tools and custom apps",
      "Decide which approach fits a specific need",
      "Explain why custom software has costs after it's built",
    ],
    sections: [
      {
        heading: "Start with the problem, not the app",
        blocks: [
          {
            type: "scenario",
            role: "A year in, Brooks Property Services has a helper, two property management clients and too many text messages.",
            text: "Jaylen writes quotes on paper, schedules jobs in his texts and loses track of who has paid. A friend says, \"You need an app, like Uber for cleanouts,\" and offers to build one for $15,000.",
            task: "Figure out what he actually needs before spending a dollar.",
          },
          {
            type: "paragraph",
            text: "An app is a tool for a job. Before anyone builds anything, write down the jobs that are slowing the business down: taking quote requests, sending estimates, scheduling crews, invoicing, collecting payment, keeping customer records, asking for reviews. Most of those jobs already have good software you can rent for a monthly fee.",
          },
          {
            type: "table",
            caption: "Three ways to get software",
            columns: ["Approach", "What it is", "Good for", "Watch out for"],
            rows: [
              ["Off-the-shelf", "Software you subscribe to, built for many businesses", "Scheduling, invoicing, payments, bookkeeping, email", "Monthly fees add up; you work the way it works"],
              ["No-code tools", "Builders where you assemble forms, databases and simple apps without writing code", "Custom forms, simple internal tools, quick tests of an idea", "Limits as you grow; you depend on the platform"],
              ["Custom code", "An app written for you by a developer, or by you", "Something that sets you apart and no product does", "Highest cost; needs ongoing fixes, updates and hosting"],
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Custom software isn't a one-time cost. After it's built, it needs hosting, security updates, bug fixes and changes when phones and browsers update. Budget for upkeep every year, not just the build.",
          },
          {
            type: "knowledge-check",
            question: "Jaylen's biggest problem is tracking who has paid. What should he try first?",
            options: [
              "Hire a developer to build a custom app",
              "An off-the-shelf invoicing or bookkeeping tool that tracks unpaid invoices",
              "Learn to code and build his own",
              "A bigger notebook",
            ],
            correctIndex: 1,
            explanation: "Invoicing and payment tracking are solved problems. Renting a proven tool costs far less than building one.",
            optionRationales: [
              "Expensive for a problem existing tools already solve.",
              "Correct.",
              "Months of work for something he can rent today.",
              "Paper is what's failing him now.",
            ],
          },
        ],
      },
      {
        heading: "When building makes sense",
        blocks: [
          {
            type: "paragraph",
            text: "Build only what makes you different, and buy everything else. A custom tool is worth considering when it does something customers value that no product offers, when it saves enough time to pay for itself, or when it becomes part of what you sell. Even then, test the idea cheaply first, often with a no-code tool or a simple form, before paying for custom code.",
          },
          {
            type: "worked-example",
            title: "Sorting Jaylen's needs",
            task: "Decide how to handle each of his five problems.",
            steps: [
              {
                move: "Invoicing and payments: subscribe to an invoicing tool that accepts cards and shows who owes what.",
                why: "Common need, mature products, low cost.",
              },
              {
                move: "Scheduling the crew: use a shared calendar or field service software his helper can see on a phone.",
                why: "Also a solved problem.",
              },
              {
                move: "Customer records: keep them in the same tool, or a simple customer list, not in text threads.",
                why: "One place for every customer's history.",
              },
              {
                move: "Photo quotes from landlords: test with a no-code form where they upload photos and describe the job.",
                why: "This is the part that could set him apart, so he tests it cheaply before building anything.",
              },
              {
                move: "Decline the $15,000 custom app for now, and revisit after the photo-quote form proves itself.",
                why: "Build only after the idea is proven and the need is clear.",
              },
            ],
            result: "Four problems solved with existing tools for a monthly fee, and one idea being tested for almost nothing.",
            takeaway: "Buy what's common, test what's different, build last.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Buy, test or build?",
            prompt: "Sort each need into the best first approach.",
            buckets: [
              { id: "buy", label: "Buy off-the-shelf" },
              { id: "test", label: "Test with a no-code tool" },
              { id: "build", label: "Consider custom code later" },
            ],
            items: [
              { id: "1", text: "Sending invoices and taking card payments", bucket: "buy" },
              { id: "2", text: "Bookkeeping and tax categories", bucket: "buy" },
              { id: "3", text: "A new idea: landlords upload photos to get a quote", bucket: "test" },
              { id: "4", text: "A proven quoting tool that now brings in half your jobs and needs features no product has", bucket: "build" },
              { id: "5", text: "Shared crew calendar", bucket: "buy" },
              { id: "6", text: "A simple internal checklist app for crew job photos", bucket: "test" },
            ],
          },
          {
            type: "knowledge-check",
            question: "Why test a new idea with a no-code tool before paying for custom code?",
            options: [
              "No-code tools are always better than custom code",
              "It's a cheap way to learn whether customers actually use it before spending heavily",
              "Custom code is illegal for small businesses",
              "No-code apps never need updates",
            ],
            correctIndex: 1,
            explanation: "A quick test shows whether the idea works. If it does, you build with real evidence and clearer requirements.",
            optionRationales: [
              "Each has its place; no-code has limits.",
              "Correct.",
              "Not true.",
              "They still depend on the platform and need upkeep.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Map your own software needs." },
      {
        type: "list",
        ordered: true,
        items: [
          "List every task in your business idea that involves paperwork, texts or tracking.",
          "For each one, find one off-the-shelf tool that does it and note its pricing model.",
          "Pick the one task that could set you apart, and describe how you'd test it without custom code.",
        ],
      },
    ],
  },
  {
    slug: "planning-an-mvp",
    title: "Planning an App: Users, Features and an MVP",
    description:
      "Whether you build it or hire someone, an app starts on paper. Write user stories, cut features to a minimum viable product, sketch the screens and test them with real users.",
    duration: "22 min",
    objectives: [
      "Write user stories that describe what an app must do",
      "Separate must-have features from nice-to-haves",
      "Define a minimum viable product (MVP)",
      "Sketch screens and test them with users before anything is built",
    ],
    sections: [
      {
        heading: "Users and stories",
        blocks: [
          {
            type: "scenario",
            role: "Jaylen's photo-quote form works: landlords love sending photos instead of waiting for a site visit, and a third of his jobs now start that way.",
            text: "He wants to turn it into a real app and writes a wish list: photo quotes, online booking, payments, a crew app, GPS tracking, a rewards program, chat and an AI price estimator.",
            task: "Turn the wish list into a plan small enough to build and test.",
          },
          {
            type: "paragraph",
            text: "Software teams describe features as user stories: who wants something, what they want, and why. The format is \"As a [type of user], I want [something], so that [benefit].\" Stories keep the focus on real people and real problems instead of on features that sound impressive.",
          },
          {
            type: "list",
            items: [
              "As a landlord, I want to upload photos of a unit and get a price, so that I can approve a cleanout without meeting the crew there.",
              "As a landlord, I want to accept the quote and pick a date, so that the job gets scheduled without phone tag.",
              "As Jaylen, I want to see new photo requests in one list, so that I can price them the same day.",
              "As a crew member, I want to see today's jobs with addresses and photos, so that I know what to bring.",
            ],
          },
          {
            type: "knowledge-check",
            question: "Which is a well-written user story?",
            options: [
              "\"Add GPS.\"",
              "\"The app should be modern and fast.\"",
              "\"As a landlord, I want to get a text when the crew is on the way, so that I can let them into the building.\"",
              "\"Make it like Uber.\"",
            ],
            correctIndex: 2,
            explanation: "It names the user, what they want and why, which tells a developer exactly what problem to solve.",
            optionRationales: [
              "A feature with no user or reason.",
              "Too vague to build or test.",
              "Correct.",
              "Comparisons don't say what your users need.",
            ],
          },
        ],
      },
      {
        heading: "Cutting to an MVP",
        blocks: [
          {
            type: "paragraph",
            text: "A minimum viable product (MVP) is the smallest version that solves the main problem well enough for real users to use and give feedback. Everything else waits. Most failed apps tried to do everything at once, took too long, cost too much and launched without anyone testing whether people wanted the extras.",
          },
          {
            type: "worked-example",
            title: "Cutting Jaylen's list",
            task: "Decide which features go in the first version.",
            steps: [
              {
                move: "Keep photo upload and quote, since that's the proven core.",
                why: "It's why customers use the form today.",
              },
              {
                move: "Keep accepting the quote and choosing a date.",
                why: "It completes the job the customer came to do.",
              },
              {
                move: "Keep Jaylen's list of new requests.",
                why: "Without it he can't respond the same day.",
              },
              {
                move: "Move payments, the crew app, GPS, rewards, chat and the AI estimator to \"later.\"",
                why: "His invoicing tool already handles payments, and none of the rest is proven yet.",
              },
              {
                move: "Sketch the three screens on paper and walk five landlords through them.",
                why: "Paper sketches show confusing steps before any code is written.",
              },
            ],
            result: "A first version with three screens instead of a dozen features, tested on paper with real users.",
            takeaway: "Core problem first. Sketch it, test it with real users, then build.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "MVP or later?",
            prompt: "Sort Jaylen's wish list.",
            buckets: [
              { id: "mvp", label: "In the MVP" },
              { id: "later", label: "Later" },
            ],
            items: [
              { id: "1", text: "Upload photos and describe the job", bucket: "mvp" },
              { id: "2", text: "See the quote and accept it", bucket: "mvp" },
              { id: "3", text: "Pick a job date", bucket: "mvp" },
              { id: "4", text: "Rewards points for repeat customers", bucket: "later" },
              { id: "5", text: "Live GPS tracking of the truck", bucket: "later" },
              { id: "6", text: "AI price estimator", bucket: "later" },
              { id: "7", text: "In-app chat", bucket: "later" },
            ],
          },
          {
            type: "knowledge-check",
            question: "What is an MVP?",
            options: [
              "The most valuable player on the development team",
              "The smallest version that solves the main problem well enough for real users to try",
              "The final version with every feature",
              "A paper drawing of the app",
            ],
            correctIndex: 1,
            explanation: "A minimum viable product is small on purpose. It gets real feedback quickly and cheaply.",
            optionRationales: [
              "Not in software.",
              "Correct.",
              "That's the opposite of minimum.",
              "Sketches come before the MVP; the MVP is something people can actually use.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Plan a small app." },
      {
        type: "list",
        ordered: true,
        items: [
          "Write five user stories for an app that would help your business idea.",
          "Circle the two or three that make up your MVP.",
          "Sketch the MVP's screens on paper and walk one possible customer through them. Write down where they got stuck.",
        ],
      },
    ],
  },
  {
    slug: "how-apps-get-built",
    title: "How Apps Get Built, and Hiring Help",
    description:
      "Know the parts of an app, the difference between web and mobile apps, how to hire a developer without getting burned, and your duty to protect customer data.",
    duration: "22 min",
    objectives: [
      "Name the main parts of an app: front end, back end, database and hosting",
      "Compare web apps and app-store mobile apps",
      "Hire a developer with a clear scope and ownership of your code and accounts",
      "Explain what New York's SHIELD Act expects of businesses that store customer information",
    ],
    sections: [
      {
        heading: "The parts of an app",
        blocks: [
          {
            type: "scenario",
            role: "Jaylen gets two proposals for his three-screen MVP.",
            text: "One developer says he'll build \"native iOS and Android apps.\" The other says she'll build \"a mobile-friendly web app with a database and hosting.\" The prices are very different, and Jaylen doesn't know what any of it means.",
            task: "Understand enough to compare the proposals.",
          },
          {
            type: "table",
            caption: "What an app is made of",
            columns: ["Part", "What it does", "In Jaylen's app"],
            rows: [
              ["Front end", "The screens people see and tap", "The photo upload, quote and booking screens"],
              ["Back end", "The logic that runs on a server", "Saving requests, sending notifications"],
              ["Database", "Where information is stored", "Customers, photos, quotes, dates"],
              ["Hosting", "The servers the app runs on, for a monthly fee", "A cloud hosting service"],
              ["Domain", "The web address", "An address on his business's domain"],
            ],
          },
          {
            type: "paragraph",
            text: "A web app runs in a phone's or computer's browser, so customers just open a link. It's usually the cheapest and fastest way to launch. A native mobile app is installed from the App Store or Google Play and can use more phone features, but it costs more to build, has to pass each store's review, and comes with developer fees: Apple charges $99 a year, and Google Play charges a $25 one-time registration fee. For a landlord sending photos a few times a year, a link usually beats an app they have to download.",
          },
          {
            type: "paragraph",
            text: "AI coding assistants can now write a lot of code from plain-language instructions, and they make it possible for non-programmers to build simple tools. They also make mistakes. Whoever builds the app, with or without AI, has to test it with real users and real data, and someone has to understand it well enough to fix it.",
          },
          {
            type: "knowledge-check",
            question: "Why might a mobile-friendly web app be the better first choice for Jaylen's MVP?",
            options: [
              "Web apps can't store photos",
              "Customers just open a link, it's usually cheaper and faster to build, and there's no app store review or developer fee",
              "Native apps are illegal for small businesses",
              "Web apps don't need hosting",
            ],
            correctIndex: 1,
            explanation: "For occasional users, a link is easier than a download, and a web app avoids app store fees and review.",
            optionRationales: [
              "Web apps handle photo uploads fine.",
              "Correct.",
              "Not true.",
              "Every app needs hosting.",
            ],
          },
        ],
      },
      {
        heading: "Hiring a developer and protecting data",
        blocks: [
          {
            type: "worked-example",
            title: "Hiring for the MVP",
            task: "Hire a developer for the three-screen web app without losing control of it.",
            steps: [
              {
                move: "Give each candidate the same written scope: the user stories, the paper sketches and what's out of scope.",
                why: "A clear scope makes quotes comparable and prevents \"that wasn't included\" later.",
              },
              {
                move: "Agree on milestones with a payment at each, tied to working features he can test.",
                why: "Paying for working pieces protects him if the project stalls.",
              },
              {
                move: "Put the contract in writing: the business owns the code, and the developer hands over all of it.",
                why: "Without that, he could pay for an app and not own it.",
              },
              {
                move: "Create the domain, hosting and app accounts in the business's name, and give the developer access.",
                why: "If the developer disappears, the accounts and data stay with the business.",
              },
              {
                move: "Agree on what happens after launch: bug fixes, updates and their cost.",
                why: "Upkeep is part of owning software.",
              },
            ],
            result: "A scoped, milestone-based project where the business owns the code, the accounts and the data.",
            takeaway: "Written scope, milestones, ownership in the contract, accounts in your name, a plan for upkeep.",
          },
          {
            type: "paragraph",
            text: "An app that stores customer information comes with responsibility. New York's SHIELD Act requires any business that maintains New York residents' private information to use reasonable administrative, technical and physical safeguards: for example, naming someone responsible for security, training staff, and properly erasing devices before getting rid of them. Private information includes things like Social Security and account numbers, and also a username or email address together with a password. If there's a breach, the business must notify affected customers and state officials.",
          },
          {
            type: "list",
            items: [
              "Collect only the information you actually need.",
              "Use payment processors to handle card numbers, rather than storing them yourself.",
              "Require multi-factor authentication for anyone with admin access.",
              "Make sure the developer uses secure logins and encrypted connections.",
              "Remove access for former employees and contractors right away.",
            ],
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Protects you or puts you at risk?",
            prompt: "Sort each hiring and data practice.",
            buckets: [
              { id: "protect", label: "Protects the business" },
              { id: "risk", label: "Puts the business at risk" },
            ],
            items: [
              { id: "1", text: "Hosting account created in the business's name", bucket: "protect" },
              { id: "2", text: "Paying 100 percent upfront with no milestones", bucket: "risk" },
              { id: "3", text: "Contract says the business owns the code", bucket: "protect" },
              { id: "4", text: "Storing customer card numbers in the app's database", bucket: "risk" },
              { id: "5", text: "The developer registers the domain under his own name", bucket: "risk" },
              { id: "6", text: "Using a payment processor for cards", bucket: "protect" },
            ],
          },
          {
            type: "knowledge-check",
            question: "Under New York's SHIELD Act, which of these counts as private information that needs safeguarding?",
            options: [
              "A customer's favorite color",
              "A customer's email address together with their password",
              "The business's public phone number",
              "A photo of a cleaned-out basement",
            ],
            correctIndex: 1,
            explanation: "The SHIELD Act added login credentials, a username or email with a password, to the types of private information businesses must protect.",
            optionRationales: [
              "Not private information under the law.",
              "Correct.",
              "Public business information isn't covered.",
              "A photo of a room isn't on the list, though still treat customer photos with care.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Get ready to hire." },
      {
        type: "list",
        ordered: true,
        items: [
          "Write a one-page scope for a small app: user stories, sketches and what's not included.",
          "List the accounts you'd create in your business's name before hiring anyone.",
          "Read the New York Attorney General's SHIELD Act page and list three safeguards you'd put in place.",
        ],
      },
    ],
  },
];
