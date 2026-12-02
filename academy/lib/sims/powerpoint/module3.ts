import type { SimDefinition } from "@/types/sim";

/** PowerPoint Module 3: Slide Design and Themes. Keys are `${moduleSlug}::${lessonSlug}`. */
export const pptModule3Sims: Record<string, SimDefinition[]> = {
  "module-3::applying-themes": [
    {
      id: "ppt-m3-applying-themes-1",
      app: "powerpoint",
      title: "Pick a theme that survives the projector",
      scenario: "You are designing the annual staff briefing at Harborline Builders. Try a theme, check it full screen, and switch to one with stronger contrast for a room where the lights stay on.",
      fileName: "Annual Staff Briefing.pptx",
      minutes: 4,
      initial: {
        active: "s1",
        slides: [
          { id: "s1", layout: "Title Slide", title: "2026 Annual Staff Briefing", subtitle: "Harborline Builders" },
          { id: "s2", layout: "Title and Content", title: "A Year in Numbers", body: ["312 completed jobs", "1,240 new portal users", "Average wait for an estimate down 2 days"] },
          { id: "s3", layout: "Two Content", title: "What Worked, What's Next", body: ["Online scheduling", "Saturday estimate days"], body2: ["Text reminders", "A second framing crew"] },
          { id: "s4", layout: "Section Header", title: "Thank You", subtitle: "Questions and discussion" },
        ],
      },
      tasks: [
        {
          instruction: "Apply the Gallery theme to the presentation.",
          hint: "Design tab › Themes group › Gallery (click the More arrow to see every theme).",
          steps: [{ action: { kind: "command", id: "design.theme", value: "Gallery" } }],
        },
        {
          instruction: "Apply the fourth variant of the Gallery theme.",
          hint: "Design tab › Variants group › the fourth thumbnail.",
          steps: [{ action: { kind: "command", id: "design.variant", value: "4" } }],
        },
        {
          instruction: "Start the slide show from the beginning to judge the theme full screen.",
          hint: "Slide Show tab › From Beginning (or press F5).",
          steps: [{ action: { kind: "command", id: "slideshow.fromBeginning" } }],
        },
        {
          instruction: "End the slide show.",
          hint: "Press Esc (or right-click the slide › End Show).",
          steps: [{ action: { kind: "command", id: "slideshow.end" } }],
        },
        {
          instruction: "The briefing room keeps its lights on. Apply the Madison theme, which puts dark text on a white background.",
          hint: "Design tab › Themes group › Madison.",
          steps: [{ action: { kind: "command", id: "design.theme", value: "Madison" } }],
        },
        {
          instruction: "Apply the second variant of the Madison theme.",
          hint: "Design tab › Variants group › the second thumbnail.",
          steps: [{ action: { kind: "command", id: "design.variant", value: "2" } }],
        },
      ],
    },
  ],

  "module-3::modifying-themes": [
    {
      id: "ppt-m3-modifying-themes-1",
      app: "powerpoint",
      title: "Build the company's theme once",
      scenario: "Five people make decks at Harborline Builders and no two look alike. Set the company's colors, fonts, effects, and background once, then save it as a theme everyone can choose.",
      fileName: "Harborline Brand Template.pptx",
      minutes: 5,
      initial: {
        active: "s1",
        slides: [
          { id: "s1", layout: "Title Slide", title: "Harborline Builders", subtitle: "Presentation title goes here" },
          { id: "s2", layout: "Title and Content", title: "Slide Title", body: ["Key point one", "Key point two", "Key point three"] },
          { id: "s3", layout: "Two Content", title: "Comparison Slide", body: ["Option A details"], body2: ["Option B details"] },
          { id: "s4", layout: "Section Header", title: "Section Title", subtitle: "Section subtitle" },
        ],
      },
      tasks: [
        {
          instruction: "Change the theme colors to Blue II.",
          hint: "Design tab › Variants group › More arrow (bottom right of the Variants gallery) › Colors › Blue II.",
          steps: [{ action: { kind: "command", id: "design.colors", value: "Blue II" } }],
        },
        {
          instruction: "Create new theme fonts named “Harborline Fonts” that use Garamond for headings and Arial for body text.",
          hint: "Design tab › Variants › More arrow › Fonts › Customize Fonts…. Set Heading font to Garamond and Body font to Arial, type the name, then click Save.",
          steps: [{ action: { kind: "dialog", id: "customizeFonts", values: { heading: "Garamond", body: "Arial", name: "Harborline Fonts" } } }],
        },
        {
          instruction: "Apply the Subtle Solids theme effects.",
          hint: "Design tab › Variants › More arrow › Effects › Subtle Solids.",
          steps: [{ action: { kind: "command", id: "design.effects", value: "Subtle Solids" } }],
        },
        {
          instruction: "Change the background style to Style 2.",
          hint: "Design tab › Variants › More arrow › Background Styles › Style 2.",
          steps: [{ action: { kind: "command", id: "design.backgroundStyle", value: "Style 2" } }],
        },
        {
          instruction: "Save the current theme with the file name “Harborline Builders”.",
          hint: "Design tab › Themes group › More arrow › Save Current Theme…. Type the file name, then click Save.",
          steps: [{ action: { kind: "dialog", id: "saveTheme", values: { name: "Harborline Builders" } } }],
        },
      ],
    },
  ],

  "module-3::slide-master-view": [
    {
      id: "ppt-m3-slide-master-1",
      app: "powerpoint",
      title: "Put the company logo on every slide at once",
      scenario: "The Harborline Builders logo must appear on every customer education slide in the same spot, except the title slide. Do it once on the slide master instead of forty times by hand.",
      fileName: "Customer Education Template.pptx",
      minutes: 7,
      initial: {
        active: "s1",
        slides: [
          { id: "s1", layout: "Title Slide", title: "Caring for Your New Deck", subtitle: "Customer Education · Harborline Builders" },
          { id: "s2", layout: "Title and Content", title: "When to Seal It", body: ["Let new pressure-treated wood dry first", "Test it: sprinkle water on the boards", "If the water soaks in, it is ready to seal"] },
          { id: "s3", layout: "Title and Content", title: "Simple Care That Helps", body: ["Sweep off leaves and debris", "Wash the deck each spring", "Reseal every two to three years"] },
          { id: "s4", layout: "Title Only", title: "Questions? Ask Your Project Manager" },
        ],
      },
      tasks: [
        {
          instruction: "Open Slide Master view, then insert the picture harborline-logo.png on the slide master (the large top thumbnail).",
          hint: "View tab › Master Views group › Slide Master. Click the top thumbnail in the left pane, then Insert tab › Pictures › This Device…, choose harborline-logo.png, and click Insert.",
          steps: [
            { action: { kind: "command", id: "view.master" } },
            { action: { kind: "dialog", id: "insertPicture", values: { file: "harborline-logo.png" } }, requires: { slide: "master" }, selectHint: "Click the slide master, the large thumbnail at the top of the left pane, first." },
          ],
        },
        {
          instruction: "Make the logo 1.5\" wide and align it to the bottom right corner of the slide.",
          hint: "With the logo selected: Picture Format tab › Size › Width: 1.5. Then Picture Format › Arrange › Align › Align Right, and Align › Align Bottom.",
          anyOrder: true,
          steps: [
            { action: { kind: "command", id: "object.size", value: "1.5" }, requires: { slide: "master", selection: "master.o1" }, selectHint: "Click the logo on the slide master first." },
            { action: { kind: "command", id: "object.align", value: "Align Right" }, requires: { slide: "master", selection: "master.o1" }, selectHint: "Click the logo on the slide master first." },
            { action: { kind: "command", id: "object.align", value: "Align Bottom" }, requires: { slide: "master", selection: "master.o1" }, selectHint: "Click the logo on the slide master first." },
          ],
        },
        {
          instruction: "Keep the logo off the title slide: hide background graphics on the Title Slide layout.",
          hint: "Click the Title Slide Layout thumbnail (first under the master). Slide Master tab › Background group › check Hide Background Graphics.",
          steps: [{ action: { kind: "command", id: "master.hideBackground" }, requires: { slide: "layout:Title Slide" }, selectHint: "Click the Title Slide Layout thumbnail, the first one under the slide master." }],
        },
        {
          instruction: "Edit one layout only: on the Title Only layout, add a text box that says “Questions? Call (516) 555-0142”.",
          hint: "Click the Title Only Layout thumbnail in the left pane. Insert tab › Text group › Text Box, type the text, then click outside the box. Only slides that use Title Only get it.",
          steps: [
            { action: { kind: "command", id: "insert.textBox" }, requires: { slide: "layout:Title Only" }, selectHint: "Click the Title Only Layout thumbnail in the left pane first, so only Title Only slides get the text box." },
            { action: { kind: "type", target: "layout:Title Only.o1", value: "Questions? Call (516) 555-0142" } },
          ],
        },
        {
          instruction: "Rename the Title Only layout to “Questions Slide”.",
          hint: "Click the Title Only Layout thumbnail. Slide Master tab › Edit Master › Rename. Type Questions Slide, then click Rename.",
          steps: [{ action: { kind: "dialog", id: "renameLayout", values: { name: "Questions Slide" } }, requires: { slide: "layout:Title Only" }, selectHint: "Click the Title Only Layout thumbnail in the left pane first." }],
        },
        {
          instruction: "Change the theme fonts to Georgia.",
          hint: "Slide Master tab › Edit Theme group › Fonts › Georgia.",
          steps: [{ action: { kind: "command", id: "master.fonts", value: "Georgia" }, alt: [{ kind: "command", id: "design.fonts", value: "Georgia" }] }],
        },
        {
          instruction: "Close Slide Master view.",
          hint: "Slide Master tab › Close group › Close Master View.",
          steps: [{ action: { kind: "command", id: "master.close" }, alt: [{ kind: "command", id: "view.mode", value: "Normal" }] }],
        },
        {
          instruction: "Add a new Title and Content slide after slide 4 and check that the logo appears on it.",
          hint: "Click slide 4 in the thumbnails. Home tab › New Slide (or press Ctrl+M).",
          steps: [{ action: { kind: "command", id: "slides.new", value: "Title and Content" }, requires: { slide: "s4" }, selectHint: "Click slide 4 in the thumbnails first." }],
        },
      ],
    },
  ],
};
