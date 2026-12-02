import { Lesson } from "@/types/lesson";

/**
 * Electrical, Plumbing & HVAC, Module 3: HVAC fundamentals and EPA 608 prep.
 *
 * Checked December 2026:
 * - One ton of cooling = 12,000 BTU per hour (288,000 BTU to melt a ton of
 *   ice, spread over 24 hours).
 * - EPA Section 608 (epa.gov/section608): technician certification required
 *   to maintain, service, repair or dispose of equipment that could release
 *   refrigerant; Type I small appliances, Type II high- and very
 *   high-pressure appliances (except small appliances and MVACs), Type III
 *   low-pressure appliances, Universal all types; credentials do not expire;
 *   knowingly venting ozone-depleting or substitute refrigerants is
 *   prohibited.
 * - 40 CFR Part 82, Subpart F, Appendix D: each Type I, II and III test has
 *   25 Group I (core) and 25 Group II questions; passing score 70 percent
 *   closed-book, 84 percent for Type I mail-in.
 * - EPA Refrigerant Sales Restriction page: only certified technicians (or
 *   employers of certified technicians) may buy refrigerant, except small
 *   cans of substitute refrigerant for motor vehicle AC.
 * - ACHR News, "On the level: filling cylinders": the 80 percent fill figure
 *   comes from industry guidance (AHRI Guideline K), not an EPA regulation.
 * - EPA Technology Transitions rule (AIM Act): new residential and light
 *   commercial AC and heat pump systems use refrigerants with GWP under 700
 *   starting with equipment made or imported from January 1, 2025; a May
 *   2026 final rule lets pre-2025 inventory be installed until it runs out.
 * - EPA: production and import of R-22 (HCFC-22) ended January 1, 2020.
 * - NYS DHSES Carbon Monoxide Virtual Toolbox: Amanda's Law, effective
 *   February 22, 2010, requires CO alarms in homes with a fuel-burning
 *   appliance, system or attached garage.
 */

export const m3: Lesson[] = [
  {
    slug: "heat-and-the-refrigeration-cycle",
    title: "Heat and the Refrigeration Cycle",
    description:
      "An air conditioner doesn't make cold. It moves heat from inside to outside. Here's how, one component at a time.",
    duration: "22 min",
    objectives: [
      "Define a BTU and a ton of cooling",
      "Explain sensible and latent heat",
      "Name the four main parts of the refrigeration cycle and what each does",
      "Explain why refrigerant pressure controls its boiling point",
    ],
    sections: [
      {
        heading: "Heat, BTUs and tons",
        blocks: [
          {
            type: "scenario",
            role: "Keisha Brown, the HVAC technician on Harborline's service crew, is installing a new condenser in Lynbrook.",
            text: "The homeowner asks why her \"3-ton\" system doesn't weigh three tons and why the copper line going outside is cold while the other one is warm.",
            task: "Learn enough about heat to answer both questions.",
          },
          {
            type: "paragraph",
            text: "Heat always moves from something warmer to something cooler. You can't make cold; you can only take heat away. An air conditioner takes heat out of the air inside a house and dumps it outdoors. A heat pump can do the same thing in reverse in winter.",
          },
          {
            type: "paragraph",
            text: "Heat is measured in British thermal units. One BTU is the heat needed to raise one pound of water by one degree Fahrenheit. Cooling capacity is measured in tons, a unit left over from the days of ice. Melting a ton of ice absorbs 288,000 BTUs, and spread over 24 hours that's 12,000 BTUs an hour. So one ton of cooling means removing 12,000 BTUs of heat every hour, and a 3-ton system removes 36,000.",
          },
          {
            type: "paragraph",
            text: "There are two kinds of heat. Sensible heat changes temperature, and you can measure it with a thermometer. Latent heat changes state, from solid to liquid or liquid to vapor, without changing temperature. A pot of water sits at 212°F the whole time it's boiling, even though the burner keeps adding heat. That heat goes into turning water into steam. Air conditioners depend on latent heat: refrigerant soaks up a large amount of heat when it boils.",
          },
          {
            type: "key-terms",
            terms: [
              { term: "BTU", definition: "British thermal unit: the heat to raise one pound of water one degree Fahrenheit." },
              { term: "Ton", definition: "12,000 BTUs per hour of cooling." },
              { term: "Sensible heat", definition: "Heat that changes temperature." },
              { term: "Latent heat", definition: "Heat that changes state, like boiling or condensing, with no change in temperature." },
              { term: "Saturation temperature", definition: "The temperature at which a refrigerant boils or condenses at a given pressure." },
            ],
          },
          {
            type: "knowledge-check",
            question: "A system is rated at 2-1/2 tons. How much heat can it remove in an hour?",
            options: ["2,500 BTUs", "12,000 BTUs", "24,000 BTUs", "30,000 BTUs"],
            correctIndex: 3,
            explanation: "One ton is 12,000 BTUs per hour. 2.5 × 12,000 = 30,000 BTUs per hour.",
            optionRationales: [
              "Tons aren't thousands of BTUs.",
              "That's one ton.",
              "That's two tons.",
              "Correct.",
            ],
          },
        ],
      },
      {
        heading: "Around the cycle",
        blocks: [
          {
            type: "paragraph",
            text: "The trick of refrigeration is that a liquid's boiling point depends on pressure. Raise the pressure and it boils at a higher temperature; lower the pressure and it boils at a lower one. The system squeezes refrigerant to a high pressure where it can give off heat outdoors, then lets the pressure drop so it boils at a low temperature indoors and soaks up heat from the house.",
          },
          {
            type: "table",
            caption: "The four main components",
            columns: ["Component", "Where", "What happens to the refrigerant"],
            rows: [
              ["Compressor", "Outdoor unit", "Low-pressure vapor is squeezed into hot, high-pressure vapor"],
              ["Condenser coil", "Outdoor unit", "Hot vapor gives off heat to the outside air and condenses into liquid"],
              ["Metering device", "Usually at the indoor coil", "High-pressure liquid passes through a restriction and its pressure drops"],
              ["Evaporator coil", "Indoor, above the furnace or air handler", "Cold, low-pressure liquid boils into vapor, absorbing heat from the house air"],
            ],
          },
          {
            type: "paragraph",
            text: "That answers the homeowner's second question. The larger, insulated copper line is the suction line, carrying cool vapor from the evaporator back to the compressor. The smaller line is the liquid line, carrying warm liquid from the condenser to the metering device. Technicians check how well a system is charged with two measurements: superheat (how far the vapor has warmed above its boiling point) and subcooling (how far the liquid has cooled below its condensing point).",
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "Follow the refrigerant",
            prompt: "Starting at the compressor, put the steps of the cycle in order.",
            items: [
              { id: "a", text: "Compressor raises the vapor's pressure and temperature" },
              { id: "b", text: "Condenser releases heat outdoors and the vapor becomes liquid" },
              { id: "c", text: "Liquid line carries warm liquid indoors" },
              { id: "d", text: "Metering device drops the pressure" },
              { id: "e", text: "Evaporator absorbs heat from the house and the liquid boils into vapor" },
              { id: "f", text: "Suction line carries cool vapor back to the compressor" },
            ],
            explanation: "Compress, condense, meter, evaporate, and back to the compressor. The cycle never stops while the system runs.",
          },
          {
            type: "knowledge-check",
            question: "Where does the refrigerant pick up heat from the house?",
            options: ["In the compressor", "In the condenser coil", "In the evaporator coil", "In the liquid line"],
            correctIndex: 2,
            explanation: "In the evaporator, low-pressure refrigerant boils and absorbs heat from the air blowing across the coil. That cooled air goes back into the house.",
            optionRationales: [
              "The compressor adds energy to the refrigerant. It doesn't pick up heat from the house.",
              "The condenser gets rid of heat outdoors.",
              "Correct.",
              "The liquid line just carries refrigerant between components.",
            ],
          },
          {
            type: "knowledge-check",
            question: "Why does the metering device lower the refrigerant's pressure?",
            options: [
              "To protect the copper lines",
              "So the refrigerant boils at a low enough temperature to absorb heat from the house",
              "To make the compressor quieter",
              "To filter out moisture",
            ],
            correctIndex: 1,
            explanation: "Lower pressure means a lower boiling point. That lets the refrigerant boil, and soak up latent heat, at a temperature well below room temperature.",
            optionRationales: [
              "Line protection isn't its purpose.",
              "Correct.",
              "Noise has nothing to do with it.",
              "Filter-driers remove moisture. The metering device controls pressure and flow.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Find the cycle in real equipment." },
      {
        type: "list",
        ordered: true,
        items: [
          "Find an outdoor AC unit or heat pump. Read the nameplate for the model number, refrigerant type and charge.",
          "Many model numbers include the capacity in thousands of BTUs, like 24, 36 or 48. Work out the tonnage.",
          "Without touching anything, identify the suction line and the liquid line where they enter the unit.",
        ],
      },
    ],
  },
  {
    slug: "airflow-furnaces-heat-pumps",
    title: "Airflow, Furnaces and Heat Pumps",
    description:
      "Most comfort complaints are airflow problems. Learn how air moves through a system, how furnaces and heat pumps make heat, and the danger of carbon monoxide.",
    duration: "22 min",
    objectives: [
      "Explain how supply and return ducts move air through a system",
      "Explain how a dirty filter can freeze an AC coil",
      "Describe how a gas furnace and a heat pump each heat a house",
      "Recognize carbon monoxide danger and New York's alarm law",
    ],
    sections: [
      {
        heading: "Moving air",
        blocks: [
          {
            type: "scenario",
            role: "Keisha takes a \"not cooling\" call in Valley Stream on a hot July afternoon.",
            text: "The air from the vents is weak. In the basement, the copper suction line at the indoor coil is covered in ice. The filter slot holds a filter that's gray and bowed inward.",
            task: "Connect the filter to the ice.",
          },
          {
            type: "paragraph",
            text: "A forced-air system pulls air from the house through return ducts and a filter, pushes it with a blower across the coil or heat exchanger, and sends it back to the rooms through supply ducts. The system can only move heat as fast as it moves air. A common starting point for cooling is about 400 cubic feet per minute (CFM) of air for each ton, though the right number for a given system comes from the equipment data and the design.",
          },
          {
            type: "paragraph",
            text: "When airflow drops, the evaporator coil doesn't get enough warm air to boil all the refrigerant. The coil gets colder and colder until moisture from the air freezes on it. Ice blocks even more air, and the problem feeds itself. A clogged filter is the most common cause, along with closed or blocked vents, a failing blower and crushed ducts.",
          },
          {
            type: "callout",
            variant: "info",
            text: "A frozen coil has to thaw before anyone can diagnose the system. Running the fan with cooling off speeds that up. Never chip ice off a coil; the fins and tubes are easily damaged.",
          },
          {
            type: "knowledge-check",
            question: "Why does a badly clogged filter cause ice on the indoor coil?",
            options: [
              "The filter adds moisture to the air",
              "Too little warm air reaches the coil, so it gets cold enough to freeze moisture out of the air",
              "The filter raises the refrigerant pressure",
              "Dirty filters make the compressor run backward",
            ],
            correctIndex: 1,
            explanation: "The coil depends on warm air to boil the refrigerant. With too little air, coil temperature falls below freezing and ice forms.",
            optionRationales: [
              "Filters don't add moisture.",
              "Correct.",
              "Low airflow actually tends to lower suction pressure.",
              "Compressors don't run backward.",
            ],
          },
        ],
      },
      {
        heading: "Making heat, and the danger in it",
        blocks: [
          {
            type: "paragraph",
            text: "A gas furnace burns natural gas or propane inside a heat exchanger. House air blows across the outside of the heat exchanger and picks up heat, while the combustion gases stay inside it and go out the flue or vent pipe. The heat exchanger is the wall between what you breathe and what the fire makes. If it cracks, or the vent is blocked, combustion gases can get into the house.",
          },
          {
            type: "paragraph",
            text: "The most dangerous of those gases is carbon monoxide (CO). It has no color and no smell, and early symptoms, like headache, dizziness and nausea, are easy to mistake for the flu. New York's Amanda's Law, in effect since February 22, 2010, requires CO alarms in homes that have a fuel-burning appliance or an attached garage. If a CO alarm is sounding when you arrive, everyone gets out and you call 911 from outside.",
          },
          {
            type: "paragraph",
            text: "A heat pump uses the same refrigeration cycle as an air conditioner, but a reversing valve can run it backward. In winter the outdoor coil becomes the evaporator, pulling heat out of cold outside air, and the indoor coil becomes the condenser, releasing that heat into the house. The outdoor coil can frost up, so the system runs defrost cycles. Many heat pumps have backup electric heat for very cold weather.",
          },
          {
            type: "table",
            caption: "Refrigerants you'll see on nameplates",
            columns: ["Refrigerant", "Where you'll see it", "Status"],
            rows: [
              ["R-22", "Systems installed before about 2010", "Production and import ended in 2020; service uses recovered or stockpiled supply"],
              ["R-410A", "Most systems installed from about 2010 to 2024", "Still serviced; new systems have moved off it"],
              ["R-454B and R-32", "New systems built from 2025", "Lower global warming potential; classed A2L, mildly flammable"],
            ],
          },
          {
            type: "paragraph",
            text: "Under EPA rules from the American Innovation and Manufacturing (AIM) Act, new home air conditioners and heat pumps made or imported starting in 2025 use refrigerants with a lower global warming potential. Because R-454B and R-32 are mildly flammable, they need recovery machines, leak detectors and practices rated for A2L refrigerants. Never mix refrigerants or add one to a system built for another.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Name the part",
            prompt: "Match each part to its job.",
            items: [
              { id: "1", text: "Heat exchanger", match: "Keeps combustion gases separate from house air" },
              { id: "2", text: "Reversing valve", match: "Switches a heat pump between heating and cooling" },
              { id: "3", text: "Return duct", match: "Brings room air back to the system" },
              { id: "4", text: "Filter", match: "Cleans air before it reaches the blower and coil" },
              { id: "5", text: "CO alarm", match: "Warns occupants of carbon monoxide" },
            ],
          },
          {
            type: "knowledge-check",
            question: "You walk into a house for a furnace call and the CO alarm is sounding. What do you do first?",
            options: [
              "Shut the furnace off and start diagnosing",
              "Get everyone out of the house and call 911 from outside",
              "Open a window and keep working",
              "Take the battery out of the alarm",
            ],
            correctIndex: 1,
            explanation: "Carbon monoxide can disable you before you notice it. Get people out first, then let the fire department or utility test the air.",
            optionRationales: [
              "Staying inside to diagnose puts you at risk too.",
              "Correct.",
              "A window isn't enough, and the source is still running.",
              "Silencing the alarm removes the warning, not the danger.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Look at the air side of a system." },
      {
        type: "list",
        ordered: true,
        items: [
          "Find the filter in a forced-air system. Note its size, rating and condition.",
          "Find the supply and return grilles in two rooms. Hold a tissue near each and note which pushes and which pulls.",
          "Check that the home has working smoke and CO alarms and note the dates on them.",
        ],
      },
    ],
  },
  {
    slug: "epa-608-rules",
    title: "EPA Section 608: The Refrigerant Rules",
    description:
      "Who needs certification, what each type covers, how the exam works, and the rules for handling refrigerant that are on the core section.",
    duration: "22 min",
    objectives: [
      "Explain why venting refrigerant is illegal",
      "Match each 608 certification type to the equipment it covers",
      "Describe the exam format and passing scores",
      "Handle refrigerant and recovery cylinders safely",
    ],
    sections: [
      {
        heading: "Who needs certification",
        blocks: [
          {
            type: "scenario",
            role: "Keisha asks you to grab a jug of R-410A from the supply house on your way in.",
            text: "At the counter they ask for a 608 certification number. You don't have one, and the person behind you says he just buys it online.",
            task: "Learn the rules that decide who can buy and handle refrigerant.",
          },
          {
            type: "paragraph",
            text: "Older refrigerants like R-22 damage the ozone layer, and many newer ones, like R-410A, are powerful greenhouse gases. Section 608 of the Clean Air Act makes it illegal to knowingly vent ozone-depleting refrigerants or their substitutes while maintaining, servicing, repairing or disposing of equipment. Refrigerant has to be recovered into a cylinder instead.",
          },
          {
            type: "paragraph",
            text: "Anyone who maintains, services, repairs or disposes of equipment that could release refrigerant needs EPA Section 608 certification. The sale of refrigerant is restricted too: only certified technicians, or employers who show they employ one, can buy it, apart from small cans made for car air conditioning. Certification is earned by passing a test given by an EPA-approved certifying organization, and it never expires.",
          },
          {
            type: "table",
            caption: "The four certification types",
            columns: ["Type", "Covers", "Examples"],
            rows: [
              ["Type I", "Small appliances: factory-sealed with 5 pounds of refrigerant or less", "Refrigerators, window units, dehumidifiers"],
              ["Type II", "High- and very high-pressure equipment, except small appliances and vehicle AC", "Home central air, heat pumps, commercial refrigeration"],
              ["Type III", "Low-pressure equipment", "Large chillers in commercial buildings"],
              ["Universal", "All of the above", "Passing the core plus Types I, II and III"],
            ],
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Which certification?",
            prompt: "Sort each job by the certification type it needs.",
            buckets: [
              { id: "t1", label: "Type I" },
              { id: "t2", label: "Type II" },
              { id: "t3", label: "Type III" },
            ],
            items: [
              { id: "1", text: "Recovering refrigerant from a household refrigerator", bucket: "t1" },
              { id: "2", text: "Charging a residential split-system heat pump", bucket: "t2" },
              { id: "3", text: "Servicing a low-pressure centrifugal chiller", bucket: "t3" },
              { id: "4", text: "Repairing a window air conditioner", bucket: "t1" },
              { id: "5", text: "Fixing a leak on a supermarket display case system", bucket: "t2" },
            ],
          },
          {
            type: "knowledge-check",
            question: "The supply house won't sell you R-410A without a certification number. Why?",
            options: [
              "It's a store policy to protect their prices",
              "EPA's sales restriction limits refrigerant sales to certified technicians and their employers",
              "R-410A is no longer made at all",
              "Only Type I technicians can buy refrigerant",
            ],
            correctIndex: 1,
            explanation: "Federal rules restrict refrigerant sales to certified technicians, or to employers who show they employ one. Small cans for car AC are the main exception.",
            optionRationales: [
              "It's federal law, not just store policy.",
              "Correct.",
              "R-410A is still sold for servicing existing systems.",
              "Any certified technician type can buy, and an R-410A system is Type II equipment.",
            ],
          },
        ],
      },
      {
        heading: "The exam and handling refrigerant",
        blocks: [
          {
            type: "paragraph",
            text: "The exam has a core section and three type sections. Each type test you take is made up of 25 core questions and 25 questions on that type, all multiple choice. The core covers environmental impact, the regulations, safety, recovery and shipping. On the closed-book, proctored test, the passing score is 70 percent, which is 18 out of 25. Type I can also be taken in an open-book, non-proctored format, but the passing score for that format is 84 percent.",
          },
          {
            type: "paragraph",
            text: "The core section expects you to know how refrigerant is handled safely. Refrigerant is heavier than air and can push oxygen out of a basement or crawl space. Liquid refrigerant released on skin causes frostbite, so wear gloves and safety glasses. Pressure-test and purge with dry nitrogen through a regulator, never with oxygen, which can explode in contact with oil, and never with compressed air.",
          },
          {
            type: "list",
            items: [
              "Recover refrigerant only into cylinders made for recovery: by industry color code, a gray body with a yellow top.",
              "Never mix different refrigerants in one recovery cylinder. Mixed refrigerant can't be reclaimed.",
              "Don't overfill. The widely taught guideline is no more than 80 percent of a cylinder's capacity, so liquid has room to expand as it warms.",
              "Keep cylinders upright, secured and away from heat. Never heat a cylinder with a torch.",
              "Use recovery equipment, hoses and leak detectors rated for the refrigerant you're handling, especially A2L refrigerants.",
            ],
          },
          {
            type: "worked-example",
            title: "Recovering refrigerant before a condenser swap",
            task: "Keisha is replacing a failed R-410A condenser and asks you to help set up recovery.",
            steps: [
              {
                move: "Confirm the refrigerant type on the unit's nameplate.",
                why: "You need a recovery cylinder that's empty or holds the same refrigerant. Never guess.",
              },
              {
                move: "Weigh the empty recovery cylinder and check its maximum fill on the label.",
                why: "Weighing during recovery is how you avoid overfilling.",
              },
              {
                move: "Connect the system, recovery machine and cylinder with hoses rated for the pressure.",
                why: "R-410A runs at higher pressure than older refrigerants. Underrated hoses can burst.",
              },
              {
                move: "Run the machine while watching the scale, and stop well before the cylinder's limit.",
                why: "An overfilled cylinder can rupture as liquid expands.",
              },
              {
                move: "Label the cylinder with the refrigerant and amount, and log the recovery.",
                why: "Recovered refrigerant goes back for reclaiming, and the shop keeps records.",
              },
            ],
            result: "The refrigerant is in a properly filled, labeled cylinder instead of the atmosphere.",
            takeaway: "Right cylinder, right refrigerant, on the scale, labeled. Never vent.",
          },
          {
            type: "knowledge-check",
            question: "You're leak-testing a repaired line set. What should you pressurize it with?",
            options: ["Oxygen", "Compressed air from the shop compressor", "Dry nitrogen through a regulator", "Propane"],
            correctIndex: 2,
            explanation: "Dry nitrogen is inert and moisture-free. A regulator keeps the pressure within what the system is rated for.",
            optionRationales: [
              "Oxygen and compressor oil can explode.",
              "Shop air carries moisture into the system.",
              "Correct.",
              "Propane is a flammable fuel.",
            ],
          },
          {
            type: "knowledge-check",
            question: "What score do you need on the closed-book, proctored 608 exam?",
            options: ["50 percent", "70 percent", "84 percent", "100 percent"],
            correctIndex: 1,
            explanation: "The closed-book passing score is 70 percent, or 18 out of 25 questions in a section.",
            optionRationales: [
              "Too low.",
              "Correct.",
              "84 percent applies to the open-book Type I format.",
              "A perfect score isn't required.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Start studying for the real exam." },
      {
        type: "list",
        ordered: true,
        items: [
          "Read EPA's Section 608 technician certification page and list the approved ways to test near you.",
          "Write the four certification types and one example of equipment for each from memory.",
          "Take a free 25-question core practice test. Note which topics you missed and review them.",
        ],
      },
    ],
  },
];
