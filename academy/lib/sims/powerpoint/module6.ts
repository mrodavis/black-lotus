import type { SimDefinition } from "@/types/sim";

/** PowerPoint Module 6: Animations and Multimedia. Keys are `${moduleSlug}::${lessonSlug}`. */
export const pptModule6Sims: Record<string, SimDefinition[]> = {
  "module-6::applying-transitions": [
    {
      id: "ppt-m6-transitions-1",
      app: "powerpoint",
      title: "One subtle transition for the board update",
      scenario: "The board update deck at Harborline Builders spins, flips, and checkerboards between slides. Replace the noise with one quick, consistent transition and mark the one real section break.",
      fileName: "Board Update.pptx",
      minutes: 5,
      initial: {
        active: "s1",
        theme: "Madison",
        slides: [
          { id: "s1", layout: "Title Slide", title: "Board Update", subtitle: "Q3 2026 · Harborline Builders" },
          { id: "s2", layout: "Title and Content", title: "Customer Volume", body: ["86 jobs in Q3", "Up 9% from Q2"], transition: "Vortex" },
          { id: "s3", layout: "Title and Content", title: "Customer Satisfaction", body: ["Overall rating: 4.6 out of 5", "Top concern: parking"], transition: "Checkerboard" },
          { id: "s4", layout: "Section Header", title: "Budget", subtitle: "Where the money went", transition: "Flip" },
          { id: "s5", layout: "Title and Content", title: "Spending vs. Plan", body: ["Staffing: 3% over plan", "Supplies: on plan", "Equipment: deferred"] },
          { id: "s6", layout: "Title Only", title: "Questions" },
        ],
      },
      tasks: [
        {
          instruction: "Start with slide 1: apply the Fade transition.",
          hint: "Click slide 1 in the thumbnails. Transitions tab › Transition to This Slide gallery › Fade.",
          steps: [
            {
              action: {
                kind: "command",
                id: "transition.apply",
                value: "Fade"
              },
              requires: {
                slide: "s1"
              },
              selectHint: "Click slide 1 in the thumbnails first."
            }
          ]
        },
        {
          instruction: "Set slide 1's transition to last 1 second.",
          hint: "Transitions tab › Timing group › Duration: 01.00.",
          steps: [
            {
              action: {
                kind: "command",
                id: "transition.duration",
                value: "01.00"
              },
              requires: {
                slide: "s1"
              },
              selectHint: "Click slide 1 in the thumbnails first."
            }
          ]
        },
        {
          instruction: "Replace the spins, flips, and checkerboards on the other slides with slide 1's Fade.",
          hint: "With slide 1 selected: Transitions tab › Timing group › Apply To All.",
          steps: [
            {
              action: {
                kind: "command",
                id: "transition.applyAll"
              },
              requires: {
                slide: "s1"
              },
              selectHint: "Click slide 1 in the thumbnails first."
            }
          ]
        },
        {
          instruction: "Slide 4, “Budget”, starts a new section. Give it a Push transition that comes in from the bottom so the change of topic stands out.",
          hint: "Click slide 4. Transitions tab › Push. Then Effect Options › From Bottom.",
          steps: [
            {
              action: {
                kind: "command",
                id: "transition.apply",
                value: "Push"
              },
              requires: {
                slide: "s4"
              },
              selectHint: "Click slide 4, “Budget”, in the thumbnails first."
            },
            {
              action: {
                kind: "command",
                id: "transition.effect",
                value: "From Bottom"
              },
              requires: {
                slide: "s4"
              },
              selectHint: "Click slide 4, “Budget”, in the thumbnails first."
            }
          ]
        },
        {
          instruction: "The closing slide, “Questions”, should simply appear. Remove its transition.",
          hint: "Click slide 6. Transitions tab › Transition to This Slide gallery › None.",
          steps: [
            {
              action: {
                kind: "command",
                id: "transition.apply",
                value: "None"
              },
              requires: {
                slide: "s6"
              },
              selectHint: "Click slide 6, “Questions”, in the thumbnails first."
            }
          ]
        },
        {
          instruction: "Run the slide show from the beginning and judge whether the transitions now stay out of the way.",
          hint: "Slide Show tab › From Beginning (or press F5).",
          steps: [
            {
              action: {
                kind: "command",
                id: "slideshow.fromBeginning"
              }
            }
          ]
        }
      ],
    },
  ],

  "module-6::animating-text-and-objects": [
    {
      id: "ppt-m6-animations-1",
      app: "powerpoint",
      title: "Reveal the estimate stages in order",
      scenario: "You are explaining the four stages of a free estimate to new office staff. Animate the slide so the title arrives first and the stages follow, and draw the eye to one arrow on the next slide.",
      fileName: "Free Estimate Process.pptx",
      minutes: 6,
      initial: {
        active: "s1",
        slides: [
          { id: "s1", layout: "Title Slide", title: "Free Estimate Process", subtitle: "Office Training" },
          { id: "s2", layout: "Title and Content", title: "Four Stages of an Estimate", body: ["Book the visit", "Measure the job", "Write the estimate", "Follow up in two days"] },
          {
            id: "s3",
            layout: "Title Only",
            title: "Where Customers Wait",
            objects: [
              { id: "o1", kind: "image", label: "office-lobby.jpg", glyph: "🛋️", x: 8, y: 26, w: 52, h: 66 },
              { id: "o2", kind: "shape", label: "Arrow: Right", shape: "arrow", fill: "#C00000", text: "Kiosks", x: 64, y: 48, w: 26, h: 18 },
            ],
          },
        ],
      },
      tasks: [
        {
          instruction: "On slide 2, apply the Wipe entrance animation to the bulleted list so the stages can be revealed one at a time.",
          hint: "Click inside the list and press Ctrl+A. Animations tab › Animation gallery › Wipe.",
          steps: [
            {
              action: {
                kind: "command",
                id: "animation.apply",
                value: "Wipe"
              },
              alt: [
                {
                  kind: "command",
                  id: "animation.add",
                  value: "Wipe"
                }
              ],
              requires: {
                slide: "s2",
                selection: "s2.body"
              },
              selectHint: "Select the whole list placeholder on slide 2: click inside it and press Ctrl+A."
            }
          ]
        },
        {
          instruction: "Wipe starts from the bottom. Make it wipe in from the left, the direction people read.",
          hint: "With the list selected: Animations tab › Effect Options › From Left.",
          steps: [
            {
              action: {
                kind: "command",
                id: "animation.effect",
                value: "From Left"
              },
              alt: [
                {
                  kind: "dialog",
                  id: "animEffect",
                  values: {
                    direction: "From Left"
                  }
                }
              ],
              requires: {
                slide: "s2",
                selection: [
                  "s2.body",
                  "s2.body.anim"
                ]
              },
              selectHint: "Select the list placeholder (or its effect in the Animation Pane) first."
            }
          ]
        },
        {
          instruction: "Now give the slide title a Fade entrance.",
          hint: "Click the title. Animations tab › Animation gallery › Fade.",
          steps: [
            {
              action: {
                kind: "command",
                id: "animation.apply",
                value: "Fade"
              },
              alt: [
                {
                  kind: "command",
                  id: "animation.add",
                  value: "Fade"
                }
              ],
              requires: {
                slide: "s2",
                selection: "s2.title"
              },
              selectHint: "Click the title “Four Stages of an Estimate” first."
            }
          ]
        },
        {
          instruction: "Open the Animation Pane. The title is listed after the stages, so it would appear last.",
          hint: "Animations tab › Advanced Animation group › Animation Pane.",
          steps: [
            {
              action: {
                kind: "command",
                id: "animation.pane"
              }
            }
          ]
        },
        {
          instruction: "Move the title's animation earlier so it plays before the stages.",
          hint: "Click the title's effect in the Animation Pane (or the title on the slide). Animations tab › Timing group › Move Earlier.",
          steps: [
            {
              action: {
                kind: "command",
                id: "animation.earlier"
              },
              requires: {
                slide: "s2",
                selection: [
                  "s2.title",
                  "s2.title.anim"
                ]
              },
              selectHint: "Click the title (or its effect in the Animation Pane) first."
            }
          ]
        },
        {
          instruction: "Make the title appear on its own as soon as the slide opens: set it to start After Previous.",
          hint: "With the title selected: Animations tab › Timing group › Start › After Previous.",
          steps: [
            {
              action: {
                kind: "command",
                id: "animation.start",
                value: "After Previous"
              },
              alt: [
                {
                  kind: "dialog",
                  id: "animTiming",
                  values: {
                    start: "After Previous"
                  }
                },
                {
                  kind: "dialog",
                  id: "animEffect",
                  values: {
                    start: "After Previous"
                  }
                }
              ],
              requires: {
                slide: "s2",
                selection: [
                  "s2.title",
                  "s2.title.anim"
                ]
              },
              selectHint: "Click the title (or its effect in the Animation Pane) first."
            }
          ]
        },
        {
          instruction: "On slide 3, add the Teeter emphasis animation to the red “Kiosks” arrow.",
          hint: "Click the arrow. Animations tab › Animation gallery › Emphasis › Teeter.",
          steps: [
            {
              action: {
                kind: "command",
                id: "animation.apply",
                value: "Teeter"
              },
              alt: [
                {
                  kind: "command",
                  id: "animation.add",
                  value: "Teeter"
                }
              ],
              requires: {
                slide: "s3",
                selection: "s3.o2"
              },
              selectHint: "Click the red “Kiosks” arrow on slide 3 first."
            }
          ]
        },
        {
          instruction: "One wobble is easy to miss. Make the arrow teeter twice.",
          hint: "In the Animation Pane, click the arrow's effect, open its menu, and choose Timing…. Set Repeat to 2, then click OK.",
          steps: [
            {
              action: {
                kind: "dialog",
                id: "animTiming",
                values: {
                  repeat: "2"
                }
              },
              alt: [
                {
                  kind: "dialog",
                  id: "animEffect",
                  values: {
                    repeat: "2"
                  }
                }
              ],
              requires: {
                slide: "s3",
                selection: [
                  "s3.o2",
                  "s3.o2.anim"
                ]
              },
              selectHint: "Click the red “Kiosks” arrow on slide 3 first (or its effect in the Animation Pane)."
            }
          ]
        },
        {
          instruction: "Preview the animation on slide 3.",
          hint: "Animations tab › Preview.",
          steps: [
            {
              action: {
                kind: "command",
                id: "animation.preview"
              },
              requires: {
                slide: "s3"
              },
              selectHint: "Go to slide 3 first."
            }
          ]
        }
      ],
    },
  ],

  "module-6::working-with-audio": [
    {
      id: "ppt-m6-audio-1",
      app: "powerpoint",
      title: "Background music for the showroom display",
      scenario: "You are building a self-running display for the Harborline Builders showroom. The licensed background track needs to start on its own, keep playing across slides, and stay out of sight.",
      fileName: "Showroom Display.pptx",
      minutes: 5,
      initial: {
        active: "s1",
        theme: "Ion",
        slides: [
          { id: "s1", layout: "Title Slide", title: "Welcome to Harborline Builders", subtitle: "Please check in at the kiosk or front desk" },
          { id: "s2", layout: "Title and Content", title: "Free Estimates Are Here", body: ["Walk-ins every Tuesday", "Ask your estimator today"] },
          { id: "s3", layout: "Title and Content", title: "Sign Up for the Customer Portal", body: ["See job photos", "Message your project manager", "Approve change orders"] },
          { id: "s4", layout: "Title and Content", title: "Wi-Fi for Customers", body: ["Network: Harborline-Guest", "No password needed"] },
          { id: "s5", layout: "Title Only", title: "Thank You for Your Patience" },
        ],
      },
      tasks: [
        {
          instruction: "On slide 1, insert the audio file showroom-music.mp3 from your computer.",
          hint: "Go to slide 1. Insert tab › Media group › Audio › Audio on My PC…, choose showroom-music.mp3, then click Insert.",
          steps: [
            {
              action: {
                kind: "dialog",
                id: "insertAudio",
                values: {
                  file: "showroom-music.mp3"
                }
              },
              requires: {
                slide: "s1"
              },
              selectHint: "Go to slide 1 first."
            }
          ]
        },
        {
          instruction: "Use Play in Background to turn on, in one click, the four settings a background track needs.",
          hint: "Click the speaker icon. Playback tab › Audio Styles group › Play in Background.",
          steps: [
            {
              action: {
                kind: "command",
                id: "media.playInBackground"
              },
              requires: {
                slide: "s1",
                selection: "s1.o1"
              },
              selectHint: "Click the speaker icon on slide 1 first."
            }
          ]
        },
        {
          instruction: "The track runs longer than the display needs. Trim it so it plays only the first 20 seconds.",
          hint: "Playback tab › Editing group › Trim Audio. Set End Time to 20 seconds, then click OK.",
          steps: [
            {
              action: {
                kind: "dialog",
                id: "trimAudio",
                values: {
                  end: 20
                }
              },
              requires: {
                slide: "s1",
                selection: "s1.o1"
              },
              selectHint: "Click the speaker icon on slide 1 first."
            }
          ]
        },
        {
          instruction: "Fade the music out over 2 seconds so it does not stop abruptly.",
          hint: "Playback tab › Editing group › Fade Out: 02.00.",
          steps: [
            {
              action: {
                kind: "command",
                id: "media.fadeOut",
                value: "02.00"
              },
              requires: {
                slide: "s1",
                selection: "s1.o1"
              },
              selectHint: "Click the speaker icon on slide 1 first."
            }
          ]
        },
        {
          instruction: "Set the audio volume to Low so it does not compete with conversation.",
          hint: "Playback tab › Audio Options › Volume › Low.",
          steps: [
            {
              action: {
                kind: "command",
                id: "media.volume",
                value: "Low"
              },
              requires: {
                slide: "s1",
                selection: "s1.o1"
              },
              selectHint: "Click the speaker icon on slide 1 first."
            }
          ]
        },
        {
          instruction: "Start the slide show from the beginning and check that the music keeps playing as the slides change.",
          hint: "Slide Show tab › From Beginning (or press F5).",
          steps: [
            {
              action: {
                kind: "command",
                id: "slideshow.fromBeginning"
              }
            }
          ]
        }
      ],
    },
  ],

  "module-6::working-with-video": [
    {
      id: "ppt-m6-video-1",
      app: "powerpoint",
      title: "Make the ladder safety video play anywhere",
      scenario: "You are presenting ladder safety training from the conference room computer. Embed the ladder setup video so it travels with the file, trim it, and set it up to play cleanly.",
      fileName: "Ladder Safety Training.pptx",
      minutes: 6,
      initial: {
        active: "s1",
        slides: [
          { id: "s1", layout: "Title Slide", title: "Ladder Safety Training", subtitle: "Annual Staff Requirement" },
          { id: "s2", layout: "Title and Content", title: "Why Ladder Safety Matters", body: ["Falls are the leading cause of death in construction", "Most ladder falls can be prevented"] },
          { id: "s3", layout: "Title and Content", title: "Watch: Setting Up a Ladder" },
          { id: "s4", layout: "Title and Content", title: "Your Turn", body: ["Practice on the training ladder", "Ask the safety lead for feedback"] },
        ],
      },
      tasks: [
        {
          instruction: "On slide 3, insert the video ladder-setup-steps.mp4 from your computer.",
          hint: "Go to slide 3 and click the Insert Video icon in the placeholder (or Insert tab › Video › This Device…). Choose ladder-setup-steps.mp4, then click Insert.",
          steps: [{ action: { kind: "dialog", id: "insertVideo", values: { file: "ladder-setup-steps.mp4" } }, requires: { slide: "s3" }, selectHint: "Go to slide 3 first." }],
        },
        {
          instruction: "Set the video to start automatically.",
          hint: "With the video selected: Playback tab › Video Options › Start › Automatically.",
          steps: [{ action: { kind: "command", id: "media.start", value: "Automatically" }, requires: { slide: "s3", selection: "s3.o1" }, selectHint: "Click the video on slide 3 first." }],
        },
        {
          instruction: "Have the video go back to its first frame when it finishes.",
          hint: "Playback tab › Video Options › check Rewind after Playing.",
          steps: [{ action: { kind: "command", id: "media.rewind" }, requires: { slide: "s3", selection: "s3.o1" }, selectHint: "Click the video on slide 3 first." }],
        },
        {
          instruction: "The clip is 45 seconds long. Trim the first 5 seconds and the last 5 seconds.",
          hint: "Playback tab › Editing › Trim Video. Set Start Time to 5 and End Time to 40, then click OK.",
          steps: [{ action: { kind: "dialog", id: "trimVideo", values: { start: 5, end: 40 } }, requires: { slide: "s3", selection: "s3.o1" }, selectHint: "Click the video on slide 3 first." }],
        },
        {
          instruction: "Apply the Simple Frame, White video style.",
          hint: "Video Format tab › Video Styles gallery › Simple Frame, White.",
          steps: [{ action: { kind: "command", id: "video.style", value: "Simple Frame, White" }, requires: { slide: "s3", selection: "s3.o1" }, selectHint: "Click the video on slide 3 first." }],
        },
        {
          instruction: "Use a frame from inside the clip as the poster frame: move the playhead past the start, then set the current frame as the poster.",
          hint: "In the playback bar under the video, click a point on the timeline (or press Play, then Pause). Then Video Format tab › Adjust › Poster Frame › Current Frame.",
          steps: [
            { action: { kind: "command", id: "media.seek" }, requires: { slide: "s3", selection: "s3.o1" }, selectHint: "Click the video on slide 3 so its playback bar appears." },
            { action: { kind: "command", id: "video.posterFrame", value: "Current Frame" }, requires: { slide: "s3", selection: "s3.o1" }, selectHint: "Click the video on slide 3 first." },
          ],
        },
        {
          instruction: "Play the video full screen during the slide show.",
          hint: "Playback tab › Video Options › check Play Full Screen.",
          steps: [{ action: { kind: "command", id: "media.fullScreen" }, requires: { slide: "s3", selection: "s3.o1" }, selectHint: "Click the video on slide 3 first." }],
        },
        {
          instruction: "Add the alt text “Crew lead demonstrating how to set up an extension ladder” to the video.",
          hint: "Right-click the video › View Alt Text… (or Video Format tab › Alt Text). Type the description, then click OK.",
          steps: [{ action: { kind: "dialog", id: "altText", values: { text: "Crew lead demonstrating how to set up an extension ladder" } }, requires: { slide: "s3", selection: "s3.o1" }, selectHint: "Click the video on slide 3 first." }],
        },
      ],
    },
  ],
};
