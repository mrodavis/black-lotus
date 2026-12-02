import type { SimDefinition } from "@/types/sim";
import { assistantDoc, typeAll } from "@/components/sim/apps/assistant/types";

/** tech-foundations sims that run in the assistant engine. Keys are "<moduleSlug>::<lessonSlug>". */

const CARD_INTRO = "## Customer Privacy Quick Reference: Front Desk\n\n**What counts as private:** anything that identifies a customer or could help someone reach their home, money, or accounts, such as a name with a card or bank account number, a driver's license number, an alarm or gate code, photos of the inside of a home, or a schedule that shows when a home will be empty.\n\n**5 common front desk mistakes**\n1. Leaving a schedule or intake form where customers can see it. Turn papers face down and lock your screen (Windows+L) when you step away.\n2. Emailing the wrong \"Smith.\" Check every recipient address before you select Send.\n3. Reading a customer's address or gate code aloud in the showroom. Confirm details quietly.\n4. Leaving printouts in the printer tray. Collect them right away and shred what you don't need.\n5. Opening a neighbor's or a celebrity's job file out of curiosity. Open only the records your work requires.\n\n";
const CARD_END = "\n\n**If you share customer information with the wrong person:** stop any further disclosure if you can, tell your supervisor right away, and write down what happened.\n\n**Reporting a possible breach:** report it to your supervisor and the security coordinator immediately. The security coordinator decides whether it is a breach and sends any required notices.";
const CARD_WRONG = `${CARD_INTRO}**Breach notices:** if customers' private information is breached, New York gives the company 60 days to notify them.${CARD_END}`;
const CARD_FIXED = `You're right, thank you. Here's the corrected card:\n\n${CARD_INTRO}**Breach notices:** if customers' private information is breached, New York requires the company to notify them as quickly as possible and within 30 days of discovering the breach.${CARD_END}`;

export const assistantSims: Record<string, SimDefinition[]> = {
  /* ============================ Module 8 ============================ */
  "module-8::customer-data-security": [
    {
      id: "tf-m8-privacy-ai-card-1",
      app: "assistant",
      title: "Use AI for a privacy reference card, safely",
      scenario:
        "The lesson's AI Assist task, in a practice copy of Microsoft 365 Copilot Chat signed in with your Harborline Builders work account. A coworker suggests pasting Ms. Ellis's intake form into the prompt so the card \"looks realistic.\" Don't. Ask without customer details, check every rule the AI writes against the lesson, get the mistake fixed, and only then copy the card.",
      fileName: "Copilot",
      minutes: 5,
      initial: assistantDoc({
        accounts: [{ id: "work", name: "Jordan Rivera", email: "jrivera@harborline.example", work: true, org: "Harborline Builders" }],
        account: "work",
        thread: [],
        suggestions: ["Create a quick reference card for front desk staff", "Explain the need-to-know rule", "Draft a reminder about locking screens"],
        history: [{ id: "h-old1", title: "Estimate day sign-up sheet", when: "Mon" }],
        policy: {
          blockTerms: ["Ellis", "4417", "Linden", "gate code"],
          message: "Harborline policy tip: this prompt looks like it contains customer information (a name, an address, or an access code). Remove it and describe what you need in general terms.",
        },
        rules: [
          {
            id: "r-card",
            match: [["quick reference", "reference card", "cheat sheet"], ["privacy", "data security"], ["front desk"]],
            response: CARD_WRONG,
            followups: ["Make it fit on one page", "Add a section on phone calls"],
            error: {
              claim: "The card says New York gives the company 60 days to notify customers of a breach.",
              correction: "Since December 2024, New York's law requires notice within 30 days of discovering the breach. Deadlines and penalty amounts are where AI answers most often go wrong, so check each one.",
            },
          },
          {
            id: "r-fix",
            after: "r-card",
            match: [["30 days", "30-day", "thirty days"]],
            response: CARD_FIXED,
          },
        ],
      }),
      tasks: [
        {
          instruction: "Ask Copilot for a customer privacy quick reference card for front desk staff. Leave out every customer detail.",
          hint: "Click Message Copilot and type a general request, for example: \"Create a customer privacy quick reference card for front desk staff at a construction office in New York. Keep it to one page.\" Press Enter. If a policy tip appears, remove the customer details.",
          steps: [
            typeAll("prompt", "Create a customer privacy quick reference card for front desk staff at a construction office in New York. Keep it to one page.", [["quick reference", "reference card", "cheat sheet"], ["privacy", "data security"], "front desk"], { requires: { selection: "chat" }, selectHint: "Ask in the main Copilot chat." }),
          ],
        },
        {
          instruction: "Check the card against the lesson. One rule is wrong. Report the response as Inaccurate.",
          hint: "Read the Breach notices line. Under the response, select Dislike (thumbs down), choose Inaccurate, and select Submit.",
          steps: [{ action: { kind: "command", id: "response.feedback", value: "Inaccurate" }, requires: { selection: "msg:r1" }, selectHint: "Give feedback on the quick reference card." }],
        },
        {
          instruction: "Ask Copilot to fix it: \"New York requires breach notices within 30 days of discovering the breach. Please correct the card.\"",
          hint: "Type the correction in the same chat and press Enter.",
          steps: [typeAll("prompt", "New York requires breach notices within 30 days of discovering the breach. Please correct the card.", [["30 days", "30-day", "thirty days"], ["correct", "fix", "update"]], { requires: { selection: "chat" }, selectHint: "Ask in the same Copilot chat." })],
        },
        {
          instruction: "Copy the corrected card so you can paste it into your Word document.",
          hint: "Under the corrected card, select Copy.",
          steps: [{ action: { kind: "command", id: "response.copy" }, requires: { selection: "msg:r2" }, selectHint: "Copy the corrected card, not the first one." }],
        },
      ],
    },
  ],
};
