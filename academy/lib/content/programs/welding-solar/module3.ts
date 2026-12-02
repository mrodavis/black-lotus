import { Lesson } from "@/types/lesson";

/**
 * Welding & Solar Install, Module 3: Solar PV fundamentals.
 *
 * Checked December 2026:
 * - Module ratings are given at Standard Test Conditions: 1,000 W/m²
 *   irradiance, 25°C cell temperature, air mass 1.5. Cell voltage rises as
 *   temperature falls, so the coldest expected temperature sets maximum
 *   system voltage (NEC 690.7). In one- and two-family dwellings, PV DC
 *   circuits are limited to 600 V (NEC 690.7).
 * - Grid-tied inverters listed to UL 1741 stop exporting when the grid goes
 *   down (anti-islanding), so a system without batteries doesn't power the
 *   house in an outage.
 * - NEC 705 limits how much a panel's busbar can be backfed (the "120
 *   percent rule" in common use).
 * - IAEI Magazine, "NEC rapid shutdown requirements and UL 3741": rapid
 *   shutdown first appeared in the 2014 NEC (690.12) to protect
 *   firefighters; from the 2017 NEC, conductors outside the array boundary
 *   must drop to 30 V within 30 seconds, and inside the boundary to 80 V
 *   within 30 seconds (from January 1, 2019) or use a UL 3741 system.
 * - NYSERDA, "2023 Rooftop Access and Ventilation": 2020 Residential Code
 *   of New York State R324.6: at least two 36-inch pathways on separate
 *   roof planes from eave to ridge, one on the street or driveway side;
 *   arrays not less than 18 inches from a horizontal ridge; the 2020 Fire
 *   Code 1204.2.1 alternative raises the ridge setback to 36 inches above
 *   33 percent roof coverage. The 2025 Uniform Code took effect December
 *   31, 2025; lessons describe the rules generally and send learners to the
 *   adopted edition.
 */

export const m3: Lesson[] = [
  {
    slug: "how-panels-make-power",
    title: "How Panels Make Power",
    description:
      "Solar panels turn sunlight into DC electricity. Learn what the numbers on a panel's label mean, and the difference between power and energy.",
    duration: "22 min",
    objectives: [
      "Explain how a PV module produces electricity",
      "Read the ratings on a module's label",
      "Explain the difference between kilowatts and kilowatt-hours",
      "Describe how temperature and shade affect output",
    ],
    sections: [
      {
        heading: "From sunlight to DC",
        blocks: [
          {
            type: "scenario",
            role: "Harborline has started installing rooftop solar. On your first day with the install crew, Tasha Greene, the crew lead, hands you a panel's spec sheet.",
            text: "It says 410 W, Voc 37.4 V, Isc 13.9 A, Vmp 31.2 V, Imp 13.1 A. The homeowner asks how many kilowatt-hours a day her 20-panel system will make, and you have no idea what any of those numbers mean.",
            task: "Learn to read the label and answer her question roughly.",
          },
          {
            type: "paragraph",
            text: "A solar panel, or module, is made of photovoltaic (PV) cells, usually silicon. When sunlight hits a cell, it knocks electrons loose and pushes them in one direction, producing direct current (DC) electricity. Cells are wired together inside the module to raise the voltage, and modules are wired together on the roof to make an array.",
          },
          {
            type: "table",
            caption: "Reading a module label",
            columns: ["Rating", "Meaning"],
            rows: [
              ["Watts (Pmax)", "Power the module makes under Standard Test Conditions"],
              ["Voc", "Open-circuit voltage: the highest voltage, with nothing connected"],
              ["Isc", "Short-circuit current: the highest current"],
              ["Vmp and Imp", "Voltage and current at the maximum power point, where it normally operates"],
              ["STC", "Standard Test Conditions: 1,000 watts of sunlight per square meter, 25°C cell temperature"],
            ],
          },
          {
            type: "paragraph",
            text: "Temperature matters. As cells get colder, their voltage goes up; as they get hotter, voltage and power go down. A panel on a hot July roof makes less than its label says, and on a cold, bright January morning its voltage can rise above its rated Voc. That's why system designers use the coldest expected temperature to make sure the voltage never goes over the equipment's limit.",
          },
          {
            type: "knowledge-check",
            question: "When does a solar module reach its highest voltage?",
            options: [
              "On a hot summer afternoon",
              "On a cold, sunny morning",
              "At night",
              "On a cloudy day",
            ],
            correctIndex: 1,
            explanation: "Cell voltage rises as temperature falls. Cold plus bright sun gives the highest voltage, which is why designers check the coldest conditions.",
            optionRationales: [
              "Heat lowers voltage.",
              "Correct.",
              "With no light there's no output.",
              "Clouds reduce output.",
            ],
          },
        ],
      },
      {
        heading: "Power, energy and shade",
        blocks: [
          {
            type: "paragraph",
            text: "Watts and kilowatts measure power: how fast electricity is made at a moment. Kilowatt-hours measure energy: how much is made over time. A 1-kilowatt system running at full output for one hour makes 1 kilowatt-hour. Electric bills are measured in kilowatt-hours.",
          },
          {
            type: "worked-example",
            title: "Roughly how much will the system make?",
            task: "Estimate daily energy for 20 modules rated at 410 watts, at a site that averages 4 peak sun hours a day.",
            steps: [
              {
                move: "Find the system size: 20 × 410 W = 8,200 W, or 8.2 kW.",
                why: "Array size is the module rating times the number of modules.",
              },
              {
                move: "Multiply by peak sun hours: 8.2 kW × 4 hours = 32.8 kWh.",
                why: "Peak sun hours are the equivalent number of hours of full, STC-strength sun in a day.",
              },
              {
                move: "Take off losses for heat, wiring, the inverter and dirt. Designers often figure 15 to 25 percent.",
                why: "Real systems never make their full label rating.",
              },
            ],
            result: "Roughly 25 to 28 kWh on an average day, more in summer and less in winter.",
            takeaway: "Kilowatts × sun hours = kilowatt-hours, minus losses. Real design uses software and local weather data.",
          },
          {
            type: "paragraph",
            text: "Shade does more damage than you'd expect. Cells in a module are wired in series, so one shaded cell can drag down the whole module, and in older string systems one shaded module can drag down the whole string. Modules have bypass diodes that let current route around shaded sections, and some systems use electronics at each module to limit the loss. A chimney shadow or one tree branch matters.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Power or energy?",
            prompt: "Sort each number.",
            buckets: [
              { id: "power", label: "Power (W or kW)" },
              { id: "energy", label: "Energy (Wh or kWh)" },
            ],
            items: [
              { id: "1", text: "A module rated at 410 W", bucket: "power" },
              { id: "2", text: "A monthly bill showing 750 kWh used", bucket: "energy" },
              { id: "3", text: "An 8.2 kW array", bucket: "power" },
              { id: "4", text: "A system that made 30 kWh yesterday", bucket: "energy" },
              { id: "5", text: "An inverter rated at 7.6 kW", bucket: "power" },
            ],
          },
          {
            type: "knowledge-check",
            question: "A 6 kW system gets the equivalent of 5 peak sun hours in a day. Before losses, how much energy is that?",
            options: ["1.2 kWh", "11 kWh", "30 kWh", "6 kWh"],
            correctIndex: 2,
            explanation: "6 kW × 5 hours = 30 kWh before losses.",
            optionRationales: [
              "That divides instead of multiplying.",
              "That adds instead of multiplying.",
              "Correct.",
              "That's the power rating, not energy for the day.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Read real numbers." },
      {
        type: "list",
        ordered: true,
        items: [
          "Find the spec sheet for any residential solar module online and identify its watts, Voc, Isc, Vmp and Imp.",
          "Find how many kilowatt-hours your home uses in a month on an electric bill. Divide by 30 for a daily average.",
          "Use NREL's free PVWatts calculator to estimate a year of production for a system on your street.",
        ],
      },
    ],
  },
  {
    slug: "strings-inverters-and-the-grid",
    title: "Strings, Inverters and the Grid",
    description:
      "How modules are wired together, how the inverter turns DC into AC, and how a system connects to the house and the utility.",
    duration: "22 min",
    objectives: [
      "Explain how series and parallel wiring change voltage and current",
      "Compare string inverters, microinverters and optimizers",
      "Explain why grid-tied solar shuts off in a power outage",
      "Describe how a system connects to the main panel and the utility",
    ],
    sections: [
      {
        heading: "Strings and inverters",
        blocks: [
          {
            type: "scenario",
            role: "Tasha shows you the plan set for the 20-panel job.",
            text: "It shows two strings of ten modules running to a string inverter in the garage, then a line to the main panel. The homeowner asks why her lights will go out in a blackout even though she has solar.",
            task: "Understand the path from the roof to the grid.",
          },
          {
            type: "paragraph",
            text: "Modules wired in series, positive to negative, form a string. In series, voltages add and current stays the same. Strings wired in parallel add their currents while voltage stays the same. Designers choose the number of modules per string so the voltage fits the inverter's operating range, and so the cold-weather voltage never exceeds the equipment's maximum. In one- and two-family homes, the National Electrical Code limits PV DC circuits to 600 volts.",
          },
          {
            type: "worked-example",
            title: "Checking a string's voltage",
            task: "Ten modules with a Voc of 37.4 volts are wired in series.",
            steps: [
              {
                move: "Add the voltages: 10 × 37.4 V = 374 V at Standard Test Conditions.",
                why: "In series, voltages add.",
              },
              {
                move: "Remember that cold raises voltage. On a very cold morning, the string can run noticeably higher than 374 V.",
                why: "The NEC requires designers to correct for the lowest expected temperature.",
              },
              {
                move: "Compare to the limits: the inverter's maximum input voltage and the 600 V limit for a home.",
                why: "The corrected voltage has to stay under both.",
              },
              {
                move: "Current stays at one module's current, about 13.9 A short-circuit.",
                why: "In series, current doesn't add.",
              },
            ],
            result: "A string of about 374 V at STC, with margin under 600 V even in cold weather. The designer confirms the exact figure with the cold-temperature correction.",
            takeaway: "Series adds volts; parallel adds amps. Cold weather sets the maximum.",
          },
          {
            type: "table",
            caption: "Three ways to convert DC to AC",
            columns: ["Approach", "How it works", "Trade-off"],
            rows: [
              ["String inverter", "One inverter near the panel or garage converts a whole string", "Lower cost; shade on one module affects the string"],
              ["Microinverters", "A small inverter under each module converts right on the roof", "Each module works independently; more electronics on the roof"],
              ["String inverter with optimizers", "A box at each module manages its output, feeding a central inverter", "Module-level control with one inverter"],
            ],
          },
          {
            type: "knowledge-check",
            question: "Eight modules with a Voc of 40 V each are wired in series. What is the string's Voc at STC?",
            options: ["40 V", "48 V", "320 V", "5 V"],
            correctIndex: 2,
            explanation: "In series, voltages add: 8 × 40 V = 320 V.",
            optionRationales: [
              "That's one module.",
              "That adds 8 to 40 instead of multiplying.",
              "Correct.",
              "That divides instead of multiplying.",
            ],
          },
        ],
      },
      {
        heading: "Connecting to the house and the grid",
        blocks: [
          {
            type: "paragraph",
            text: "The inverter's AC output connects to the home's electrical system, usually through a breaker in the main panel or a connection on the supply side of the main breaker. The National Electrical Code limits how much power can be fed back into a panel's busbar, which is why some jobs need a panel upgrade. The utility has to approve the connection, and it installs a meter that counts power going both ways.",
          },
          {
            type: "paragraph",
            text: "Grid-tied inverters are designed to shut off when the grid goes down. This is called anti-islanding, and it protects utility line workers, who could otherwise be shocked by power flowing back into lines they think are dead. That's the answer to the homeowner's question: without batteries and equipment designed to separate the house from the grid, a solar system stops producing during an outage.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Connecting a PV system to a building's wiring is electrical work that needs permits and inspection. In New York City and many other places it has to be done by or under a licensed electrician.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Follow the power",
            prompt: "Match each part to its job.",
            items: [
              { id: "1", text: "String", match: "Modules in series, adding voltage" },
              { id: "2", text: "Inverter", match: "Converts DC to AC" },
              { id: "3", text: "Main panel breaker", match: "Where the solar output joins the house wiring" },
              { id: "4", text: "Utility meter", match: "Counts power in both directions" },
              { id: "5", text: "Anti-islanding", match: "Shuts the inverter off when the grid is down" },
            ],
          },
          {
            type: "knowledge-check",
            question: "Why does a grid-tied solar system without batteries stop producing in a blackout?",
            options: [
              "The panels need grid power to work",
              "The inverter shuts off to keep from sending power into lines that utility workers are repairing",
              "The utility turns the panels off remotely",
              "Blackouts only happen at night",
            ],
            correctIndex: 1,
            explanation: "Anti-islanding protection stops the inverter when the grid is down, so lines being repaired stay dead.",
            optionRationales: [
              "The panels still make DC in sunlight. The inverter is what shuts down.",
              "Correct.",
              "It's built into the inverter, not done remotely.",
              "Outages happen any time of day.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Trace a real system." },
      {
        type: "list",
        ordered: true,
        items: [
          "If you can see a home solar system, find the inverter or inverters and the disconnect, without touching anything.",
          "Look up a microinverter and a string inverter online. Write down each one's maximum input voltage.",
          "Find out how your electric utility handles solar customers and what it calls its program.",
        ],
      },
    ],
  },
  {
    slug: "pv-safety-and-rapid-shutdown",
    title: "PV Safety and Rapid Shutdown",
    description:
      "You can't switch off the sun. Learn why PV wiring stays live, what rapid shutdown does, and why the roof has to leave room for firefighters.",
    duration: "20 min",
    objectives: [
      "Explain why PV modules are always energized in daylight",
      "Describe the hazards of DC arcs and connectors",
      "Explain what rapid shutdown does and why it exists",
      "Describe the rooftop pathways firefighters need",
    ],
    sections: [
      {
        heading: "Always live in daylight",
        blocks: [
          {
            type: "scenario",
            role: "On a service call, a homeowner's system has stopped producing. The installer who put it in is out of business.",
            text: "A new helper reaches to unplug two module connectors on the roof to \"see if that fixes it.\" Tasha stops him before he touches them.",
            task: "Learn why that's dangerous.",
          },
          {
            type: "paragraph",
            text: "A PV module produces voltage any time light hits it. Opening the breaker or the inverter disconnect stops the AC side, but the modules and the DC wiring on the roof can still be energized. A string of modules can carry hundreds of volts DC. Treat every module and DC conductor as live in daylight.",
          },
          {
            type: "paragraph",
            text: "DC arcs are harder to put out than AC arcs, because DC doesn't pass through zero 120 times a second the way AC does. Pulling apart a connector while current is flowing can draw an arc that burns the connector and you. Module connectors aren't designed to be disconnected under load. Only qualified workers troubleshoot PV systems, after the system has been shut down.",
          },
          {
            type: "knowledge-check",
            question: "The inverter's AC disconnect is off. Are the DC wires on the roof safe to touch?",
            options: [
              "Yes, the system is off",
              "No. Modules make voltage whenever light hits them, so the DC side can still be energized",
              "Only at night",
              "Yes, if it's cloudy",
            ],
            correctIndex: 1,
            explanation: "The AC disconnect doesn't stop the modules from producing. Rapid shutdown reduces the voltage, but treat DC wiring as live in daylight.",
            optionRationales: [
              "Only the AC side is off.",
              "Correct.",
              "Darkness reduces output, but the habit is to treat it as live.",
              "Clouds reduce output but don't stop it.",
            ],
          },
        ],
      },
      {
        heading: "Rapid shutdown and firefighter access",
        blocks: [
          {
            type: "paragraph",
            text: "Firefighters need to get on roofs to ventilate a fire, and energized PV wiring puts them at risk. The National Electrical Code added rapid shutdown in 2014. Since the 2017 edition, when rapid shutdown is started, conductors outside the array must drop to 30 volts within 30 seconds, and, since 2019, conductors inside the array to 80 volts within 30 seconds, unless the system is a listed hazard control system. Module-level electronics, like microinverters or optimizers, are how most systems meet the inside-the-array rule.",
          },
          {
            type: "paragraph",
            text: "Codes also require space on the roof. Under New York's residential code, a house with rooftop PV needs at least two pathways about 3 feet wide, on separate roof planes, running from the eave to the ridge, with at least one on the street or driveway side, plus a setback from the ridge. The exact widths and setbacks depend on the code edition and how much of the roof the array covers, so the plan set and the building department decide.",
          },
          {
            type: "worked-example",
            title: "Shutting down for service",
            task: "Prepare a system so a qualified technician can work on it.",
            steps: [
              {
                move: "Start rapid shutdown with the system's initiator, often a labeled switch near the meter or the inverter's AC disconnect.",
                why: "This brings conductors down to the limits the code sets.",
              },
              {
                move: "Open the AC disconnect, then lock and tag it.",
                why: "The same lockout rules apply as for any electrical work.",
              },
              {
                move: "Wait at least 30 seconds, then have the qualified worker verify with a meter.",
                why: "Rapid shutdown is allowed up to 30 seconds. Testing proves it worked.",
              },
              {
                move: "Still treat modules and connectors as energized.",
                why: "Each module still makes voltage in light, even when the system is shut down.",
              },
            ],
            result: "The system is shut down, locked out and verified, and everyone still treats the modules as live.",
            takeaway: "Initiate, lock and tag, wait, test, and never trust a module to be dead.",
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "Shut it down in order",
            prompt: "Put the steps in order.",
            items: [
              { id: "a", text: "Start rapid shutdown" },
              { id: "b", text: "Open the AC disconnect" },
              { id: "c", text: "Lock and tag the disconnect" },
              { id: "d", text: "Wait at least 30 seconds" },
              { id: "e", text: "Verify with a meter" },
              { id: "f", text: "Begin work, still treating modules as live" },
            ],
          },
          {
            type: "knowledge-check",
            question: "Why do rooftop arrays on houses need open pathways?",
            options: [
              "So the panels stay cooler",
              "So firefighters have a safe route across the roof",
              "To make cleaning easier",
              "To leave room for more panels later",
            ],
            correctIndex: 1,
            explanation: "Pathways and ridge setbacks give firefighters space to reach and ventilate the roof without walking on energized modules.",
            optionRationales: [
              "Airflow helps, but that's not why codes require pathways.",
              "Correct.",
              "Not the reason.",
              "Not the reason.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Look for the safety features." },
      {
        type: "list",
        ordered: true,
        items: [
          "Look at a house with rooftop solar from the street. Can you see the pathways and the ridge setback?",
          "Search for a rapid shutdown label image. What does it tell a firefighter?",
          "Explain to someone else why turning off the inverter doesn't make the roof safe.",
        ],
      },
    ],
  },
];
