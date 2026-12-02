import { Lesson } from "@/types/lesson";

/**
 * CDL & Logistics, Module 3: Route planning for trucks.
 *
 * Checked December 2026:
 * - Governor's office, July 27, 2026 release on bridge strikes: 310 reported
 *   bridge strikes in New York in 2025, mostly commercial and large trucks
 *   whose drivers didn't know their height or ignored signs; commercial
 *   trucks are banned from the parkways, which have many low stone arch
 *   bridges; since February 2026 a bridge strike is an 8-point violation;
 *   use commercial-grade GPS and 511NY "Trucker Mode"; renters of box
 *   trucks are at particular risk.
 * - NYC DOT "Know Your Height" guide: know your vehicle's height, length and
 *   width; yellow warning signs show clearances, white regulatory signs bar
 *   trucks; if your vehicle is higher than a posted clearance you must stop;
 *   don't rely on passenger-car GPS; if you end up on a parkway, pull over
 *   and call 911; after a strike, stay at the scene, call 911, report it.
 *   Height limit 13 feet 6 inches (also NY VTL 385).
 * - NYC DOT Parkway Truck Restrictions page: commercial vehicles are not
 *   permitted on NYC parkways, including the Belt, Cross Island, Bronx River
 *   and FDR Drive.
 * - NYC DOT Truck Routing page and Traffic Rules 4-13: a truck is designed to
 *   carry property and has two axles and six tires, or three or more axles;
 *   Through Truck Routes for trips with no origin or destination in the
 *   borough, Local Truck Routes for trips that start or end there; leave the
 *   route at the intersection nearest the destination and return by the most
 *   direct way.
 * - NYC DOT, September 4, 2026: City Council-mandated truck route redesign
 *   completed, the first since the 1970s, with new restrictions and more
 *   than 600 new signs; current map at nyc.gov/trucks.
 */

export const m3: Lesson[] = [
  {
    slug: "why-car-gps-fails-trucks",
    title: "Why Car GPS Gets Trucks in Trouble",
    description:
      "New York's parkways are full of low stone bridges, and phone maps will happily send a box truck straight into one. Know your height and plan around it.",
    duration: "22 min",
    objectives: [
      "Explain why trucks are banned from New York's parkways",
      "Find and post your vehicle's height",
      "Read clearance warning signs and parkway restriction signs",
      "Know what to do if you end up on a parkway or strike a bridge",
    ],
    sections: [
      {
        heading: "Parkways and low bridges",
        blocks: [
          {
            type: "scenario",
            role: "Rosa Delgado, Harborline's dispatcher, gives you the address for a basement cleanout in Wantagh.",
            text: "You type it into your phone. The fastest route it offers runs straight down the Southern State Parkway. Andre glances at the screen and says, \"That road would take the roof off this truck.\"",
            task: "Learn why the fastest car route can be illegal and dangerous for a truck.",
          },
          {
            type: "paragraph",
            text: "New York's parkways, including the Southern State, Northern State, Meadowbrook and Wantagh on Long Island and the Belt and Cross Island in the city, were built for cars. Many of their bridges are low stone arches, some with clearances well under what a box truck needs. Commercial vehicles are banned from the parkways for that reason, and white signs at the entrances say so.",
          },
          {
            type: "paragraph",
            text: "Bridge strikes are common anyway. New York recorded 310 of them in 2025, most involving commercial and large trucks driven by people who didn't know their vehicle's height or ignored the signs. Since February 2026, striking a bridge puts 8 points on your New York driving record. Rental box trucks are a special risk, because many of the people driving them have never driven anything taller than a car.",
          },
          {
            type: "paragraph",
            text: "Phone map apps are designed for cars. They don't know your truck's height or weight, and they route you along parkways and under low bridges without warning. Use a GPS or app built for commercial vehicles, set to your truck's real dimensions, and check the route on 511NY's \"Trucker Mode,\" which shows height- and weight-restricted bridges.",
          },
          {
            type: "knowledge-check",
            question: "Why are commercial vehicles banned from New York's parkways?",
            options: [
              "To reduce noise in residential areas only",
              "Many parkway bridges are low stone arches that trucks can't clear",
              "Parkways are toll roads for cars only",
              "Parkways have no shoulders",
            ],
            correctIndex: 1,
            explanation: "The parkways were built for cars, and their low bridges are a hazard to anything taller. That's why trucks are banned and why bridge strikes happen there so often.",
            optionRationales: [
              "Noise isn't the main reason.",
              "Correct.",
              "Most parkways have no tolls.",
              "Shoulder width isn't the reason for the ban.",
            ],
          },
        ],
      },
      {
        heading: "Know your height",
        blocks: [
          {
            type: "paragraph",
            text: "The legal height limit in New York is 13 feet 6 inches, but your truck is probably shorter, and a bridge may be much lower. Know your exact height, measured from the ground to the highest point, including anything on the roof: a ladder rack, an air deflector, a load sticking up out of a dump body. Many drivers post the height on a label on the dashboard.",
          },
          {
            type: "table",
            caption: "Signs that keep you out of trouble",
            columns: ["Sign", "What it means"],
            rows: [
              ["Yellow with black letters, showing a height", "Warning: clearance ahead. If you're taller than the posted number, you must stop and not pass."],
              ["White with black letters at a parkway entrance", "Regulatory: commercial vehicles or trucks prohibited."],
              ["\"Truck Route\" signs", "Designated routes trucks are expected to use."],
              ["Pavement markings near a parkway", "Warnings or bans on trucks entering."],
            ],
          },
          {
            type: "worked-example",
            title: "Measuring and posting the box truck's height",
            task: "Find the box truck's true height before its first trip.",
            steps: [
              {
                move: "Park on level ground and measure from the ground to the top of the box with a tape and a straight board laid across the roof.",
                why: "The board carries the roof line out where you can read the tape accurately.",
              },
              {
                move: "Check for anything higher than the box: a light bar, a roof vent, a rack.",
                why: "Your height is the highest point, not the top of the box.",
              },
              {
                move: "Round up to the next inch, and write it on a label: \"Height 12 ft 7 in.\"",
                why: "Rounding up gives you a margin. Never round down.",
              },
              {
                move: "Stick the label where you can see it while driving, and enter the same number in the truck GPS.",
                why: "The number only helps if you see it at the moment you need it and the GPS uses it.",
              },
            ],
            result: "A height label in view and a GPS set to the truck's real dimensions.",
            takeaway: "Measure to the highest point, round up, post it and program it.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "If you find yourself on a parkway, pull over as soon as it's safe and call 911 for help getting off. If you strike a bridge, stop without moving the truck, turn on your hazards, call 911, stay at the scene and tell your employer.",
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "After a bridge strike",
            prompt: "Put the steps in order.",
            items: [
              { id: "a", text: "Stop safely without moving the truck further" },
              { id: "b", text: "Turn on the hazard lights" },
              { id: "c", text: "Call 911" },
              { id: "d", text: "Stay at the scene" },
              { id: "e", text: "Report it to your employer" },
            ],
          },
          {
            type: "knowledge-check",
            question: "Your truck is 12 feet 7 inches tall. A yellow sign ahead says \"12 FT 2 IN.\" What do you do?",
            options: [
              "Go slowly under it",
              "Stop and don't pass the sign; find another route",
              "Let some air out of the tires and try",
              "Follow the car ahead, since it made it",
            ],
            correctIndex: 1,
            explanation: "If your vehicle is taller than the posted clearance, you must stop and not pass. Turn around safely or call for help.",
            optionRationales: [
              "Speed doesn't change height.",
              "Correct.",
              "Deflating tires is dangerous and won't make up five inches.",
              "Cars are much shorter than trucks.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Check before you drive." },
      {
        type: "list",
        ordered: true,
        items: [
          "Open 511NY and turn on Trucker Mode. Find two low-clearance bridges near where you live.",
          "Plan a route from your home to a big-box store as if you were driving a 13-foot box truck. Which roads did you avoid?",
          "Look up the height of a common 26-foot rental box truck and compare it to a low bridge near you.",
        ],
      },
    ],
  },
  {
    slug: "truck-routes-in-the-city",
    title: "Truck Routes in New York City",
    description:
      "In the five boroughs, trucks have to stay on designated truck routes and leave them only to reach a stop. Learn the rules and how they changed in 2026.",
    duration: "20 min",
    objectives: [
      "Tell whether a vehicle counts as a truck under NYC rules",
      "Explain the difference between Through and Local Truck Routes",
      "Describe how to reach a stop that isn't on a truck route",
      "Know where to find the current truck route map",
    ],
    sections: [
      {
        heading: "What counts as a truck, and where it can go",
        blocks: [
          {
            type: "scenario",
            role: "Rosa books a cleanout in Jamaica, Queens, and gives you the box truck.",
            text: "\"Stay on the truck routes,\" she says, \"until you're as close to the house as you can get.\" You're not sure what counts as a truck route, or whether the box truck even counts as a truck.",
            task: "Learn NYC's truck rules before you cross the city line.",
          },
          {
            type: "paragraph",
            text: "Under the NYC Traffic Rules, a truck is a vehicle designed to carry property that has two axles and six tires, or three or more axles. A box truck with dual rear wheels counts. A cargo van with four tires doesn't count as a truck, but if it has commercial plates it's a commercial vehicle, which still has to obey commercial vehicle signs and is still banned from the parkways.",
          },
          {
            type: "table",
            caption: "NYC truck route networks",
            columns: ["Network", "Who uses it"],
            rows: [
              ["Through Truck Routes", "Trucks with no stop in the borough, just passing through. Mostly highways and major roads."],
              ["Local Truck Routes", "Trucks with a pickup or delivery in the borough."],
              ["Streets off the network", "Only to reach a stop: leave the route at the intersection nearest your destination, and come back by the most direct way."],
            ],
          },
          {
            type: "paragraph",
            text: "In September 2026, NYC DOT finished a City Council-mandated redesign of the truck route network, the first since the 1970s. It added new restrictions meant to move truck trips off local streets and onto highways and industrial areas, with more than 600 new signs. Old maps and old habits may be wrong. Check the current map at nyc.gov/trucks before planning a city route.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Truck or not?",
            prompt: "Sort each vehicle by NYC's definition.",
            buckets: [
              { id: "truck", label: "Truck: must use truck routes" },
              { id: "not", label: "Not a truck under the rule" },
            ],
            items: [
              { id: "1", text: "26-foot box truck with dual rear wheels", bucket: "truck" },
              { id: "2", text: "Three-axle dump truck", bucket: "truck" },
              { id: "3", text: "Four-tire cargo van with commercial plates", bucket: "not" },
              { id: "4", text: "Tractor-trailer", bucket: "truck" },
              { id: "5", text: "Pickup truck with single rear wheels", bucket: "not" },
            ],
          },
          {
            type: "knowledge-check",
            question: "A four-tire cargo van with commercial plates isn't a \"truck\" under NYC's rule. Can it use the Belt Parkway?",
            options: [
              "Yes, because it's not a truck",
              "No. Commercial vehicles are banned from NYC parkways even when they aren't trucks",
              "Only at night",
              "Only if it's empty",
            ],
            correctIndex: 1,
            explanation: "The truck route rule and the parkway ban are separate. Commercial vehicles are not permitted on NYC parkways, including the Belt.",
            optionRationales: [
              "Not being a truck doesn't make it legal on a parkway.",
              "Correct.",
              "The ban doesn't depend on time of day.",
              "The ban doesn't depend on the load.",
            ],
          },
        ],
      },
      {
        heading: "Routing to a stop off the network",
        blocks: [
          {
            type: "worked-example",
            title: "Freeport to a house in Jamaica, Queens",
            task: "Plan the box truck's route from the yard to a cleanout on a residential block.",
            steps: [
              {
                move: "Reject any route that uses the Southern State, Cross Island or Belt Parkway.",
                why: "Commercial vehicles are banned from all three. The phone app suggested two of them.",
              },
              {
                move: "Use truck GPS set to the truck's height and weight, and confirm the roads into the city are open to trucks.",
                why: "Truck GPS keeps you on roads you're allowed on and under bridges you can clear.",
              },
              {
                move: "Once in Queens, follow Local Truck Routes, since the trip ends in the borough.",
                why: "Through routes are for trucks passing through. Local routes are for trucks with a stop.",
              },
              {
                move: "Leave the truck route at the intersection nearest the house, and take the most direct way there.",
                why: "Residential streets are for the last stretch only.",
              },
              {
                move: "After loading, return to the nearest truck route by the most direct way and head to the transfer station.",
                why: "The same rule applies leaving a stop as arriving.",
              },
            ],
            result: "A legal route: no parkways, truck routes to the closest intersection, and the shortest residential stretch possible.",
            takeaway: "No parkways, truck routes as far as they go, the most direct way in and out.",
          },
          {
            type: "callout",
            variant: "info",
            text: "Truck route rules are enforced with tickets, and the 2026 redesign changed many streets. When in doubt, check nyc.gov/trucks or call 311 before the trip, not during it.",
          },
          {
            type: "knowledge-check",
            question: "Your stop is three blocks off a Local Truck Route. How do you get there?",
            options: [
              "Any route you like once you're in the borough",
              "Leave the truck route at the intersection nearest the stop and take the most direct way",
              "Park on the truck route and carry everything three blocks",
              "Use the nearest parkway exit",
            ],
            correctIndex: 1,
            explanation: "Stay on the network as long as possible, leave it at the closest intersection to your destination, and come back the most direct way.",
            optionRationales: [
              "Trucks can't wander residential streets.",
              "Correct.",
              "That's legal but rarely practical, and not what the rule requires.",
              "Parkways are banned for commercial vehicles.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Study the map." },
      {
        type: "list",
        ordered: true,
        items: [
          "Open the current NYC truck route map at nyc.gov/trucks and find the truck routes nearest to a friend's address.",
          "Plan a legal route for a box truck from the Queens-Nassau line to that address.",
          "List the NYC parkways you'd avoid on a trip across Queens and Brooklyn.",
        ],
      },
    ],
  },
  {
    slug: "planning-the-day",
    title: "Weights, Stops and Planning the Day",
    description:
      "A good route is about more than roads: weight limits, dump hours, traffic and the driver's own hours all decide the order of the day.",
    duration: "20 min",
    objectives: [
      "Read a posted bridge weight limit and compare it to your truck",
      "Order a day's stops to save time and stay legal",
      "Account for transfer station hours and traffic",
      "Build a simple daily route plan",
    ],
    sections: [
      {
        heading: "Weight limits",
        blocks: [
          {
            type: "scenario",
            role: "Rosa gives you three jobs for tomorrow: a garage cleanout in Baldwin, a pickup of old concrete steps in Oceanside, and a furniture removal in Merrick.",
            text: "The quickest road to Oceanside crosses a small bridge with a sign that says \"Weight Limit 10 Tons.\" The dump truck will be carrying the concrete.",
            task: "Plan around both the bridge and the clock.",
          },
          {
            type: "paragraph",
            text: "Height isn't the only limit. Some bridges and roads are posted with weight limits, usually in tons. A ton is 2,000 pounds, so \"10 Tons\" means the vehicle and everything on it can't weigh more than 20,000 pounds. Your truck's actual weight is its empty weight plus the load, and it should never be more than its GVWR either.",
          },
          {
            type: "worked-example",
            title: "Can the dump truck cross?",
            task: "The dump truck weighs about 15,000 pounds empty. It will carry about 2 cubic yards of concrete, at roughly 2 tons per cubic yard.",
            steps: [
              {
                move: "Convert the load: 2 cubic yards × about 4,000 pounds = about 8,000 pounds.",
                why: "Concrete is heavy. A cubic yard weighs about two tons.",
              },
              {
                move: "Add the truck: 15,000 + 8,000 = about 23,000 pounds.",
                why: "The posted limit applies to the whole loaded vehicle.",
              },
              {
                move: "Compare: the bridge allows 10 tons, which is 20,000 pounds.",
                why: "23,000 is over the limit.",
              },
              {
                move: "Route around the bridge on the way back from Oceanside.",
                why: "Empty on the way there, the truck is under the limit, but loaded on the way back it isn't. Plan both directions.",
              },
            ],
            result: "The truck can cross going out empty, but takes the longer route home loaded.",
            takeaway: "Know your empty weight, estimate the load, and check every leg in both directions.",
          },
          {
            type: "knowledge-check",
            question: "A bridge is posted \"Weight Limit 15 Tons.\" How many pounds is that?",
            options: ["1,500", "15,000", "30,000", "150,000"],
            correctIndex: 2,
            explanation: "A ton is 2,000 pounds. 15 × 2,000 = 30,000 pounds.",
            optionRationales: [
              "Far too low.",
              "That treats a ton as 1,000 pounds.",
              "Correct.",
              "Far too high.",
            ],
          },
        ],
      },
      {
        heading: "Building the day",
        blocks: [
          {
            type: "paragraph",
            text: "Dispatchers and drivers order stops by more than distance. Where does the truck need to be empty, and where can it dump? When does the transfer station open and close, and how long is the line at 3 p.m.? Which jobs have a customer waiting at a fixed time? Rush hour on Sunrise Highway or the Long Island Expressway can turn a 20-minute leg into an hour.",
          },
          {
            type: "list",
            items: [
              "Start with the jobs that have fixed appointment times.",
              "Group stops by area to cut empty driving.",
              "Plan dump runs so the truck is empty before a job that needs the space.",
              "Check transfer station hours and what each accepts.",
              "Leave room for the driver's 30-minute break and the end of the 14-hour window.",
              "Check every leg for parkways, low clearances and weight limits.",
            ],
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "Order the day",
            prompt: "Put tomorrow's plan in a sensible order. The garage cleanout has an 8 a.m. appointment, and the furniture is small enough to fit in after it.",
            items: [
              { id: "a", text: "Pre-trip inspection at the yard" },
              { id: "b", text: "Garage cleanout in Baldwin at 8 a.m." },
              { id: "c", text: "Furniture removal in Merrick" },
              { id: "d", text: "Dump run at the transfer station" },
              { id: "e", text: "Concrete pickup in Oceanside, empty truck" },
              { id: "f", text: "Concrete to the recycler, avoiding the 10-ton bridge" },
            ],
            explanation: "Inspect, do the fixed appointment, fill the truck nearby, dump, then do the heavy concrete job with an empty truck and route the loaded leg around the bridge.",
          },
          {
            type: "knowledge-check",
            question: "Why do the concrete pickup after the dump run?",
            options: [
              "Concrete is the easiest job",
              "The truck needs to be empty, and the heavy load could push it over weight on top of other debris",
              "The transfer station only takes concrete in the morning",
              "It doesn't matter",
            ],
            correctIndex: 1,
            explanation: "Heavy material like concrete uses up a truck's weight capacity fast. Doing it with an empty truck keeps you under the GVWR.",
            optionRationales: [
              "Concrete is one of the heaviest jobs.",
              "Correct.",
              "Nothing in the scenario says that.",
              "Order matters for both space and weight.",
            ],
          },
        ],
      },
    ],
    challenge: [
      { type: "paragraph", text: "Plan a real day." },
      {
        type: "list",
        ordered: true,
        items: [
          "Find the transfer station or recycling facility nearest you. Write down its hours and what it accepts.",
          "Pick three addresses in your area and plan the best order to visit them in a truck, including a dump run.",
          "Look up the weight limit of a posted bridge near you and work out whether a loaded dump truck could cross.",
        ],
      },
    ],
  },
];
