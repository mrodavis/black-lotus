import type { SimDefinition, SimStep } from "@/types/sim";
import { autoRepliesStep, msg, person, recipients, signaturesStep } from "@/components/sim/apps/outlook/simkit";
import { DENISE, KEISHA, METRO, NEWS, OMAR, PATEL, harborline } from "@/lib/sims/outlook/fixtures";

/**
 * Challenge Labs (role: "challenge") for Tech Foundations module 4 (email),
 * keyed "module-4::lesson-slug". Each lab mirrors its lesson's Challenge
 * steps, in order, for students on school computers without a real mailbox.
 * New Outlook for Windows ("outlook-new"); Harborline Builders
 * scenario; fictional people and example.com addresses only.
 */

const ME = person("Jordan Rivera", "jordan.rivera@harborline.example");
const REYES = person("Carlos Reyes", "carlos.reyes@example.net");
const CLAIMS = METRO; // claims@metrohealthplan.example.com
const VENDOR = person("BrightPath Building Supply", "orders@brightpathsupply.example.com");
const CLINICAL = person("Harborline Field Staff", "clinical@harborline.example");
const RIVERSIDE = person("Riverside Family Practice", "records@riversidefamily.example.com");

const NEW_MAIL: Pick<SimStep, "action" | "alt"> = { action: { kind: "command", id: "mail.newEmail" }, alt: [{ kind: "command", id: "item.new" }] };
const SEND: SimStep = { action: { kind: "command", id: "compose.send" }, alt: [{ kind: "command", id: "compose.requestSend" }] };
const subjectHas = (...pieces: string[]): SimStep => ({ action: { kind: "type", target: "compose.subject", value: pieces, match: "all" } });
const bodyHas = (...pieces: string[]): SimStep => ({ action: { kind: "type", target: "compose.body", value: pieces, match: "all" } });
const root = (name: string): SimStep => ({ action: { kind: "dialog", id: "newFolder", values: { name, parent: [ME.email, ""] } } });

/** The Jordan Rivera mailbox at Harborline (the Tech Foundations office assistant). */
const box = (messages: Parameters<typeof harborline>[0], extra: Parameters<typeof harborline>[1] = {}) =>
  harborline(messages, { account: ME, directory: [DENISE, PATEL, KEISHA, OMAR, CLINICAL], ...extra });

export const labsEmailSims: Record<string, SimDefinition[]> = {
  "module-4::email-fundamentals": [
    {
      id: "tf-m4-email-fundamentals-lab",
      app: "outlook-new",
      role: "challenge",
      title: "Challenge Lab: Set up your professional mailbox",
      scenario:
        "Do the lesson Challenge in a working copy of new Outlook: create your signature, build four folders, and send yourself a test message. When you finish, enter your name and print or save your results page to submit with your paragraph.",
      fileName: "Inbox",
      minutes: 9,
      initial: box([msg("m1", DENISE, "Welcome to Harborline", "Hi Jordan,\n\nWelcome! Please set up your signature and folders today.\n\nDenise", "2026-10-20T08:00", { to: [ME] })]),
      tasks: [
        {
          instruction:
            'Create a signature named "Standard" with your full name, "Office Assistant", "Harborline Builders", "(555) 010-2400", and the notice "This email may contain confidential information. If you are not the intended recipient, please notify the sender and delete it." Use it for new messages.',
          hint: "Settings (gear) › Accounts › Signatures › New signature. Name it Standard, type each part on its own line, then under Select default signatures choose it for New messages, and select Save.",
          steps: [
            signaturesStep(
              {
                sigs: [
                  {
                    name: "Standard",
                    text: "Jordan Rivera | Office Assistant | Harborline Builders | (555) 010-2400 | This email may contain confidential information. If you are not the intended recipient, please notify the sender and delete it.",
                  },
                ],
                defNew: "Standard",
              },
              ["[Standard]", "Office Assistant", "Harborline Builders", "(555) 010-2400", "confidential information", "New messages: Standard"],
            ),
          ],
        },
        { instruction: 'Create a folder named "Customer Inquiries".', hint: "Right-click your email address at the top of the folder list › Create new folder, or select Create new folder at the bottom of the list. Type the name and press Enter.", steps: [root("Customer Inquiries")] },
        { instruction: 'Create a folder named "Insurance & Billing".', hint: "Create new folder › type Insurance & Billing › Enter.", steps: [root("Insurance & Billing")] },
        { instruction: 'Create a folder named "Staff Communications".', hint: "Create new folder › type Staff Communications › Enter.", steps: [root("Staff Communications")] },
        { instruction: 'Create a folder named "Vendors".', hint: "Create new folder › type Vendors › Enter.", steps: [root("Vendors")] },
        {
          instruction: 'Send yourself a test message (jordan.rivera@harborline.example) with the subject "Signature Test" followed by your name, and check that your signature appears.',
          hint: "New mail › To: your own address › subject Signature Test - your name › Send. Open the message when it arrives in your Inbox.",
          steps: [NEW_MAIL, { action: { kind: "type", target: "compose.to", value: recipients(ME.email) } }, subjectHas("Signature Test"), SEND],
        },
      ],
    },
  ],

  "module-4::writing-professional-emails": [
    {
      id: "tf-m4-writing-professional-emails-lab",
      app: "outlook-new",
      role: "challenge",
      title: "Challenge Lab: Send five professional emails",
      scenario:
        "Do the lesson Challenge in a working copy of new Outlook: write and send the five emails. Write your own wording; each task lists what the message must include. When you finish, enter your name and print or save your results page to submit.",
      fileName: "Inbox",
      minutes: 15,
      initial: box([
        msg("m1", REYES, "Is my appointment confirmed?", "Hello,\n\nIs my appointment on Tuesday at 2:00 PM confirmed? Should I bring my signed contract?\n\nThank you,\nCarlos Reyes", "2026-10-20T07:50", { to: [ME], external: true }),
      ]),
      tasks: [
        {
          instruction: "Customer response: reply to Carlos Reyes. Confirm his appointment on Tuesday at 2:00 PM and ask him to bring his signed contract and a photo ID.",
          hint: "Select the message › Reply. Start with a greeting and a sentence that confirms the appointment, then ask for both cards, and close politely. Select Send.",
          steps: [
            { action: { kind: "command", id: "mail.reply" }, requires: { selection: "msg:m1" }, selectHint: "Select Carlos Reyes's message first." },
            bodyHas("2:00", "signed contract", "photo ID"),
            SEND,
          ],
        },
        {
          instruction:
            'Insurance follow-up: email Metro Property Management Claims (claims@metrohealthplan.example.com) about claim "BR-4892", which hasn\'t been processed. Put the claim number in the subject and ask for a status update in the message.',
          hint: "New mail › To › a specific subject such as Status Request: Claim BR-4892 › state your purpose in the first sentence › Send.",
          steps: [NEW_MAIL, { action: { kind: "type", target: "compose.to", value: recipients(CLAIMS.email) } }, subjectHas("BR-4892"), bodyHas("status update"), SEND],
        },
        {
          instruction:
            'Vendor inquiry: email BrightPath Building Supply (orders@brightpathsupply.example.com) asking for a price quote for "500" units of rosin paper and "100" boxes of medium nitrile gloves. Use "Quote" in the subject.',
          hint: "New mail › To › subject such as Quote Request: Rosin Paper (Roll) and Gloves › list the items › Send.",
          steps: [NEW_MAIL, { action: { kind: "type", target: "compose.to", value: recipients(VENDOR.email) } }, subjectHas("Quote"), bodyHas("500", "100", "nitrile"), SEND],
        },
        {
          instruction:
            'Internal memo: email the field staff (clinical@harborline.example) that Tuesday\'s schedule changed because an estimator is out, and that customers have been notified. Use "Schedule" in the subject.',
          hint: "New mail › To › subject such as Schedule Update: Tuesday › two or three friendly sentences › Send.",
          steps: [NEW_MAIL, { action: { kind: "type", target: "compose.to", value: recipients(CLINICAL.email) } }, subjectHas("Schedule"), bodyHas("notified"), SEND],
        },
        {
          instruction:
            'Referring office: email Riverside Family Practice (records@riversidefamily.example.com) to request records for a customer\'s upcoming procedure, within "14 days". Use "Records Request" in the subject and leave customer details for your practice\'s secure method.',
          hint: "New mail › To › subject Records Request › explain what you need and by when, and say you will send customer details through the company's secure method › Send.",
          steps: [NEW_MAIL, { action: { kind: "type", target: "compose.to", value: recipients(RIVERSIDE.email) } }, subjectHas("Records Request"), bodyHas("14 days"), SEND],
        },
      ],
    },
  ],

  "module-4::inbox-management": [
    {
      id: "tf-m4-inbox-management-lab",
      app: "outlook-new",
      role: "challenge",
      title: "Challenge Lab: Build an inbox organization system",
      scenario:
        "Do the lesson Challenge in a working copy of new Outlook: add the folders, a rule and follow-up flags the lesson describes. When you finish, enter your name and print or save your results page, and submit it with your rules table and Inbox Management Guide.",
      fileName: "Inbox",
      minutes: 10,
      initial: box(
        [
          msg("m1", CLAIMS, "Claim 48213 processed", "Claim 48213 has been processed.", "2026-10-20T08:20", { to: [ME], external: true }),
          msg("m2", PATEL, "Call back the electrical subcontractor", "Please call Riverside Electric back today about Thursday's panel upgrade slot.", "2026-10-20T08:05", { to: [ME] }),
          msg("m3", NEWS, "This week: 5 ways to shorten customer wait times", "Contractor Office Weekly.", "2026-10-20T06:00", { to: [ME], external: true }),
          msg("m4", KEISHA, "TripFee list for October", "Can you check the trip fee list against the schedule this week?", "2026-10-19T15:00", { to: [ME] }),
          msg("m5", CLAIMS, "Claim 48190 needs more information", "Claim 48190 is pending.", "2026-10-19T13:10", { to: [ME], external: true }),
        ],
        {
          folders: [
            { id: "f-customer-inquiries", name: "Customer Inquiries" },
            { id: "f-staff", name: "Staff & Internal" },
            { id: "f-vendors", name: "Vendors" },
            { id: "f-reference", name: "Reference" },
          ],
        },
      ),
      tasks: [
        { instruction: 'Create a folder named "Insurance & Billing".', hint: "Right-click your email address › Create new folder (or Create new folder at the bottom of the list) › type the name › Enter.", steps: [root("Insurance & Billing")] },
        {
          instruction: 'Inside Insurance & Billing, create a subfolder named "Metro Property Management".',
          hint: "Right-click Insurance & Billing › Create new subfolder › type Metro Property Management › Enter.",
          steps: [{ action: { kind: "dialog", id: "newFolder", values: { name: "Metro Property Management", parent: "Insurance & Billing" } } }],
        },
        { instruction: 'Create a folder named "Work Orders".', hint: "Create new folder › Work Orders › Enter.", steps: [root("Work Orders")] },
        { instruction: 'Create a folder named "@Action".', hint: "Create new folder › @Action › Enter. The @ sign sorts it near the top.", steps: [root("@Action")] },
        {
          instruction: 'Create a rule named "Metro claims": messages from claims@metrohealthplan.example.com move to the Metro Property Management folder.',
          hint: "Settings › Mail › Rules › Add new rule. Name it, choose From and type the address, choose Move to › Metro Property Management, and select Save.",
          steps: [
            {
              action: {
                kind: "dialog",
                id: "newRule",
                values: { name: "Metro claims", condition: "From", conditionValue: [CLAIMS.email, CLAIMS.name], action: "Move to", actionValue: "Metro Property Management" },
              },
            },
          ],
        },
        {
          instruction: 'Create a second rule from the Contractor Office Weekly newsletter that moves its messages to the Reference folder.',
          hint: "Right-click the newsletter › Rules › Create rule › choose Reference › OK.",
          steps: [{ action: { kind: "dialog", id: "createRuleQuick", values: { folder: "Reference" } }, requires: { selection: "msg:m3" }, selectHint: "Select the Contractor Office Weekly message first." }],
        },
        {
          instruction: 'Flag Raj Patel\'s "Call back the electrical subcontractor" for today and Keisha\'s "TripFee list for October" for this week.',
          hint: "Select each message › the arrow next to Flag / Unflag (or right-click › Flag) and choose today for Raj Patel's message and this week for Keisha's.",
          steps: [
            { action: { kind: "command", id: "item.followUp", value: "Today" }, requires: { selection: "msg:m2" }, selectHint: "Select Raj Patel's message first." },
            { action: { kind: "command", id: "item.followUp", value: "This Week" }, requires: { selection: "msg:m4" }, selectHint: "Select Keisha's message next." },
          ],
        },
        {
          instruction: "Open To Do and show the Flagged email list.",
          hint: "Select To Do in the navigation bar on the left, then Flagged email.",
          steps: [{ action: { kind: "command", id: "todo.list", value: "Flagged email" } }],
        },
      ],
    },
  ],

  "module-4::email-etiquette": [
    {
      id: "tf-m4-email-etiquette-lab",
      app: "outlook-new",
      role: "challenge",
      title: "Challenge Lab: Review, schedule, and set automatic replies",
      scenario:
        "Do the lesson Challenge in a working copy of new Outlook: review your sent mail, schedule a message, and set up automatic replies for a three-day absence. When you finish, enter your name and print or save your results page to submit with your evaluation notes and Email Etiquette Guide.",
      fileName: "Inbox",
      minutes: 8,
      initial: box([
        msg("m1", DENISE, "Coverage next month", "Jordan, please set your automatic replies before your three days off next month.", "2026-10-20T08:10", { to: [ME] }),
        msg("s1", ME, "Signed contract copies", "Hi Keisha, the signed contract scans are attached. Jordan", "2026-10-19T15:30", { folder: "sent", to: [KEISHA], read: true, attachments: [{ name: "Signed Contract Scans.pdf", size: "640 KB" }] }),
        msg("s2", ME, "Question", "can u call me", "2026-10-19T11:02", { folder: "sent", to: [OMAR], read: true }),
        msg("s3", ME, "Status Request: Claim 48190", "Hello,\n\nI am writing to ask for the status of claim 48190, submitted on October 1.\n\nThank you,\nJordan Rivera", "2026-10-18T09:40", { folder: "sent", to: [CLAIMS], read: true }),
      ]),
      tasks: [
        {
          instruction: "Open Sent Items and review your recent sent messages. (Write your evaluation notes outside the lab.)",
          hint: "Select Sent Items in the folder pane and read each message. Note the subject, greeting, first sentence, closing and signature.",
          steps: [{ action: { kind: "command", id: "mail.folder", value: ["sent", "Sent Items"] } }],
        },
        {
          instruction: 'Write a message to yourself with the subject "Scheduled send test" and schedule it for today at 11:30 AM instead of sending it now.',
          hint: "New mail › To: your own address › subject › the arrow next to Send › Schedule send › Custom time › today's date and 11:30 AM › Send.",
          steps: [
            NEW_MAIL,
            { action: { kind: "type", target: "compose.to", value: recipients(ME.email) } },
            { action: { kind: "type", target: "compose.subject", value: "Scheduled send test" } },
            { action: { kind: "dialog", id: "scheduleSend", values: { when: "Custom time", date: "10/20/2026", time: "11:30 AM" } } },
          ],
        },
        {
          instruction: "Find the scheduled message where it waits until it is sent.",
          hint: "In new Outlook, a scheduled message waits in Drafts. Select Drafts in the folder pane.",
          steps: [{ action: { kind: "command", id: "mail.folder", value: ["drafts", "Drafts"] } }],
        },
        {
          instruction:
            'Set automatic replies for a three-day absence from 11/16/2026 8:00 AM to 11/18/2026 5:00 PM. Write your own inside message that gives your return date, "Thursday, November 19", and names "Omar Haddad" as the contact for urgent matters.',
          hint: "Settings › Accounts › Automatic replies › turn on › Send replies only during a time period › set the dates and times › type your message › Save.",
          steps: [
            autoRepliesStep(
              { start: ["11/16/2026", "8:00 AM"], end: ["11/18/2026", "5:00 PM"], inside: "I am out of the office and will return on Thursday, November 19. For urgent matters, please contact Omar Haddad." },
              ["Send automatic replies", "Time range: 11/16/2026 8:00 AM to 11/18/2026 5:00 PM", "Thursday, November 19", "Omar Haddad"],
            ),
          ],
        },
      ],
    },
  ],
};
