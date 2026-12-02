import { Lesson } from "@/types/lesson";

/**
 * Entrepreneurship Lab, Module 4: Making it official and protecting it.
 *
 * Checked December 2026:
 * - NYC Business (Business Certificate for Sole Proprietorships and General
 *   Partnerships) and NY General Business Law 130: a sole proprietor doing
 *   business under a name other than their own files an assumed name
 *   (business) certificate with the county clerk.
 * - NYS Department of State, "Forming a Limited Liability Company": Articles
 *   of Organization filing fee $200; publication in two newspapers for six
 *   consecutive weeks, designated by the county clerk; Certificate of
 *   Publication with a $50 fee; failure to publish and file within 120 days
 *   can suspend the LLC's authority to do business; members must adopt a
 *   written operating agreement.
 * - FinCEN, March 2025 interim final rule: U.S. companies and U.S. persons
 *   are exempt from federal beneficial ownership (BOI) reporting. Sidley
 *   (Feb 2026): the NY LLC Transparency Act took effect January 1, 2026 but,
 *   after the governor's December 19, 2025 veto of S8432, applies only to
 *   LLCs formed outside the U.S.
 * - Nassau County Department of Consumer Affairs, "Who Must Be Licensed?":
 *   home improvement contractors working on residences of up to three
 *   families need a county license (includes roofing, painting, pool work,
 *   solar installation, tree work). NYC: home improvement contractor
 *   licenses are issued by the Department of Consumer and Worker Protection.
 * - NYS Workers' Compensation Board: workers' compensation, disability (DBL)
 *   and Paid Family Leave coverage are required once a business has
 *   employees, including part-time workers, family members and volunteers;
 *   not required for a sole proprietor with no employees.
 * - FTC "Cybersecurity Basics" for small business: automatic updates,
 *   backups, device passwords, encryption, multi-factor authentication,
 *   passwords of at least 12 characters never reused, WPA2 or WPA3 Wi-Fi,
 *   regular staff training.
 * - FBI IC3 2025 Internet Crime Report (via Adams and Reese): $20.877
 *   billion in reported losses; business email compromise $3.046 billion
 *   across 24,768 complaints.
 * - Lessons say this is not legal advice and point to the SBDC, the county
 *   clerk, the Department of State and licensing offices.
 */

export const m4: Lesson[] = [
  {
    slug: "choosing-a-business-structure",
    title: "Choosing a Business Structure",
    description:
      "Sole proprietor or LLC? Learn what each one means, what it costs in New York, and the steps to set it up correctly.",
    duration: "22 min",
    objectives: [
      "Explain the difference between a sole proprietorship and an LLC",
      "File for an assumed name when you use a business name",
      "List New York's steps and costs to form an LLC, including publication",
      "Know which federal and state ownership reports apply to a new New York LLC",
    ],
    sections: [
      {
        heading: "Sole proprietor or LLC",
        blocks: [
          {
            type: "scenario",
            role: "A property manager tells Jaylen she can only hire vendors with a business name, an EIN and a certificate of insurance.",
            text: "His cousin says he has to form an LLC right away. A friend says LLCs in New York cost thousands. He isn't sure what he needs.",
            task: "Pick the right structure and do it correctly.",
          },
          {
            type: "callout",
            variant: "info",
            text: "This lesson explains how business structures work in New York. It isn't legal advice. For your situation, talk to the Small Business Development Center, an accountant or a lawyer.",
          },
          {
            type: "paragraph",
            text: "If you start working for yourself and do nothing else, you're a sole proprietor: you and the business are legally the same, and you report its profit on your personal tax return. It's the simplest and cheapest way to start. If you use a business name that isn't your own, like \"Brooks Property Services\" instead of \"Jaylen Brooks,\" New York requires an assumed name certificate, filed with the county clerk.",
          },
          {
            type: "paragraph",
            text: "A limited liability company (LLC) is a separate legal entity. It can help separate business debts and lawsuits from your personal assets, as long as you keep business and personal money apart and follow the rules. It doesn't protect you from your own negligence, and lenders often ask owners to personally guarantee loans. For tax purposes, a one-owner LLC is treated much like a sole proprietorship unless it chooses otherwise.",
          },
          {
            type: "table",
            caption: "Side by side",
            columns: ["", "Sole proprietor", "LLC"],
            rows: [
              ["Separate from you legally?", "No", "Yes"],
              ["Set up with", "Nothing, or an assumed name certificate at the county clerk", "Articles of Organization at the NYS Department of State"],
              ["State filing fee", "County clerk fee for a business certificate", "$200, plus publication costs and a $50 Certificate of Publication"],
              ["Ongoing paperwork", "Low", "Operating agreement, publication, separate records"],
              ["Taxes for one owner", "Personal return, Schedule C", "Usually the same, unless it elects otherwise"],
            ],
          },
          {
            type: "knowledge-check",
            question: "Jaylen works alone under his own name, \"Jaylen Brooks.\" Does he need an assumed name certificate?",
            options: [
              "Yes, every business needs one",
              "No. It's required when you do business under a name other than your own",
              "Only if he has employees",
              "Only in New York City",
            ],
            correctIndex: 1,
            explanation: "A business certificate is needed when a sole proprietor uses a trade name. Working under your own name doesn't require one.",
            optionRationales: [
              "Not when you use your own name.",
              "Correct.",
              "Employees don't decide it; the name does.",
              "It's a statewide rule, filed with the county clerk.",
            ],
          },
        ],
      },
      {
        heading: "Forming an LLC in New York",
        blocks: [
          {
            type: "paragraph",
            text: "Forming an LLC in New York starts with filing Articles of Organization with the Department of State, for a $200 fee. Then comes a step most states don't have: publication. Within 120 days, the LLC must publish a notice in two newspapers chosen by the county clerk, once a week for six weeks, and then file a Certificate of Publication with a $50 fee. Newspaper costs vary a lot by county, and that's where the \"thousands\" stories come from. Skipping publication can get the LLC's authority to do business suspended.",
          },
          {
            type: "worked-example",
            title: "Jaylen forms Brooks Property Services LLC",
            task: "Set up the LLC in the right order.",
            steps: [
              {
                move: "Search the Department of State's business database to make sure the name is available.",
                why: "The LLC's name has to be distinguishable from existing ones.",
              },
              {
                move: "File Articles of Organization online with the Department of State and pay the $200 fee.",
                why: "This creates the LLC.",
              },
              {
                move: "Adopt a written operating agreement, even as the only member.",
                why: "New York requires one within 90 days of filing. It's kept with his records, not filed.",
              },
              {
                move: "Get a free EIN from the IRS, then open a business bank account in the LLC's name.",
                why: "Keeping LLC money separate is what makes the liability protection hold up.",
              },
              {
                move: "Publish in the two newspapers the county clerk designates, then file the Certificate of Publication with the $50 fee, all within 120 days.",
                why: "It's required in New York, and missing the deadline can suspend the LLC.",
              },
            ],
            result: "A properly formed LLC with its own bank account, operating agreement and completed publication.",
            takeaway: "Name check, Articles ($200), operating agreement, EIN and bank account, publication within 120 days.",
          },
          {
            type: "paragraph",
            text: "Two ownership-reporting rules have changed. Since March 2025, companies formed in the U.S. are exempt from the federal beneficial ownership (BOI) report. New York's LLC Transparency Act took effect January 1, 2026, but after a December 2025 veto it applies only to LLCs formed outside the U.S. For an LLC formed in New York, neither report is required under the rules as they stand. Rules like these change, so check before you file.",
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "Form the LLC in order",
            prompt: "Put the steps in order.",
            items: [
              { id: "a", text: "Check that the name is available" },
              { id: "b", text: "File Articles of Organization ($200)" },
              { id: "c", text: "Adopt a written operating agreement" },
              { id: "d", text: "Get a free EIN" },
              { id: "e", text: "Open a business bank account" },
              { id: "f", text: "Publish for six weeks and file the Certificate of Publication" },
            ],
          },
          {
            type: "knowledge-check",
            question: "What happens if a New York LLC never completes publication within 120 days?",
            options: [
              "Nothing",
              "Its authority to do business can be suspended",
              "It automatically becomes a corporation",
              "The $200 fee is refunded",
            ],
            correctIndex: 1,
            explanation: "The Department of State can suspend an LLC's authority to do business until it publishes and files the Certificate of Publication.",
            optionRationales: [
              "There is a consequence.",
              "Correct.",
              "It doesn't change type.",
              "Fees aren't refunded.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Decide your structure." },
      {
        type: "list",
        ordered: true,
        items: [
          "Decide whether you'd start as a sole proprietor or an LLC, and write two reasons.",
          "Find your county clerk's page for business certificates and note the fee.",
          "Search the Department of State's business database for your business name idea.",
        ],
      },
    ],
  },
  {
    slug: "licenses-insurance-and-employees",
    title: "Licenses, Insurance and Your First Hire",
    description:
      "Know which licenses your work needs, which insurance protects you, and what New York requires the day you hire your first helper.",
    duration: "22 min",
    objectives: [
      "Find out which local licenses a trades business needs",
      "Explain the main types of business insurance",
      "List what New York requires once you have an employee",
      "Explain why helpers usually can't be paid as independent contractors",
    ],
    sections: [
      {
        heading: "Licenses and insurance",
        blocks: [
          {
            type: "scenario",
            role: "A homeowner in Massapequa asks Jaylen to clear out her garage, then repaint it and replace a door.",
            text: "The cleanout is simple. The painting and door replacement are home improvement work, and she asks for his license number and proof of insurance before she'll sign.",
            task: "Know what he needs before taking on more than cleanouts.",
          },
          {
            type: "paragraph",
            text: "Many counties and cities license home improvement contractors. In Nassau County, the Department of Consumer Affairs licenses contractors who repair, remodel, paint or improve homes of up to three families, including work like roofing, painting and solar installation. In New York City, the Department of Consumer and Worker Protection issues home improvement contractor licenses. Suffolk and other counties have their own rules. Check with the licensing office in every county you plan to work in.",
          },
          {
            type: "table",
            caption: "Common business insurance",
            columns: ["Coverage", "What it protects against"],
            rows: [
              ["General liability", "Damage to a customer's property or injury to someone else caused by your work"],
              ["Commercial auto", "Accidents in vehicles used for the business; personal policies often exclude business use"],
              ["Workers' compensation", "Employee injuries on the job; required in New York once you have employees"],
              ["Disability and Paid Family Leave", "Employee time off for non-work injury or illness, or family needs; required with employees"],
              ["Tools and equipment", "Theft or damage to your tools and trailer"],
            ],
          },
          {
            type: "paragraph",
            text: "Even where a license doesn't require it, most customers, property managers and general contractors will ask for a certificate of insurance before you start. Shop with an independent agent who works with trades businesses, and make sure your auto policy covers business use of your truck and trailer.",
          },
          {
            type: "knowledge-check",
            question: "Jaylen wants to start painting and replacing doors for homeowners in Nassau County. What should he check first?",
            options: [
              "Nothing; any handyman can do it",
              "Whether he needs a Nassau County home improvement license, and his insurance",
              "Only whether he has a ladder",
              "Whether the homeowner has insurance",
            ],
            correctIndex: 1,
            explanation: "Painting and remodeling homes are home improvement work that Nassau County licenses. Customers will also expect proof of insurance.",
            optionRationales: [
              "Nassau licenses home improvement contractors.",
              "Correct.",
              "Tools come after the license and insurance.",
              "His own coverage is what matters.",
            ],
          },
        ],
      },
      {
        heading: "Hiring your first helper",
        blocks: [
          {
            type: "paragraph",
            text: "Once you have an employee, New York requires workers' compensation coverage, plus disability (DBL) and Paid Family Leave coverage, which must be in place within about four weeks after the employee's 30th day. Employees include part-time workers, family members and even volunteers. A sole proprietor with no employees isn't required to carry them. You'll also need to run payroll: withhold taxes, pay employer taxes and file the reports, which a payroll service can handle.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Calling a helper an \"independent contractor\" doesn't make them one. Someone who works when you say, uses your truck and tools, and follows your direction is usually an employee. Misclassifying workers can bring back taxes, penalties, and no coverage when someone gets hurt.",
          },
          {
            type: "worked-example",
            title: "Hiring Devon for big jobs",
            task: "Jaylen wants to bring on a helper two days a week.",
            steps: [
              {
                move: "Treat Devon as an employee: Jaylen sets the hours, provides the truck and tools, and directs the work.",
                why: "That level of control points to an employee, not a contractor.",
              },
              {
                move: "Buy workers' compensation before Devon starts, and set up disability and Paid Family Leave coverage at the same time.",
                why: "New York requires all three for employees, including part-time ones. Setting them up together means nothing is missed.",
              },
              {
                move: "Sign up for a payroll service to handle withholding, employer taxes and filings.",
                why: "Payroll mistakes are expensive, and a service is cheaper than penalties.",
              },
              {
                move: "Complete the new-hire paperwork, including the federal I-9 and W-4 forms.",
                why: "Every employer has to complete these for every employee.",
              },
            ],
            result: "A legal first hire, covered if he's injured, with payroll handled correctly.",
            takeaway: "Employee by default, coverage before day one, payroll service, paperwork on file.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Required with your first employee?",
            prompt: "Sort each item.",
            buckets: [
              { id: "req", label: "Required in New York with employees" },
              { id: "opt", label: "Smart, but not legally required for everyone" },
            ],
            items: [
              { id: "1", text: "Workers' compensation coverage", bucket: "req" },
              { id: "2", text: "Disability (DBL) and Paid Family Leave coverage", bucket: "req" },
              { id: "3", text: "A tools and equipment policy", bucket: "opt" },
              { id: "4", text: "Withholding payroll taxes", bucket: "req" },
              { id: "5", text: "A company uniform", bucket: "opt" },
            ],
          },
          {
            type: "knowledge-check",
            question: "Jaylen's younger brother helps on weekends for cash. Does that affect New York's coverage requirements?",
            options: [
              "No, family doesn't count",
              "Yes. New York counts family members, part-time workers and volunteers for workers' comp and disability coverage",
              "Only if he works over 40 hours",
              "Only if he's paid by check",
            ],
            correctIndex: 1,
            explanation: "The Workers' Compensation Board counts family members and part-time workers as employees for coverage purposes.",
            optionRationales: [
              "Family members count.",
              "Correct.",
              "There's no hours threshold for coverage.",
              "Payment method doesn't matter.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Make your compliance list." },
      {
        type: "list",
        ordered: true,
        items: [
          "Find the home improvement licensing office for your county and list its requirements.",
          "Get one insurance quote, or list the coverages you'd ask an agent about.",
          "Write the steps you'd take before your first employee's first day.",
        ],
      },
    ],
  },
  {
    slug: "protecting-your-business-online",
    title: "Protecting Your Business Online",
    description:
      "Small businesses are prime targets for scams. Lock down your accounts, spot fake invoices and payment-change emails, and protect your customers' information.",
    duration: "20 min",
    objectives: [
      "Set up strong passwords and multi-factor authentication",
      "Recognize business email compromise and fake payment requests",
      "Verify payment changes safely",
      "Back up business records and protect customer information",
    ],
    sections: [
      {
        heading: "Lock down your accounts",
        blocks: [
          {
            type: "scenario",
            role: "Jaylen gets an email that looks like it's from his dump site: \"We've changed banks. Please send this month's balance of $1,840 to the new account below.\"",
            text: "The logo looks right and the amount is close to what he owes. The email address has one letter different from the real one.",
            task: "Recognize the scam and protect the business.",
          },
          {
            type: "paragraph",
            text: "Small businesses are attractive to scammers because they often have money moving and no IT department. The FBI's Internet Crime Complaint Center received over a million complaints in 2025, with reported losses of nearly $21 billion. Business email compromise alone, where criminals impersonate a vendor, boss or customer to redirect a payment, accounted for about $3 billion.",
          },
          {
            type: "list",
            items: [
              "Turn on multi-factor authentication for email, banking, payment apps and your Google Business Profile.",
              "Use passwords of at least 12 characters, and never reuse them. A password manager makes this easy.",
              "Set phones, laptops and software to update automatically.",
              "Back up business files to the cloud or an external drive.",
              "Change your Wi-Fi router's default name and password, and use WPA2 or WPA3 encryption.",
            ],
          },
          {
            type: "knowledge-check",
            question: "Which single step does the most to protect your business email from being taken over?",
            options: [
              "A longer email signature",
              "Turning on multi-factor authentication",
              "Using the same password everywhere so you don't forget it",
              "Checking email less often",
            ],
            correctIndex: 1,
            explanation: "With multi-factor authentication, a stolen password alone isn't enough to get into the account.",
            optionRationales: [
              "Signatures don't add security.",
              "Correct.",
              "Reused passwords let one breach open every account.",
              "Frequency doesn't change security.",
            ],
          },
        ],
      },
      {
        heading: "Stop the payment scam",
        blocks: [
          {
            type: "worked-example",
            title: "Handling the \"new bank account\" email",
            task: "Respond to the email asking Jaylen to pay a new account.",
            steps: [
              {
                move: "Don't reply to the email and don't use any phone number in it.",
                why: "If the email is fake, the reply and the number go to the scammer.",
              },
              {
                move: "Call the dump site using the number on an old invoice or its official website.",
                why: "A number you already trust is the only safe way to verify.",
              },
              {
                move: "Confirm with someone you know there that they did not change banks.",
                why: "Verification by phone stops nearly all payment-change scams.",
              },
              {
                move: "Report the email to the FBI's Internet Crime Complaint Center at ic3.gov, and warn the dump site.",
                why: "Reports help stop the scammer and protect other customers.",
              },
              {
                move: "Make it a rule: any change to where money goes gets verified by phone first.",
                why: "A rule protects you on a busy day when you're not paying attention.",
              },
            ],
            result: "The scam fails, the real vendor is warned, and the business has a rule that blocks the next one.",
            takeaway: "Never change where money goes based on an email. Verify by phone with a number you already trust.",
          },
          {
            type: "paragraph",
            text: "Protect your customers too. Keep their names, addresses, phone numbers and payment details only where you need them, behind a password, and never in a shared spreadsheet anyone can open. Don't text or email full card numbers. If you hire someone, train them on these rules, and remove their access when they leave.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Safe or risky?",
            prompt: "Sort each practice.",
            buckets: [
              { id: "safe", label: "Safe" },
              { id: "risky", label: "Risky" },
            ],
            items: [
              { id: "1", text: "Calling a vendor at a known number to confirm new bank details", bucket: "safe" },
              { id: "2", text: "Paying an invoice to a new account because the email looked official", bucket: "risky" },
              { id: "3", text: "Using one password for email, banking and payment apps", bucket: "risky" },
              { id: "4", text: "Turning on multi-factor authentication for business email", bucket: "safe" },
              { id: "5", text: "Keeping customer card numbers in a shared spreadsheet", bucket: "risky" },
              { id: "6", text: "Removing a former helper's access to business accounts", bucket: "safe" },
            ],
          },
          {
            type: "knowledge-check",
            question: "An email from your regular supplier asks you to pay a new bank account. What's the safest response?",
            options: [
              "Pay it, since the supplier is real",
              "Reply to the email to ask if it's legitimate",
              "Call the supplier at a number you already have, not one from the email, to confirm",
              "Forward it to a friend",
            ],
            correctIndex: 2,
            explanation: "Only a trusted, independent contact method can confirm a payment change. Replies and numbers in the email may go to the scammer.",
            optionRationales: [
              "The supplier may be real, but the email may not be.",
              "Your reply would go to the scammer if it's fake.",
              "Correct.",
              "That doesn't verify anything.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Secure your accounts this week." },
      {
        type: "list",
        ordered: true,
        items: [
          "Turn on multi-factor authentication for your email and your bank account.",
          "List every account your business would use and check that no two share a password.",
          "Write your rule for verifying any change to where money goes, and who it applies to.",
        ],
      },
    ],
  },
];
