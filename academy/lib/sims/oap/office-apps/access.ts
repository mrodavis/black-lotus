import type { SimDefinition } from "@/types/sim";
import { accessDoc, type AccForm, type AccQuery, type AccReport, type AccTable } from "@/components/sim/apps/access/types";
import {
  cell,
  cmd,
  colSel,
  ctl,
  designField,
  dlg,
  fld,
  openIn,
  openObj,
  prop,
  saveAs,
  saveObj,
  table,
  typed,
  viewSwitch,
} from "@/components/sim/apps/access/simkit";
import { customers } from "@/lib/sims/access/harborline";

/*
 * Office Productivity Applications, Module 8: Database Applications with Access.
 * Harborline Builders; every person and number is fictional.
 */

const SAVE_HINT = "Press Ctrl+S (or File › Save), type the name in the Save As box, and click OK.";

/** The old flat list: one row per appointment, customer details retyped on every row. */
const appointmentList = (): AccTable =>
  table(
    "AppointmentList",
    [fld.auto("ApptID"), fld.text("CustomerName", 60), fld.text("Address", 120), fld.text("Phone", 14), fld.date("ApptDate"), fld.text("Estimator", 30), fld.text("Reason", 60)],
    [
      [1, "Jane Okafor", "45 Lincoln Pl, Freeport NY 11520", "(516) 555-0116", "2026-03-02", "Karen Walsh", "Gutter cleaning"],
      [2, "Marcus Bell", "310 Fulton St, Freeport NY 11520", "(516) 555-0128", "2026-03-04", "Daniel Rivera", "Follow-up"],
      [3, "Jane Okafor", "45 Lincoln Pl, Freeport NY 11520", "(516) 555-0116", "2026-04-15", "Karen Walsh", "Repair call"],
      [4, "Ana Lima", "88 Court St, Freeport NY 11520", "(516) 555-0171", "2026-04-20", "Sarah Chen", "Design Consult"],
      [5, "Jane Okafor", "45 Lincoln Pl, Freeport NY 11520", "(516) 555-0116", "2026-05-27", "Karen Walsh", "Follow-up"],
      [6, "Marcus Bell", "310 Fulton St, Freeport NY 11520", "(516) 555-0128", "2026-06-10", "Daniel Rivera", "Follow-up"],
      [7, "Jane Okafor", "1200 Ocean Ave, Freeport NY 11520", "(516) 555-0116", "2026-07-08", "Karen Walsh", "Follow-up"],
      [8, "Ana Lima", "88 Court St, Freeport NY 11520", "(516) 555-0171", "2026-08-19", "Sarah Chen", "Follow-up"],
      [9, "Jane Okafor", "45 Lincoln Pl, Freeport NY 11520", "(516) 555-0116", "2026-09-23", "Karen Walsh", "Repair call"],
      [10, "Marcus Bell", "310 Fulton St, Freeport NY 11520", "(516) 555-0128", "2026-10-05", "Daniel Rivera", "Gutter cleaning"],
    ],
  );

/** A coworker's first attempt at a Customers table: no primary key yet, and Address holds four facts. */
const draftCustomers = (): AccTable =>
  table(
    "Customers",
    [fld.num("CustomerID"), fld.text("LastName", 50), fld.text("FirstName", 50), fld.text("Address", 120), fld.text("Phone", 14)],
    [
      [1, "Okafor", "Jane", "1200 Ocean Ave, Freeport NY 11520", "(516) 555-0116"],
      [2, "Bell", "Marcus", "310 Fulton St, Freeport NY 11520", "(516) 555-0128"],
      [3, "Lima", "Ana", "88 Court St, Freeport NY 11520", "(516) 555-0171"],
    ],
    { pk: [] },
  );

const splitAppointments = (): AccTable =>
  table(
    "Appointments",
    [fld.auto("ApptID"), fld.num("CustomerID"), fld.date("ApptDate"), fld.text("Estimator", 30), fld.text("Reason", 60)],
    [
      [1, 1, "2026-03-02", "Karen Walsh", "Gutter cleaning"],
      [2, 2, "2026-03-04", "Daniel Rivera", "Follow-up"],
      [3, 1, "2026-04-15", "Karen Walsh", "Repair call"],
      [4, 3, "2026-04-20", "Sarah Chen", "Design Consult"],
      [5, 1, "2026-05-27", "Karen Walsh", "Follow-up"],
    ],
  );

const flatList = appointmentList();

const windowCustomers = customers();
const customerEntry = (): AccForm => ({
  name: "Customer Entry",
  recordSource: "Customers",
  layout: "Columnar",
  controls: [
    { id: "Title", kind: "label", caption: "Customer Entry", section: "Form Header", order: 0, fontSize: 18 },
    ...["CustomerID", "LastName", "FirstName", "DateOfBirth", "Phone", "City", "LeadSource"].map((f, i) => ({ id: f, kind: "textbox" as const, source: f, label: f, section: "Detail", order: i + 1 })),
  ],
  saved: true,
  allowAdditions: true,
  navigationButtons: true,
});
const customerList = (): AccReport => ({
  name: "Customer List",
  recordSource: "Customers",
  fields: ["LastName", "FirstName", "Phone", "City"],
  sorts: [{ field: "LastName", dir: "asc" }],
  layout: "Tabular",
  orientation: "Portrait",
  pageSize: "Letter",
  margins: "Normal",
  title: "Customer List",
  pageNumbers: { format: "Page N of M", position: "Bottom of Page [Footer]", align: "Right" },
  dateTime: { date: "Long Date" },
  saved: true,
});
const brooklynQuery = (): AccQuery => ({
  name: "Query1",
  type: "Select",
  tables: ["Customers"],
  cols: [
    { field: "LastName", table: "Customers", show: true, sort: "Ascending" },
    { field: "FirstName", table: "Customers", show: true },
    { field: "City", table: "Customers", show: true, criteria: '"Freeport"' },
  ],
  saved: true,
});

const NEW_FIELDS: [string, string][] = [
  ["Quantity", "Number"],
  ["UnitCost", "Currency"],
  ["LastOrdered", "Date/Time"],
];

export const accessSims: Record<string, SimDefinition[]> = {
  "module-8::database-principles": [
    {
      id: "access-oa-m8-database-principles-1",
      app: "access",
      title: "Store each fact once",
      scenario:
        "The old appointment list repeats a customer's address on every visit, and Jane Okafor now has two different addresses on file. You look at the repetition, let Access suggest a split, and finish the Customers table a coworker started.",
      fileName: "Harborline_Customers.accdb",
      minutes: 7,
      initial: accessDoc({ tables: [flatList, draftCustomers(), splitAppointments()], open: [{ id: "table:AppointmentList", kind: "table", name: "AppointmentList", view: "Datasheet View" }], active: "table:AppointmentList" }),
      tasks: [
        {
          instruction: "Sort the AppointmentList table by CustomerName from A to Z, so each customer's repeated rows sit together.",
          hint: "Click any cell in the CustomerName column, then Home › Sort & Filter › Ascending.",
          steps: [cmd("home.sortAsc", undefined, { requires: { selection: colSel(flatList, "CustomerName") }, selectHint: "Click a cell in the CustomerName column first." })],
        },
        {
          instruction: "Run the Table Analyzer on the AppointmentList table and let the wizard decide which fields go in which tables.",
          hint: "Database Tools › Analyze › Analyze Table. Click Next twice, select AppointmentList, click Next, choose Yes, let the wizard decide, and click Finish.",
          steps: [dlg("backstage:analyzeTable", { table: "AppointmentList", decision: "Yes, let the wizard decide." })],
        },
        {
          instruction: "Open the Customers table in Design View and set CustomerID as the primary key.",
          hint: "Right-click Customers in the Navigation Pane and choose Design View. Click the CustomerID row, then Table Design › Tools › Primary Key.",
          steps: [
            openIn("table", "Customers", "Design View"),
            cmd("design.primaryKey", undefined, { requires: { selection: designField("Customers", "CustomerID") }, selectHint: "Click the CustomerID row first." }),
          ],
        },
        {
          instruction: "Address holds the street, city, state and ZIP code in one field. Add three new Short Text fields named City, State and ZIP so each fact can have its own field.",
          hint: "Click the first empty Field Name cell, type City, and press Enter. Do the same for State and ZIP. Short Text is the default data type.",
          anyOrder: true,
          steps: [typed("fname:Customers.new", "City"), typed("fname:Customers.new", "State"), typed("fname:Customers.new", "ZIP")],
        },
        {
          instruction: "Save the table design.",
          hint: "Press Ctrl+S, or click Save on the Quick Access Toolbar.",
          steps: [saveObj()],
        },
        {
          instruction: "Link the tables: relate CustomerID in Customers to CustomerID in Appointments with referential integrity enforced.",
          hint: "Database Tools › Relationships › Relationships. Add Customers and Appointments, drag CustomerID from Customers onto CustomerID in Appointments, check Enforce Referential Integrity, and click Create.",
          steps: [
            cmd("dbtools.relationships"),
            dlg("backstage:editRelationship", { table: "Customers", field: "CustomerID", relatedTable: "Appointments", relatedField: "CustomerID", enforce: true }),
          ],
        },
      ],
    },
  ],

  "module-8::the-access-window": [
    {
      id: "access-oa-m8-the-access-window-1",
      app: "access",
      title: "Find your way around the database",
      scenario:
        "You are opening the Harborline Builders database for the first time. You learn what each object in the Navigation Pane does by opening a table, a form and a report, and you tidy up one badly named query.",
      fileName: "Harborline_Practice.accdb",
      minutes: 6,
      initial: accessDoc({ tables: [windowCustomers], forms: [customerEntry()], reports: [customerList()], queries: [brooklynQuery()] }),
      tasks: [
        {
          instruction: "Open the Customers table in Datasheet View, then switch it to Design View to see its structure.",
          hint: "Double-click Customers in the Navigation Pane. Then Home › Views › View › Design View.",
          steps: [openObj("table", "Customers"), viewSwitch("Design View")],
        },
        {
          instruction: "Close the Customers table.",
          hint: "Click the X at the right end of the Customers tab, or press Ctrl+W.",
          steps: [cmd("tab.close")],
        },
        {
          instruction: "Open the Customer Entry form and go to the last record.",
          hint: "Double-click Customer Entry in the Navigation Pane, then click Last record on the navigation bar at the bottom of the form.",
          steps: [openObj("form", "Customer Entry"), cmd("record.nav", "Last")],
        },
        {
          instruction: "Use the form to add a new customer: LastName Banerjee, FirstName Asha, DateOfBirth 4/9/1991.",
          hint: "Click New (blank) record on the navigation bar, type each value, and press Tab to move to the next box.",
          anyOrder: true,
          steps: [cell("Customers", "r13", "LastName", "Banerjee"), cell("Customers", "r13", "FirstName", "Asha"), cell("Customers", "r13", "DateOfBirth", "4/9/1991")],
        },
        {
          instruction: "Open the Customer List report in Print Preview.",
          hint: "Right-click Customer List in the Navigation Pane and choose Print Preview.",
          steps: [openIn("report", "Customer List", "Print Preview")],
        },
        {
          instruction: "Rename the query Query1 to Freeport Customers.",
          hint: "Right-click Query1 in the Navigation Pane, choose Rename, type Freeport Customers, and press Enter.",
          steps: [typed("nav:query:Query1", "Freeport Customers")],
        },
      ],
    },
  ],

  "module-8::building-tables-forms-reports": [
    {
      id: "access-oa-m8-building-tables-forms-reports-1",
      app: "access",
      title: "Build the supply inventory",
      scenario:
        "The old supply list let people type 12, twelve and 12 boxes into the same column. You build a Supplies table whose data types reject that, then a form for entering deliveries and a report that fits on the page.",
      fileName: "Harborline Supplies.accdb",
      minutes: 10,
      initial: accessDoc({ tables: [] }),
      tasks: [
        {
          instruction: "Create a table in Design View whose first field, ItemID, uses the AutoNumber data type and is the primary key.",
          hint: "Create › Tables › Table Design. Type ItemID, choose AutoNumber in the Data Type list, then Table Design › Tools › Primary Key.",
          steps: [
            cmd("create.tableDesign"),
            typed("fname:Table1.new", "ItemID"),
            cmd("field.dataType", "AutoNumber", { requires: { selection: designField("Table1", "ItemID") }, selectHint: "Click the ItemID row first." }),
            cmd("design.primaryKey", undefined, { requires: { selection: designField("Table1", "ItemID") }, selectHint: "Click the ItemID row first." }),
          ],
        },
        {
          instruction: "Add an ItemName field (Short Text) and make it required.",
          hint: "Type ItemName in the next empty Field Name cell. In Field Properties, set Required to Yes.",
          steps: [typed("fname:Table1.new", "ItemName"), prop("Required", "Yes", designField("Table1", "ItemName"), "Click the ItemName row first.")],
        },
        {
          instruction: "Add a Category field (Short Text) with the default value Jobsite.",
          hint: "Type Category in the next empty Field Name cell. In Field Properties, type Jobsite in Default Value.",
          steps: [typed("fname:Table1.new", "Category"), prop("Default Value", ['"Jobsite"', "Jobsite"], designField("Table1", "Category"), "Click the Category row first.")],
        },
        {
          instruction: "Add Quantity (Number), UnitCost (Currency) and LastOrdered (Date/Time).",
          hint: "Type each field name in the next empty row, then choose its data type in the Data Type list.",
          anyOrder: true,
          steps: NEW_FIELDS.flatMap(([name, type]) => [
            typed("fname:Table1.new", name),
            cmd("field.dataType", type, { requires: { selection: designField("Table1", name) }, selectHint: `Click the ${name} row first.` }),
          ]),
        },
        {
          instruction: "Save the table as Supplies.",
          hint: SAVE_HINT,
          steps: [saveAs("Supplies")],
        },
        {
          instruction: "Create a form for the Supplies table in one click, then move Quantity above Category to match the delivery slip.",
          hint: "Create › Forms › Form. In Layout View, click the Quantity box and choose Arrange › Move › Move Up (or right-click › Move Up).",
          steps: [
            cmd("create.form"),
            cmd("arrange.moveUp", undefined, { requires: { selection: ctl("Supplies", "Quantity") }, selectHint: "Click the Quantity box first." }),
          ],
        },
        {
          instruction: "Save the form as Supply Entry.",
          hint: SAVE_HINT,
          steps: [saveAs("Supply Entry")],
        },
        {
          instruction: "Create a report for the Supplies table in one click, then preview it in Landscape orientation.",
          hint: "Click Supplies in the Navigation Pane, then Create › Reports › Report. Then Home › View › Print Preview, and Print Preview › Page Layout › Landscape.",
          steps: [
            cmd("create.report", undefined, { requires: { selection: "nav:table:Supplies" }, selectHint: "Click the Supplies table in the Navigation Pane first." }),
            viewSwitch("Print Preview"),
            cmd("pageSetup.landscape", undefined, { alt: [{ kind: "dialog", id: "pageSetup", values: { orientation: "Landscape" } }] }),
          ],
        },
      ],
    },
  ],
};
