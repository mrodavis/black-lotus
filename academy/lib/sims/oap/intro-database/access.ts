import type { SimDefinition } from "@/types/sim";
import { accessDoc, type AccForm, type AccQuery, type AccReport, type AccTable } from "@/components/sim/apps/access/types";
import {
  addQField,
  anyField,
  cell,
  cellsWith,
  cmd,
  colSel,
  ctl,
  designField,
  dlg,
  fld,
  IMPORT_MODES,
  LOOKUP_SOURCES,
  openIn,
  openObj,
  PK_OPTIONS,
  prop,
  qcell,
  rowOf,
  runQuery,
  saveAs,
  saveObj,
  spaced,
  tab,
  table,
  typed,
  viewSwitch,
} from "@/components/sim/apps/access/simkit";
import { appointments, apptRelationships, customers, customersReg, PHONE_MASK, estimators, estimatorsP, supplies } from "@/lib/sims/access/harborline";

/*
 * Introduction to Database Management: practice sims in the Access engine.
 * Harborline Builders; every person and number is fictional.
 */

const DOCS = "C:\\Users\\Student\\Documents";
const ONEDRIVE = "C:\\Users\\Student\\OneDrive - Harborline\\Documents";
const SAVE_HINT = "Press Ctrl+S (or File › Save), type the name in the Save As box, and click OK.";

/* ------------------------------------------------------------------ */
/* Module 1                                                            */
/* ------------------------------------------------------------------ */

/** Customers before clean-up: no primary key yet, and DateOfBirth stored as text. */
function customersUnkeyed(): AccTable {
  const p = customers();
  p.pk = [];
  const dob = p.fields.find((f) => f.name === "DateOfBirth")!;
  dob.type = "Short Text";
  dob.size = "20";
  dob.format = undefined;
  for (const r of p.rows) {
    const [y, m, d] = String(r.DateOfBirth).split("-").map(Number);
    r.DateOfBirth = `${m}/${d}/${y}`;
  }
  return p;
}

const conceptCustomers = customersUnkeyed();

const APPT_LOG = [
  ["CustomerName", "Phone", "ApptDate", "Estimator", "VisitType", "TripFee"],
  ["Rodriguez, Maria", "(516) 555-0142", "10/21/2026", "Walsh", "Yearly Checkup", 25],
  ["Thompson, James", "(516) 555-0177", "10/21/2026", "Rivera", "Follow-Up", 40],
  ["Nguyen, Linh", "(516) 555-0103", "10/22/2026", "Walsh", "Repair Call", 0],
  ["Patel, Priya", "(516) 555-0188", "10/22/2026", "Chen", "Design Consult", 50],
  ["Delgado, Rosa", "(516) 555-0121", "10/23/2026", "Rivera", "Follow-Up", 0],
  ["Kim, Daniel", "(516) 555-0135", "10/23/2026", "Okafor", "New Customer", 30],
  ["Haddad, Omar", "(516) 555-0110", "10/26/2026", "Walsh", "Repair Call", 40],
  ["Fischer, Anna", "(516) 555-0199", "10/26/2026", "Chen", "Follow-Up", 0],
  ["Mensah, Kwame", "(516) 555-0156", "10/27/2026", "Rivera", "Yearly Checkup", 25],
  ["Rodriguez, Maria", "(516) 555-0142", "10/28/2026", "Walsh", "Follow-Up", 25],
];
/** Selection keys for a field of the table the import creates (r1..r10). */
const importedField = (field: string) => [`field:Appointments.${field}`, `col:Appointments.${field}`, ...APPT_LOG.slice(1).map((_, i) => `cell:Appointments.r${i + 1}.${field}`)];

const module1: Record<string, SimDefinition[]> = {
  "module-1::database-concepts": [
    {
      id: "access-id-m1-database-concepts-1",
      app: "access",
      title: "Tour the customer database",
      scenario:
        "Harborline Builders moved its paper customer charts into Access. Before the front desk starts using it, you check that the Customers table is sorted, keyed, typed correctly, and linked to Appointments the way a well-built database should be.",
      fileName: "Harborline_Practice.accdb",
      minutes: 7,
      initial: accessDoc({ tables: [conceptCustomers, appointments(), estimators()] }),
      tasks: [
        {
          instruction: "Open the Customers table and sort its records by LastName from A to Z.",
          hint: "Double-click Customers in the Navigation Pane. Click any cell in the LastName column, then Home › Sort & Filter › Ascending.",
          steps: [
            openObj("table", "Customers"),
            cmd("home.sortAsc", undefined, { requires: { selection: colSel(conceptCustomers, "LastName") }, selectHint: "Click a cell in the LastName column first." }),
          ],
        },
        {
          instruction: "Select the whole record for the customer Maria Rodriguez.",
          hint: "Click the gray record selector at the far left of Maria Rodriguez's row. The whole record highlights.",
          steps: [{ action: { kind: "select", target: [`row:Customers.${rowOf(conceptCustomers, "LastName", "Rodriguez")}`] } }],
        },
        {
          instruction: "Switch the Customers table to Design View and set CustomerID as the table's primary key.",
          hint: "Home › Views › View › Design View. Click the CustomerID row selector, then Table Design › Tools › Primary Key.",
          steps: [
            viewSwitch("Design View"),
            cmd("design.primaryKey", undefined, { requires: { selection: designField("Customers", "CustomerID") }, selectHint: "Click the CustomerID row in the field list first." }),
          ],
        },
        {
          instruction: "Change the data type of the DateOfBirth field to Date/Time, so the database can sort birthdays and reject impossible dates.",
          hint: "Click the DateOfBirth row, open the Data Type list in that row, and choose Date/Time.",
          steps: [
            cmd("field.dataType", "Date/Time", { requires: { selection: anyField(conceptCustomers, "DateOfBirth") }, selectHint: "Click the DateOfBirth field first." }),
          ],
        },
        {
          instruction: "Save the changes to the table design.",
          hint: "Press Ctrl+S, or click Save on the Quick Access Toolbar.",
          steps: [saveObj()],
        },
        {
          instruction: "Create a one-to-many relationship from CustomerID in Customers to CustomerID in Appointments, and enforce referential integrity.",
          hint: "Database Tools › Relationships › Relationships. Add Customers and Appointments from the Add Tables pane, drag CustomerID from Customers onto CustomerID in Appointments, check Enforce Referential Integrity, and click Create.",
          steps: [
            cmd("dbtools.relationships"),
            dlg("backstage:editRelationship", { table: "Customers", field: "CustomerID", relatedTable: "Appointments", relatedField: "CustomerID", enforce: true }),
          ],
        },
      ],
    },
  ],

  "module-1::excel-vs-access": [
    {
      id: "access-id-m1-excel-vs-access-1",
      app: "access",
      title: "Move the appointment log into Access",
      scenario:
        "The front desk's appointment spreadsheet keeps crashing, and two people cannot edit it at the same time. Your supervisor approved moving it into Access, where entries can be checked and staff can work in a form.",
      fileName: "Harborline_FrontDesk.accdb",
      minutes: 7,
      initial: accessDoc({
        tables: [estimators()],
        files: [{ name: "Appointment Log.xlsx", folder: DOCS, kind: "xlsx", sheets: [{ name: "Appointments", rows: APPT_LOG }] }],
      }),
      tasks: [
        {
          instruction: "Import the Appointment Log.xlsx workbook from the Documents folder into a new table named Appointments. Use the first row as field names and let Access add a primary key.",
          hint: "External Data › Import & Link › New Data Source › From File › Excel. Browse to Appointment Log.xlsx and keep Import the source data into a new table. In the wizard, check First Row Contains Column Headings, choose Let Access add primary key, type Appointments as the table name, and click Finish.",
          steps: [
            dlg("backstage:importExcel", { headings: true, mode: IMPORT_MODES[0], pk: PK_OPTIONS[0], table: "Appointments" }),
          ],
        },
        {
          instruction: "Open the Appointments table in Design View and change the TripFee field to the Currency data type.",
          hint: "Right-click Appointments in the Navigation Pane and choose Design View. In the TripFee row, open the Data Type list and choose Currency.",
          steps: [
            openIn("table", "Appointments", "Design View"),
            cmd("field.dataType", "Currency", { requires: { selection: importedField("TripFee") }, selectHint: "Click the TripFee field first." }),
          ],
        },
        {
          instruction: "Make CustomerName a required field, so an appointment cannot be saved without a customer.",
          hint: "Click the CustomerName row. In Field Properties at the bottom, set Required to Yes.",
          steps: [
            prop("Required", "Yes", importedField("CustomerName"), "Click the CustomerName field first.", [
              { kind: "command", id: "fields.required", requires: { selection: importedField("CustomerName").slice(1) } },
            ]),
          ],
        },
        {
          instruction: "Save the table design.",
          hint: "Press Ctrl+S, or click Save on the Quick Access Toolbar.",
          steps: [saveObj()],
        },
        {
          instruction: "Create a form for the Appointments table in one step, so staff no longer type into the grid.",
          hint: "With Appointments open or selected in the Navigation Pane, click Create › Forms › Form.",
          steps: [cmd("create.form")],
        },
        {
          instruction: "Save the new form as Appointment Entry.",
          hint: SAVE_HINT,
          steps: [saveAs("Appointment Entry")],
        },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Module 3                                                            */
/* ------------------------------------------------------------------ */

const entryCustomers = customers({ phoneMask: true });
const entryAppts = appointments();

/** An Appointments table mid-design: some field types and sizes still wrong. */
const draftAppointments = (): AccTable =>
  table(
    "Appointments",
    [fld.auto("AppointmentID"), fld.text("CustomerID", 255), fld.num("EstimatorID"), fld.date("AppointmentDate"), fld.text("VisitType", 255), fld.text("Notes", 255)],
    [],
  );

const relCustomers = customers();
const relAppts = appointments();

const module3: Record<string, SimDefinition[]> = {
  "module-3::welcome-to-access": [
    {
      id: "access-id-m3-welcome-to-access-1",
      app: "access",
      title: "Create your first Access database",
      scenario:
        "The office manager wants to see whether Access can fix the shared-spreadsheet problems. You create a new database for Harborline Builders and start its first table.",
      fileName: "Harborline_Jobs.accdb",
      minutes: 6,
      initial: accessDoc({ noDb: true, tables: [] }),
      tasks: [
        {
          instruction: "Create a blank database named Harborline_Jobs.",
          hint: "On the Access start screen, click Blank database. Type Harborline_Jobs in the File Name box and click Create.",
          steps: [cmd("file.new", ["Harborline_Jobs", "Harborline_Jobs.accdb"])],
        },
        {
          instruction: "Switch Table1 to Design View and save it as Customers when Access asks.",
          hint: "Home › Views › View › Design View. In the Save As box, type Customers and click OK.",
          steps: [viewSwitch("Design View"), saveAs("Customers")],
        },
        {
          instruction: "Rename the ID field to CustomerID.",
          hint: "In Design View, click ID in the Field Name column, type CustomerID, and press Enter.",
          steps: [typed("fname:Customers.ID", "CustomerID")],
        },
        {
          instruction: "Add a field named LastName with the Short Text data type and a field size of 50.",
          hint: "Click the first empty Field Name cell, type LastName, and press Tab (Short Text is the default type). In Field Properties, set Field Size to 50.",
          anyOrder: true,
          steps: [
            typed("fname:Customers.new", "LastName"),
            prop("Field Size", "50", designField("Customers", "LastName"), "Click the LastName row first."),
          ],
        },
        {
          instruction: "Save the table design.",
          hint: "Press Ctrl+S, or click Save on the Quick Access Toolbar.",
          steps: [saveObj()],
        },
        {
          instruction: "Switch to Datasheet View and enter Rodriguez as the LastName of the first customer.",
          hint: "Home › Views › View › Datasheet View. Click the LastName cell in the (New) row, type Rodriguez, and press Enter.",
          steps: [viewSwitch("Datasheet View"), cell("Customers", "r1", "LastName", "Rodriguez")],
        },
      ],
    },
  ],

  "module-3::tables-and-fields": [
    {
      id: "access-id-m3-tables-and-fields-1",
      app: "access",
      title: "Build the Customers table",
      scenario:
        "You are designing the customer registration table for Harborline Builders. Each field's type and properties decide which mistakes the database can stop for years to come.",
      fileName: "Harborline_Jobs.accdb",
      minutes: 8,
      initial: accessDoc({ tables: [estimators()] }),
      tasks: [
        {
          instruction: "Create a new table in Design View.",
          hint: "Create › Tables › Table Design.",
          steps: [cmd("create.tableDesign")],
        },
        {
          instruction: "Add a field named CustomerID with the AutoNumber data type, and make it the primary key.",
          hint: "Type CustomerID in the first Field Name cell and press Tab. Choose AutoNumber in the Data Type list, then Table Design › Tools › Primary Key.",
          steps: [
            typed("fname:Table1.new", "CustomerID"),
            cmd("field.dataType", "AutoNumber", { requires: { selection: designField("Table1", "CustomerID") }, selectHint: "Click the CustomerID row first." }),
            cmd("design.primaryKey", undefined, { requires: { selection: designField("Table1", "CustomerID") }, selectHint: "Click the CustomerID row first." }),
          ],
        },
        {
          instruction: "Add a LastName field (Short Text) with a field size of 50, and make it required.",
          hint: "Type LastName in the next empty Field Name cell. In Field Properties, set Field Size to 50 and Required to Yes.",
          anyOrder: true,
          steps: [
            typed("fname:Table1.new", "LastName"),
            prop("Field Size", "50", designField("Table1", "LastName"), "Click the LastName row first."),
            prop("Required", "Yes", designField("Table1", "LastName"), "Click the LastName row first."),
          ],
        },
        {
          instruction: "Add a DateOfBirth field with the Date/Time data type.",
          hint: "Type DateOfBirth in the next empty Field Name cell, then choose Date/Time in its Data Type list.",
          steps: [
            typed("fname:Table1.new", "DateOfBirth"),
            cmd("field.dataType", "Date/Time", { requires: { selection: designField("Table1", "DateOfBirth") }, selectHint: "Click the DateOfBirth row first." }),
          ],
        },
        {
          instruction: "Add an AccountNo field (Short Text) limited to 15 characters.",
          hint: "Type AccountNo in the next empty Field Name cell. In Field Properties, set Field Size to 15.",
          steps: [typed("fname:Table1.new", "AccountNo"), prop("Field Size", "15", designField("Table1", "AccountNo"), "Click the AccountNo row first.")],
        },
        {
          instruction: "Add an IsActiveCustomer field with the Yes/No data type and a default value of Yes.",
          hint: "Type IsActiveCustomer in the next empty Field Name cell and choose Yes/No as its data type. In Field Properties, type Yes in Default Value.",
          steps: [
            typed("fname:Table1.new", "IsActiveCustomer"),
            cmd("field.dataType", "Yes/No", { requires: { selection: designField("Table1", "IsActiveCustomer") }, selectHint: "Click the IsActiveCustomer row first." }),
            prop("Default Value", ["Yes", "True", "-1"], designField("Table1", "IsActiveCustomer"), "Click the IsActiveCustomer row first."),
          ],
        },
        {
          instruction: "Save the table as Customers.",
          hint: SAVE_HINT,
          steps: [saveAs("Customers")],
        },
      ],
    },
    {
      id: "access-id-m3-tables-and-fields-2",
      app: "access",
      title: "Set field rules for appointments",
      scenario:
        "A coworker started the Appointments table, but several fields still accept anything. You fix the data types and properties before anyone enters a real appointment.",
      fileName: "Harborline_Jobs.accdb",
      minutes: 7,
      initial: accessDoc({ tables: [customers(), draftAppointments()], open: [tab("table", "Appointments", "Design View")], active: "table:Appointments" }),
      tasks: [
        {
          instruction: "Change the CustomerID field to the Number data type, so it matches the CustomerID key in Customers.",
          hint: "Click the CustomerID row, open its Data Type list, and choose Number.",
          steps: [cmd("field.dataType", "Number", { requires: { selection: designField("Appointments", "CustomerID") }, selectHint: "Click the CustomerID row first." })],
        },
        {
          instruction: "Make CustomerID a required field.",
          hint: "With CustomerID selected, set Required to Yes in Field Properties.",
          steps: [prop("Required", "Yes", designField("Appointments", "CustomerID"), "Click the CustomerID row first.")],
        },
        {
          instruction: "Limit VisitType to 30 characters.",
          hint: "Click the VisitType row and set Field Size to 30 in Field Properties.",
          steps: [prop("Field Size", "30", designField("Appointments", "VisitType"), "Click the VisitType row first.")],
        },
        {
          instruction: "Give AppointmentDate the validation rule >=Date() and the validation text “Appointments cannot be scheduled in the past.”",
          hint: "Click the AppointmentDate row. In Field Properties, type >=Date() in Validation Rule, then type the message in Validation Text without quotation marks (it is plain text).",
          anyOrder: true,
          steps: [
            prop("Validation Rule", ">=Date()", designField("Appointments", "AppointmentDate"), "Click the AppointmentDate row first."),
            prop("Validation Text", "Appointments cannot be scheduled in the past.", designField("Appointments", "AppointmentDate"), "Click the AppointmentDate row first."),
          ],
        },
        {
          instruction: "Change the Notes field to Long Text, so staff can write longer comments.",
          hint: "Click the Notes row, open its Data Type list, and choose Long Text.",
          steps: [cmd("field.dataType", "Long Text", { requires: { selection: designField("Appointments", "Notes") }, selectHint: "Click the Notes row first." })],
        },
        {
          instruction: "Save the table design.",
          hint: "Press Ctrl+S, or click Save on the Quick Access Toolbar.",
          steps: [saveObj()],
        },
      ],
    },
  ],

  "module-3::entering-editing-records": [
    {
      id: "access-id-m3-entering-editing-records-1",
      app: "access",
      title: "Front desk data entry",
      scenario:
        "The new database is live and the front desk is busy. You register a walk-in customer, update a phone number, pull up one insurance plan's customers, and remove a canceled appointment.",
      fileName: "Harborline_Practice.accdb",
      minutes: 8,
      initial: accessDoc({
        tables: [entryCustomers, entryAppts, estimators()],
        relationships: apptRelationships(),
        open: [tab("table", "Customers", "Datasheet View")],
        active: "table:Customers",
      }),
      tasks: [
        {
          instruction: "Add a new customer: LastName Whitfield, FirstName James, DateOfBirth 6/2/1979, Phone (516) 555-0190, City Freeport, LeadSource Aetna.",
          hint: "Click the LastName cell in the (New) row at the bottom of the datasheet. Type each value and press Tab to move to the next field. For Phone, type just the digits.",
          anyOrder: true,
          steps: [
            cell("Customers", "r13", "LastName", "Whitfield"),
            cell("Customers", "r13", "FirstName", "James"),
            cell("Customers", "r13", "DateOfBirth", "6/2/1979"),
            cell("Customers", "r13", "Phone", "(516) 555-0190"),
            cell("Customers", "r13", "City", "Freeport"),
            cell("Customers", "r13", "LeadSource", "Website"),
          ],
        },
        {
          instruction: "Use Find to locate the customer whose last name is Delgado.",
          hint: "Click any LastName cell and press Ctrl+F (Home › Find › Find). Type Delgado in Find What and click Find Next.",
          steps: [cmd("home.findNext", "Delgado")],
        },
        {
          instruction: "Change Rosa Delgado's phone number to (516) 555-0123.",
          hint: "Click Rosa Delgado's Phone cell, type the new digits over the old number, and press Enter.",
          steps: [cell("Customers", rowOf(entryCustomers, "LastName", "Delgado"), "Phone", "(516) 555-0123")],
        },
        {
          instruction: "Show only the customers whose LeadSource is BlueCross by filtering on a BlueCross cell.",
          hint: "Click any LeadSource cell that says BlueCross, then Home › Sort & Filter › Selection › Equals Selection. You can also right-click the cell and choose Filter By Selection.",
          steps: [
            cmd("home.selection", "Equals Selection", {
              requires: { selection: cellsWith(entryCustomers, "LeadSource", "Neighbor") },
              selectHint: "Click an LeadSource cell that contains BlueCross first.",
              alt: [
                { kind: "command", id: "datasheet.filter", value: ["LeadSource=BlueCross", "LeadSource:Equals:BlueCross"], requires: { selection: colSel(entryCustomers, "LeadSource") } },
              ],
            }),
          ],
        },
        {
          instruction: "Turn the filter off so every customer shows again.",
          hint: "Home › Sort & Filter › Toggle Filter, or click Filtered on the record navigation bar.",
          steps: [
            cmd("home.toggleFilter", undefined, {
              alt: [
                { kind: "command", id: "home.advanced", value: "Clear All Filters" },
                { kind: "command", id: "datasheet.filter", value: "LeadSource:clear" },
              ],
            }),
          ],
        },
        {
          instruction: "Open the Appointments table and delete the canceled appointment whose AppointmentID is 15.",
          hint: "Double-click Appointments in the Navigation Pane. Click the record selector to the left of AppointmentID 15, press Delete (Home › Records › Delete), and click Yes.",
          steps: [openObj("table", "Appointments"), cmd("record.delete", `Appointments.${rowOf(entryAppts, "AppointmentID", 15)}`)],
        },
      ],
    },
  ],

  "module-3::table-relationships": [
    {
      id: "access-id-m3-table-relationships-1",
      app: "access",
      title: "Link customers to their appointments",
      scenario:
        "Right now nothing stops someone from entering an appointment for CustomerID 9999, and nothing connects the tables so you can list Maria Rodriguez's visits. You create the relationships and a query that uses them.",
      fileName: "Harborline_Practice.accdb",
      minutes: 8,
      initial: accessDoc({ tables: [relCustomers, relAppts, estimators()] }),
      tasks: [
        {
          instruction: "Open the Relationships window and add the Customers and Appointments tables to it.",
          hint: "Database Tools › Relationships › Relationships. In the Add Tables pane, double-click Customers and then Appointments.",
          anyOrder: true,
          steps: [cmd("dbtools.relationships"), cmd("relationships.addTable", "Customers"), cmd("relationships.addTable", "Appointments")],
        },
        {
          instruction: "Relate CustomerID in Customers to CustomerID in Appointments. Enforce referential integrity, and leave Cascade Delete Related Records off.",
          hint: "Drag CustomerID from the Customers box onto CustomerID in the Appointments box. In Edit Relationships, check Enforce Referential Integrity only, then click Create.",
          steps: [dlg("backstage:editRelationship", { table: "Customers", field: "CustomerID", relatedTable: "Appointments", relatedField: "CustomerID", enforce: true, cascadeDelete: false })],
        },
        {
          instruction: "Add the Estimators table and relate EstimatorID in Estimators to EstimatorID in Appointments, with referential integrity enforced.",
          hint: "In the Add Tables pane, double-click Estimators (Relationship Design › Relationships › Add Tables reopens it). Drag EstimatorID onto EstimatorID in Appointments, check Enforce Referential Integrity, and click Create.",
          steps: [
            cmd("relationships.addTable", "Estimators"),
            dlg("backstage:editRelationship", { table: "Estimators", field: "EstimatorID", relatedTable: "Appointments", relatedField: "EstimatorID", enforce: true }),
          ],
        },
        {
          instruction: "Start a new query in Design View that uses the Customers and Appointments tables.",
          hint: "Create › Queries › Query Design. In the Add Tables pane, double-click Customers and then Appointments. The relationship line appears between them.",
          anyOrder: true,
          steps: [cmd("create.queryDesign"), cmd("query.addTable", "Customers"), cmd("query.addTable", "Appointments")],
        },
        {
          instruction: "Add LastName and FirstName from Customers, then AppointmentDate and VisitType from Appointments, to the query grid.",
          hint: "Double-click each field name in the field lists, or drag it down to an empty column in the grid.",
          anyOrder: true,
          steps: [
            addQField("Query1", "Customers", "LastName"),
            addQField("Query1", "Customers", "FirstName"),
            addQField("Query1", "Appointments", "AppointmentDate"),
            addQField("Query1", "Appointments", "VisitType"),
          ],
        },
        {
          instruction: "Run the query, then save it as Customer Appointments.",
          hint: "Query Design › Results › Run. Then press Ctrl+S, type Customer Appointments, and click OK.",
          anyOrder: true,
          steps: [runQuery(), saveAs("Customer Appointments")],
        },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Module 4                                                            */
/* ------------------------------------------------------------------ */


/** September appointments with estimator and customer names (three tables joined). */
const septemberQuery = (): AccQuery => ({
  name: "SeptemberAppointments",
  type: "Select",
  tables: ["Estimators", "Appointments", "Customers"],
  joins: [
    { left: "Estimators", leftField: "EstimatorID", right: "Appointments", rightField: "EstimatorID", type: "inner" },
    { left: "Customers", leftField: "CustomerID", right: "Appointments", rightField: "CustomerID", type: "inner" },
  ],
  cols: [
    { field: "EstimatorLastName", table: "Estimators", show: true },
    { field: "AppointmentDate", table: "Appointments", show: true, criteria: "Between #9/1/2026# And #9/30/2026#" },
    { field: "CustomerLastName", table: "Customers", show: true },
    { field: "CustomerFirstName", table: "Customers", show: true },
    { field: "VisitType", table: "Appointments", show: true },
  ],
  saved: true,
});

const estimatorSchedule = (): AccQuery => ({
  name: "Estimator Schedule",
  type: "Select",
  tables: ["Estimators", "Appointments"],
  joins: [{ left: "Estimators", leftField: "EstimatorID", right: "Appointments", rightField: "EstimatorID", type: "inner" }],
  cols: [
    { field: "EstimatorLastName", table: "Estimators", show: true },
    { field: "AppointmentDate", table: "Appointments", show: true },
    { field: "VisitType", table: "Appointments", show: true },
    { field: "CustomerID", table: "Appointments", show: true },
  ],
  saved: true,
});

const monthlyReport = (): AccReport => ({
  name: "MonthlyAppointmentSummary",
  recordSource: "SeptemberAppointments",
  fields: ["AppointmentDate", "CustomerLastName", "CustomerFirstName", "VisitType"],
  groups: [{ field: "EstimatorLastName", dir: "asc", header: true, footer: true }],
  sorts: [{ field: "AppointmentDate", dir: "asc" }],
  totals: [{ field: "AppointmentDate", fn: "Count" }],
  layout: "Stepped",
  orientation: "Landscape",
  pageSize: "Letter",
  margins: "Normal",
  title: "Monthly Appointment Summary",
  pageNumbers: { format: "Page N of M", position: "Bottom of Page [Footer]", align: "Right" },
  dateTime: { date: "Long Date" },
  saved: true,
});

const REG_FIELDS: [string, string][] = [
  ["CustomerFirstName", "First Name"],
  ["CustomerLastName", "Last Name"],
  ["DateOfBirth", "Date of Birth"],
  ["PhoneNumber", "Phone Number"],
  ["Email", "Email"],
  ["LeadSource", "Insurance Plan"],
];
/** The registration form after the wizard, with a tab order that jumps from First Name to Insurance Plan. */
const registrationForm = (): AccForm => ({
  name: "CustomerRegistrationForm",
  recordSource: "Customers",
  layout: "Columnar",
  controls: [
    { id: "Title", kind: "label", caption: "Customer Registration", section: "Form Header", order: 0, fontSize: 18 },
    ...REG_FIELDS.map(([id, label], i) => ({ id, kind: "textbox" as const, source: id, label, section: "Detail", order: i + 1 })),
  ],
  tabOrder: ["CustomerFirstName", "LeadSource", "CustomerLastName", "DateOfBirth", "PhoneNumber", "Email"],
  saved: true,
  allowAdditions: true,
  allowEdits: true,
  allowDeletions: true,
  navigationButtons: true,
  recordSelectors: true,
});

const m4Tables = () => [customersReg(), estimatorsP(), appointments()];

const module4: Record<string, SimDefinition[]> = {
  "module-4::creating-queries": [
    {
      id: "access-id-m4-creating-queries-1",
      app: "access",
      title: "Find unbilled September appointments",
      scenario:
        "The billing manager spends hours each month matching appointments against bills by hand. You build a saved query that lists every September appointment that has not been billed yet, with the customer's name beside it.",
      fileName: "Harborline_Practice.accdb",
      minutes: 8,
      initial: accessDoc({ tables: m4Tables(), relationships: apptRelationships() }),
      tasks: [
        {
          instruction: "Start a new query in Design View that uses the Customers and Appointments tables.",
          hint: "Create › Queries › Query Design. In the Add Tables pane, double-click Customers and then Appointments.",
          anyOrder: true,
          steps: [cmd("create.queryDesign"), cmd("query.addTable", "Customers"), cmd("query.addTable", "Appointments")],
        },
        {
          instruction: "Add CustomerLastName and CustomerFirstName from Customers, then AppointmentDate, VisitType and BilledDate from Appointments.",
          hint: "Double-click each field in the field lists, or drag it to an empty column of the grid.",
          anyOrder: true,
          steps: [
            addQField("Query1", "Customers", "CustomerLastName"),
            addQField("Query1", "Customers", "CustomerFirstName"),
            addQField("Query1", "Appointments", "AppointmentDate"),
            addQField("Query1", "Appointments", "VisitType"),
            addQField("Query1", "Appointments", "BilledDate"),
          ],
        },
        {
          instruction: "Limit the results to appointments from 9/1/2026 through 9/30/2026.",
          hint: "In the Criteria row under AppointmentDate, type Between #9/1/2026# And #9/30/2026#.",
          steps: [qcell("Query1", "AppointmentDate", "Criteria", ["Between #9/1/2026# And #9/30/2026#", ">=#9/1/2026# And <=#9/30/2026#"])],
        },
        {
          instruction: "On the same Criteria row, show only appointments that have no BilledDate yet.",
          hint: "In the Criteria row under BilledDate, type Is Null.",
          steps: [qcell("Query1", "BilledDate", "Criteria", "Is Null")],
        },
        {
          instruction: "Sort the results by AppointmentDate from oldest to newest.",
          hint: "In the Sort row under AppointmentDate, choose Ascending.",
          steps: [qcell("Query1", "AppointmentDate", "Sort", "Ascending")],
        },
        {
          instruction: "Run the query.",
          hint: "Query Design › Results › Run (the red exclamation point).",
          steps: [runQuery()],
        },
        {
          instruction: "Save the query as SeptemberUnbilledAppointments.",
          hint: SAVE_HINT,
          steps: [saveAs("SeptemberUnbilledAppointments")],
        },
      ],
    },
    {
      id: "access-id-m4-creating-queries-2",
      app: "access",
      title: "Show two estimators' schedules",
      scenario:
        "The office manager wants one list of appointments for Daniel Rivera and Karen Walsh, in date order. You edit the saved Estimator Schedule query instead of building a new one.",
      fileName: "Harborline_Practice.accdb",
      minutes: 5,
      initial: accessDoc({ tables: m4Tables(), relationships: apptRelationships(), queries: [estimatorSchedule()] }),
      tasks: [
        {
          instruction: "Open the Estimator Schedule query in Design View.",
          hint: "Right-click Estimator Schedule in the Navigation Pane and choose Design View.",
          steps: [openIn("query", "Estimator Schedule", "Design View")],
        },
        {
          instruction: "Show only appointments where EstimatorLastName is Rivera.",
          hint: "In the Criteria row under EstimatorLastName, type Rivera. Access adds the quotation marks.",
          steps: [qcell("Estimator Schedule", "EstimatorLastName", "Criteria", '"Rivera"')],
        },
        {
          instruction: "Also include appointments where EstimatorLastName is Walsh.",
          hint: "In the or row under EstimatorLastName (just below Criteria), type Walsh.",
          steps: [
            {
              ...qcell("Estimator Schedule", "EstimatorLastName", "Or", '"Walsh"'),
              alt: [{ kind: "type", target: "qcell:Estimator Schedule.EstimatorLastName.Criteria", value: ['"Rivera" Or "Walsh"', '"Walsh" Or "Rivera"'] }],
            },
          ],
        },
        {
          instruction: "Sort the results by AppointmentDate from oldest to newest.",
          hint: "In the Sort row under AppointmentDate, choose Ascending.",
          steps: [qcell("Estimator Schedule", "AppointmentDate", "Sort", "Ascending")],
        },
        {
          instruction: "Run the query and save your changes.",
          hint: "Query Design › Results › Run, then press Ctrl+S.",
          anyOrder: true,
          steps: [runQuery(), saveObj()],
        },
      ],
    },
  ],

  "module-4::designing-forms": [
    {
      id: "access-id-m4-designing-forms-1",
      app: "access",
      title: "Build the customer registration form",
      scenario:
        "Three staff members type new customers straight into the table, and dates and insurance names come out five different ways. You build a registration form with plain labels and a drop-down list for insurance plans.",
      fileName: "Harborline_Practice.accdb",
      minutes: 9,
      initial: accessDoc({ tables: m4Tables() }),
      tasks: [
        {
          instruction: "Use the Form Wizard to build a Columnar form from the Customers table with these fields in this order: CustomerFirstName, CustomerLastName, DateOfBirth, PhoneNumber, Email, LeadSource. Title it CustomerRegistrationForm.",
          hint: "Create › Forms › Form Wizard. Choose Table: Customers, move the six fields to Selected Fields in order with the > button, click Next, choose Columnar, click Next, type the title, and click Finish.",
          steps: [
            dlg("backstage:formWizard", {
              source: "Table: Customers",
              fields: "CustomerFirstName,CustomerLastName,DateOfBirth,PhoneNumber,Email,LeadSource",
              layout: "Columnar",
              title: "CustomerRegistrationForm",
            }),
          ],
        },
        {
          instruction: "Switch the form to Design View and change the CustomerFirstName label to First Name.",
          hint: "Home › Views › View › Design View. Double-click the CustomerFirstName label (on the left of its box), type First Name, and press Enter.",
          steps: [
            viewSwitch("Design View", "Layout View"),
            typed("label:CustomerRegistrationForm.CustomerFirstName", "First Name", {
              alt: [{ kind: "type", target: "prop:Caption", value: "First Name", requires: { selection: "ctl:CustomerRegistrationForm.CustomerFirstName_Label" } }],
            }),
          ],
        },
        {
          instruction: "Change the CustomerLastName label to Last Name and the DateOfBirth label to Date of Birth.",
          hint: "Double-click each label, type the new text, and press Enter. You can also change Caption in the Property Sheet (F4).",
          anyOrder: true,
          steps: [
            typed("label:CustomerRegistrationForm.CustomerLastName", "Last Name", {
              alt: [{ kind: "type", target: "prop:Caption", value: "Last Name", requires: { selection: "ctl:CustomerRegistrationForm.CustomerLastName_Label" } }],
            }),
            typed("label:CustomerRegistrationForm.DateOfBirth", "Date of Birth", {
              alt: [{ kind: "type", target: "prop:Caption", value: "Date of Birth", requires: { selection: "ctl:CustomerRegistrationForm.DateOfBirth_Label" } }],
            }),
          ],
        },
        {
          instruction: "Change the LeadSource text box into a combo box.",
          hint: "Right-click the LeadSource box (not its label) and choose Change To › Combo Box.",
          steps: [
            cmd("form.changeTo", "Combo Box", { requires: { selection: "ctl:CustomerRegistrationForm.LeadSource" }, selectHint: "Click the LeadSource box itself, not its label, first." }),
          ],
        },
        {
          instruction: "Make the combo box list the values BlueCross, Aetna and Medicare.",
          hint: "With the combo box selected, open the Property Sheet (F4). On the Data tab, set Row Source Type to Value List, then type \"BlueCross\";\"Aetna\";\"Medicare\" in Row Source.",
          anyOrder: true,
          steps: [
            prop("Row Source Type", "Value List", "ctl:CustomerRegistrationForm.LeadSource", "Click the LeadSource combo box first."),
            typed("prop:Row Source", ["Neighbor", "Website", "Home Show"], { match: "all", requires: { selection: "ctl:CustomerRegistrationForm.LeadSource" }, selectHint: "Click the LeadSource combo box first." }),
          ],
        },
        {
          instruction: "Save the form.",
          hint: "Press Ctrl+S, or click Save on the Quick Access Toolbar.",
          steps: [saveObj()],
        },
        {
          instruction: "Switch to Form View and register a new customer: First Name Grace, Last Name Adeyemi, Date of Birth 2/14/1992.",
          hint: "Home › Views › View › Form View. Click New (blank) record on the navigation bar at the bottom, then type each value and press Tab.",
          anyOrder: true,
          steps: [
            viewSwitch("Form View"),
            cell("Customers", "r13", "CustomerFirstName", "Grace"),
            cell("Customers", "r13", "CustomerLastName", "Adeyemi"),
            cell("Customers", "r13", "DateOfBirth", "2/14/1992"),
          ],
        },
      ],
    },
    {
      id: "access-id-m4-designing-forms-2",
      app: "access",
      title: "Fix the registration form",
      scenario:
        "The front desk supervisor reports that pressing Tab on the registration form jumps from First Name straight to Insurance Plan. You fix the tab order, mark the required fields, and add a button for starting a new registration.",
      fileName: "Harborline_Practice.accdb",
      minutes: 7,
      initial: accessDoc({ tables: m4Tables(), forms: [registrationForm()], open: [tab("form", "CustomerRegistrationForm", "Form View")], active: "form:CustomerRegistrationForm" }),
      tasks: [
        {
          instruction: "Switch the CustomerRegistrationForm form to Design View.",
          hint: "Home › Views › View › Design View, or right-click the form's tab and choose Design View.",
          steps: [viewSwitch("Design View")],
        },
        {
          instruction: "Set the tab order so it follows the order of the fields on the form, top to bottom.",
          hint: "Form Design › Tools › Tab Order. Click Auto Order, then click OK.",
          steps: [dlg("backstage:tabOrder", { order: "CustomerFirstName,CustomerLastName,DateOfBirth,PhoneNumber,Email,LeadSource" })],
        },
        {
          instruction: "Add a label to the Form Header that reads * Required fields",
          hint: "Form Design › Controls › Label, click an empty spot in the Form Header section, type * Required fields, and press Enter.",
          steps: [cmd("form.tool", "Label"), typed("section:CustomerRegistrationForm.Form Header", "* Required fields")],
        },
        {
          instruction: "Add a command button that goes to a new record. Show the text Add Customer on it and name it cmdAddCustomer.",
          hint: "Form Design › Controls › Button, then click in the Form Footer. In the wizard choose Record Operations › Add New Record, click Next, choose Text and type Add Customer, click Next, type cmdAddCustomer as the name, and click Finish.",
          steps: [dlg("backstage:buttonWizard", { action: "Add New Record", text: "Add Customer", name: "cmdAddCustomer" })],
        },
        {
          instruction: "Save the form and switch to Form View.",
          hint: "Press Ctrl+S, then Home › Views › View › Form View.",
          anyOrder: true,
          steps: [saveObj(), viewSwitch("Form View")],
        },
        {
          instruction: "Click Add Customer, then register First Name Samuel, Last Name Ortiz, Date of Birth 11/30/1986.",
          hint: "Click the Add Customer button at the bottom of the form. Type each value in its box and press Tab to move on.",
          anyOrder: true,
          steps: [
            cmd("form.click", "CustomerRegistrationForm.cmdAddCustomer"),
            cell("Customers", "r13", "CustomerFirstName", "Samuel"),
            cell("Customers", "r13", "CustomerLastName", "Ortiz"),
            cell("Customers", "r13", "DateOfBirth", "11/30/1986"),
          ],
        },
      ],
    },
  ],

  "module-4::building-reports": [
    {
      id: "access-id-m4-building-reports-1",
      app: "access",
      title: "Build the monthly appointment summary",
      scenario:
        "Every month the office manager spends a Monday afternoon turning the appointment list into a printed summary by estimator. You build an Access report that does it in seconds and save a PDF copy for the staff meeting.",
      fileName: "Harborline_Practice.accdb",
      minutes: 9,
      initial: accessDoc({ tables: m4Tables(), relationships: apptRelationships(), queries: [septemberQuery()] }),
      tasks: [
        {
          instruction: "Use the Report Wizard on the SeptemberAppointments query with these fields in this order: EstimatorLastName, AppointmentDate, CustomerLastName, CustomerFirstName, VisitType. Group by EstimatorLastName, sort by AppointmentDate ascending, use the Stepped layout, and title it MonthlyAppointmentSummary.",
          hint: "Create › Reports › Report Wizard. Choose Query: SeptemberAppointments and move the five fields over in order. Add EstimatorLastName as the grouping level, pick AppointmentDate in the first sort box, keep Stepped, type the title, and click Finish.",
          steps: [
            dlg("backstage:reportWizard", {
              source: "Query: SeptemberAppointments",
              fields: "EstimatorLastName,AppointmentDate,CustomerLastName,CustomerFirstName,VisitType",
              groups: "EstimatorLastName",
              sorts: "AppointmentDate:asc",
              layout: "Stepped",
              title: "MonthlyAppointmentSummary",
            }),
          ],
        },
        {
          instruction: "Switch the report to Design View and change the title text to Monthly Appointment Summary.",
          hint: "Close Print Preview › Close Print Preview opens Design View (or Home › View › Design View). Double-click the title in the Report Header, type the new text, and press Enter.",
          steps: [
            { ...viewSwitch("Design View", "Layout View"), alt: [{ kind: "command", id: "preview.close" }] },
            typed("label:MonthlyAppointmentSummary.Title", "Monthly Appointment Summary", {
              alt: [{ kind: "type", target: "prop:Caption", value: "Monthly Appointment Summary", requires: { selection: "ctl:MonthlyAppointmentSummary.Title" } }],
            }),
          ],
        },
        {
          instruction: "Give the EstimatorLastName group a footer section.",
          hint: "Report Design › Grouping & Totals › Group & Sort. On the Group on EstimatorLastName bar, click More and change without a footer section to with a footer section.",
          steps: [cmd("report.groupOption", "EstimatorLastName|with a footer section")],
        },
        {
          instruction: "In the EstimatorLastName Footer, add a text box that counts each estimator's appointments with =Count([AppointmentDate])",
          hint: "Report Design › Controls › Text Box, click in the EstimatorLastName Footer section, type =Count([AppointmentDate]), and press Enter.",
          steps: [
            typed("section:MonthlyAppointmentSummary.EstimatorLastName Footer", spaced("=Count([AppointmentDate])", "=Count(*)"), {
              alt: [{ kind: "command", id: "report.totals", value: ["Count Records", "Count Values"], requires: { selection: ctl("MonthlyAppointmentSummary", "AppointmentDate") } }],
            }),
          ],
        },
        {
          instruction: "Preview the report and change its orientation to Landscape.",
          hint: "Home › Views › View › Print Preview, then Print Preview › Page Layout › Landscape.",
          steps: [viewSwitch("Print Preview"), cmd("pageSetup.landscape", undefined, { alt: [{ kind: "dialog", id: "pageSetup", values: { orientation: "Landscape" } }] })],
        },
        {
          instruction: "Save the report, then export it as a PDF named MonthlyAppointmentSummary_September2026.pdf in the Documents folder.",
          hint: "Press Ctrl+S. Then Print Preview › Data › PDF or XPS (or External Data › Export › PDF or XPS), type the file name, and click Publish.",
          anyOrder: true,
          steps: [
            saveObj(),
            dlg("backstage:exportPdf", { object: "MonthlyAppointmentSummary", file: [`${DOCS}\\MonthlyAppointmentSummary_September2026.pdf`, `${DOCS}\\MonthlyAppointmentSummary_September2026`] }, {
              alt: [{ kind: "dialog", id: "file.saveAs", values: { format: "PDF or XPS", name: "MonthlyAppointmentSummary_September2026" } }],
            }),
          ],
        },
      ],
    },
  ],

  "module-4::exporting-access-data": [
    {
      id: "access-id-m4-exporting-access-data-1",
      app: "access",
      title: "Send appointment data three ways",
      scenario:
        "Three people need the September appointments: the office manager wants Excel for a chart, the billing contractor needs a CSV file for her billing software, and the office manager wants the summary report as a PDF.",
      fileName: "Harborline_Practice.accdb",
      minutes: 7,
      initial: accessDoc({
        tables: m4Tables(),
        relationships: apptRelationships(),
        queries: [septemberQuery()],
        reports: [monthlyReport()],
        savedExports: [{ name: "Monthly Appointments to Excel", object: "SeptemberAppointments", format: "Excel Workbook", file: "S:\\Harborline Shared\\Appointments_Current.xlsx", description: "Office manager's monthly chart data" }],
      }),
      tasks: [
        {
          instruction: "Export the SeptemberAppointments query to an Excel workbook named SeptemberAppointments_Export.xlsx in the Documents folder, keeping its formatting and layout.",
          hint: "Click SeptemberAppointments in the Navigation Pane, then External Data › Export › Excel. Change the file name to SeptemberAppointments_Export.xlsx, check Export data with formatting and layout, and click OK.",
          steps: [dlg("backstage:exportExcel", { object: "SeptemberAppointments", file: `${DOCS}\\SeptemberAppointments_Export.xlsx`, formatting: true })],
        },
        {
          instruction: "Export the same query as a comma-delimited text file named SeptemberAppointments.csv with field names in the first row. Save the export steps as SeptemberAppointmentsToBilling.",
          hint: "External Data › Export › Text File. Change the file name to SeptemberAppointments.csv and click OK. Choose Delimited and Comma, check Include Field Names on First Row, and click Finish. Then check Save export steps, type the name, and click Save Export.",
          steps: [
            dlg("backstage:exportText", {
              object: "SeptemberAppointments",
              file: `${DOCS}\\SeptemberAppointments.csv`,
              format: "Delimited",
              delimiter: "Comma",
              headings: true,
              saveSteps: true,
              saveName: "SeptemberAppointmentsToBilling",
            }),
          ],
        },
        {
          instruction: "Run the saved export named Monthly Appointments to Excel.",
          hint: "External Data › Export › Saved Exports. Click Monthly Appointments to Excel, then click Run.",
          steps: [cmd("external.runSavedExport", "Monthly Appointments to Excel")],
        },
        {
          instruction: "Export the MonthlyAppointmentSummary report as a PDF file named MonthlyAppointmentSummary.pdf in the Documents folder.",
          hint: "Click MonthlyAppointmentSummary in the Navigation Pane, then External Data › Export › PDF or XPS, and click Publish.",
          steps: [dlg("backstage:exportPdf", { object: "MonthlyAppointmentSummary", file: `${DOCS}\\MonthlyAppointmentSummary.pdf` })],
        },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Module 5                                                            */
/* ------------------------------------------------------------------ */

/** Appointments where CustomerID is not yet required. */
function apptsOptionalCustomer(): AccTable {
  const a = appointments();
  a.fields.find((f) => f.name === "CustomerID")!.required = false;
  return a;
}

/** Appointments with two records that lost their CustomerID. */
function apptsWithGaps(): AccTable {
  const a = apptsOptionalCustomer();
  for (const id of ["r3", "r12"]) delete a.rows.find((r) => r._id === id)!.CustomerID;
  return a;
}

const insurancePlans = (): AccTable => table("LeadSources", [fld.auto("PlanID"), fld.text("PlanName", 50, { required: true })], [[1, "Neighbor"], [2, "Website"], [3, "Home Show"], [4, "Medicaid"]]);

const outstandingBilling = (): AccQuery => ({
  name: "qry1",
  type: "Select",
  tables: ["Appointments"],
  cols: [
    { field: "AppointmentID", table: "Appointments", show: true },
    { field: "AppointmentDate", table: "Appointments", show: true },
    { field: "TripFee", table: "Appointments", show: true },
    { field: "BilledDate", table: "Appointments", show: true, criteria: "Is Null" },
  ],
  saved: true,
});

/** Customers with the date of their most recent visit, for the retention review. */
const retentionCustomers = (): AccTable =>
  table(
    "Customers",
    [fld.auto("CustomerID"), fld.text("LastName", 50, { required: true }), fld.text("FirstName", 50), fld.date("DateOfBirth"), fld.date("LastVisit"), fld.yes("IsActiveCustomer")],
    [
      [1001, "Rodriguez", "Maria", "1985-03-14", "2026-10-01", true],
      [1002, "Thompson", "James", "1972-11-02", "2026-10-20", true],
      [1003, "Nguyen", "Linh", "1990-07-21", "2026-10-07", true],
      [1004, "Patel", "Priya", "1968-01-30", "2026-10-13", true],
      [1005, "Delgado", "Rosa", "1955-09-09", "2026-09-11", true],
      [1006, "Kim", "Daniel", "1999-04-17", "2026-10-20", true],
      [1007, "Brooks", "Tanya", "1981-12-05", "2017-03-22", false],
      [1008, "Haddad", "Omar", "1977-06-28", "2026-09-17", true],
      [1009, "Fischer", "Anna", "1963-02-11", "2026-09-22", true],
      [1013, "Lindqvist", "Erik", "1949-08-30", "2016-11-04", false],
      [1014, "Okoro", "Ngozi", "1978-04-12", "2018-06-15", false],
      [1015, "Sandoval", "Luis", "1983-01-07", "2021-02-26", true],
    ],
  );

const retentionLog = (): AccTable =>
  table(
    "RetentionLog",
    [fld.auto("LogID"), fld.date("ActionDate", { required: true }), fld.text("RecordType", 50), fld.text("Description", 255), fld.text("AuthorizedBy", 50)],
    [[1, "2025-10-15", "Billing records", "Archived 2017 billing statements to Billing_Archive", "Practice Manager"]],
  );

const module5: Record<string, SimDefinition[]> = {
  "module-5::data-validation-rules": [
    {
      id: "access-id-m5-data-validation-rules-1",
      app: "access",
      title: "Lock down customer data entry",
      scenario:
        "Six months in, the database holds birth dates in the future, four spellings of BlueCross, phone numbers in every format, and appointments with no customer. You add rules so these errors cannot get in at all.",
      fileName: "Harborline_Practice.accdb",
      minutes: 8,
      initial: accessDoc({ tables: [customers(), apptsOptionalCustomer(), estimators()] }),
      tasks: [
        {
          instruction: "Open the Customers table in Design View.",
          hint: "Right-click Customers in the Navigation Pane and choose Design View.",
          steps: [openIn("table", "Customers", "Design View")],
        },
        {
          instruction: "Add the validation rule <=Date() to DateOfBirth, so a birth date cannot be in the future.",
          hint: "Click the DateOfBirth row. In Field Properties, click Validation Rule and type <=Date().",
          steps: [prop("Validation Rule", "<=Date()", designField("Customers", "DateOfBirth"), "Click the DateOfBirth row first.")],
        },
        {
          instruction: "Set the validation text for DateOfBirth to “Date of birth must be a past date. Please check the entry.”",
          hint: "With DateOfBirth selected, click Validation Text in Field Properties and type the message without quotation marks. Validation Text is plain text that Access shows as the error message; only text values inside a Validation Rule go in quotes.",
          steps: [prop("Validation Text", "Date of birth must be a past date. Please check the entry.", designField("Customers", "DateOfBirth"), "Click the DateOfBirth row first.")],
        },
        {
          instruction: 'Allow only three plans in LeadSource with the validation rule "Neighbor" Or "Website" Or "Home Show"',
          hint: 'Click the LeadSource row and type "Neighbor" Or "Website" Or "Home Show" in Validation Rule.',
          steps: [prop("Validation Rule", '"Neighbor" Or "Website" Or "Home Show"', designField("Customers", "LeadSource"), "Click the LeadSource row first.")],
        },
        {
          instruction: "Give the Phone field the Phone Number input mask, storing the symbols with the data.",
          hint: "Click the Phone row, click in Input Mask, and click the Build button (...). Choose Phone Number, click Next twice, choose With the symbols in the mask, and click Finish.",
          steps: [prop("Input Mask", [PHONE_MASK, "(999) 000-0000;0;_", "!(999) 000-0000;0;_"], designField("Customers", "Phone"), "Click the Phone row first.")],
        },
        {
          instruction: "Save the table design.",
          hint: "Press Ctrl+S, or click Save on the Quick Access Toolbar.",
          steps: [saveObj()],
        },
        {
          instruction: "Open the Appointments table in Design View, make CustomerID required, and save the table.",
          hint: "Right-click Appointments and choose Design View. Click the CustomerID row, set Required to Yes, and press Ctrl+S.",
          steps: [
            openIn("table", "Appointments", "Design View"),
            prop("Required", "Yes", designField("Appointments", "CustomerID"), "Click the CustomerID row first."),
            saveObj(),
          ],
        },
      ],
    },
  ],

  "module-5::backing-up-data": [
    {
      id: "access-id-m5-backing-up-data-1",
      app: "access",
      title: "Back up and protect the database",
      scenario:
        "Last week a power outage corrupted six hours of appointment entries, and there was no backup. You set up the protections the office manager asked for: dated backups in a second location, a compact and repair, a password, and compacting on close.",
      fileName: "Harborline_Appointments.accdb",
      minutes: 6,
      initial: accessDoc({ tables: [customers(), appointments(), estimators()], relationships: apptRelationships(), saved: { location: "S:\\Harborline Shared" } }),
      tasks: [
        {
          instruction: "Back up the database to the OneDrive - Harborline folder, keeping the suggested date-stamped file name.",
          hint: "File › Save As › Back Up Database › Save As. In the Save As box, click OneDrive - Harborline, keep the name Harborline_Appointments_2026-10-20, and click Save.",
          steps: [dlg("file.saveAs", { format: "Back Up Database", name: "Harborline_Appointments_2026-10-20", location: ONEDRIVE })],
        },
        {
          instruction: "You are about to change a table design. First make a second backup in the same OneDrive - Harborline folder named Harborline_Appointments_BeforeSchemaChange_2026-10-20.",
          hint: "File › Save As › Back Up Database › Save As. Click OneDrive - Harborline, change the file name, and click Save.",
          steps: [dlg("file.saveAs", { format: "Back Up Database", name: "Harborline_Appointments_BeforeSchemaChange_2026-10-20", location: ONEDRIVE })],
        },
        {
          instruction: "Compact and repair the database.",
          hint: "Database Tools › Tools › Compact and Repair, or File › Info › Compact & Repair Database.",
          steps: [cmd("dbtools.compact")],
        },
        {
          instruction: "Encrypt the database with a password.",
          hint: "File › Info › Encrypt with Password. Type a password in Password and again in Verify, then click OK.",
          steps: [cmd("file.protect", "Encrypt with Password")],
        },
        {
          instruction: "Set the database to compact automatically every time it closes.",
          hint: "File › Options › Current Database. Check Compact on Close and click OK.",
          steps: [cmd("file.options", "Compact on Close: Yes")],
        },
      ],
    },
  ],

  "module-5::records-retention": [
    {
      id: "access-id-m5-records-retention-1",
      app: "access",
      title: "Archive records past the retention period",
      scenario:
        "Under the company's seven-year policy for adult records, customers not seen since before 2019 can move out of the active database. You find them with a query, copy them to an archive table, and log the action for the compliance file.",
      fileName: "Harborline_Practice.accdb",
      minutes: 7,
      initial: accessDoc({ tables: [retentionCustomers(), retentionLog()] }),
      tasks: [
        {
          instruction: "Start a new query in Design View based on the Customers table.",
          hint: "Create › Queries › Query Design, then double-click Customers in the Add Tables pane.",
          anyOrder: true,
          steps: [cmd("create.queryDesign"), cmd("query.addTable", "Customers")],
        },
        {
          instruction: "Add the CustomerID, LastName, FirstName and LastVisit fields to the grid.",
          hint: "Double-click each field in the Customers field list.",
          anyOrder: true,
          steps: [addQField("Query1", "Customers", "CustomerID"), addQField("Query1", "Customers", "LastName"), addQField("Query1", "Customers", "FirstName"), addQField("Query1", "Customers", "LastVisit")],
        },
        {
          instruction: "Show only customers whose last visit was before 1/1/2019.",
          hint: "In the Criteria row under LastVisit, type <#1/1/2019#.",
          steps: [qcell("Query1", "LastVisit", "Criteria", "<#1/1/2019#")],
        },
        {
          instruction: "Run the query to check which records it finds, then save it as Archive Candidates.",
          hint: "Query Design › Results › Run. Then press Ctrl+S, type Archive Candidates, and click OK.",
          anyOrder: true,
          steps: [runQuery(), saveAs("Archive Candidates")],
        },
        {
          instruction: "Turn the query into a make-table query that creates a table named Customers_Archive, then run it.",
          hint: "Home › View › Design View. Query Design › Query Type › Make Table, type Customers_Archive, and click OK. Then click Run and choose Yes to paste the rows.",
          steps: [dlg("makeTable", { name: "Customers_Archive" }), cmd("query.run"), cmd("query.execute")],
        },
        {
          instruction: "Log the archive in the RetentionLog table: ActionDate 10/20/2026, RecordType Customer records, Description Copied 3 customer records to Customers_Archive, AuthorizedBy Practice Manager.",
          hint: "Double-click RetentionLog in the Navigation Pane. In the (New) row, type each value and press Tab to move to the next field.",
          anyOrder: true,
          steps: [
            cell("RetentionLog", "r2", "ActionDate", "10/20/2026"),
            cell("RetentionLog", "r2", "RecordType", "Customer records"),
            cell("RetentionLog", "r2", "Description", "Copied 3 customer records to Customers_Archive"),
            cell("RetentionLog", "r2", "AuthorizedBy", "Practice Manager"),
          ],
        },
      ],
    },
  ],

  "module-5::office-data-management-system": [
    {
      id: "access-id-m5-office-data-management-system-1",
      app: "access",
      title: "Run the weekly data-quality routine",
      scenario:
        "The new data management plan gives you a weekly checklist: find appointments missing a customer, keep object names readable, make insurance plans a controlled list, and back up the file.",
      fileName: "Harborline_Practice.accdb",
      minutes: 9,
      initial: accessDoc({ tables: [customers(), apptsWithGaps(), estimators(), insurancePlans()], queries: [outstandingBilling()] }),
      tasks: [
        {
          instruction: "Start a new query in Design View on the Appointments table with the AppointmentID, AppointmentDate and CustomerID fields.",
          hint: "Create › Queries › Query Design, double-click Appointments, then double-click each of the three fields.",
          anyOrder: true,
          steps: [
            cmd("create.queryDesign"),
            cmd("query.addTable", "Appointments"),
            addQField("Query1", "Appointments", "AppointmentID"),
            addQField("Query1", "Appointments", "AppointmentDate"),
            addQField("Query1", "Appointments", "CustomerID"),
          ],
        },
        {
          instruction: "Show only appointments that have no CustomerID.",
          hint: "In the Criteria row under CustomerID, type Is Null.",
          steps: [qcell("Query1", "CustomerID", "Criteria", "Is Null")],
        },
        {
          instruction: "Run the query and save it as Appointments Missing CustomerID.",
          hint: "Query Design › Results › Run, then press Ctrl+S, type the name, and click OK.",
          anyOrder: true,
          steps: [runQuery(), saveAs("Appointments Missing CustomerID")],
        },
        {
          instruction: "Rename the query qry1 to WeeklyOutstandingBilling so its purpose is clear.",
          hint: "Right-click qry1 in the Navigation Pane, choose Rename, type WeeklyOutstandingBilling, and press Enter.",
          steps: [typed("nav:query:qry1", "WeeklyOutstandingBilling")],
        },
        {
          instruction: "In the Customers table, turn LeadSource into a lookup field that gets its values from the PlanName field of the LeadSources table.",
          hint: "Open Customers in Design View. In the LeadSource row, choose Lookup Wizard in the Data Type list. Choose to get the values from another table, pick LeadSources, move only PlanName to Selected Fields, and click Finish.",
          steps: [
            openIn("table", "Customers", "Design View"),
            dlg("backstage:lookupWizard", { table: "Customers", field: "LeadSource", source: LOOKUP_SOURCES[0], lookupTable: "LeadSources", lookupField: "PlanName" }),
          ],
        },
        {
          instruction: "Save the Customers table design.",
          hint: "Press Ctrl+S, or click Save on the Quick Access Toolbar.",
          steps: [saveObj()],
        },
        {
          instruction: "Back up the database, keeping the suggested name and folder.",
          hint: "File › Save As › Back Up Database › Save As, then click Save.",
          steps: [dlg("file.saveAs", { format: "Back Up Database", name: "Harborline_Practice_2026-10-20" })],
        },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Module 6                                                            */
/* ------------------------------------------------------------------ */

/** Customers with a text Status field, for the SQL lesson's examples. */
const sqlCustomers = (): AccTable => {
  const p = customers();
  return table(
    "Customers",
    [fld.auto("CustomerID"), fld.text("LastName", 50, { required: true }), fld.text("FirstName", 50), fld.text("City", 30), fld.text("Status", 10, { defaultValue: '"Active"' })],
    p.rows.map((r) => [r.CustomerID, r.LastName, r.FirstName, r.City, r.IsActiveCustomer ? "Active" : "Inactive"]),
  );
};
/* Thompson (Queens) is made inactive so the missing parentheses show up in the results. */
const sqlCustomersTable = (() => {
  const t = sqlCustomers();
  t.rows.find((r) => r.LastName === "Thompson")!.Status = "Inactive";
  return t;
})();

const buggyQuery = (): AccQuery => ({
  name: "Active Freeport and Queens Customers",
  type: "Select",
  tables: ["Customers"],
  cols: [],
  sql: "SELECT LastName, FirstName, City, Status\nFROM Customers\nWHERE Status = 'Active' AND City = 'Freeport' OR City = 'Queens'\nORDER BY LastName;",
  saved: true,
});

const DATE_ANSWERS = (m: number, d: number) => [`${m}/${d}/2026`, `${String(m).padStart(2, "0")}/${String(d).padStart(2, "0")}/2026`, `${m}/${d}/26`];
const TOTAL_COST = spaced("TotalCost: [Quantity]*[UnitCost]", "TotalCost: [UnitCost]*[Quantity]");

const module6: Record<string, SimDefinition[]> = {
  "module-6::understanding-sql": [
    {
      id: "access-id-m6-understanding-sql-1",
      app: "access",
      title: "Read and write SQL",
      scenario:
        "A query left by a previous employee returns inactive customers it should skip. You read its SQL to find the bug, then write two supply queries by hand in SQL View.",
      fileName: "Harborline_Practice.accdb",
      minutes: 9,
      initial: accessDoc({ tables: [sqlCustomersTable, supplies()], queries: [buggyQuery()] }),
      tasks: [
        {
          instruction: "Open the Active Freeport and Queens Customers query in SQL View.",
          hint: "Right-click the query in the Navigation Pane and choose Design View, then Home › Views › View › SQL View.",
          steps: [openIn("query", "Active Freeport and Queens Customers", "SQL View")],
        },
        {
          instruction: "AND is applied before OR, so inactive Queens customers slip through. Put parentheses around the two City conditions, then run the query.",
          hint: "Edit the WHERE line so it reads WHERE Status = 'Active' AND (City = 'Freeport' OR City = 'Queens'), then click Query Design › Results › Run.",
          anyOrder: true,
          steps: [
            typed("sql:Active Freeport and Queens Customers", ["where", "status", "active", "and", "(", "brooklyn", "or", "queens", ")"], { match: "all" }),
            runQuery(),
          ],
        },
        {
          instruction: "Start a new query and switch it to SQL View.",
          hint: "Create › Queries › Query Design. Close the Add Tables pane, then Query Design › Results › SQL View (or Home › View › SQL View).",
          steps: [cmd("create.queryDesign"), viewSwitch("SQL View")],
        },
        {
          instruction: "Write a statement that returns ItemName, Category, Quantity and ReorderLevel from Supplies for items whose Quantity is below their ReorderLevel, sorted by Category. Run it.",
          hint: "Type SELECT ItemName, Category, Quantity, ReorderLevel FROM Supplies WHERE Quantity < ReorderLevel ORDER BY Category; then click Run.",
          anyOrder: true,
          steps: [
            typed("sql:Query1", ["select", "itemname", "category", "quantity", "reorderlevel", "from supplies", "where", "<", "order by"], { match: "all" }),
            runQuery(),
          ],
        },
        {
          instruction: "Save the query as Below Reorder Level.",
          hint: SAVE_HINT,
          steps: [saveAs("Below Reorder Level")],
        },
        {
          instruction: "In a new query, write SQL that returns ItemName and Category from Supplies for items whose name begins with Glove. Run it and save it as Glove Items.",
          hint: "Create › Queries › Query Design, then View › SQL View. Type SELECT ItemName, Category FROM Supplies WHERE ItemName LIKE 'Glove*'; Run it, then press Ctrl+S and name it Glove Items.",
          anyOrder: true,
          steps: [
            cmd("create.queryDesign"),
            viewSwitch("SQL View"),
            typed("sql:Query1", ["select", "itemname", "from supplies", "where", "like", "glove*"], { match: "all" }),
            runQuery(),
            saveAs("Glove Items"),
          ],
        },
      ],
    },
  ],

  "module-6::parameter-queries-and-calculated-fields": [
    {
      id: "access-id-m6-parameter-queries-1",
      app: "access",
      title: "One query for every date range",
      scenario:
        "The office manager asks for supply orders by month, and the Navigation Pane already holds six nearly identical monthly queries. You replace them with one query that asks for the dates and calculates each order's total cost.",
      fileName: "Harborline_Supplies.accdb",
      minutes: 8,
      initial: accessDoc({ tables: [supplies()] }),
      tasks: [
        {
          instruction: "Start a new query in Design View on the Supplies table.",
          hint: "Create › Queries › Query Design, then double-click Supplies in the Add Tables pane.",
          anyOrder: true,
          steps: [cmd("create.queryDesign"), cmd("query.addTable", "Supplies")],
        },
        {
          instruction: "Add ItemName, Category, Quantity, UnitCost and OrderDate to the grid.",
          hint: "Double-click each field in the Supplies field list.",
          anyOrder: true,
          steps: ["ItemName", "Category", "Quantity", "UnitCost", "OrderDate"].map((f) => addQField("Query1", "Supplies", f)),
        },
        {
          instruction: "Make the query ask for a date range on OrderDate with the prompts [Enter start date:] and [Enter end date:].",
          hint: "In the Criteria row under OrderDate, type Between [Enter start date:] And [Enter end date:].",
          steps: [qcell("Query1", "OrderDate", "Criteria", "Between [Enter start date:] And [Enter end date:]")],
        },
        {
          instruction: "Add a calculated field named TotalCost that multiplies Quantity by UnitCost.",
          hint: "In the first empty Field cell, type TotalCost: [Quantity]*[UnitCost] and press Enter.",
          steps: [qcell("Query1", "new", "Field", TOTAL_COST)],
        },
        {
          instruction: "Run the query for September 2026, entering 9/1/2026 as the start date and 9/30/2026 as the end date.",
          hint: "Query Design › Results › Run. Type 9/1/2026 in the first box and click OK, then 9/30/2026 in the second and click OK.",
          steps: [runQuery(), cmd("query.parameter", DATE_ANSWERS(9, 1)), cmd("query.parameter", DATE_ANSWERS(9, 30))],
        },
        {
          instruction: "Save the query as Supply Orders by Date.",
          hint: SAVE_HINT,
          steps: [saveAs("Supply Orders by Date")],
        },
      ],
    },
    {
      id: "access-id-m6-parameter-queries-2",
      app: "access",
      title: "Total supply spending by category",
      scenario:
        "The office manager wants to know how many supply items each category has and what they are worth. A totals query answers both questions from current data every time it runs.",
      fileName: "Harborline_Supplies.accdb",
      minutes: 6,
      initial: accessDoc({ tables: [supplies()] }),
      tasks: [
        {
          instruction: "Start a new query in Design View on Supplies and add the Category and ItemName fields.",
          hint: "Create › Queries › Query Design, double-click Supplies, then double-click Category and ItemName.",
          anyOrder: true,
          steps: [cmd("create.queryDesign"), cmd("query.addTable", "Supplies"), addQField("Query1", "Supplies", "Category"), addQField("Query1", "Supplies", "ItemName")],
        },
        {
          instruction: "Add a calculated field named TotalCost that multiplies Quantity by UnitCost.",
          hint: "In the first empty Field cell, type TotalCost: [Quantity]*[UnitCost].",
          steps: [qcell("Query1", "new", "Field", TOTAL_COST)],
        },
        {
          instruction: "Turn the query into a totals query.",
          hint: "Query Design › Show/Hide › Totals. A Total row appears in the grid.",
          steps: [cmd("query.totals")],
        },
        {
          instruction: "Keep Group By on Category, count the items with Count on ItemName, and add up TotalCost with Sum.",
          hint: "In the Total row, choose Count under ItemName and Sum under TotalCost.",
          anyOrder: true,
          steps: [qcell("Query1", "ItemName", "Total", "Count"), qcell("Query1", "TotalCost", "Total", "Sum")],
        },
        {
          instruction: "Run the query and save it as Spending by Category.",
          hint: "Query Design › Results › Run, then press Ctrl+S, type Spending by Category, and click OK.",
          anyOrder: true,
          steps: [runQuery(), saveAs("Spending by Category")],
        },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Module 7                                                            */
/* ------------------------------------------------------------------ */

const DEPTS = ["Front Desk", "Conference Rooms", "Electrical", "Billing"];
/** Supply orders by month and department, for the crosstab. */
const deptOrders = (): AccTable => {
  const rows: (string | number)[][] = [];
  const amounts = [
    [86.4, 212.75, 64.1, 41.99],
    [92.15, 188.3, 71.6, 55.5],
    [79.9, 240.1, 58.25, 41.99],
  ];
  ["2026-07", "2026-08", "2026-09"].forEach((month, mi) => DEPTS.forEach((dept, di) => rows.push([rows.length + 1, month, dept, amounts[mi][di]])));
  return table("SupplyOrders", [fld.auto("OrderID"), fld.text("OrderMonth", 7), fld.text("Department", 30), fld.cur("TotalCost")], rows);
};

/** Orders from late 2025 and 2026, and an empty archive with the same fields. */
const ORDER_FIELDS = () => [fld.auto("OrderID"), fld.date("OrderDate"), fld.text("Department", 30), fld.text("ItemName", 60), fld.cur("TotalCost")];
const oldOrders = (): AccTable =>
  table("SupplyOrders", ORDER_FIELDS(), [
    [1, "2025-09-12", "Conference Rooms", "Rosin Paper (Roll)", 224],
    [2, "2025-10-03", "Front Desk", "Appointment Cards", 60],
    [3, "2025-11-12", "Conference Rooms", "Paint Stir Sticks", 46.5],
    [4, "2025-12-03", "Front Desk", "Copy Paper (Case)", 125.97],
    [5, "2025-12-18", "Electrical", "Wire Nuts (Bag)", 42.5],
    [6, "2026-01-09", "Conference Rooms", "Work Gloves, Medium", 179],
    [7, "2026-02-20", "Billing", "File Folders (Box)", 73.75],
    [8, "2026-04-11", "Electrical", "Wire Nuts (Bag)", 42.5],
    [9, "2026-06-30", "Conference Rooms", "Rosin Paper (Roll)", 224],
    [10, "2026-09-25", "Front Desk", "Copy Paper (Case)", 83.98],
  ]);
const ordersArchive = (): AccTable => {
  const t = table("SupplyOrdersArchive", ORDER_FIELDS(), []);
  t.fields[0] = fld.num("OrderID");
  t.pk = ["OrderID"];
  return t;
};

const supplyCosts = (): AccQuery => ({
  name: "Supply Costs",
  type: "Select",
  tables: ["Supplies"],
  cols: [
    { field: "ItemName", table: "Supplies", show: true },
    { field: "Category", table: "Supplies", show: true },
    { field: "Vendor", table: "Supplies", show: true },
    { field: "Quantity", table: "Supplies", show: true },
    { field: "UnitCost", table: "Supplies", show: true },
    { field: "TotalCost: [Quantity]*[UnitCost]", table: "Supplies", show: true, format: "Currency" },
  ],
  saved: true,
});

const ARCHIVE_FIELDS = ["OrderID", "OrderDate", "Department", "ItemName", "TotalCost"];

const module7: Record<string, SimDefinition[]> = {
  "module-7::advanced-query-types": [
    {
      id: "access-id-m7-advanced-query-types-1",
      app: "access",
      title: "Summarize spending and update prices",
      scenario:
        "The office manager wants supply spending laid out with departments down the side and months across the top. Then the medical supplier announces a 5 percent price increase that has to go into the price list.",
      fileName: "Harborline_Supplies.accdb",
      minutes: 8,
      initial: accessDoc({ tables: [deptOrders(), supplies()] }),
      tasks: [
        {
          instruction: "Use the Crosstab Query Wizard on the SupplyOrders table: Department as row headings, OrderMonth as column headings, and the Sum of TotalCost at each intersection. Name the query Spending by Department.",
          hint: "Create › Queries › Query Wizard › Crosstab Query Wizard › OK. Pick Table: SupplyOrders, move Department to the row headings, click OrderMonth for the columns, choose TotalCost and Sum, then type the name and click Finish.",
          steps: [
            dlg("backstage:queryWizard", { wizard: "Crosstab Query Wizard", source: "Table: SupplyOrders", rowHeadings: "Department", columnHeading: "OrderMonth", value: "TotalCost", fn: "Sum", title: "Spending by Department" }),
          ],
        },
        {
          instruction: "Start a new query in Design View on the Supplies table and change it to an update query.",
          hint: "Create › Queries › Query Design, double-click Supplies, then Query Design › Query Type › Update.",
          anyOrder: true,
          steps: [cmd("create.queryDesign"), cmd("query.addTable", "Supplies"), cmd("query.type", "Update")],
        },
        {
          instruction: "For items in the Medical category only, update UnitCost to [UnitCost]*1.05",
          hint: "Add Category and UnitCost to the grid. Type Medical in the Criteria row under Category, and [UnitCost]*1.05 in the Update To row under UnitCost.",
          anyOrder: true,
          steps: [
            addQField("Query1", "Supplies", "Category"),
            addQField("Query1", "Supplies", "UnitCost"),
            qcell("Query1", "Category", "Criteria", '"Jobsite"'),
            qcell("Query1", "UnitCost", "Update To", "[UnitCost]*1.05"),
          ],
        },
        {
          instruction: "Run the update query and confirm the change.",
          hint: "Query Design › Results › Run, then click Yes in the message that asks you to confirm.",
          steps: [cmd("query.run"), cmd("query.execute")],
        },
        {
          instruction: "Save the query as Medical Price Increase.",
          hint: SAVE_HINT,
          steps: [saveAs("Medical Price Increase")],
        },
      ],
    },
    {
      id: "access-id-m7-advanced-query-types-2",
      app: "access",
      title: "Archive last year's orders",
      scenario:
        "The SupplyOrders table has grown slow, and the manager wants orders from before 2026 moved into SupplyOrdersArchive. Action queries cannot be undone, so you back up first and check the records before changing anything.",
      fileName: "Harborline_Supplies.accdb",
      minutes: 9,
      initial: accessDoc({ tables: [oldOrders(), ordersArchive()] }),
      tasks: [
        {
          instruction: "Back up the database before running any action query, keeping the suggested name and folder.",
          hint: "File › Save As › Back Up Database › Save As, then click Save.",
          steps: [dlg("file.saveAs", { format: "Back Up Database", name: "Harborline_Supplies_2026-10-20" })],
        },
        {
          instruction: "Start a new query in Design View on SupplyOrders with the OrderID, OrderDate, Department, ItemName and TotalCost fields.",
          hint: "Create › Queries › Query Design, double-click SupplyOrders, then double-click each of the five fields.",
          anyOrder: true,
          steps: [cmd("create.queryDesign"), cmd("query.addTable", "SupplyOrders"), ...ARCHIVE_FIELDS.map((f) => addQField("Query1", "SupplyOrders", f))],
        },
        {
          instruction: "Show only orders dated before 1/1/2026, and run the query to check exactly which records it selects.",
          hint: "Type <#1/1/2026# in the Criteria row under OrderDate, then Query Design › Results › Run.",
          anyOrder: true,
          steps: [qcell("Query1", "OrderDate", "Criteria", "<#1/1/2026#"), runQuery()],
        },
        {
          instruction: "Turn the query into an append query that adds these records to SupplyOrdersArchive, then run it.",
          hint: "Home › View › Design View. Query Design › Query Type › Append, choose SupplyOrdersArchive, and click OK. Then click Run and choose Yes.",
          steps: [dlg("appendTo", { name: "SupplyOrdersArchive" }), cmd("query.run"), cmd("query.execute")],
        },
        {
          instruction: "With the archive copy made, change the same query to a delete query and run it to remove those orders from SupplyOrders.",
          hint: "Query Design › Query Type › Delete, then Run and choose Yes. Using the same criteria guarantees you delete exactly what you archived.",
          steps: [cmd("query.type", "Delete"), cmd("query.run"), cmd("query.execute")],
        },
        {
          instruction: "Save the query as Archive Old Orders.",
          hint: SAVE_HINT,
          steps: [saveAs("Archive Old Orders")],
        },
      ],
    },
  ],

  "module-7::designing-reports": [
    {
      id: "access-id-m7-designing-reports-1",
      app: "access",
      title: "Turn the supply list into a report",
      scenario:
        "Your first supply report printed 11 pages in entry order with headings only on page one. You rebuild it grouped by category, sorted by item, with totals and page numbers, so the manager can actually use it.",
      fileName: "Harborline_Supplies.accdb",
      minutes: 9,
      initial: accessDoc({ tables: [supplies()], queries: [supplyCosts()] }),
      tasks: [
        {
          instruction: "Create a report from the Supply Costs query in one click.",
          hint: "Click Supply Costs in the Navigation Pane, then Create › Reports › Report.",
          steps: [cmd("create.report", undefined, { requires: { selection: "nav:query:Supply Costs" }, selectHint: "Click Supply Costs in the Navigation Pane first." })],
        },
        {
          instruction: "Group the report by Category.",
          hint: "Report Layout Design › Grouping & Totals › Group & Sort. In the pane at the bottom, click Add a group and choose Category.",
          steps: [cmd("report.addGroup", "Category")],
        },
        {
          instruction: "Within each category, sort the items by ItemName from A to Z.",
          hint: "In the Group, Sort, and Total pane, click Add a sort and choose ItemName.",
          steps: [cmd("report.addSort", "ItemName")],
        },
        {
          instruction: "Add a sum of TotalCost for each category and for the whole report.",
          hint: "Click any value in the TotalCost column, then Report Layout Design › Grouping & Totals › Totals › Sum.",
          steps: [cmd("report.totals", "Sum", { requires: { selection: ctl("Supply Costs", "TotalCost") }, selectHint: "Click the TotalCost column first." })],
        },
        {
          instruction: "Change the report title to Quarterly Supply Report.",
          hint: "Double-click the title at the top of the report, type Quarterly Supply Report, and press Enter.",
          steps: [
            typed("label:Supply Costs.Title", "Quarterly Supply Report", {
              alt: [{ kind: "type", target: "prop:Caption", value: "Quarterly Supply Report", requires: { selection: "ctl:Supply Costs.Title" } }],
            }),
          ],
        },
        {
          instruction: "Number the pages in the Page N of M format at the bottom of each page, centered.",
          hint: "Report Layout Design › Header / Footer › Page Numbers. Choose Page N of M, Bottom of Page [Footer], and Center, then click OK.",
          steps: [dlg("pageNumbers", { format: "Page N of M", position: "Bottom of Page [Footer]", align: "Center" })],
        },
        {
          instruction: "Preview the report, change it to Landscape, and save it as Quarterly Supply Report.",
          hint: "Home › View › Print Preview, then Print Preview › Page Layout › Landscape. Press Ctrl+S, type Quarterly Supply Report, and click OK.",
          anyOrder: true,
          steps: [viewSwitch("Print Preview"), cmd("pageSetup.landscape", undefined, { alt: [{ kind: "dialog", id: "pageSetup", values: { orientation: "Landscape" } }] }), saveAs("Quarterly Supply Report")],
        },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Module 8                                                            */
/* ------------------------------------------------------------------ */

const frontDeskForms = (): AccForm[] => [
  {
    name: "Appointments",
    recordSource: "Appointments",
    layout: "Columnar",
    controls: [
      { id: "Title", kind: "label", caption: "Appointments", section: "Form Header", order: 0, fontSize: 18 },
      ...["AppointmentID", "CustomerID", "EstimatorID", "AppointmentDate", "VisitType", "TripFee"].map((f, i) => ({ id: f, kind: "textbox" as const, source: f, label: f, section: "Detail", order: i + 1 })),
    ],
    saved: true,
    allowAdditions: true,
  },
  {
    name: "Customer Check-In",
    recordSource: "Customers",
    layout: "Columnar",
    controls: [
      { id: "Title", kind: "label", caption: "Customer Check-In", section: "Form Header", order: 0, fontSize: 18 },
      ...["CustomerID", "LastName", "FirstName", "Phone", "LeadSource"].map((f, i) => ({ id: f, kind: "textbox" as const, source: f, label: f, section: "Detail", order: i + 1 })),
    ],
    saved: true,
    allowAdditions: true,
  },
  {
    name: "Front Desk Menu",
    recordSource: "",
    layout: "Columnar",
    controls: [
      { id: "Title", kind: "label", caption: "Front Desk Menu", section: "Form Header", order: 0, fontSize: 18 },
      { id: "cmdMorning", kind: "button", caption: "Start My Day", section: "Detail", order: 1 },
    ],
    saved: true,
  },
];

const STOCK_TOOLS = `Option Compare Database
Option Explicit

Sub CountLowStock()
    Dim db As DAO.Database
    Dim rs As DAO.Recordset
    Dim lowCount As Integer

    Set db = CurrentDb
    Set rs = db.OpenRecordset("SELECT * FROM Supplies")

    lowCount = 0
    Do Until rs.EOF
        ' Count the items below their reorder level here.

        rs.MoveNext
    Loop

    MsgBox lowCount & " items are below reorder level."

    rs.Close
    Set rs = Nothing
    Set db = Nothing
End Sub
`;

const module8: Record<string, SimDefinition[]> = {
  "module-8::macros-and-automation": [
    {
      id: "access-id-m8-macros-and-automation-1",
      app: "access",
      title: "Automate the morning routine",
      scenario:
        "Every morning five front desk staff open the appointments form, filter it to today, and open the check-in form, and one of them keeps forgetting the filter. You turn the routine into a macro behind one button.",
      fileName: "Harborline_Practice.accdb",
      minutes: 9,
      initial: accessDoc({ tables: [customers(), appointments(), estimators()], relationships: apptRelationships(), forms: frontDeskForms() }),
      tasks: [
        {
          instruction: "Create a new macro whose first action opens the Appointments form.",
          hint: "Create › Macros & Code › Macro. In Add New Action, choose OpenForm, then choose Appointments in the Form Name box.",
          steps: [cmd("create.macro"), cmd("macro.addAction", "OpenForm"), typed("marg:Macro1.1.Form Name", "Appointments")],
        },
        {
          instruction: "Add an action that filters the form to today's appointments with the where condition [AppointmentDate]=Date()",
          hint: "In Add New Action, choose ApplyFilter, then type [AppointmentDate]=Date() in Where Condition.",
          steps: [cmd("macro.addAction", "ApplyFilter"), typed("marg:Macro1.2.Where Condition", spaced("[AppointmentDate]=Date()"))],
        },
        {
          instruction: "Add a third action that opens the Customer Check-In form.",
          hint: "In Add New Action, choose OpenForm, then choose Customer Check-In in the Form Name box.",
          steps: [cmd("macro.addAction", "OpenForm"), typed("marg:Macro1.3.Form Name", "Customer Check-In")],
        },
        {
          instruction: "Save the macro as Morning Routine.",
          hint: SAVE_HINT,
          steps: [saveAs("Morning Routine")],
        },
        {
          instruction: "Run the macro to test it.",
          hint: "Macro Design › Tools › Run.",
          steps: [cmd("macro.run")],
        },
        {
          instruction: "Open the Front Desk Menu form in Design View and set the On Click event of the Start My Day button to the Morning Routine macro.",
          hint: "Right-click Front Desk Menu and choose Design View. Click the Start My Day button, open the Property Sheet (F4), and on the Event tab choose Morning Routine in On Click.",
          steps: [
            openIn("form", "Front Desk Menu", "Design View"),
            prop("On Click", "Morning Routine", "ctl:Front Desk Menu.cmdMorning", "Click the Start My Day button first."),
          ],
        },
        {
          instruction: "Save the form, switch to Form View, and click Start My Day.",
          hint: "Press Ctrl+S, then Home › View › Form View, and click the Start My Day button.",
          anyOrder: true,
          steps: [saveObj(), viewSwitch("Form View"), cmd("form.click", "Front Desk Menu.cmdMorning")],
        },
      ],
    },
  ],

  "module-8::introduction-to-vba": [
    {
      id: "access-id-m8-introduction-to-vba-1",
      app: "access",
      title: "Write your first VBA procedures",
      scenario:
        "The manager wants a count of supply items below their reorder level, which means looping through every record. Macros cannot loop, so you finish a VBA procedure a coworker started.",
      fileName: "Harborline_Supplies.accdb",
      minutes: 9,
      initial: accessDoc({ tables: [supplies()], modules: [{ name: "StockTools", code: STOCK_TOOLS, kind: "standard", saved: true }] }),
      tasks: [
        {
          instruction: "Open the Visual Basic Editor and turn on Require Variable Declaration.",
          hint: "Press Alt+F11 (Database Tools › Macro › Visual Basic). In the editor, choose Tools › Options, check Require Variable Declaration, and click OK.",
          steps: [cmd("vba.open"), cmd("file.options", "Require Variable Declaration: Yes")],
        },
        {
          instruction: "Insert a new standard module.",
          hint: "In the editor, choose Insert › Module. Option Explicit appears at the top automatically.",
          steps: [cmd("create.module")],
        },
        {
          instruction: 'In the new module, write a Sub named ShowGreeting that displays the message Supply check starting, then run it.',
          hint: 'Below Option Explicit, type Sub ShowGreeting(), then MsgBox "Supply check starting" on the next line, then End Sub. Click inside the procedure and press F5 (Run › Run Sub/UserForm).',
          steps: [typed("vba:Module1", ["sub showgreeting()", "msgbox", "supply check starting", "end sub"], { match: "all" }), cmd("vba.run", "ShowGreeting")],
        },
        {
          instruction: "Open the StockTools module. Inside the loop of CountLowStock, add 1 to lowCount whenever Quantity is below ReorderLevel, then run CountLowStock.",
          hint: "Double-click StockTools in the Project Explorer. Replace the comment line with If rs!Quantity < rs!ReorderLevel Then, then lowCount = lowCount + 1, then End If. Click inside the procedure and press F5.",
          steps: [
            cmd("vba.module", "StockTools"),
            typed("vba:StockTools", ["if rs!quantity < rs!reorderlevel then", "lowcount = lowcount + 1", "end if"], { match: "all" }),
            cmd("vba.run", "CountLowStock"),
          ],
        },
        {
          instruction: "Switch back to Module1 and save it as Greetings.",
          hint: "Double-click Module1 in the Project Explorer, press Ctrl+S, type Greetings, and click OK.",
          steps: [cmd("vba.module", "Module1"), saveAs("Greetings")],
        },
      ],
    },
  ],
};

export const accessSims: Record<string, SimDefinition[]> = {
  ...module1,
  ...module3,
  ...module4,
  ...module5,
  ...module6,
  ...module7,
  ...module8,
};

