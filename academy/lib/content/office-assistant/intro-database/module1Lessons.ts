import { Lesson } from "@/types/lesson";

export const module1Lessons: Lesson[] = [
  {
    slug: "what-is-data",
    title: "What Is Data? Understanding Information in the Modern Office",
    description:
      "Define data, understand the difference between raw data and useful information, and recognize why structured data management is foundational to a well-run construction office.",
    duration: "15 min",
    sections: [
      {
        heading: "Real-World Scenario",
        blocks: [
          {
            type: "callout",
            variant: "info",
            text: "Harborline Builders has 1,200 active customers. Their job histories, estimates, billing records, and contact details exist in some combination of paper forms, sticky notes, a spreadsheet, two email inboxes, and a third-party scheduling app. When a customer calls to ask about a past charge, finding the answer takes 15 minutes of searching. When the office needs to know which open jobs are still waiting on a permit, there is no reliable list. This is what unstructured data looks like in practice, and this module explains why it matters and what to do about it.",
          },
        ],
      },
      {
        heading: "Data vs. Information",
        blocks: [
          {
            type: "paragraph",
            text: "The terms 'data' and 'information' are often used interchangeably, but they have distinct meanings that matter in a professional context:",
          },
          {
            type: "list",
            items: [
              "Data is raw facts or observations — numbers, names, dates, codes, and values that have not yet been processed or organized into a meaningful context. '07/22/1978,' 'Rodriguez,' 'Neighbor,' '90210' are data points. Individually, they do not tell you much without context.",
              "Information is data that has been organized, processed, and given context — it answers a question or supports a decision. 'Customer Maria Rodriguez, born July 22, 1978, covered by Neighbor, resides in ZIP 90210, has an appointment on May 20' is information. The same underlying data points now form a complete, actionable picture.",
              "In a construction office, the transformation from raw data to useful information requires structure — a consistent format, a defined place for each piece of information, and a system for retrieving it reliably. Without structure, data becomes noise. With structure, it becomes a powerful operational tool.",
              "Data quality directly affects how the company runs. Inaccurate data (a wrong job address) sends a crew to the wrong house. Missing data (no phone number) prevents customer contact. Duplicate data (the same customer entered twice) creates confusion in records and double-billing. Every professional who enters, maintains, or retrieves data contributes to or degrades the quality of the company's information system.",
            ],
          },
        ],
      },
      {
        heading: "Types of Data in a Construction Office",
        blocks: [
          {
            type: "paragraph",
            text: "Construction offices generate and use several distinct categories of data, each with its own handling requirements and management challenges:",
          },
          {
            type: "list",
            items: [
              "Customer demographic data — name, date of birth, address, phone number, email, emergency contact, and Social Security number. This data changes (people move, change phone numbers) and must be verified at regular intervals. It is the foundation for everything else: billing cannot work without accurate customer identification data.",
              "Job data: the scope of work, cost codes, materials used, inspection results, change orders, and field notes. Estimators and crew leads enter most of it, but office staff often handle the intake data that starts each job record (what the customer needs, who referred them, which estimator visited).",
              "Billing and financial data: estimates and contracts, deposits, invoices and their status, payments received and outstanding balances, and lien waivers from suppliers. This data must reconcile accurately or the company cannot operate financially.",
              "Scheduling and operational data — appointment dates and times, estimator assignments, visit types (new customer vs. follow-up), cancellations, and no-shows. Scheduling data supports customer flow management and estimator productivity analysis.",
              "Administrative data — staff information, vendor contracts, policy documents, and compliance records. This data supports office operations and is subject to its own retention requirements.",
            ],
          },
        ],
      },
      {
        heading: "Why Data Management Matters",
        blocks: [
          {
            type: "paragraph",
            text: "Poor data management has real operational, financial, and legal consequences — and good data management creates concrete competitive and quality advantages:",
          },
          {
            type: "list",
            items: [
              "Operational efficiency — when data is organized and accessible, staff spend less time searching and more time serving customers. A well-managed customer database means any staff member can answer a customer question in seconds rather than minutes.",
              "Cash flow: accurate billing data directly affects payment. An invoice sent with the wrong amount, the wrong customer, or a missing change order gets disputed. Each dispute takes staff time to investigate and correct, and some end in money the company never collects. Clean data is the foundation of steady cash flow.",
              "Compliance and audit readiness: tax authorities, the state labor department, insurers, and building departments all expect records to be kept. A company with organized, complete, retrievable records is ready for an audit at any time. A company with scattered, incomplete records faces real risk when one comes.",
              "Crew safety: accurate notes about a house (asbestos in an older home, a dog in the yard, a gas line by the work area) keep people from getting hurt. Data management is not just an office function. It is a safety issue.",
            ],
          },
        ],
      },
      {
        heading: "Responsible Use",
        blocks: [
          {
            type: "callout",
            variant: "warning",
            text: "Every piece of data you handle in a construction office — entering, modifying, retrieving, or deleting — becomes part of an official record. Careless data entry creates errors that affect customers and the company. Looking at records you have no reason to see breaks company policy and can expose private customer information. Deleting records without authorization can destroy files the company is required to keep. Treat every entry as part of the customer's permanent job file, because it is.",
          },
        ],
      },
      {
        heading: "AI Assist",
        blocks: [
          {
            type: "tip",
            text: "AI Task: Ask an AI assistant: 'Explain the concept of data quality in a construction office and describe the four dimensions of data quality (accuracy, completeness, consistency, and timeliness) with a specific example of how each dimension affects customer care or billing in a small contracting company.' Use the response to evaluate the data quality in one specific data set you work with regularly.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "A customer's record shows two different dates of birth in two different systems. This is an example of which data quality problem?",
            options: [
              "Timeliness — the data is out of date",
              "Completeness — a required field is missing",
              "Consistency — the same data point has different values in different locations",
              "Accuracy — both entries are wrong",
            ],
            correctIndex: 2,
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Conduct a data quality assessment of a real or practice data set.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Create a Word table with 5 columns: Data Type, Example Value, Accuracy Issue?, Completeness Issue?, Consistency Issue?. Fill in 8 rows using fictional customer data you create — deliberately include at least 3 rows with data quality problems.",
          "For each problem row, write a one-sentence description of the problem and its potential consequence (disputed invoice, customer contact failure, duplicate record, etc.).",
          "Write a 2-paragraph Data Quality Summary as if reporting to your supervisor: describe what you found in the data and recommend two specific process improvements that would prevent the most common errors going forward.",
          "Save as 'DataQualityAssessment_[YourName].docx' and export as PDF.",
        ],
      },
      {
        type: "callout",
        variant: "success",
        text: "Deliverable: Submit your Data Quality Assessment PDF to your instructor. It will be evaluated on whether your identified problems are realistic, whether your consequences are accurate, and whether your recommendations are specific and actionable. This is the kind of analysis an office manager would ask a trusted office assistant to perform.",
      },
    ],
  },

  {
    slug: "types-of-office-records",
    title: "Types of Office Records and How They Are Used",
    description:
      "Map the categories of records a construction office creates and manages — and understand the flow of data between them that makes the practice run.",
    duration: "15 min",
    sections: [
      {
        heading: "Real-World Scenario",
        blocks: [
          {
            type: "callout",
            variant: "info",
            text: "A new customer, James Whitfield, calls to schedule his first appointment at Harborline Builders. From that single phone call, data flows through scheduling, customer registration, the estimate visit, the estimator's notes, the contract, permits, billing, and follow-up communications. Each step creates a new record, and each record depends on data from the previous one. Understanding this flow is essential for understanding why accurate data entry at the front desk affects every other department.",
          },
        ],
      },
      {
        heading: "Customer Records: The Foundation",
        blocks: [
          {
            type: "paragraph",
            text: "Customer records are the central data category in a contracting company — all other records connect to them in some way:",
          },
          {
            type: "list",
            items: [
              "The customer master record captures the details that stay the same across every job: full name, property address, phone, email, a second contact, and how the customer found the company. This record is created once, the first time the customer calls, and updated whenever information changes. It is the anchor that every job, billing, and scheduling record links to.",
              "The job file accumulates over time. It holds the estimate, the signed contract, change orders, permits, inspection results, photos, and field notes. The job file is the record of exactly what work was promised and done, and it must be accurate, complete, and retrievable for as long as the company is required to keep it.",
              "Visit records document each trip to the house: what happened on a specific date, who went, what was measured and what was done. Each visit record links to the customer master record (who) and can generate an invoice line (what work, at what cost).",
            ],
          },
        ],
      },
      {
        heading: "Billing and Financial Records",
        blocks: [
          {
            type: "paragraph",
            text: "Billing records document the money that moves between the company, the customer, and sometimes the customer's insurance company for each job:",
          },
          {
            type: "list",
            items: [
              "Invoices are billing documents sent to the customer. They include the customer's name and job address, the dates of work, the cost codes for each part of the job, and any change orders. When storm damage is covered by the homeowner's insurance, the invoice may also carry the insurance claim number. An invoice is the record of what was billed, to whom, when, and for how much, and keeping invoices straight is one of the most data-heavy jobs in a construction office.",
              "Payment records show what was paid against each invoice, by whom, and when, along with deposits and any adjustments. Posting payments to the billing system accurately is essential. A missed payment or a wrong adjustment compounds over time into large gaps in the books.",
              "Customer financial records track amounts owed and paid by the customer — trip fees collected at the time of service, outstanding balances, payment plans, and write-offs. Keeping these records current is both a financial and customer relations function.",
            ],
          },
        ],
      },
      {
        heading: "Scheduling and Operational Records",
        blocks: [
          {
            type: "paragraph",
            text: "Scheduling data is one of the highest-volume data categories in a front desk role, and it feeds directly into job and billing records:",
          },
          {
            type: "list",
            items: [
              "Appointment records link a customer, an estimator, a date and time, and a visit type — each appointment record should capture enough information to prepare for the visit (reason for visit, whether the customer is new or established, permit verification status). When appointments are rescheduled or canceled, those changes should be recorded with reasons — this data helps the practice analyze no-show rates and optimize scheduling.",
              "Estimator schedules define when each estimator is available, how long each appointment type should be, and which appointment types each estimator sees. When scheduling conflicts arise, it is usually because estimator schedule data is not being respected or is outdated. Keeping schedule templates accurate prevents double-booking and customer wait-time problems.",
              "Work order records track work handed to a subcontractor, such as an electrician or plumber. Work orders must be documented so the project manager knows the outcome and so the subcontractor's bill can be checked against what was ordered.",
            ],
          },
        ],
      },
      {
        heading: "Responsible Use",
        blocks: [
          {
            type: "callout",
            variant: "warning",
            text: "Understanding which records you are authorized to access, create, modify, and delete is as important as understanding the records themselves. Your role at Harborline Builders defines your data access scope. Opening billing records if you are a scheduling coordinator, or payroll records if you are a billing clerk, may be outside your authorized scope even if the systems technically allow it. Always stay within your authorized data scope — and if you are ever uncertain whether you are authorized to access a particular record, ask your supervisor before accessing it.",
          },
        ],
      },
      {
        heading: "AI Assist",
        blocks: [
          {
            type: "tip",
            text: "AI Task: Ask an AI assistant: 'Create a data flow diagram description for a new customer at a small construction company. Starting from the phone call to schedule an estimate, trace exactly what data is created at each step, what system it is entered into, and how it connects to the previous and next step. Cover scheduling, registration, the estimate visit, the contract, permits, billing, and payment posting.' Draw a simple flowchart based on the response.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "A billing clerk cannot match a customer's payment because the job address in the billing system does not match the address on the invoice. Which record category most likely contains the source of the error?",
            options: [
              "The job file, because the field notes have the wrong address",
              "The customer master record, because the address was entered incorrectly when the customer first called",
              "The scheduling record — the appointment type is wrong",
              "The work order record — the requesting estimator entered the wrong customer",
            ],
            correctIndex: 1,
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Map the data flow for a customer visit at Harborline Builders.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Create a table in Word with 4 columns: Step in Customer Visit, Record Type Created, Key Data Entered, Who Enters It. Fill in rows for: Phone scheduling, Estimate visit, Signed contract, Permit application, Job completion, Invoice, Payment posting.",
          "For each row, identify one specific data field that, if entered incorrectly, would cause a problem downstream (e.g., a wrong job address on the contract puts the wrong address on the permit application).",
          "Write a paragraph describing which record type you consider most critical to get right and why — use a specific example from the table to support your reasoning.",
          "Save the completed document as 'CustomerDataFlow_[YourName].docx'.",
        ],
      },
      {
        type: "callout",
        variant: "success",
        text: "Deliverable: Submit your data flow table and explanatory paragraph to your instructor. This exercise demonstrates that you understand how data flows through a practice — a mental model that makes every data entry decision more intentional and accurate.",
      },
    ],
  },

  {
    slug: "database-concepts",
    title: "From Paper to Digital: How Databases Organize Data",
    description:
      "Learn the core concepts of database design — tables, records, fields, data types, and relationships — that underlie every digital data management system.",
    duration: "20 min",
    sections: [
      {
        heading: "Real-World Scenario",
        blocks: [
          {
            type: "callout",
            variant: "info",
            text: "A physical filing cabinet at Harborline Builders holds customer charts organized by last name. Each chart is a folder (record) containing multiple forms (fields). The cabinet itself is organized by a consistent system (table structure). The job files retention schedule tells you how long to keep each chart (data management policy). This physical filing system is actually an excellent analog for understanding how a database works — and this lesson makes that connection explicit.",
          },
        ],
      },
      {
        heading: "Tables, Records, and Fields",
        blocks: [
          {
            type: "paragraph",
            text: "The fundamental building blocks of any database are tables, records, and fields — understanding these three concepts unlocks all the rest of database theory:",
          },
          {
            type: "list",
            items: [
              "A table is a collection of related data organized in rows and columns — like a spreadsheet, but with strict rules about what data goes in each column. A 'Customers' table contains one entry per customer. An 'Appointments' table contains one entry per appointment. Each table stores one type of entity consistently, and all rows in the table have the same structure.",
              "A record is one complete entry in a table — one row. In the Customers table, a record is all the information for one customer: their ID, name, phone number, address, and lead source. In the Appointments table, a record is one appointment: the appointment ID, the customer it belongs to, the estimator, the date, and the visit type.",
              "A field is one piece of information in a record — one column. In the Customers table, fields include: CustomerID, FirstName, LastName, DateOfBirth, Phone, AccountNo. Each field has a name (which tells you what information it holds) and a data type (which tells the database what kind of data is allowed in that field).",
              "Data types define what kind of data can go in a field — Text (for names and addresses), Number (for IDs and quantities), Date/Time (for dates of birth and appointment dates), Currency (for payment amounts), and Yes/No (for true/false values like 'Is active customer?'). Using the correct data type is critical: storing dates as text makes date calculations impossible. Storing numbers as text prevents arithmetic. Data type decisions made at the table design stage affect everything the database can do.",
            ],
          },
        ],
      },
      {
        heading: "Primary Keys and Unique Identification",
        blocks: [
          {
            type: "paragraph",
            text: "Every table needs a way to uniquely identify each record — this is the role of the primary key:",
          },
          {
            type: "list",
            items: [
              "A primary key is a field (or combination of fields) whose value is unique for every record in the table — no two records can have the same primary key value, and the primary key field cannot be empty (null). In the Customers table, the CustomerID field serves as the primary key. Even if two customers are named Maria Rodriguez with the same date of birth, their CustomerIDs are different.",
              "Auto-number (AutoNumber) primary keys are generated automatically by the database — each new record gets the next sequential number (1, 2, 3...) without any user input. This is the most common and reliable approach for primary keys in construction office databases because it completely removes the risk of duplicate or missing key values.",
              "Natural keys vs. surrogate keys — a natural key uses a real-world identifier that is naturally unique (like a phone number or an email address). A surrogate key is a system-generated identifier with no real-world meaning (like an auto-number CustomerID). In customer databases, auto-number surrogate keys are preferred for primary keys. Phone numbers and emails change, and two people can share them. The surrogate key is stable.",
            ],
          },
        ],
      },
      {
        heading: "Relationships Between Tables",
        blocks: [
          {
            type: "paragraph",
            text: "The real power of a database over a single spreadsheet is the ability to relate tables to each other — answering questions that span multiple data categories:",
          },
          {
            type: "list",
            items: [
              "A relationship connects records in one table to records in another using a shared field — typically the primary key of one table appearing as a field (called the foreign key) in another table. In the Appointments table, the CustomerID field is a foreign key that refers to the CustomerID primary key in the Customers table. This link means every appointment record knows which customer it belongs to.",
              "One-to-many is the most common relationship type — one customer can have many appointments, but each appointment belongs to exactly one customer. The 'one' side has the primary key (Customers.CustomerID), and the 'many' side has the foreign key (Appointments.CustomerID). This relationship structure prevents data redundancy: customer contact information is stored once in the Customers table, not repeated in every appointment record.",
              "Referential integrity is a database rule that enforces valid relationships — it prevents you from creating an appointment record that refers to a customer ID that does not exist in the Customers table, and prevents you from deleting a customer who has existing appointment records. This rule keeps data consistent and prevents 'orphaned' records (appointments with no valid customer).",
            ],
          },
        ],
      },
      {
        heading: "Responsible Use",
        blocks: [
          {
            type: "callout",
            variant: "warning",
            text: "Database design decisions made at the outset are difficult and expensive to change after data has been entered. If you are involved in designing or modifying a practice database — even a simple Access database — take the time to think through the structure carefully before entering data. A field added later can require updating thousands of existing records. A relationship defined incorrectly can cascade errors across the entire database. When in doubt, consult with your supervisor or IT before making structural changes to a production database.",
          },
        ],
      },
      {
        heading: "AI Assist",
        blocks: [
          {
            type: "tip",
            text: "AI Task: Ask an AI assistant: 'Design the table structure for a simple customer management database for a small construction company. For each table, list: table name, fields, data type for each field, and the primary key. Then describe the relationships between the tables. Include at minimum: Customers, Appointments, Estimators, and Lead Sources tables.' Review the design and identify how it would prevent the data quality problems you analyzed in the first lesson.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "In a construction office database, the Appointments table has a CustomerID field that refers to the Customers table. What is the CustomerID in the Appointments table called?",
            options: [
              "Primary key — it uniquely identifies each appointment",
              "Foreign key — it is a reference to the primary key of the Customers table",
              "Index field — it speeds up searches on the appointments table",
              "Auto-number — it is automatically assigned by the database",
            ],
            correctIndex: 1,
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Design a database structure for Harborline Builders on paper before building it in a computer system.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "On paper or in Word, design three tables for Harborline Builders: Customers, Appointments, and Estimators. For each table, list all fields, their data types, and identify the primary key.",
          "Draw the relationships between the three tables with arrows showing which field connects to which. Label each relationship as 'one-to-many' and note which side is 'one' and which is 'many.'",
          "Identify one potential data quality problem your design prevents (compared to storing all data in a single spreadsheet) and explain why the relational structure prevents it.",
          "Write a brief justification (2–3 sentences) for why you chose auto-number vs. natural key for each table's primary key.",
        ],
      },
      {
        type: "callout",
        variant: "success",
        text: "Deliverable: Submit your table designs, relationship diagram, data quality observation, and primary key justification to your instructor. This paper design is exactly the kind of planning exercise database professionals complete before building any real system — thinking before building prevents costly mistakes.",
      },
    ],
  },

  {
    slug: "excel-vs-access",
    title: "Choosing the Right Tool: Excel vs. Microsoft Access",
    description:
      "Understand when to use Excel and when to use Access for office data management — making the right tool choice at the start prevents significant rework later.",
    duration: "15 min",
    sections: [
      {
        heading: "Real-World Scenario",
        blocks: [
          {
            type: "callout",
            variant: "info",
            text: "The front desk team at Harborline Builders tracks customer appointment data in Excel. It works fine with 200 customers. But as the practice grows to 800 customers with 60+ appointments per day, the spreadsheet becomes unwieldy — it crashes, data validation is impossible, and multiple staff cannot edit it simultaneously without creating conflicts. Your supervisor is asking whether to continue improving the spreadsheet or move to Access. This lesson gives you the framework to make that recommendation.",
          },
        ],
      },
      {
        heading: "What Excel Is Best For",
        blocks: [
          {
            type: "paragraph",
            text: "Excel is the right tool for a specific category of data tasks — and forcing it to do more than it is designed for creates problems:",
          },
          {
            type: "list",
            items: [
              "Excel is ideal for analysis, calculation, and reporting — when you need to sum, average, chart, or analyze a set of data, Excel's formula engine and charting tools are unmatched. A monthly expense summary, an estimator productivity analysis, or a budget variance report are all appropriate Excel use cases.",
              "Excel works well for small, single-user data sets — up to a few thousand rows where one person is responsible for the data and no complex relational structure is needed. A personal log of mileage, a list of vendor contacts, or a reference table of procedure codes are all manageable in Excel.",
              "Excel is appropriate for temporary or exploratory data work — if you are analyzing data once to answer a specific question and do not need a long-term, maintained data system, Excel is faster to set up than a formal database.",
              "Excel is the output format for reports generated from databases — even when Access or a job management system system is the primary data source, Excel is often the final format for reports that managers review, because of Excel's superior charting, formatting, and distribution capabilities.",
            ],
          },
        ],
      },
      {
        heading: "Where Excel Struggles and Access Excels",
        blocks: [
          {
            type: "paragraph",
            text: "Excel starts to show limitations when data grows beyond certain scales or requires features that a proper database provides natively:",
          },
          {
            type: "list",
            items: [
              "Multiple related data categories — Excel handles one flat table well but creating relationships between multiple tables is clunky and error-prone. When your data has customers, appointments, estimators, and jobs that all need to connect, Access (or another relational database) is the right tool.",
              "Multi-user access — multiple people trying to edit the same Excel file simultaneously creates version conflicts and file corruption risk. Access databases support multi-user access with record-level locking, allowing multiple staff members to enter data simultaneously without conflict.",
              "Data validation and enforcement — Excel can apply data validation rules, but they are easily overridden and do not enforce referential integrity. Access enforces data type rules, referential integrity, and input masks at the database level, preventing a wide category of data entry errors that Excel cannot stop.",
              "Large data volumes — Excel has a hard row limit of 1,048,576 rows, and performance degrades significantly well before that limit for complex files. For a practice with hundreds of thousands of billing records over several years, Excel is not viable. Access handles millions of records efficiently, and enterprise-level databases (SQL Server, Oracle) handle billions.",
              "Custom data entry forms and reports — Access includes form and report designers that create professional, staff-friendly data entry interfaces and formatted printed reports without requiring any programming. Creating a custom form in Excel requires VBA macros, which are complex and fragile. Access forms are simpler to build and more reliable.",
            ],
          },
        ],
      },
      {
        heading: "A Decision Framework",
        blocks: [
          {
            type: "paragraph",
            text: "Use these questions to choose between Excel and Access for a new data management task:",
          },
          {
            type: "list",
            items: [
              "How many records will this grow to? Under 5,000: Excel may work. Over 5,000 or growing continuously: Access or a purpose-built system.",
              "Will multiple people enter data simultaneously? If yes: Access. If one person maintains the data: Excel may work.",
              "Does the data involve multiple related entities (customers + appointments + estimators + jobs)? If yes: Access. If one flat table: Excel.",
              "Do you need custom forms to guide data entry? If yes: Access. If the raw grid is acceptable: Excel.",
              "Is this for analysis and reporting on existing data, or for ongoing data collection? Analysis and reporting: Excel. Ongoing data collection: Access (or an integrated system).",
              "Do you need to enforce data quality rules that cannot be bypassed? If yes: Access. If basic validation is enough: Excel.",
            ],
          },
        ],
      },
      {
        heading: "Responsible Use",
        blocks: [
          {
            type: "callout",
            variant: "warning",
            text: "Never store private customer information in a personal Excel file on your own C: drive or personal cloud storage, whichever tool you think is right. Any file that holds customer details must live on the company's secure, backed-up, access-controlled systems. Excel vs. Access is a separate question from where files are stored and how they are secured. New York's SHIELD Act expects businesses to use reasonable safeguards for customer data, whatever the tool.",
          },
        ],
      },
      {
        heading: "AI Assist",
        blocks: [
          {
            type: "tip",
            text: "AI Task: Ask an AI assistant: 'For each of the following scenarios in a construction office, recommend Excel or Microsoft Access and explain why in 2–3 sentences: (1) A monthly expense report for the office manager. (2) A database tracking 2,000 customers, their appointments, and their jobs. (3) A one-time analysis of which estimators visited the most customers last quarter. (4) A system where three front desk staff simultaneously enter customer registrations. (5) A simple list of vendor phone numbers for reference.' Review the recommendations and compare them to your own intuition.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Harborline Builders needs a system where three front desk staff can simultaneously enter customer registrations, and data must be validated to prevent wrong date formats and missing required fields. Which tool is most appropriate?",
            options: [
              "Excel — it is more familiar to staff and easier to use",
              "Microsoft Access — it supports multi-user access and enforces data validation at the database level",
              "A Word document — it is the most flexible format",
              "Email — it creates a record of each entry automatically",
            ],
            correctIndex: 1,
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Complete a tool selection analysis for three real or hypothetical data management scenarios.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "For each of the following scenarios, write a recommendation (Excel or Access) and a 3-sentence justification: (A) A list of 50 vendor phone numbers and contact names for the front desk reference binder. (B) A customer appointment database that tracks 1,500 customers across 4 estimators with 80 appointments per day. (C) A one-time quarterly billing summary showing total revenue by type of job.",
          "For scenario B, sketch the table structure you would recommend (on paper or in Word): which tables, what fields, and how they relate.",
          "Write a one-paragraph recommendation memo to your supervisor explaining which scenarios require Access and which can stay in Excel — with clear, non-technical reasoning an office manager would find persuasive.",
          "Save as 'ToolSelectionAnalysis_[YourName].docx'.",
        ],
      },
      {
        type: "callout",
        variant: "success",
        text: "Deliverable: Submit your tool selection analysis, table sketch, and recommendation memo to your instructor. This exercise demonstrates that you can make informed, justified data management decisions — the kind of judgment a supervisor relies on when planning data systems.",
      },
    ],
  },
];
