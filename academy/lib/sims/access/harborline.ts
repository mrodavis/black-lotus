import type { AccTable } from "@/components/sim/apps/access/types";
import { fld, table } from "@/components/sim/apps/access/simkit";

/*
 * Sample data for the Access practice sims: Harborline Builders, a
 * fictional Freeport contractor. Every person, phone number (555-01xx) and
 * account number here is invented.
 */

export const PHONE_MASK = '!\\(999") "000\\-0000;0;_';

/** Estimators: EstimatorID, LastName, FirstName, Specialty. */
export const estimators = (): AccTable =>
  table(
    "Estimators",
    [fld.auto("EstimatorID"), fld.text("LastName", 50, { required: true }), fld.text("FirstName", 50), fld.text("Specialty", 50)],
    [
      [1, "Walsh", "Karen", "Kitchens & Baths"],
      [2, "Rivera", "Daniel", "Basements"],
      [3, "Okafor", "Emeka", "Decks & Porches"],
      [4, "Chen", "Lisa", "Roofing & Siding"],
    ],
  );

const CUSTOMER_ROWS: (string | number | boolean)[][] = [
  [1001, "Rodriguez", "Maria", "1985-03-14", "(516) 555-0142", "Freeport", "Neighbor", "NBR448120", true],
  [1002, "Thompson", "James", "1972-11-02", "(516) 555-0177", "Baldwin", "Website", "WEB300915", true],
  [1003, "Nguyen", "Linh", "1990-07-21", "(516) 555-0103", "Freeport", "Home Show", "HSH771204", true],
  [1004, "Patel", "Priya", "1968-01-30", "(516) 555-0188", "Merrick", "Neighbor", "NBR559301", true],
  [1005, "Delgado", "Rosa", "1955-09-09", "(516) 555-0121", "Freeport", "Home Show", "HSH118842", true],
  [1006, "Kim", "Daniel", "1999-04-17", "(516) 555-0135", "Merrick", "Website", "WEB442210", true],
  [1007, "Brooks", "Tanya", "1981-12-05", "(516) 555-0164", "Freeport", "Neighbor", "NBR660173", false],
  [1008, "Haddad", "Omar", "1977-06-28", "(516) 555-0110", "Baldwin", "Website", "WEB129904", true],
  [1009, "Fischer", "Anna", "1963-02-11", "(516) 555-0199", "Oceanside", "Home Show", "HSH904417", true],
  [1010, "Mensah", "Kwame", "1994-08-03", "(516) 555-0156", "Hempstead", "Neighbor", "NBR237765", true],
  [1011, "Russo", "Gina", "1988-10-26", "(516) 555-0148", "Freeport", "Website", "WEB875520", true],
  [1012, "Clarke", "Devon", "2001-05-19", "(516) 555-0182", "Baldwin", "Neighbor", "NBR318846", true],
];

/**
 * Customers: CustomerID, LastName, FirstName, DateOfBirth, Phone, City,
 * LeadSource, AccountNo, IsActiveCustomer.
 */
export const customers = (opts: { phoneMask?: boolean } = {}): AccTable =>
  table(
    "Customers",
    [
      fld.auto("CustomerID"),
      fld.text("LastName", 50, { required: true }),
      fld.text("FirstName", 50, { required: true }),
      fld.date("DateOfBirth", { required: true }),
      fld.text("Phone", 14, opts.phoneMask ? { inputMask: PHONE_MASK } : {}),
      fld.text("City", 30),
      fld.text("LeadSource", 50),
      fld.text("AccountNo", 15),
      fld.yes("IsActiveCustomer", { defaultValue: "Yes" }),
    ],
    CUSTOMER_ROWS,
  );

/** Visit types used across the appointment data. */
export const VISIT_TYPES = ["Yearly Checkup", "Follow-Up", "Repair Call", "New Customer", "Design Consult"];

const APPT_ROWS: (string | number | null)[][] = [
  // AppointmentID, CustomerID, EstimatorID, AppointmentDate, VisitType, TripFee, BilledDate
  [1, 1001, 1, "2026-09-02", "Yearly Checkup", 25, "2026-09-03"],
  [2, 1002, 2, "2026-09-03", "Follow-Up", 40, "2026-09-04"],
  [3, 1003, 1, "2026-09-08", "Repair Call", 0, null],
  [4, 1004, 4, "2026-09-09", "Design Consult", 50, "2026-09-10"],
  [5, 1005, 2, "2026-09-11", "Follow-Up", 0, null],
  [6, 1006, 3, "2026-09-15", "New Customer", 30, "2026-09-16"],
  [7, 1008, 1, "2026-09-17", "Repair Call", 40, null],
  [8, 1009, 4, "2026-09-22", "Follow-Up", 0, "2026-09-23"],
  [9, 1010, 2, "2026-09-24", "Yearly Checkup", 25, null],
  [10, 1011, 1, "2026-09-29", "Follow-Up", 40, "2026-09-30"],
  [11, 1001, 2, "2026-10-01", "Follow-Up", 25, "2026-10-02"],
  [12, 1012, 3, "2026-10-05", "Repair Call", 25, null],
  [13, 1003, 1, "2026-10-07", "Follow-Up", 0, null],
  [14, 1004, 4, "2026-10-13", "Follow-Up", 50, null],
  [15, 1002, 2, "2026-10-20", "Design Consult", 40, null],
  [16, 1006, 1, "2026-10-20", "Yearly Checkup", 30, null],
];

/** Appointments: AppointmentID, CustomerID, EstimatorID, AppointmentDate, VisitType, TripFee, BilledDate. */
export const appointments = (): AccTable =>
  table(
    "Appointments",
    [
      fld.auto("AppointmentID"),
      fld.num("CustomerID", { required: true, indexed: "Yes (Duplicates OK)" }),
      fld.num("EstimatorID", { indexed: "Yes (Duplicates OK)" }),
      fld.date("AppointmentDate", { required: true }),
      fld.text("VisitType", 30),
      fld.cur("TripFee"),
      fld.date("BilledDate"),
    ],
    APPT_ROWS,
  );

/** The usual relationships: Customers and Estimators to Appointments, integrity enforced. */
export const apptRelationships = () => [
  { table: "Customers", field: "CustomerID", relatedTable: "Appointments", relatedField: "CustomerID", enforce: true, cascadeUpdate: false, cascadeDelete: false, join: 1 as const },
  { table: "Estimators", field: "EstimatorID", relatedTable: "Appointments", relatedField: "EstimatorID", enforce: true, cascadeUpdate: false, cascadeDelete: false, join: 1 as const },
];

const SUPPLY_ROWS: (string | number)[][] = [
  // ItemID, ItemName, Category, Quantity, UnitCost, ReorderLevel, Vendor, OrderDate
  [1, "Work Gloves, Medium", "Jobsite", 12, 8.95, 20, "Brightline Supply", "2026-08-14"],
  [2, "Work Gloves, Large", "Jobsite", 25, 8.95, 20, "Brightline Supply", "2026-09-02"],
  [3, "Drywall Screws (5 lb)", "Jobsite", 40, 6.5, 30, "Brightline Supply", "2026-09-18"],
  [4, "Wood Shims (Bundle)", "Jobsite", 18, 4.25, 25, "Brightline Supply", "2026-07-22"],
  [5, "Rosin Paper (Roll)", "Jobsite", 9, 22.4, 10, "Builders Source", "2026-06-30"],
  [6, "Paint Stir Sticks", "Jobsite", 30, 3.1, 15, "Builders Source", "2025-11-12"],
  [7, "Copy Paper (Case)", "Office", 6, 41.99, 4, "Metro Office Supply", "2026-09-25"],
  [8, "Printer Toner", "Office", 2, 89.5, 3, "Metro Office Supply", "2026-05-08"],
  [9, "Appointment Cards", "Office", 15, 12, 5, "Metro Office Supply", "2025-12-03"],
  [10, "File Folders (Box)", "Office", 7, 14.75, 5, "Metro Office Supply", "2026-03-19"],
  [11, "Disinfectant Wipes", "Cleaning", 10, 7.8, 12, "CleanPro", "2026-09-09"],
  [12, "Hand Sanitizer", "Cleaning", 22, 5.6, 10, "CleanPro", "2026-08-01"],
  [13, "Paper Towels (Case)", "Cleaning", 3, 28, 4, "CleanPro", "2025-10-15"],
  [14, "Wire Nuts (Bag)", "Electrical", 50, 0.85, 40, "Brightline Supply", "2026-04-11"],
];

/** Supplies: ItemID, ItemName, Category, Quantity, UnitCost, ReorderLevel, Vendor, OrderDate. */
export const supplies = (): AccTable =>
  table(
    "Supplies",
    [
      fld.auto("ItemID"),
      fld.text("ItemName", 60, { required: true }),
      fld.text("Category", 20, { defaultValue: '"Jobsite"' }),
      fld.num("Quantity", { required: true, validationRule: ">=0", validationText: "Quantity cannot be negative." }),
      fld.cur("UnitCost"),
      fld.num("ReorderLevel"),
      fld.text("Vendor", 50),
      fld.date("OrderDate"),
    ],
    SUPPLY_ROWS,
  );

/** Estimators with prefixed names, for queries that also show customer names: EstimatorID, EstimatorLastName, EstimatorFirstName, Specialty. */
export const estimatorsP = (): AccTable =>
  table(
    "Estimators",
    [fld.auto("EstimatorID"), fld.text("EstimatorLastName", 50, { required: true }), fld.text("EstimatorFirstName", 50), fld.text("Specialty", 50)],
    [
      [1, "Walsh", "Karen", "Kitchens & Baths"],
      [2, "Rivera", "Daniel", "Basements"],
      [3, "Okafor", "Emeka", "Decks & Porches"],
      [4, "Chen", "Lisa", "Roofing & Siding"],
    ],
  );

const EMAIL = (first: string, last: string) => `${first[0].toLowerCase()}${last.toLowerCase()}@example.com`;

/**
 * Customers as the registration lessons name them: CustomerID, CustomerFirstName,
 * CustomerLastName, DateOfBirth, PhoneNumber, Email, LeadSource, PrimaryEstimatorID.
 */
export const customersReg = (): AccTable =>
  table(
    "Customers",
    [
      fld.auto("CustomerID"),
      fld.text("CustomerFirstName", 50, { required: true }),
      fld.text("CustomerLastName", 50, { required: true }),
      fld.date("DateOfBirth", { required: true }),
      fld.text("PhoneNumber", 14),
      fld.text("Email", 80),
      fld.text("LeadSource", 50),
      fld.num("PrimaryEstimatorID"),
    ],
    CUSTOMER_ROWS.map((r, i) => [r[0], r[2], r[1], r[3], r[4], EMAIL(String(r[2]), String(r[1])), r[6], (i % 4) + 1]),
  );
