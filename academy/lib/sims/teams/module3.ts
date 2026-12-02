import type { SimDefinition } from "@/types/sim";
import { cmd, doc, harborline, select, typeAll } from "./harborline";

/* Module 3: Teams and Channels */

export const teamsModule3Sims: Record<string, SimDefinition[]> = {
  "module-3::teams-and-channels": [
    {
      id: "teams-m3-teams-and-channels-1",
      app: "teams",
      title: "Join a team and use its channels",
      scenario:
        "Maria invited you to help the Customer Experience Committee, a team working on ideas that make visits smoother. Join the team, introduce yourself in the right place, share an idea in the right channel, and keep a private question private.",
      fileName: "Microsoft Teams",
      minutes: 5,
      initial: doc(harborline()),
      tasks: [
        {
          instruction: "Join the team “Customer Experience Committee.”",
          hint: "At the top of the chat list, select the arrow next to New message (New items) › Join team. Find Customer Experience Committee and select Join team.",
          steps: [cmd("team.join", "t-pec", "discover", "Join the team from New items › Join team.")],
        },
        {
          instruction: "In the team's General channel, reply to Maria's welcome post: “Hi everyone, I'm Alex from the front office. I'd like to help with showroom ideas.”",
          hint: "Customer Experience Committee › General. Under Maria's post, select Reply, type, and press Enter.",
          steps: [typeAll("reply:m-p1", "Hi everyone, I'm Alex from the front office. I'd like to help with showroom ideas.", ["alex", "showroom ideas"])],
        },
        {
          instruction: "In the team's Ideas channel, start a post with the subject “Wait-time sign” and the message “A sign in the showroom could show the current wait for each estimator.”",
          hint: "Customer Experience Committee › Ideas › Start a post. Type the subject in Add a subject, type the message, and select Post (or press Enter).",
          steps: [typeAll("channel:ch-pec-ideas", "Subject: Wait-time sign\nA sign in the showroom could show the current wait for each estimator.", ["subject: wait-time sign", "current wait"])],
        },
        {
          instruction: "React to Omar's idea about texting customers with a Like.",
          hint: "In the Ideas channel, point to Omar's post and select 👍 Like.",
          steps: [cmd("msg.react", "Like", "msg:m-p2", "React to Omar's post in the Ideas channel.")],
        },
        {
          instruction: "You have a question only Maria should see: send her a chat, “Can I count committee meetings as work hours?”",
          hint: "Chat › Maria Santos. Type the question and press Enter. A private question goes in a chat, not a channel.",
          steps: [typeAll("chat:c-maria", "Can I count committee meetings as work hours?", ["committee meetings", "work hours"])],
        },
      ],
    },
    {
      id: "teams-m3-teams-and-channels-lab",
      app: "teams",
      role: "challenge",
      title: "Challenge Lab: Join the committee",
      scenario:
        "Join the Customer Experience Committee and take part the way a good team member does: introduce yourself, share an idea in the right channel, and support someone else's idea. Print or save your results page when you finish.",
      fileName: "Microsoft Teams",
      minutes: 5,
      initial: doc(harborline()),
      tasks: [
        {
          instruction: "Join the team “Customer Experience Committee.”",
          hint: "New items (the arrow next to New message) › Join team › Join team on Customer Experience Committee.",
          steps: [cmd("team.join", "t-pec", "discover", "Join the team from New items › Join team.")],
        },
        {
          instruction: "Reply to Maria's welcome post in the team's General channel: “Hi all, Alex here from the front desk.”",
          hint: "Customer Experience Committee › General › Reply under Maria's post.",
          steps: [typeAll("reply:m-p1", "Hi all, Alex here from the front desk.", ["alex"])],
        },
        {
          instruction: "In the Ideas channel, start a post with the subject “Clipboard station” and the message “A self-serve clipboard station would shorten the line at the front desk.”",
          hint: "Ideas › Start a post › Add a subject, then the message › Post.",
          steps: [typeAll("channel:ch-pec-ideas", "Subject: Clipboard station\nA self-serve clipboard station would shorten the line at the front desk.", ["subject: clipboard station", "front desk"])],
        },
        {
          instruction: "Reply to Omar's idea in the Ideas channel: “Great idea. Reminder texts could include a running-late notice.”",
          hint: "Ideas › Reply under Omar's post.",
          steps: [typeAll("reply:m-p2", "Great idea. Reminder texts could include a running-late notice.", ["running-late"])],
        },
      ],
    },
  ],

  "module-3::posts-and-replies": [
    {
      id: "teams-m3-posts-and-replies-1",
      app: "teams",
      title: "Post, reply, and announce in channels",
      scenario:
        "Today you share a fix with the front office, take some of Priya Shah's reschedule calls, announce the estimate day, and set notifications so you never miss a Scheduling post.",
      fileName: "Microsoft Teams",
      minutes: 6,
      initial: doc(harborline({ start: { view: "chat", conv: "ch-fo-gen", tab: "posts" } })),
      tasks: [
        {
          instruction: "In the Front Office General channel, start a post with the subject “Printer fixed” and the message “The label printer is working again. Luis replaced the roller.”",
          hint: "Front Office › General › Start a post. Type the subject in Add a subject, then the message, and select Post.",
          steps: [typeAll("channel:ch-fo-gen", "Subject: Printer fixed\nThe label printer is working again. Luis replaced the roller.", ["subject: printer fixed", "label printer"])],
        },
        {
          instruction: "In the Scheduling channel, reply to Maria's post about Priya Shah and @mention Omar Haddad: “@Omar Haddad I'll call the 2:30 and 3:00 customers.”",
          hint: "Front Office › Scheduling. Under Maria's post, select Reply. Type @Om, pick Omar Haddad, type the rest, and press Enter.",
          steps: [typeAll("reply:m-s1", "@Omar Haddad I'll call the 2:30 and 3:00 customers.", ["@omar haddad", "2:30", "3:00"])],
        },
        {
          instruction: "In the Front Office General channel, post an announcement with the headline “Estimate Day Saturday” and the message “Walk-in estimates are 9:00 AM to noon in Room 5.”",
          hint: "Front Office › General › Start a post. Change Post type to Announcement, type the headline, then the message, and select Post.",
          steps: [typeAll("channel:ch-fo-gen", "Headline: Estimate Day Saturday\nWalk-in estimates are 9:00 AM to noon in Room 5.", ["headline: estimate day saturday", "room 5"])],
        },
        {
          instruction: "Acknowledge Omar's post about the updated intake packet with a Like.",
          hint: "Front Office › Scheduling. Point to Omar's post and select 👍 Like.",
          steps: [cmd("msg.react", "Like", "msg:m-s2", "React to Omar's post in the Scheduling channel.")],
        },
        {
          instruction: "Set the Scheduling channel to notify you about all activity.",
          hint: "Point to Scheduling › More options (…) › Channel notifications › All activity.",
          steps: [cmd("channel.notifications", "All activity", "channel:ch-sched", "Change the notifications for the Scheduling channel.")],
        },
      ],
    },
    {
      id: "teams-m3-posts-and-replies-lab",
      app: "teams",
      role: "challenge",
      title: "Challenge Lab: Keep the team informed",
      scenario:
        "Post an update, answer a teammate in the thread, announce an event, and set your channel notifications. Print or save your results page when you finish.",
      fileName: "Microsoft Teams",
      minutes: 6,
      initial: doc(harborline({ start: { view: "chat", conv: "ch-billing", tab: "posts" } })),
      tasks: [
        {
          instruction: "In the Billing Questions channel, start a post with the subject “Card reader” and the message “The card reader at window 2 is offline. Use window 1 for deposits today.”",
          hint: "Front Office › Billing Questions › Start a post › Add a subject, then the message › Post.",
          steps: [typeAll("channel:ch-billing", "Subject: Card reader\nThe card reader at window 2 is offline. Use window 1 for deposits today.", ["subject: card reader", "window 1"])],
        },
        {
          instruction: "In the Scheduling channel, reply to Omar's post about the intake packet and @mention him: “@Omar Haddad The packet looks complete. Thanks!”",
          hint: "Front Office › Scheduling › Reply under Omar's post. Type @Om and pick Omar Haddad.",
          steps: [typeAll("reply:m-s2", "@Omar Haddad The packet looks complete. Thanks!", ["@omar haddad", "packet"])],
        },
        {
          instruction: "In the Front Office General channel, post an announcement with the headline “New Showroom Hours” and the message “The showroom opens at 7:30 AM starting Monday.”",
          hint: "Front Office › General › Start a post › Post type: Announcement › headline, then message › Post.",
          steps: [typeAll("channel:ch-fo-gen", "Headline: New Showroom Hours\nThe showroom opens at 7:30 AM starting Monday.", ["headline: new showroom hours", "7:30"])],
        },
        {
          instruction: "Turn off notifications for the Staff Events channel.",
          hint: "Point to Staff Events › More options (…) › Channel notifications › Off.",
          steps: [cmd("channel.notifications", "Off", "channel:ch-events", "Change the notifications for the Staff Events channel.")],
        },
        {
          instruction: "Pin the Billing Questions channel.",
          hint: "Point to Billing Questions › More options (…) › Pin.",
          steps: [cmd("channel.pin", undefined, "channel:ch-billing", "Pin the Billing Questions channel.")],
        },
      ],
    },
  ],

  "module-3::shared-tab-and-tabs": [
    {
      id: "teams-m3-shared-tab-and-tabs-1",
      app: "teams",
      title: "Work with the Shared tab and channel tabs",
      scenario:
        "The Scheduling channel's files are getting hard to find. Add the holiday schedule where the team can reach it, keep the intake packet at the top, copy a link for Maria, and add a Planner tab for the team's scheduling tasks.",
      fileName: "Microsoft Teams",
      minutes: 6,
      initial: doc(harborline({ start: { view: "chat", conv: "ch-sched", tab: "posts" } })),
      tasks: [
        {
          instruction: "Open the Shared tab of the Scheduling channel.",
          hint: "Front Office › Scheduling › Shared (at the top of the channel).",
          steps: [select("files:ch-sched")],
        },
        {
          instruction: "Upload “Holiday Coverage Schedule.xlsx” from your device to the Scheduling channel's Shared tab.",
          hint: "On the Shared tab, select Upload › Files. Choose Holiday Coverage Schedule.xlsx and select Open.",
          steps: [cmd("files.upload", "Holiday Coverage Schedule.xlsx", "files:ch-sched", "Upload it on the Scheduling channel's Shared tab.")],
        },
        {
          instruction: "Pin “New Customer Intake Packet.pdf” to the top of the list.",
          hint: "Point to New Customer Intake Packet.pdf › More options (…) › Pin to top.",
          steps: [cmd("files.pin", undefined, "file:f-intake", "Pin New Customer Intake Packet.pdf.")],
        },
        {
          instruction: "Copy a link to “Estimator Schedule - November.xlsx.”",
          hint: "Point to Estimator Schedule - November.xlsx › More options (…) › Copy link.",
          steps: [cmd("files.copyLink", undefined, "file:f-sched", "Copy the link to Estimator Schedule - November.xlsx.")],
        },
        {
          instruction: "Open “Estimator Schedule - November.xlsx” to check it.",
          hint: "Select the file name on the Shared tab.",
          judgeFree: true,
          steps: [cmd("files.open", "f-sched", "file:f-sched", "Open Estimator Schedule - November.xlsx.")],
        },
        {
          instruction: "Close the file. Add a Planner tab to the Scheduling channel.",
          hint: "Select Close. At the top of the channel, select Add a tab (+) › Planner › Add.",
          steps: [cmd("tab.add", "Planner", ["channel:ch-sched", "files:ch-sched"], "Add the tab to the Scheduling channel.")],
        },
      ],
    },
    {
      id: "teams-m3-shared-tab-and-tabs-lab",
      app: "teams",
      role: "challenge",
      title: "Challenge Lab: Organize a channel's files",
      scenario:
        "Put the estimate day flyer where the whole front office can find it, make it easy to share, and add a tab the billing team asked for. Print or save your results page when you finish.",
      fileName: "Microsoft Teams",
      minutes: 5,
      initial: doc(harborline({ start: { view: "chat", conv: "ch-fo-gen", tab: "posts" } })),
      tasks: [
        {
          instruction: "Upload “Estimate Day Flyer.pdf” to the Shared tab of the Front Office General channel.",
          hint: "Front Office › General › Shared › Upload › Files › Estimate Day Flyer.pdf › Open.",
          steps: [cmd("files.upload", "Estimate Day Flyer.pdf", "files:ch-fo-gen", "Upload it on the General channel's Shared tab.")],
        },
        {
          instruction: "Pin “Estimate Day Flyer.pdf” to the top.",
          hint: "Point to Estimate Day Flyer.pdf › More options (…) › Pin to top.",
          steps: [cmd("files.pin", undefined, "file:estimate-day-flyer-pdf", "Pin Estimate Day Flyer.pdf.")],
        },
        {
          instruction: "Copy a link to “Estimate Day Flyer.pdf.”",
          hint: "Point to Estimate Day Flyer.pdf › More options (…) › Copy link.",
          steps: [cmd("files.copyLink", undefined, "file:estimate-day-flyer-pdf", "Copy the link to Estimate Day Flyer.pdf.")],
        },
        {
          instruction: "Open “Deposit Quick Reference.pdf” on the Billing Questions channel's Shared tab.",
          hint: "Front Office › Billing Questions › Shared › Deposit Quick Reference.pdf.",
          judgeFree: true,
          steps: [cmd("files.open", "f-tripfee", "file:f-tripfee", "Open Deposit Quick Reference.pdf.")],
        },
        {
          instruction: "Close the file. Add a Lists tab to the Billing Questions channel.",
          hint: "Select Close. Billing Questions › Add a tab (+) › Lists › Add.",
          steps: [cmd("tab.add", "Lists", ["channel:ch-billing", "files:ch-billing"], "Add the tab to the Billing Questions channel.")],
        },
      ],
    },
  ],
};
