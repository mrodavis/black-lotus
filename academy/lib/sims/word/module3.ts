import type { SimDefinition, WordPara } from "@/types/sim";

/** Word Module 3: Styles, Media & Themes (pictures, shapes, text boxes, arranging objects). */

const STEP_BOXES = ["shp1", "shp2", "shp3", "shp4"].join(",");

export const wordModule3Sims: Record<string, SimDefinition[]> = {
  "module-3::pictures-text-wrapping": [
    {
      id: "word-m3-pictures-wrapping-1",
      app: "word",
      title: "Place the photos in the customer newsletter",
      scenario:
        "You are laying out the November customer newsletter for Harborline Builders. Last month a photo jumped to page three every time someone added a sentence. This time, insert the pictures and set their wrapping and anchoring so they stay where they belong.",
      fileName: "Harborline Home News - November.docx",
      minutes: 6,
      initial: {
        paragraphs: [
          { id: "p1", style: "Title", text: "Harborline Home News" },
          { id: "p2", style: "Subtitle", text: "November 2026 · For our customers and neighbors" },
          { id: "p3", style: "Heading 1", text: "Free Estimate Day Is Here" },
          {
            id: "p4",
            text: "Winter is the time to plan a spring project, because permits can take weeks to come through. Walk in any weekday morning, or come to our Saturday estimate day on November 7.",
          },
          { id: "p5", text: "Estimates are always free. If you book a job that day, ask about our early-booking discount." },
          { id: "p6", style: "Heading 1", text: "Finding Our New Entrance" },
          { id: "p7", text: "The Harbor Street entrance is closed for repairs until January. Please use the side entrance on Pine Street, next to the hardware store." },
          { id: "img1", kind: "image", object: { label: "map-directions.png", glyph: "🗺️", wrap: "square", align: "left", width: 40 } },
          { id: "p8", style: "Heading 1", text: "Get Ready for Winter" },
          { id: "p9", text: "Cleaning your gutters before the first freeze is still one of the best ways to prevent ice dams and leaks." },
          { id: "p10", text: "Need a reminder? Ask for the winter checklist card at the office, or follow the steps below." },
        ],
      },
      tasks: [
        {
          instruction: "Insert the picture estimate-day.jpg from this device directly below the heading “Free Estimate Day Is Here”.",
          hint: "Click the heading “Free Estimate Day Is Here”. Insert tab › Illustrations group › Pictures › This Device… › estimate-day.jpg › Insert.",
          steps: [
            {
              action: { kind: "dialog", id: "insertPicture", values: { file: "estimate-day.jpg" } },
              requires: { selection: "p3" },
              selectHint: "Click the heading “Free Estimate Day Is Here” first, so the picture goes right below it.",
            },
          ],
        },
        {
          instruction: "Apply Square text wrapping to the estimate day photo so the paragraph text flows around it.",
          hint: "Click the photo. Picture Format tab › Arrange group › Wrap Text › Square. (Layout tab › Wrap Text works too.)",
          steps: [
            {
              action: { kind: "command", id: "picture.wrap", value: "Square" },
              requires: { selection: "img2" },
              selectHint: "Click the estimate day photo first.",
            },
          ],
        },
        {
          instruction: "Position the estimate day photo at the top right of the page.",
          hint: "With the photo selected: Picture Format tab › Arrange group › Position › Position in Top Right with Square Text Wrapping.",
          steps: [
            {
              action: { kind: "command", id: "picture.position", value: "Position in Top Right" },
              requires: { selection: "img2" },
              selectHint: "Click the estimate day photo first.",
            },
          ],
        },
        {
          instruction: "Make sure the estimate day photo moves with its paragraph when text is added above it.",
          hint: "With the photo selected: Picture Format tab › Arrange group › Wrap Text › Move with Text.",
          steps: [
            {
              action: { kind: "command", id: "picture.wrap", value: "Move with Text" },
              requires: { selection: "img2" },
              selectHint: "Click the estimate day photo first.",
            },
          ],
        },
        {
          instruction: "The entrance map should sit on its own between paragraphs. Apply Top and Bottom text wrapping to the map.",
          hint: "Click the map. Picture Format tab › Arrange group › Wrap Text › Top and Bottom.",
          steps: [
            {
              action: { kind: "command", id: "picture.wrap", value: "Top and Bottom" },
              requires: { selection: "img1" },
              selectHint: "Click the map picture first.",
            },
          ],
        },
        {
          instruction: "Center the map horizontally on the page.",
          hint: "With the map selected: Picture Format tab › Arrange group › Align › Align Center.",
          steps: [
            {
              action: { kind: "command", id: "object.align", value: "Align Center" },
              requires: { selection: "img1" },
              selectHint: "Click the map picture first.",
            },
          ],
        },
        {
          instruction: "Below the paragraph that begins “Need a reminder?”, insert the online picture “Winterize your home steps (icon set)”.",
          hint: "Click the paragraph that begins “Need a reminder?”. Insert tab › Pictures › Online Pictures… › choose Winterize your home steps (icon set) › Insert.",
          steps: [
            {
              action: { kind: "dialog", id: "onlinePictures", values: { image: "Winterize your home steps (icon set)" } },
              requires: { selection: "p10" },
              selectHint: "Click the paragraph that begins “Need a reminder?” first.",
            },
          ],
        },
      ],
    },
  ],

  "module-3::formatting-pictures": [
    {
      id: "word-m3-formatting-pictures-1",
      app: "word",
      title: "Make the staff directory photos match",
      scenario:
        "The staff directory for new customers has photos from four different phones: one is too dark, one is the wrong shape, and none of them look like a set. Crop and adjust them so the page looks professional, then shrink the file so it can be emailed.",
      fileName: "Staff Directory.docx",
      minutes: 5,
      initial: {
        paragraphs: [
          { id: "p1", style: "Title", text: "Meet Your Project Team" },
          { id: "p2", style: "Subtitle", text: "Harborline Builders · Staff Directory for New Customers" },
          { id: "p3", style: "Heading 2", text: "Luis Ortiz, Project Manager" },
          { id: "img1", kind: "image", object: { label: "ortiz-headshot.jpg", glyph: "👷", wrap: "inline", width: 28 } },
          { id: "p4", text: "Luis has built additions and finished basements on Long Island for twelve years and leads our basement team." },
          { id: "p5", style: "Heading 2", text: "Marcus Bell, Lead Carpenter" },
          { id: "img2", kind: "image", object: { label: "bell-photo.jpg", glyph: "👨‍🔧", wrap: "inline", width: 34 } },
          { id: "p6", text: "Marcus runs our framing crew and is usually the first person you meet on the first day of your job." },
          { id: "p7", style: "Heading 2", text: "Grace Kim, Office Coordinator" },
          { id: "img3", kind: "image", object: { label: "kim-photo.jpg", glyph: "🧑‍💼", wrap: "inline", width: 28 } },
          { id: "p8", text: "Grace schedules estimate visits and can help you sign up for the customer portal." },
          { id: "p9", style: "Heading 2", text: "Our Showroom" },
          { id: "img4", kind: "image", object: { label: "showroom.jpg", glyph: "🏠", wrap: "inline", width: 50 } },
          { id: "p10", text: "The showroom has free Wi-Fi, flooring and cabinet samples, and a coffee station." },
        ],
      },
      tasks: [
        {
          instruction: "Crop Luis Ortiz's photo to an Oval shape.",
          hint: "Click the photo. Picture Format tab › Size group › Crop arrow › Crop to Shape › Oval.",
          steps: [
            {
              action: { kind: "command", id: "picture.crop", value: "Oval" },
              requires: { selection: "img1" },
              selectHint: "Click Luis Ortiz's photo first.",
            },
          ],
        },
        {
          instruction: "Crop Marcus Bell's photo to a square, 1:1 aspect ratio.",
          hint: "Click the photo. Picture Format tab › Size group › Crop arrow › Aspect Ratio › 1:1.",
          steps: [
            {
              action: { kind: "command", id: "picture.crop", value: "1:1" },
              requires: { selection: "img2" },
              selectHint: "Click Marcus Bell's photo first.",
            },
          ],
        },
        {
          instruction: "Marcus Bell's photo is too dark. Apply the Brightness: +20% Contrast: 0% correction.",
          hint: "With the photo selected: Picture Format tab › Adjust group › Corrections › Brightness: +20% Contrast: 0%.",
          steps: [
            {
              action: { kind: "command", id: "picture.corrections", value: "Brightness: +20% Contrast: 0%" },
              requires: { selection: "img2" },
              selectHint: "Click Marcus Bell's photo first.",
            },
          ],
        },
        {
          instruction: "Apply the Simple Frame, White picture style to Grace Kim's photo.",
          hint: "Click the photo. Picture Format tab › Picture Styles gallery › Simple Frame, White.",
          steps: [
            {
              action: { kind: "command", id: "picture.style", value: "Simple Frame, White" },
              requires: { selection: "img3" },
              selectHint: "Click Grace Kim's photo first.",
            },
          ],
        },
        {
          instruction: "Add a Blue picture border to Luis Ortiz's photo.",
          hint: "Click the photo. Picture Format tab › Picture Styles group › Picture Border arrow › Standard Colors › Blue.",
          steps: [
            {
              action: { kind: "command", id: "picture.border", value: "#0070C0" },
              requires: { selection: "img1" },
              selectHint: "Click Luis Ortiz's photo first.",
            },
          ],
        },
        {
          instruction: "Compress every picture in the document to E-mail (96 ppi) resolution so the directory is small enough to email.",
          hint: "Click any photo. Picture Format tab › Adjust group › Compress Pictures › clear Apply only to this picture › E-mail (96 ppi) › OK.",
          steps: [
            {
              action: { kind: "dialog", id: "compressPictures", values: { resolution: "E-mail (96 ppi)", onlyThis: false } },
              requires: { selection: ["img1", "img2", "img3", "img4"] },
              selectHint: "Click any of the photos first so the Picture Format tab appears.",
            },
          ],
        },
      ],
    },
  ],

  "module-3::shapes": [
    {
      id: "word-m3-shapes-1",
      app: "word",
      title: "Draw the new job workflow",
      scenario:
        "New staff at Harborline Builders keep asking which form goes where when a new job comes in. You are turning the process into a simple diagram. A decision step is drawn as an ordinary box, and the last step is missing.",
      fileName: "New Job Workflow Diagram.docx",
      minutes: 6,
      initial: {
        paragraphs: [
          { id: "p1", style: "Title", text: "New Job Workflow" },
          { id: "p2", text: "How a new job moves through Harborline Builders. Each shape is one step; the diamond is a yes-or-no decision." },
          { id: "shp1", kind: "shape", object: { label: "Rounded Rectangle", wrap: "topBottom", align: "center", width: 45, shapeFill: "#4472C4", text: "1. Customer signs the estimate" } },
          { id: "shp2", kind: "shape", object: { label: "Rectangle", wrap: "topBottom", align: "center", width: 45, shapeFill: "#4472C4", text: "2. Does the job need a permit?" } },
          { id: "shp3", kind: "shape", object: { label: "Rounded Rectangle", wrap: "topBottom", align: "center", width: 45, shapeFill: "#4472C4", text: "3. Apply for the building permit" } },
          { id: "shp4", kind: "shape", object: { label: "Rounded Rectangle", wrap: "topBottom", align: "center", width: 45, shapeFill: "#4472C4", text: "4. Schedule the crew" } },
          { id: "p3", text: "Questions about a new job? Call the office coordinator at extension 230." },
        ],
      },
      tasks: [
        {
          instruction: "Change the box “2. Does the job need a permit?” to a Diamond, the flowchart symbol for a decision.",
          hint: "Click the box. Shape Format tab › Insert Shapes group › Edit Shape › Change Shape › Diamond.",
          steps: [
            {
              action: { kind: "command", id: "shape.change", value: ["Diamond", "Flowchart: Decision"] },
              requires: { selection: "shp2" },
              selectHint: "Click the box “2. Does the job need a permit?” first.",
            },
          ],
        },
        {
          instruction: "Fill the decision shape with Gold, Accent 4.",
          hint: "With the diamond selected: Shape Format tab › Shape Styles group › Shape Fill arrow › Gold, Accent 4.",
          steps: [
            {
              action: { kind: "command", id: "shape.fill", value: "#FFC000" },
              requires: { selection: "shp2" },
              selectHint: "Click the decision shape first.",
            },
          ],
        },
        {
          instruction: "Give the decision shape a Black outline.",
          hint: "With the diamond selected: Shape Format tab › Shape Outline arrow › Black.",
          steps: [
            {
              action: { kind: "command", id: "shape.outline", value: "#000000" },
              requires: { selection: "shp2" },
              selectHint: "Click the decision shape first.",
            },
          ],
        },
        {
          instruction: "Add a Shadow effect to the decision shape.",
          hint: "With the diamond selected: Shape Format tab › Shape Styles group › Shape Effects › Shadow.",
          steps: [
            {
              action: { kind: "command", id: "shape.effects", value: "Shadow" },
              requires: { selection: "shp2" },
              selectHint: "Click the decision shape first.",
            },
          ],
        },
        {
          instruction: "Add the missing last step: insert a Rounded Rectangle shape below the box “4. Schedule the crew”.",
          hint: "Click the box “4. Schedule the crew”. Insert tab › Illustrations group › Shapes › Rounded Rectangle.",
          steps: [
            {
              action: { kind: "command", id: "insert.shape", value: "Rounded Rectangle" },
              requires: { selection: "shp4" },
              selectHint: "Click the box “4. Schedule the crew” first, so the new shape goes below it.",
            },
          ],
        },
        {
          instruction: "Type “5. Send the final invoice to the customer” in the new shape.",
          hint: "Double-click the new shape, type 5. Send the final invoice to the customer, and press Enter.",
          steps: [{ action: { kind: "type", target: "shp5", value: "5. Send the final invoice to the customer" } }],
        },
        {
          instruction: "Apply the Colored Fill - Blue, Accent 1 shape style to the new shape so it matches the other steps.",
          hint: "Click the new shape. Shape Format tab › Shape Styles gallery › Colored Fill - Blue, Accent 1.",
          steps: [
            {
              action: { kind: "command", id: "shape.style", value: "Colored Fill - Blue, Accent 1" },
              requires: { selection: "shp5" },
              selectHint: "Click the new shape first.",
            },
          ],
        },
      ],
    },
  ],

  "module-3::text-boxes": [
    {
      id: "word-m3-text-boxes-1",
      app: "word",
      title: "Add the after-hours callout to the project sheet",
      scenario:
        "The customer project sheet needs the after-hours number in a box that stands apart from the instructions, so a customer can find it at a glance on any part of the page. A text box is the right tool, as long as a screen reader can still describe it.",
      fileName: "Your Project with Harborline.docx",
      minutes: 5,
      initial: {
        paragraphs: [
          { id: "p1", style: "Title", text: "Your Project with Harborline" },
          { id: "p2", style: "Heading 1", text: "Before Work Starts" },
          { id: "p3", text: "Bring your photo ID and the signed estimate to the pre-job meeting. Clear the driveway and move anything fragile out of the work area." },
          { id: "p4", style: "Heading 1", text: "During the Job" },
          { id: "p5", text: "Your foreman will walk the site with you each morning and review the plan for the day. Write down your questions so you remember to ask them." },
          { id: "p6", style: "Heading 1", text: "After the Job" },
          { id: "p7", text: "Final photos and your invoice appear in the customer portal within five business days. We will call you sooner if anything needs attention." },
        ],
      },
      tasks: [
        {
          instruction: "Insert a Simple Text Box after the paragraph that begins “Bring your photo ID”.",
          hint: "Click the paragraph that begins “Bring your photo ID”. Insert tab › Text group › Text Box › Simple Text Box.",
          steps: [
            {
              action: { kind: "command", id: "insert.textBox", value: "Simple Text Box" },
              requires: { selection: "p3" },
              selectHint: "Click the paragraph that begins “Bring your photo ID” first.",
            },
          ],
        },
        {
          instruction: "Replace the text in the text box with “After hours? Call (516) 555-0199 to reach the on-call project manager.”",
          hint: "Double-click the text box, replace the sample text with the new text, and press Enter.",
          steps: [{ action: { kind: "type", target: "tb1", value: "After hours? Call (516) 555-0199 to reach the on-call project manager." } }],
        },
        {
          instruction: "Position the text box at the top right of the page.",
          hint: "Click the text box border. Shape Format tab › Arrange group › Position › Position in Top Right.",
          steps: [
            {
              action: { kind: "command", id: "shape.position", value: "Position in Top Right" },
              requires: { selection: "tb1" },
              selectHint: "Click the text box first.",
            },
          ],
        },
        {
          instruction: "Fill the text box with Orange, Accent 2.",
          hint: "With the text box selected: Shape Format tab › Shape Styles group › Shape Fill arrow › Orange, Accent 2.",
          steps: [
            {
              action: { kind: "command", id: "shape.fill", value: "#ED7D31" },
              requires: { selection: "tb1" },
              selectHint: "Click the text box first.",
            },
          ],
        },
        {
          instruction: "Give the text box a Dark Blue outline.",
          hint: "With the text box selected: Shape Format tab › Shape Outline arrow › Standard Colors › Dark Blue.",
          steps: [
            {
              action: { kind: "command", id: "shape.outline", value: "#002060" },
              requires: { selection: "tb1" },
              selectHint: "Click the text box first.",
            },
          ],
        },
        {
          instruction: "Change the shape of the text box to an Oval.",
          hint: "With the text box selected: Shape Format tab › Insert Shapes group › Edit Shape › Change Shape › Oval.",
          steps: [
            {
              action: { kind: "command", id: "shape.change", value: "Oval" },
              requires: { selection: "tb1" },
              selectHint: "Click the text box first.",
            },
          ],
        },
        {
          instruction: "Add the alt text “After-hours phone number for the on-call project manager” to the text box.",
          hint: "With the text box selected: Shape Format tab › Accessibility group › Alt Text (or right-click › Edit Alt Text…) › type the description › OK.",
          steps: [
            {
              action: { kind: "dialog", id: "altText", values: { text: "After-hours phone number for the on-call project manager" } },
              requires: { selection: "tb1" },
              selectHint: "Click the text box first.",
            },
          ],
        },
      ],
    },
  ],

  "module-3::align-order-group": [
    {
      id: "word-m3-align-group-1",
      app: "word",
      title: "Line up the new job workflow diagram",
      scenario:
        "The new job workflow diagram pinned up in the office was positioned by dragging, and one box sits visibly out of line. Use the arrange tools to make the layout exact, fix an arrow that points the wrong way, and put the background panel behind everything.",
      fileName: "New Job Workflow - Office Copy.docx",
      minutes: 5,
      initial: {
        paragraphs: [
          { id: "p1", style: "Title", text: "New Job Workflow (Office Copy)" },
          { id: "p2", text: "Follow the steps from top to bottom. Each box is one step." },
          { id: "bg1", kind: "shape", object: { label: "Rectangle", wrap: "topBottom", align: "left", width: 100, shapeFill: "#DEEAF6", text: "Office new job steps" } },
          { id: "shp1", kind: "shape", object: { label: "Rounded Rectangle", wrap: "topBottom", align: "left", width: 40, shapeFill: "#4472C4", text: "1. Estimate signed" } },
          { id: "shp2", kind: "shape", object: { label: "Rounded Rectangle", wrap: "topBottom", align: "left", width: 40, shapeFill: "#4472C4", text: "2. Permit checked" } },
          { id: "shp3", kind: "shape", object: { label: "Rounded Rectangle", wrap: "topBottom", align: "center", width: 40, shapeFill: "#4472C4", text: "3. Crew scheduled" } },
          { id: "shp4", kind: "shape", object: { label: "Rounded Rectangle", wrap: "topBottom", align: "left", width: 40, shapeFill: "#4472C4", text: "4. Final walk-through done" } },
          // The arrow was flipped by accident and points back toward the start.
          { id: "arr1", kind: "shape", object: { label: "Right Arrow", wrap: "topBottom", align: "left", width: 20, shapeFill: "#70AD47", flipH: true } } as WordPara,
          { id: "p3", text: "When all four steps are done, file the job packet in the customer's job folder." },
        ],
      },
      tasks: [
        {
          instruction: "Open the Selection Pane so you can see every object on the page and which one is on top.",
          hint: "Shape Format tab (or Layout tab) › Arrange group › Selection Pane.",
          steps: [
            {
              action: {
                kind: "command",
                id: "object.selectionPane"
              }
            }
          ]
        },
        {
          instruction: "The light blue background panel is covering the steps. Send it to the back.",
          hint: "Click the light blue panel. Shape Format tab › Arrange group › Send Backward arrow › Send to Back.",
          steps: [
            {
              action: {
                kind: "command",
                id: "object.sendBackward",
                value: "Send to Back"
              },
              requires: {
                selection: "bg1"
              },
              selectHint: "Click the light blue background panel first."
            }
          ]
        },
        {
          instruction: "Select the four numbered step boxes and line up their centers.",
          hint: "Click the first box, then Shift+click the others. Shape Format tab › Arrange group › Align › Align Center.",
          steps: [
            {
              action: {
                kind: "command",
                id: "object.align",
                value: "Align Center"
              },
              requires: {
                selection: "shp1,shp2,shp3,shp4"
              },
              selectHint: "Select all four numbered boxes first: click the first box, then Shift+click the fourth."
            }
          ]
        },
        {
          instruction: "Space the four boxes evenly from top to bottom.",
          hint: "Shape Format tab › Arrange group › Align › Distribute Vertically.",
          steps: [
            {
              action: {
                kind: "command",
                id: "object.align",
                value: "Distribute Vertically"
              },
              requires: {
                selection: "shp1,shp2,shp3,shp4"
              },
              selectHint: "Select all four numbered boxes first."
            }
          ]
        },
        {
          instruction: "Turn the green arrow around so it points toward the last step.",
          hint: "Click the arrow. Shape Format tab › Arrange group › Rotate › Flip Horizontal.",
          steps: [
            {
              action: {
                kind: "command",
                id: "shape.rotate",
                value: "Flip Horizontal"
              },
              requires: {
                selection: "arr1"
              },
              selectHint: "Click the green arrow first."
            }
          ]
        },
        {
          instruction: "Group the four boxes so the diagram stays lined up when someone moves it.",
          hint: "With all four selected: Shape Format tab › Arrange group › Group › Group (or right-click › Group).",
          steps: [
            {
              action: {
                kind: "command",
                id: "object.group",
                value: "Group"
              },
              requires: {
                selection: "shp1,shp2,shp3,shp4"
              },
              selectHint: "Select all four numbered boxes first."
            }
          ]
        }
      ],
    },
  ],
};
