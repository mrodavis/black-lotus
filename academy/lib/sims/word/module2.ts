import type { SimDefinition, WordPara } from "@/types/sim";

/** Word Module 2: Basic Formatting. Keys are `${moduleSlug}::${lessonSlug}`. */
export const wordModule2Sims: Record<string, SimDefinition[]> = {
  "module-2::text-basics": [
    {
      id: "word-m2-text-basics-1",
      app: "word",
      title: "Assemble the deck care handout",
      scenario:
        "A project manager at Harborline Builders drafted a handout on caring for a new wood deck. One sentence is in the wrong section, and the manufacturer's stain instructions were pasted at the bottom straight from a website, gray background and all. Put everything where it belongs.",
      fileName: "New Deck Care Handout.docx",
      minutes: 5,
      initial: {
        paragraphs: [
          { id: "p1", style: "Title", text: "Caring for Your New Deck" },
          { id: "p2", style: "Subtitle", text: "Harborline Builders · Customer Handout" },
          { id: "p3", style: "Heading 1", text: "Before You Stain" },
          { id: "p4", text: "Let the new wood dry out first. Sprinkle a little water on a board: if it soaks in, the deck is ready." },
          { id: "p5", text: "Sweep the deck and check the forecast. You need two dry days in a row." },
          { id: "p6", style: "Heading 1", text: "Applying the Stain" },
          {
            id: "p7",
            runs: [
              { text: "Stir your " },
              { id: "r1", text: "ShoreGuard Deck Stain" },
              { text: " well and work two or three boards at a time." },
            ],
          },
          { id: "p8", text: "Brush along the length of each board and finish it end to end so you do not leave lap marks." },
          { id: "p9", text: "Write down the date, the product, and the color in your deck log, and keep it with this handout." },
          { id: "p10", style: "Heading 1", text: "Keeping a Log" },
          { id: "p11", text: "Check the deck every spring and fall for loose boards, popped nails, and worn finish." },
          { id: "p12", style: "Heading 1", text: "When to Call Us" },
          { id: "p13", text: "Call the office at (718) 555-0142 if a board cracks, a railing feels loose, or you find soft or spongy wood." },
          { id: "p14", italic: true, color: "#C00000", text: "NOTE FROM PROJECT MANAGER: move the manufacturer's stain instructions below into Before You Stain, then delete this note." },
          {
            id: "p15",
            font: "Arial",
            size: 14,
            color: "#1F3864",
            shading: "#E7E6E6",
            text: "Test the stain on a hidden board first. The color on the can is often lighter than the color on your wood.",
          },
        ],
      },
      tasks: [
        {
          instruction: "Move the paragraph that begins “Write down the date” so it becomes the last paragraph of the Keeping a Log section.",
          hint: "Click the paragraph and cut it (Home tab › Clipboard › Cut, or Ctrl+X). Then click at the start of the heading “When to Call Us” and paste (Ctrl+V).",
          steps: [
            {
              action: { kind: "command", id: "home.cut" },
              requires: { selection: "p9" },
              selectHint: "Click the paragraph that begins “Write down the date” first.",
            },
            {
              action: { kind: "command", id: "home.paste" },
              requires: { selection: "p12" },
              selectHint: "Click at the start of the heading “When to Call Us”, then paste. The paragraph lands just above it.",
            },
          ],
        },
        {
          instruction: "Move the manufacturer's stain instructions (the paragraph with the gray background) to the end of the Before You Stain section, keeping only the text and not the website formatting.",
          hint: "Cut the gray paragraph (Ctrl+X). Click at the start of the heading “Applying the Stain”, then Home tab › Paste arrow › Keep Text Only (or press Ctrl+Shift+V, or right-click › Paste: Keep Text Only).",
          steps: [
            {
              action: { kind: "command", id: "home.cut" },
              requires: { selection: "p15" },
              selectHint: "Click the gray paragraph that begins “Test the stain” first.",
            },
            {
              action: { kind: "command", id: "home.paste", value: "Keep Text Only" },
              requires: { selection: "p6" },
              selectHint: "Click at the start of the heading “Applying the Stain”, then paste with Keep Text Only.",
            },
          ],
        },
        {
          instruction: "Delete the project manager's note that begins “NOTE FROM PROJECT MANAGER”.",
          hint: "Click the red note and press Delete.",
          steps: [
            {
              action: { kind: "command", id: "edit.delete" },
              alt: [{ kind: "command", id: "home.cut" }],
              requires: { selection: "p14" },
              selectHint: "Click the red note that begins “NOTE FROM PROJECT MANAGER” first.",
            },
          ],
        },
        {
          instruction: "Insert the trademark symbol (™) immediately after “ShoreGuard Deck Stain”.",
          hint: "Click “ShoreGuard Deck Stain” to put the insertion point after it. Insert tab › Symbols group › Symbol › ™.",
          steps: [
            {
              action: { kind: "command", id: "insert.symbol", value: "™" },
              alt: [{ kind: "dialog", id: "symbol", values: { symbol: "™" } }],
              requires: { selection: "p7.r1" },
              selectHint: "Click the words “ShoreGuard Deck Stain” first.",
            },
          ],
        },
        {
          instruction: "Customers should see when to call first. Copy the paragraph that begins “Call the office at” and paste the copy directly below the subtitle.",
          hint: "Click the paragraph and copy it (Ctrl+C). Click at the start of the heading “Before You Stain” and paste (Ctrl+V).",
          steps: [
            {
              action: { kind: "command", id: "home.copy" },
              requires: { selection: "p13" },
              selectHint: "Click the paragraph that begins “Call the office at” first.",
            },
            {
              action: { kind: "command", id: "home.paste" },
              requires: { selection: "p3" },
              selectHint: "Click at the start of the heading “Before You Stain”, then paste.",
            },
          ],
        },
      ],
    },
  ],

  "module-2::formatting-text": [
    {
      id: "word-m2-formatting-text-1",
      app: "word",
      title: "Make the after-job instructions impossible to miss",
      scenario:
        "You are finishing an after-job instruction sheet at Harborline Builders. Two instructions matter more than anything else on the page, and right now they look like everything else.",
      fileName: "After-Job Instructions.docx",
      minutes: 4,
      initial: {
        paragraphs: [
          { id: "p1", text: "After-Job Instructions" },
          { id: "p2", text: "Customer: Maria Lopez    Job date: October 20, 2026" },
          {
            id: "p3",
            runs: [
              { text: "Your new driveway sealer needs time to cure. " },
              { id: "r1", text: "Keep cars off it for 48 hours." },
              { text: " Foot traffic is fine after 24 hours." },
            ],
          },
          {
            id: "p4",
            runs: [
              { text: "Keep sprinklers off the driveway for two days. " },
              { id: "r1", text: "Call us right away if you see cracks or puddles that do not drain." },
            ],
          },
          { id: "p5", text: "Harborline Builders · (718) 555-0142" },
        ],
      },
      tasks: [
        {
          instruction: "Change the font size of the title “After-Job Instructions” to 18.",
          hint: "Click the title to select it. Home tab › Font group › Font Size box › 18.",
          steps: [{ action: { kind: "command", id: "home.fontSize", value: "18" }, requires: { selection: "p1" }, selectHint: "Select the title first: click on “After-Job Instructions.”" }],
        },
        {
          instruction: "Center the title.",
          hint: "With the title selected: Home tab › Paragraph group › Center (or press Ctrl+E).",
          steps: [{ action: { kind: "command", id: "home.alignCenter" }, requires: { selection: "p1" }, selectHint: "Select the title first." }],
        },
        {
          instruction: "Bold the sentence “Keep cars off it for 48 hours.”",
          hint: "Click the sentence “Keep cars off it for 48 hours.” to select it. Home tab › Font group › Bold (or Ctrl+B).",
          steps: [{ action: { kind: "command", id: "home.bold" }, requires: { selection: "p3.r1" }, selectHint: "Select just the sentence “Keep cars off it for 48 hours.” by clicking it." }],
        },
        {
          instruction: "Change the font color of “Call us right away if you see cracks or puddles that do not drain.” to Dark Red.",
          hint: "Click the sentence to select it. Home tab › Font Color arrow › Standard Colors › Dark Red.",
          steps: [{ action: { kind: "command", id: "home.fontColor", value: "#C00000" }, requires: { selection: "p4.r1" }, selectHint: "Select the cracks sentence first." }],
        },
        {
          instruction: "Copy the formatting of “Keep cars off it for 48 hours.” to the cracks sentence with Format Painter.",
          hint: "Select “Keep cars off it for 48 hours.”, click Home › Clipboard › Format Painter, then click the cracks sentence.",
          steps: [
            { action: { kind: "command", id: "home.formatPainter" }, requires: { selection: "p3.r1" }, selectHint: "Start from the bold sentence: select “Keep cars off it for 48 hours.” first." },
            { action: { kind: "command", id: "home.formatPainter.apply" }, requires: { selection: "p4.r1" }, selectHint: "After Format Painter, click the cracks sentence." },
          ],
        },
        {
          instruction: "Change the font of the last line, the office phone line, to Arial.",
          hint: "Click the last line. Home tab › Font box › Arial.",
          steps: [{ action: { kind: "command", id: "home.fontName", value: "Arial" }, requires: { selection: "p5" }, selectHint: "Select the office phone line first." }],
        },
      ],
    },
    {
      id: "word-m2-formatting-text-2",
      app: "word",
      title: "Polish the free estimate day flyer",
      scenario:
        "The office is posting a flyer for Saturday's walk-in free estimate day. The title is easy to overlook, the cost and the phone number blend into the rest of the page, and the last line was pasted in with odd formatting. Fix it before it goes on the community board at the hardware store.",
      fileName: "Free Estimate Day Flyer.docx",
      minutes: 4,
      initial: {
        paragraphs: [
          { id: "p1", align: "center", size: 26, color: "#1F4E79", text: "free estimate day" },
          { id: "p2", align: "center", size: 14, text: "Saturday, November 7, 2026 · 9:00 AM to 1:00 PM" },
          { id: "p3", align: "center", text: "Harborline Builders, 418 Harbor Street, Freeport" },
          { id: "p4", text: "No appointment is needed. Bring photos or measurements of your project if you have them." },
          { id: "p5", runs: [{ text: "Cost: " }, { id: "r1", text: "$0 for every estimate" }, { text: ", and 10% off any job booked that day." }] },
          { id: "p6", runs: [{ text: "Questions? Call the office at " }, { id: "r1", text: "(718) 555-0142" }, { text: "." }] },
          { id: "p7", runs: [{ id: "r1", text: "Bring your questions about decks, basements, and repairs." }, { text: " A project manager will be there all morning." }] },
          { id: "p8", font: "Comic Sans MS", size: 9, color: "#FF0000", underline: true, text: "Coffee and donuts are on us." },
        ],
      },
      tasks: [
        {
          instruction: "Change the title “free estimate day” to all capital letters.",
          hint: "Click the title. Home tab › Font group › Change Case › UPPERCASE.",
          steps: [
            {
              action: { kind: "command", id: "home.changeCase", value: "UPPERCASE" },
              alt: [{ kind: "dialog", id: "font", values: { allCaps: true } }],
              requires: { selection: "p1" },
              selectHint: "Click the title “free estimate day” first.",
            },
          ],
        },
        {
          instruction: "Increase the font size of the title to 36.",
          hint: "With the title selected: Home tab › Font group › Font Size box › 36.",
          steps: [
            {
              action: { kind: "command", id: "home.fontSize", value: "36" },
              alt: [{ kind: "dialog", id: "font", values: { size: 36 } }],
              requires: { selection: "p1" },
              selectHint: "Click the title first.",
            },
          ],
        },
        {
          instruction: "Change the font of the title to Arial Black.",
          hint: "With the title selected: Home tab › Font group › Font box › Arial Black.",
          steps: [
            {
              action: { kind: "command", id: "home.fontName", value: "Arial Black" },
              alt: [{ kind: "dialog", id: "font", values: { font: "Arial Black" } }],
              requires: { selection: "p1" },
              selectHint: "Click the title first.",
            },
          ],
        },
        {
          instruction: "Bold the text “$0 for every estimate”.",
          hint: "Click “$0 for every estimate”. Home tab › Font group › Bold (or Ctrl+B).",
          steps: [
            {
              action: { kind: "command", id: "home.bold" },
              alt: [{ kind: "dialog", id: "font", values: { style: ["Bold", "Bold Italic"] } }],
              requires: { selection: "p5.r1" },
              selectHint: "Click just the words “$0 for every estimate” first.",
            },
          ],
        },
        {
          instruction: "Highlight the phone number “(718) 555-0142” in Yellow.",
          hint: "Click the phone number. Home tab › Font group › Text Highlight Color arrow › Yellow.",
          steps: [
            {
              action: { kind: "command", id: "home.highlight", value: "#FFFF00" },
              requires: { selection: "p6.r1" },
              selectHint: "Click just the phone number first.",
            },
          ],
        },
        {
          instruction: "Italicize the sentence “Bring your questions about decks, basements, and repairs.”",
          hint: "Click the sentence. Home tab › Font group › Italic (or Ctrl+I).",
          steps: [
            {
              action: { kind: "command", id: "home.italic" },
              alt: [{ kind: "dialog", id: "font", values: { style: ["Italic", "Bold Italic"] } }],
              requires: { selection: "p7.r1" },
              selectHint: "Click just the first sentence of that paragraph.",
            },
          ],
        },
        {
          instruction: "Remove all of the formatting from the last line, “Coffee and donuts are on us.”",
          hint: "Click the last line. Home tab › Font group › Clear All Formatting (or press Ctrl+Space).",
          steps: [
            {
              action: { kind: "command", id: "home.clearFormatting" },
              requires: { selection: "p8" },
              selectHint: "Click the last line first.",
            },
          ],
        },
      ],
    },
  ],

  "module-2::find-and-replace": [
    {
      id: "word-m2-find-replace-1",
      app: "word",
      title: "Update the billing contact in the payment policy",
      scenario:
        "Harborline Builders has a new billing contact: Ms. Ortiz takes over from Ms. Price. The payment policy mentions Ms. Price several times, and it also uses the ordinary words “price” and “Prices”, which must not change.",
      fileName: "Customer Payment Policy.docx",
      minutes: 4,
      initial: {
        paragraphs: [
          { id: "p1", style: "Title", text: "Customer Payment Policy" },
          { id: "p2", style: "Subtitle", text: "Harborline Builders · Billing Office" },
          { id: "p3", style: "Heading 1", text: "Questions About Your Bill" },
          { id: "p4", text: "If you have a question about a statement, call Ms. Price in the billing office at extension 214. Ms. Price can explain charges, set up a payment plan, or update your billing address." },
          { id: "p5", style: "Heading 1", text: "Service Call Prices" },
          { id: "p6", text: "Prices for small repairs are listed on the price sheet in the office. The price of a standard service call is $125." },
          { id: "p7", style: "Heading 1", text: "Payment Plans" },
          { id: "p8", text: "Balances over $300 may be paid in monthly installments. Ms. Price approves every payment plan and reviews it every 90 days." },
          { id: "p9", style: "Heading 1", text: "Financial Assistance" },
          { id: "p10", text: "Customers who need help paying may apply for the Harborline Assistance Program. Applications are available in the office or by calling extension 214." },
          { id: "p11", italic: true, text: "Last reviewed by Ms. Price, Billing Supervisor, January 2026." },
        ],
      },
      tasks: [
        {
          instruction: "Use the Navigation pane to find every mention of “payment plan” in the policy.",
          hint: "Press Ctrl+F (or Home tab › Editing group › Find), type payment plan in the Search document box, and press Enter.",
          steps: [{ action: { kind: "type", target: "find", value: ["payment plan", "payment plans"] } }],
        },
        {
          instruction: "Replace every occurrence of the name “Price” with “Ortiz”, without changing the words “price” or “Prices”.",
          hint: "Home tab › Editing group › Replace (Ctrl+H). Find what: Price. Replace with: Ortiz. Check Match case and Find whole words only, then Replace All. Word should report 4 replacements.",
          steps: [{ action: { kind: "dialog", id: "replace", values: { find: "Price", replace: "Ortiz", matchCase: true, wholeWords: true } } }],
        },
        {
          instruction: "The billing office moved to a new phone extension. Replace “extension 214” with “extension 230” everywhere in the policy.",
          hint: "Ctrl+H. Find what: extension 214. Replace with: extension 230. Replace All.",
          steps: [{ action: { kind: "dialog", id: "replace", values: { find: "extension 214", replace: "extension 230" } } }],
        },
        {
          instruction: "The price of a standard service call is now $135. Replace “$125” with “$135”.",
          hint: "Ctrl+H. Find what: $125. Replace with: $135. Replace All.",
          steps: [{ action: { kind: "dialog", id: "replace", values: { find: "$125", replace: "$135" } } }],
        },
      ],
    },
  ],

  "module-2::lists": [
    {
      id: "word-m2-lists-1",
      app: "word",
      title: "Put the check-in procedure in order",
      scenario:
        "A new hire at Harborline Builders booked a crew before the customer had signed the estimate. The steps were all correct, but nothing on the page said they had to happen in order. Turn the procedure into lists that say what the reader needs to know.",
      fileName: "New Job Intake Procedure.docx",
      minutes: 5,
      initial: {
        paragraphs: [
          { id: "p1", style: "Title", text: "New Job Intake Procedure" },
          { id: "p3", style: "Heading 1", text: "Intake steps (follow them in this order)" },
          { id: "p4", text: "Greet the customer and ask for their full name and the job site address." },
          { id: "p5", text: "Confirm the signed estimate and the deposit." },
          { id: "p6", text: "Check whether the job needs a permit in the job management system." },
          { id: "p7", text: "Send the customer a receipt for the deposit." },
          { id: "p9", text: "Put the job on the crew schedule." },
          { id: "p10", style: "Heading 1", text: "What the customer should have ready" },
          { id: "p11", text: "Clear access" },
          { id: "p12", text: "Driveway open for the truck and dumpster" },
          { id: "p13", text: "Utility information" },
          { id: "p14", text: "Location of the water shutoff and electrical panel" },
          { id: "p16", style: "Heading 1", text: "Job close-out steps" },
          // Word guessed wrong: this list continues the numbering of the list above.
          { id: "p17", list: "number", numberContinue: true, text: "Schedule the final walk-through with the customer." } as WordPara,
          { id: "p18", list: "number", text: "Print the final invoice, review it with the customer, and collect any balance due." },
        ],
      },
      tasks: [
        {
          instruction: "Format the five intake steps as a numbered list that uses the 1. 2. 3. format.",
          hint: "Click the first step, then Shift+click the fifth step to select all five. Home tab › Paragraph group › Numbering (or Numbering arrow › 1. 2. 3.).",
          steps: [
            {
              action: { kind: "command", id: "home.numbering", value: ["1.", ""] },
              requires: { selection: "p4,p5,p6,p7,p9" },
              selectHint: "Select all five intake steps first: click “Greet the customer…”, then Shift+click “Put the job on the crew schedule…”.",
            },
          ],
        },
        {
          instruction: "Format the four lines under “What the customer should have ready” as a bulleted list that uses check mark (✓) bullets.",
          hint: "Select the four lines (click “Clear access”, then Shift+click “Location of the water shutoff and electrical panel”). Home tab › Bullets arrow › ✓ Check mark.",
          steps: [
            {
              action: { kind: "command", id: "home.bullets", value: "✓" },
              requires: { selection: "p11,p12,p13,p14" },
              selectHint: "Select all four lines first: click “Clear access”, then Shift+click “Location of the water shutoff and electrical panel”.",
            },
          ],
        },
        {
          instruction: "Demote “Driveway open for the truck and dumpster” and then “Location of the water shutoff and electrical panel” one level, so each sits under the item above it.",
          hint: "Click “Driveway open…” and press Tab (or Home tab › Paragraph group › Increase Indent). Then do the same for “Location of the water shutoff…”.",
          steps: [
            {
              action: { kind: "command", id: "home.indentInc" },
              requires: { selection: "p12" },
              selectHint: "Click “Driveway open for the truck and dumpster” by itself first.",
            },
            {
              action: { kind: "command", id: "home.indentInc" },
              requires: { selection: "p14" },
              selectHint: "Now click “Location of the water shutoff and electrical panel” by itself.",
            },
          ],
        },
        {
          instruction: "Keep the check mark bullets, but change their color to Green.",
          hint: "Select the bulleted list. Home tab › Bullets arrow › Define New Bullet… › keep ✓ › Font color: Green › OK.",
          steps: [
            {
              action: { kind: "dialog", id: "defineBullet", values: { symbol: "✓", color: "#00B050" } },
              requires: { selection: "p11,p12,p13,p14" },
              selectHint: "Select the whole bulleted list first: click “Clear access”, then Shift+click “Location of the water shutoff and electrical panel”.",
            },
          ],
        },
        {
          instruction: "The close-out steps continued the numbering from the intake list. Make them start again at 1.",
          hint: "Right-click “Schedule the final walk-through…” › Restart at 1. (Or Home tab › Numbering arrow › Set Numbering Value… › Start new list › Set value to 1.)",
          steps: [
            {
              action: { kind: "command", id: "list.restart" },
              alt: [{ kind: "dialog", id: "setNumbering", values: { mode: "Start new list", start: 1 } }],
              requires: { selection: "p17" },
              selectHint: "Click the first close-out step, “Schedule the final walk-through…”, first.",
            },
          ],
        },
      ],
    },
  ],

  "module-2::hyperlinks": [
    {
      id: "word-m2-hyperlinks-1",
      app: "word",
      title: "Fix the links on the customer resources page",
      scenario:
        "The customer resources page at Harborline Builders has a link that says “click here”, one that points to an old address, one missing link, and a printed map that should not be a link at all. A customer using a screen reader hears only the link text, so it has to say where each link goes.",
      fileName: "Customer Resources.docx",
      minutes: 5,
      initial: {
        paragraphs: [
          { id: "p1", style: "Title", text: "Customer Resources" },
          { id: "p2", text: "Helpful links from Harborline Builders. Each link opens in your web browser." },
          { id: "p3", style: "Heading 1", text: "Your Customer Portal" },
          {
            id: "p4",
            runs: [{ text: "See job photos, approve change orders, and message your project team in the " }, { id: "r1", text: "Harborline customer portal" }, { text: "." }],
          },
          { id: "p5", style: "Heading 1", text: "Ladder Safety" },
          {
            id: "p6",
            runs: [{ text: "Doing a little work yourself before we arrive? See " }, { id: "r1", text: "click here", link: "https://www.osha.gov" }, { text: "." }],
          },
          { id: "p7", style: "Heading 1", text: "Help Paying Your Bill" },
          {
            id: "p8",
            runs: [{ text: "Apply for help with your bill through the " }, { id: "r1", text: "Payment Plan Program", link: "https://www.harborlinebuilders.example/assist" }, { text: "." }],
          },
          { id: "p9", style: "Heading 1", text: "Getting Here" },
          {
            id: "p10",
            runs: [{ text: "Parking is free in the lot behind the building. See the " }, { id: "r1", text: "Parking map", link: "https://www.harborlinebuilders.example/parking-map" }, { text: " printed on the back of this page." }],
          },
          { id: "p11", style: "Heading 1", text: "More Home Safety Information" },
          { id: "p12", text: "" },
        ],
      },
      tasks: [
        {
          instruction: "Make the text “Harborline customer portal” a link to https://portal.harborlinebuilders.example",
          hint: "Click “Harborline customer portal”. Insert tab › Links group › Link (or Ctrl+K) › type the address in the Address box › OK.",
          steps: [
            {
              action: { kind: "dialog", id: "link", values: { address: "https://portal.harborlinebuilders.example" } },
              requires: { selection: "p4.r1" },
              selectHint: "Click the words “Harborline customer portal” first.",
            },
          ],
        },
        {
          instruction: "Follow the “Payment Plan Program” link to make sure it opens.",
          hint: "Hold Ctrl and click the link (or right-click it › Open Hyperlink).",
          steps: [{ action: { kind: "click", target: "link:https://www.harborlinebuilders.example/assist" } }],
        },
        {
          instruction: "Change the link text “click here” to “OSHA safety information” without changing where the link goes.",
          hint: "Right-click “click here” › Edit Hyperlink… › change Text to display › OK. (You can also double-click the link text and type over it.)",
          steps: [
            {
              action: { kind: "dialog", id: "link", values: { text: "OSHA safety information", address: "https://www.osha.gov" } },
              alt: [{ kind: "type", target: "p6.r1", value: "OSHA safety information" }],
              requires: { selection: "p6.r1" },
              selectHint: "Click the link “click here” first.",
            },
          ],
        },
        {
          instruction: "Change the address of the “Payment Plan Program” link to https://www.harborlinebuilders.example/assistance",
          hint: "Right-click the link › Edit Hyperlink… › replace the address › OK.",
          steps: [
            {
              action: { kind: "dialog", id: "link", values: { address: "https://www.harborlinebuilders.example/assistance" } },
              requires: { selection: "p8.r1" },
              selectHint: "Click the “Payment Plan Program” link first.",
            },
          ],
        },
        {
          instruction: "“Parking map” refers to a printed map, so it should not be a link. Remove the link but keep the text.",
          hint: "Right-click “Parking map” › Remove Hyperlink (or click it and press Ctrl+Shift+F9).",
          steps: [
            {
              action: { kind: "command", id: "link.remove" },
              requires: { selection: "p10.r1" },
              selectHint: "Click the words “Parking map” first.",
            },
          ],
        },
        {
          instruction: "In the empty line under “More Home Safety Information”, type the address https://www.ready.gov and press Enter so Word turns it into a link.",
          hint: "Double-click the empty line under the heading (or click it and start typing), type https://www.ready.gov, and press Enter.",
          steps: [{ action: { kind: "type", target: "p12", value: "https://www.ready.gov" } }],
        },
      ],
    },
  ],

  "module-2::printing-documents": [
    {
      id: "word-m2-printing-1",
      app: "word",
      title: "Print the orientation packets without wasting paper",
      scenario:
        "Tomorrow is new-hire orientation at Harborline Builders. Last time, forty packets came out with a seventh page holding one stray line. Check the layout first, then send each print job with the right settings.",
      fileName: "New Hire Orientation Packet.docx",
      minutes: 6,
      initial: {
        paragraphs: [
          { id: "p1", style: "Title", text: "New Hire Orientation" },
          { id: "p2", text: "Welcome to Harborline Builders. This packet explains who we are, how to reach us, and what to expect in your first week." },
          { id: "p3", kind: "pageBreak" },
          { id: "p4", style: "Heading 1", text: "Your Crew" },
          { id: "p5", text: "Your foreman leads a crew that includes a lead carpenter, laborers, and the office staff who schedule your jobs." },
          { id: "p6", kind: "pageBreak" },
          { id: "p7", style: "Heading 1", text: "Office Hours and Contact" },
          { id: "p8", text: "We are open Monday through Friday, 7:00 AM to 4:00 PM, and Saturday, 8:00 AM to noon. Call (718) 555-0142 if you will be late or absent." },
          { id: "p9", kind: "pageBreak" },
          { id: "p10", style: "Heading 1", text: "Pay and Timesheets" },
          { id: "p11", text: "Timesheets are due every Friday by noon. Pay is by direct deposit every other Friday." },
          { id: "p12", kind: "pageBreak" },
          { id: "p13", style: "Heading 1", text: "Orientation Day Room Schedule" },
          {
            id: "p14",
            kind: "table",
            table: {
              rows: [
                ["Time", "Room 1", "Room 2", "Room 3", "Room 4", "Room 5"],
                ["9:00", "Welcome", "Payroll sign-up", "Safety talk", "PPE fitting", "Yard tour"],
                ["10:00", "Meet your crew", "Payroll sign-up", "Tool check", "PPE fitting", "Yard tour"],
              ],
              style: "Grid Table 4 - Accent 1",
            },
          },
          { id: "p15", kind: "pageBreak" },
          { id: "p16", style: "Heading 1", text: "Your Rights on the Job" },
          { id: "p17", text: "You have the right to a safe workplace, to training you understand, and to raise a safety concern without being punished for it." },
          { id: "p18", kind: "pageBreak" },
          { id: "p19", italic: true, text: "Thank you for choosing Harborline." },
        ],
      },
      tasks: [
        {
          instruction: "The last page holds only the line “Thank you for choosing Harborline.” Remove the manual page break that pushes it onto a page of its own.",
          hint: "Home tab › Paragraph group › Show/Hide ¶ to see the page breaks. Click the Page Break line just above “Thank you for choosing Harborline.” and press Delete.",
          steps: [
            {
              action: { kind: "command", id: "edit.delete" },
              requires: { selection: "p18" },
              selectHint: "Turn on Show/Hide ¶ so the page breaks show, then click the Page Break line just above “Thank you for choosing Harborline.”",
            },
          ],
        },
        {
          instruction: "Print 2 copies of the packet on the Office HP LaserJet.",
          hint: "File tab › Print (Ctrl+P) › Copies: 2 › Printer: Office HP LaserJet › Print.",
          steps: [{ action: { kind: "dialog", id: "file.print", values: { copies: 2, printer: "Office HP LaserJet" } } }],
        },
        {
          instruction: "Print only pages 1 through 3 and page 5.",
          hint: "File tab › Print › type 1-3,5 in the Pages box › Print.",
          steps: [{ action: { kind: "dialog", id: "file.print", values: { pages: ["1-3,5", "1-3, 5"] } } }],
        },
        {
          instruction: "Print one copy of the whole packet on both sides of the paper, flipping pages on the long edge.",
          hint: "File tab › Print › change Print One Sided to Print on Both Sides (long edge) › Print.",
          steps: [{ action: { kind: "dialog", id: "file.print", values: { sides: "Print on Both Sides (long edge)", copies: 1 } } }],
        },
        {
          instruction: "Print page 5, the room schedule, in landscape orientation.",
          hint: "File tab › Print › type 5 in the Pages box › change Portrait Orientation to Landscape Orientation › Print.",
          steps: [{ action: { kind: "dialog", id: "file.print", values: { pages: "5", orientation: "Landscape Orientation" } } }],
        },
        {
          instruction: "Print a pocket-sized version of the packet with two pages on each sheet of paper.",
          hint: "File tab › Print › change 1 Page Per Sheet to 2 Pages Per Sheet › Print.",
          steps: [{ action: { kind: "dialog", id: "file.print", values: { perSheet: "2 Pages Per Sheet" } } }],
        },
        {
          instruction: "Print 40 copies for orientation day so that each copy comes out as a complete set, in page order.",
          hint: "File tab › Print › Copies: 40 › make sure the setting says Collated › Print.",
          steps: [{ action: { kind: "dialog", id: "file.print", values: { copies: 40, collate: "Collated" } } }],
        },
      ],
    },
  ],
};
