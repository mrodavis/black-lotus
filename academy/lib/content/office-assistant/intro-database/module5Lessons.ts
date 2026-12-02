import { Lesson } from "@/types/lesson";

export const module5Lessons: Lesson[] = [
  {
    slug: "data-validation-rules",
    title: "Data Validation Rules in Access",
    description:
      "Set up validation rules that prevent common data entry errors — enforcing correct date formats, value ranges, required fields, and consistent text patterns.",
    duration: "18 min",
    sections: [
      {
        heading: "Real-World Scenario",
        blocks: [
          {
            type: "callout",
            variant: "info",
            text: "Six months after going live, the Access database at Harborline Builders has developed three recurring problems: the Job Start field contains entries like '01-15-2026', '1/15/26', and 'January 15 2026', all meaning the same date but stored inconsistently. The LeadSource field has 'Neighbor', 'Neighbour', 'Nbr', and 'nbr ref' all meaning the same source. And several appointment records have a blank CustomerID field, making them impossible to link to a customer. This lesson shows you how to lock down the database so these errors cannot happen in the first place.",
          },
        ],
      },
      {
        heading: "Types of Validation in Access",
        blocks: [
          {
            type: "paragraph",
            text: "Access provides three levels of data validation, each catching a different class of error:",
          },
          {
            type: "list",
            items: [
              "Field-level data type enforcement: When you set a field's data type (Date/Time, Number, Currency, Yes/No), Access automatically rejects values that do not match. A Date/Time field will not accept 'N/A' or 'next Tuesday' — Access accepts only entries it recognizes as dates and stores every date internally in one consistent way, regardless of how it was typed.",
              "Field-level Validation Rule: A rule you write in Table Design View that restricts what values are acceptable. For example, a Validation Rule of >=Date() on an AppointmentDate field prevents staff from entering past dates when scheduling future appointments. A rule of Between 1 And 120 on an Age field prevents impossible age values.",
              "Required fields: Setting a field's Required property to Yes in Table Design View means Access will refuse to save the record until that field has a value. CustomerID on the Appointments table should be Required — no appointment should exist without a customer linked to it.",
              "Lookup / Combo Box in forms: Replacing a free-text field with a combo box (dropdown) in a Form is the most effective way to enforce consistency — staff pick from a list of valid values instead of typing. This eliminates the Neighbor vs. Neighbour vs. Nbr problem entirely.",
            ],
          },
        ],
      },
      {
        heading: "Setting a Validation Rule in Table Design View",
        blocks: [
          {
            type: "paragraph",
            text: "Validation rules are set at the table level in Design View, which means they apply regardless of whether data is entered through a form or directly into the table:",
          },
          {
            type: "list",
            items: [
              "Open the table in Design View: Right-click the table in the Navigation Pane and choose Design View. You see the list of fields with their data types.",
              "Select the field you want to validate: Click on the row for the field — for example, DateOfBirth.",
              "In the Field Properties panel at the bottom, find the Validation Rule row: Type the rule. For DateOfBirth, a reasonable rule is <=Date() (date of birth must be today or in the past — a customer cannot be born in the future). For an LeadSource field that must be one of three values: 'Neighbor' Or 'Website' Or 'Home Show'.",
              "Set the Validation Text: In the Validation Text row below Validation Rule, type the message Access should show when the rule is violated. Make it clear and helpful: 'Date of birth must be a past date. Please check the entry.' Staff will see this message in a popup dialog if they enter an invalid value.",
              "Save and test: Press Ctrl+S to save the table design. Access warns that the new rule will be checked against all existing records — click Yes. Then open the table in Datasheet View and try to enter an invalid value to confirm the rule and message work correctly.",
            ],
          },
        ],
      },
      {
        heading: "Required Fields",
        blocks: [
          {
            type: "paragraph",
            text: "A Required field prevents records from being saved without a value — the database equivalent of a mandatory field on a paper form:",
          },
          {
            type: "list",
            items: [
              "Set Required to Yes in Design View: Click the field row (e.g., CustomerID in the Appointments table), and in the Field Properties panel, change the Required property from No to Yes.",
              "Combine with Indexed: For foreign key fields like CustomerID, also set Indexed to Yes (Duplicates OK) to improve query performance. For primary key fields, Access sets Required and No Duplicates automatically.",
              "Test required fields during form design: Required fields that are not visible on a form will cause confusing errors — the form tries to save but fails, and the staff member cannot tell why. Make sure all Required fields are either visible on the form or populated automatically (e.g., a date-stamp field populated by a default value).",
            ],
          },
          {
            type: "tip",
            text: "Set Required to Yes conservatively — only on fields where a blank value is genuinely impossible and always harmful. If there is any real-world scenario where the field might legitimately be empty (e.g., a secondary phone number), leave Required as No. Over-constraining a database frustrates staff and creates workarounds ('N/A' entered as a fake required value) that are worse than the original problem.",
          },
        ],
      },
      {
        heading: "Input Masks for Format Consistency",
        blocks: [
          {
            type: "paragraph",
            text: "An Input Mask is a template that guides staff to enter data in exactly the right format by showing placeholder characters — like a form field pre-formatted with dashes for a phone number:",
          },
          {
            type: "list",
            items: [
              "Open the Input Mask Wizard: In Table Design View, select the PhoneNumber field. In the Field Properties panel, click the Input Mask row and then click the small builder button (...) at the right end of the row.",
              "Choose a mask: The wizard offers common masks — Phone Number (!(999) 000-0000), Zip Code (00000-9999), Social Security Number (000-00-0000). Select Phone Number.",
              "How it works: After the mask is applied, when staff type in the phone number field, the cursor automatically positions inside a pre-formatted template: (___) ___-____. They type only the digits; Access fills in the parentheses and dash automatically.",
              "Storage option: The wizard asks whether to store the formatting characters (parentheses, dashes) in the table. Generally, choose to store them — it makes the data easier to read directly from the table and in reports.",
            ],
          },
          {
            type: "knowledge-check",
            question: "Staff are entering appointment dates in inconsistent formats — some type '4/15/2025' and others type 'April 15 2025'. What is the most effective fix?",
            options: [
              "Add a Validation Rule that rejects any date before 2020",
              "Set the AppointmentDate field data type to Short Text so any format is accepted",
              "Set the AppointmentDate field data type to Date/Time — Access enforces a consistent date format and stores dates consistently regardless of how they are typed",
              "Add a note in the staff handbook asking everyone to use the same format",
            ],
            correctIndex: 2,
          },
        ],
      },
    ],
  },
  {
    slug: "backing-up-data",
    title: "Backing Up and Protecting Your Database",
    description:
      "Protect the database from hardware failure, accidental deletion, and file corruption — with practical backup strategies, file protection, and recovery procedures.",
    duration: "15 min",
    sections: [
      {
        heading: "Real-World Scenario",
        blocks: [
          {
            type: "callout",
            variant: "info",
            text: "Last Tuesday, the workstation used as the shared drive host at Harborline Builders failed to boot after a power outage. The Access database file — containing 18 months of customer appointment records — was stored only on that machine's local hard drive. IT recovered the drive three days later, but the six hours of customer records entered on the day of the failure were corrupted and unreadable. The office manager is now asking what backup system should have been in place to prevent this. This lesson answers that question.",
          },
        ],
      },
      {
        heading: "Why Database Backups Are Critical",
        blocks: [
          {
            type: "paragraph",
            text: "An Access database is a single .accdb file. If that file is lost, corrupted, or deleted, all data in it — every customer record, appointment, billing entry — is gone. Database backup is not optional:",
          },
          {
            type: "list",
            items: [
              "Hardware failure is common and unpredictable — hard drives fail, power surges corrupt files, computers overheat. Any workstation or server can fail without warning. Data stored only on one machine has no redundancy.",
              "Accidental deletion happens: A staff member working in Design View can accidentally delete a table or relationship. A wrong update query can overwrite hundreds of records. Without a recent backup, these mistakes are permanent.",
              "File corruption can occur without obvious warning: An Access database that is not properly closed (e.g., power cut while the file is open) can become partially corrupted. The file may open but produce errors, or simply stop opening at all.",
              "In a construction office, losing the database means losing contracts, schedules, and payment history: New York's SHIELD Act expects reasonable safeguards for private information, and a business that cannot restore its records cannot bill, schedule, or answer a customer. Regular backups are a basic safeguard, not an extra.",
            ],
          },
        ],
      },
      {
        heading: "The Built-In Access Backup Tool",
        blocks: [
          {
            type: "paragraph",
            text: "Access includes a built-in backup command that creates a clean copy of the database file. This is the safest way to back up an Access database because it copies the file while Access handles any open connections cleanly:",
          },
          {
            type: "list",
            items: [
              "With the database open, go to File > Save As. Under Advanced options, choose Back Up Database.",
              "Access suggests a file name with today's date automatically appended: Harborline_Appointments_2025-05-11.accdb. This date-stamped naming convention is excellent — keep it.",
              "Choose the backup destination: Save the backup to a different physical location than the original file — a network drive, an external hard drive, or a cloud storage folder (OneDrive or SharePoint). Never save the backup to the same folder as the original on the same machine.",
              "Access creates a complete copy of the database at that moment, including all tables, queries, forms, reports, and data. The backup file is a full, independent database — if the original is destroyed, you can open the backup directly in Access and resume work.",
            ],
          },
        ],
      },
      {
        heading: "A Practical Backup Schedule",
        blocks: [
          {
            type: "paragraph",
            text: "A backup is only valuable if it is current enough to restore from. Define a backup schedule based on how much data loss is acceptable:",
          },
          {
            type: "list",
            items: [
              "Daily backups for active databases: If staff enter records throughout the day, a backup taken at end of business each day ensures that at most one day of data can be lost. Name daily backups with the date: Harborline_DB_2025-05-11.accdb.",
              "Keep at least two weeks of daily backups: Hard drive corruption is sometimes detected days after it occurs. If you overwrite your only backup with a corrupted file, you have no recovery option. Keep rolling daily backups for at least 14 days before deleting the oldest.",
              "Take an extra backup before any structural change: Before you modify a table's design, change a relationship, or run an update query that will modify many records, take a manual backup first. Label it clearly: Harborline_DB_BeforeSchemaChange_2025-05-11.accdb.",
              "Test your backups: Once a month, open the oldest backup in Access and confirm the tables open and records are readable. A backup that cannot be restored is worthless. Verification is the step most offices skip.",
            ],
          },
          {
            type: "tip",
            text: "Save your backup copies (the files Back Up Database creates) to a OneDrive or SharePoint folder, so a copy survives even if the computer fails. Keep the working database itself where your IT staff tell you to, usually the company's network drive.",
          },
        ],
      },
      {
        heading: "File Protection and Access Control",
        blocks: [
          {
            type: "paragraph",
            text: "Beyond backups, protecting the database from unauthorized access and accidental modification requires file-level and Access-level controls:",
          },
          {
            type: "list",
            items: [
              "Store the database on a network share with appropriate permissions: Only staff who need access to the database file should have read/write permissions on the folder. Staff who only need to view reports should have read-only access to the file.",
              "Use Access passwords for sensitive databases: In Access, go to File > Info > Encrypt with Password. This requires anyone who opens the .accdb file to enter a password. Important: document this password securely. A password-protected database that no one can open is useless.",
              "Split the database into front-end and back-end: For databases accessed by multiple staff simultaneously, database administrators use a 'split' design — the back-end (.accdb file with the tables) stays on the shared network drive, and each staff member has their own front-end (.accdb file with queries, forms, and reports) linked to the shared back-end. This reduces file corruption risk from multiple simultaneous writers.",
            ],
          },
          {
            type: "knowledge-check",
            question: "The Access database file is stored on a single workstation's local hard drive. A staff member accidentally deletes a table and closes the database before anyone notices. There are no backups. What happens?",
            options: [
              "Access automatically keeps a 30-day undo history for tables",
              "The table and all its records are permanently gone with no recovery option",
              "IT can recover the table from the Windows Recycle Bin",
              "Access can rebuild the table from the query definitions",
            ],
            correctIndex: 1,
          },
        ],
      },
    ],
  },
  {
    slug: "records-retention",
    title: "Records Retention in a Construction Office",
    description:
      "Understand how long to keep different types of records, what federal and New York law require, and how to build an organized archiving and deletion process.",
    duration: "18 min",
    sections: [
      {
        heading: "Real-World Scenario",
        blocks: [
          {
            type: "callout",
            variant: "info",
            text: "The office manager at Harborline Builders prints a question from a compliance checklist and sets it on your desk: 'How long must customer job files be retained under federal law? What about billing records? When can we delete them?' The database is growing — five years of records, thousands of customer entries — and the manager wants to know when it is safe to archive or delete old data. This lesson gives you the framework to answer her question.",
          },
        ],
      },
      {
        heading: "What Is Records Retention?",
        blocks: [
          {
            type: "paragraph",
            text: "Records retention refers to the policies and legal requirements that govern how long different types of records must be kept, in what form, and under what access conditions before they can be archived or destroyed:",
          },
          {
            type: "list",
            items: [
              "Retention requirements vary by record type: A job file has different requirements than a payroll record, an injury log, or a vendor invoice. Each type of document has its own retention period, set by a mix of federal law, state law, insurance requirements, and company policy.",
              "Retention is a legal requirement, not a storage preference: Destroying records too early can leave a contractor unable to defend itself in a dispute over the work (the contract and photos no longer exist to show what was agreed and done), in a tax audit (receipts cannot be produced), or in a labor department wage claim (payroll records are gone).",
              "Retention does not mean keeping everything forever: Holding records longer than needed creates its own risk. New York's SHIELD Act expects businesses to dispose of private information within a reasonable time after it is no longer needed for business purposes, and old files full of customer and employee details make any data breach worse.",
            ],
          },
        ],
      },
      {
        heading: "Federal and New York Requirements",
        blocks: [
          {
            type: "paragraph",
            text: "Several laws set minimum periods for the records a New York contractor keeps. These are some of the most common:",
          },
          {
            type: "list",
            items: [
              "Payroll records (New York Labor Law § 195): New York employers must keep true and accurate payroll records for at least six years.",
              "Employment tax records (IRS): Keep them for at least 4 years after the tax is due or paid, whichever is later. Other business tax records are generally kept for 3 years after filing, and longer in some situations.",
              "Injury and illness records (OSHA, 29 CFR 1904.33): Employers who must keep the OSHA 300 Log keep it, the annual summary, and the 301 incident reports for five years after the end of the year they cover.",
              "Form I-9: Keep each employee's I-9 for 3 years after the hire date or 1 year after employment ends, whichever is later.",
              "Contracts and job files: No single law sets a period, but in New York a lawsuit over a contract can generally be brought for six years (CPLR 213), so many contractors keep the contract, change orders, photos, and invoices for at least six years after the job is finished.",
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "Retention rules change and depend on the business. The periods listed here are starting points, not legal advice. Your company's accountant, insurer, and lawyer set the actual policy. As an office assistant, your role is to follow the policy management sets, not to set it yourself.",
          },
        ],
      },
      {
        heading: "Common Record Types and Retention Periods",
        blocks: [
          {
            type: "paragraph",
            text: "A retention schedule for a small New York contractor often looks something like this:",
          },
          {
            type: "list",
            items: [
              "Job files (contract, change orders, permits, inspection results, photos): at least 6 years after the job is finished, longer if a warranty runs longer.",
              "Invoices and payment records: at least 6 years, matching the job files and the tax rules.",
              "Appointment and estimate records: kept with the job file if the customer hired the company; a shorter period, such as 3 years, for estimates that never became jobs.",
              "Payroll records: at least 6 years (New York Labor Law § 195).",
              "OSHA injury logs and incident reports: 5 years after the end of the year they cover.",
              "Vendor contracts and invoices: 6 to 7 years is a common standard, covering tax audit periods.",
            ],
          },
        ],
      },
      {
        heading: "Archiving vs. Deletion",
        blocks: [
          {
            type: "paragraph",
            text: "When records reach the end of their retention period, the company has two options: archive or destroy. These are not interchangeable:",
          },
          {
            type: "list",
            items: [
              "Archiving means moving records to secure, lower-cost storage where they are kept but not used day to day: Old job records might move from the active Access database to a separate archive database, a locked off-site storage unit, or secure long-term cloud storage. Archived records must still be retrievable for legal or tax purposes. They are not deleted.",
              "Destruction means permanently and irreversibly removing records: For paper, that means cross-cut shredding or a professional shredding service. For digital records (database entries, scanned files), it means permanent deletion and confirming that no copies remain, including cloud sync copies and email attachments.",
              "Document every destruction: Keep a destruction log that records what was destroyed, when, by what method, and who authorized it. The log shows that the company followed its own disposal policy.",
            ],
          },
          {
            type: "knowledge-check",
            question: "A customer's last job with Harborline Builders was finished ten years ago. The company keeps job files for 7 years after a job is finished. What is the correct action regarding this customer's records?",
            options: [
              "Delete the records immediately because they are past 7 years",
              "The records may be eligible for destruction, but the office should confirm the policy, check for any open warranty or legal hold, document the destruction, and make sure all backup copies are also removed",
              "Archive the records to an external drive and delete the archive password",
              "Keep the records forever, because there is no limit on how long records can be kept",
            ],
            correctIndex: 1,
          },
        ],
      },
    ],
  },
  {
    slug: "office-data-management-system",
    title: "Building a Complete Office Data Management System",
    description:
      "Put it all together — design a practical, sustainable data management system for a construction office that combines Excel and Access, enforces data quality, and keeps staff efficient.",
    duration: "20 min",
    sections: [
      {
        heading: "Real-World Scenario",
        blocks: [
          {
            type: "callout",
            variant: "info",
            text: "After five modules of learning, you have been asked to summarize your recommendations for the office manager at Harborline Builders in a 'Data Management Plan' — a practical document describing what tools they will use, what data will be managed where, who is responsible for what, and how data quality will be maintained. This lesson walks through the thinking behind a complete, practical system.",
          },
        ],
      },
      {
        heading: "Starting with the Inventory",
        blocks: [
          {
            type: "paragraph",
            text: "Before designing any data management system, catalog what data the company actually has, where it currently lives, and what problems each location creates:",
          },
          {
            type: "list",
            items: [
              "List every type of data the company manages: Customer contact details, estimates and contracts, appointment scheduling, field notes and photos, billing and payments, estimator schedules, payroll, vendor invoices, equipment logs, safety records. Each type has different access requirements, retention rules, and volume characteristics.",
              "Identify where each type currently lives: Is it in a spreadsheet? A dedicated JobTrack system? Paper files? Email? Sticky notes? Many construction offices have data scattered across all of these. The inventory reveals the gaps and redundancies.",
              "Note who accesses each type and how often: Front desk staff access appointment scheduling dozens of times per day. The office manager looks at financial summaries monthly. The billing coordinator runs reports weekly. Access frequency informs tool choice — heavily accessed data needs a more efficient tool than data reviewed once a year.",
            ],
          },
        ],
      },
      {
        heading: "Choosing the Right Tool for Each Data Type",
        blocks: [
          {
            type: "paragraph",
            text: "Not all data belongs in the same tool. A complete data management system uses each tool for what it does best:",
          },
          {
            type: "list",
            items: [
              "Access for multi-user, relational, operational data: Customer registration, appointment scheduling, and billing entries belong in Access because they are updated by multiple staff members simultaneously, they are related to each other (appointments link to customers, billing links to appointments), and they need query and reporting capabilities. Access handles concurrent access with record locking; Excel does not.",
              "Excel for analysis, reporting, and standalone reference data: Monthly summary analysis, year-over-year comparisons, charts for presentations, and reference tables like estimator fee schedules belong in Excel. These are typically used by one or two people, are not updated concurrently, and benefit from Excel's charting and formula capabilities.",
              "SharePoint or network drives for document storage: Signed consent forms, signed contracts, work order letters, and compliance policies are documents — not database records. Store them in organized SharePoint folders or network drive directories, not embedded in the database.",
              "JobTrack for job records: Field documentation (daily logs, photos, change orders, inspection results) belongs in the company's job management system, JobTrack, not in a general-purpose Access database. The Access database handles the office layer; JobTrack handles the field layer.",
            ],
          },
        ],
      },
      {
        heading: "Naming Conventions and Data Standards",
        blocks: [
          {
            type: "paragraph",
            text: "Consistency in how data is entered and stored is the foundation of a usable system. Establish and document standards before staff begin using the system:",
          },
          {
            type: "list",
            items: [
              "Field naming conventions for tables: Use consistent, descriptive names without spaces — CustomerFirstName, DateOfBirth, LeadSourceID. Avoid abbreviations that staff may interpret differently (DOB is fine; AcctTyp is not). Use CamelCase or underscores consistently across all tables.",
              "Controlled vocabulary for categorical fields: Where a field has a limited set of valid values — LeadSource, AppointmentType, EstimatorSpecialty — define the exact list of valid values and enforce them with combo boxes on forms. Document the list. When a new lead source is added, update the list in the source table and the combo box simultaneously.",
              "Date format standards: Access stores dates consistently regardless of input format, but outputs may vary. In reports and forms, set date format properties explicitly (mm/dd/yyyy) so all outputs are consistent. Train staff to enter dates consistently even though Access normalizes them.",
              "Customer name entry standard: Decide whether names are stored as 'DAVIS' or 'Davis' — all caps or title case. All caps is traditional in some older systems; title case is more readable. Pick one and document it. Mixed-case variation within the same database makes sorting and searching unreliable.",
            ],
          },
        ],
      },
      {
        heading: "Roles and Responsibilities",
        blocks: [
          {
            type: "paragraph",
            text: "A data management system is only as good as the people who maintain it. Define explicit roles:",
          },
          {
            type: "list",
            items: [
              "Data entry staff: Front desk personnel who enter customer registrations, schedule appointments, and update records through forms. They should access the database only through the forms designed for their tasks — not directly through Datasheet View.",
              "Report consumers: Office managers and billing coordinators who run saved queries and open saved reports. They need read access to the database but should not have the ability to modify table design.",
              "Database administrator: One designated person (or a small team) who manages the database structure — creating new tables, modifying field definitions, building new queries, and performing backups. In a small company, this may be the office manager with additional training.",
              "Records lead: The person responsible for making sure the retention schedule is followed, destruction is documented, and customer data is protected. In a small company, this is often the office manager.",
            ],
          },
        ],
      },
      {
        heading: "Maintenance and Review Cadence",
        blocks: [
          {
            type: "paragraph",
            text: "A data management system requires ongoing maintenance — it is not a build-once-and-forget project:",
          },
          {
            type: "list",
            items: [
              "Daily: Verify that the automated backup ran (or perform it manually). Confirm the morning appointment schedule loaded correctly. Address any error reports from the previous day.",
              "Weekly: Run the standard weekly reports (estimator schedules, outstanding billing). Review any validation error logs if the system tracks them. Check that all appointment records have a CustomerID (run the Is Null query).",
              "Monthly: Run the monthly summary report and distribute to the office manager. Review data quality — spot-check 20 random records for missing or inconsistent values. Archive monthly backups to long-term storage.",
              "Annually: Review the retention schedule and identify records eligible for archiving or destruction. Review the database structure with the database administrator — are new fields needed? Are any tables no longer relevant? Update the staff data entry training materials if procedures have changed.",
            ],
          },
          {
            type: "callout",
            variant: "success",
            text: "A well-designed data management system becomes invisible over time — staff enter data quickly through clean forms, managers get their reports in seconds, and the company runs efficiently without anyone thinking about the underlying database. Reaching that state requires the investment of thoughtful design, consistent standards, and regular maintenance. Everything in this course has been preparation for building exactly that system.",
          },
          {
            type: "knowledge-check",
            question: "The company is adding a new lead source: a home improvement show it will attend every spring. Which parts of the Access system need to be updated?",
            options: [
              "Nothing. Staff can just start typing the new name in the LeadSource field",
              "Only the data entry form needs updating",
              "The reference table (or list) of valid LeadSource values, the combo box on the customer registration form, and any related reports that filter or group by lead source",
              "The entire database should be rebuilt to accommodate the new source",
            ],
            correctIndex: 2,
          },
        ],
      },
    ],
  },
];
