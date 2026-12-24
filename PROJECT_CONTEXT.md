# The Providers – Book Ordering Website

## 1. Project Overview

The Providers is a real-world book-ordering website being developed as part of the Software Project Management (SPM) course at the University of Engineering and Technology (UET), Lahore, Fall 2026.

The project follows PMI Kickoff Agile documentation practices and Scrum of Scrums (SoS) methodology.

The objective is to develop a responsive, user-friendly and commercially deployable website that allows customers to browse school books from different publishers, search and filter the catalogue, manage a shopping cart and submit orders through WhatsApp.

The website is intended to reduce the client's manual effort in collecting and processing customer orders.

## 2. Project Information

- Project Name: The Providers – Book Ordering Website
- Client: The Providers, Lahore, Pakistan
- Client Representative: Kamran Baig
- Course: Software Project Management
- University: UET Lahore
- Semester: Fall 2026
- Product Owner and Course Instructor: Dr. Syed Khaldoon Khurshid
- Project Methodology: Agile Scrum with Scrum of Scrums
- Team Size: Eight members
- Recorded Contract Value: PKR 15,000
- Sprint Duration: One week

Verify commercial terms, delivery dates and current project progress against the latest files available in the project directory.

## 3. Business Problem

The client requires a digital book catalogue and ordering platform that simplifies the process of finding and ordering school books.

Customers should be able to:

- Explore available books.
- Search for specific titles.
- Filter books by publisher, class and category.
- Sort books by price or title.
- View detailed information about a book.
- Add books to a shopping cart.
- Manage quantities and calculate the total order value.
- Enter the required customer information.
- Submit a structured order through WhatsApp.

The client should receive a clear and complete order instead of processing multiple unstructured messages.

The system should remain simple, affordable, easy to maintain and suitable for a small local business.

## 4. Product Vision

Create a mobile-friendly online book-ordering platform that connects customers with The Providers through an efficient catalogue discovery and WhatsApp-based ordering experience.

The website is not intended to operate as a full-scale e-commerce marketplace in Version 1.

It is a lightweight ordering solution that prioritizes simplicity, usability, reliability and client convenience.

## 5. User Types

### 5.1 Customer

Customers may include:

- Parents.
- Students.
- Teachers.
- Individuals purchasing school books.

Customers should be able to browse and order books without creating an account.

### 5.2 Client or Business Staff

The client's staff receive WhatsApp orders, confirm availability and charges, verify payment and arrange dispatch.

These activities are primarily manual business operations unless the latest approved requirements establish additional automation.

### 5.3 Administrator – Conditional

Administrative catalogue management is a possible additional feature.

Its inclusion in Version 1 must be verified from the latest approved SRS, contract and client decisions.

Do not automatically assume that a full administrative dashboard is required.

## 6. Functional Requirements

The existing SRS and User Stories workbook are the authoritative sources of functional requirements.

The following list summarizes the Product Backlog.

### Core Catalogue Features

| ID | User Story |
|---|---|
| US-01 | Browse Book Catalogue |
| US-02 | Search Books by Title |
| US-03 | Filter Books |
| US-04 | Sort Books by Price or Title |
| US-05 | View Book Details |

### Shopping Cart

| ID | User Story |
|---|---|
| US-06 | Add Books to Cart |
| US-07 | Manage Cart Items and Quantities |
| US-08 | Calculate Cart Total |

### Customer Information and Ordering

| ID | User Story |
|---|---|
| US-09 | Enter Customer Details |
| US-10 | Validate Order Information |
| US-11 | Place Order Through WhatsApp |
| US-12 | Display Payment and Ordering Instructions |

### Contact Features

| ID | User Story |
|---|---|
| US-13 | Display Client Contact Information |
| US-14 | Quick WhatsApp Enquiry |

### Client Business Operations

| ID | User Story |
|---|---|
| US-15 | Review and Confirm Customer Orders |
| US-16 | Verify Payment and Confirm Order |
| US-17 | Dispatch Confirmed Orders |

### Optional or Conditional Features

| ID | User Story |
|---|---|
| US-18 | Place Orders Through Email |
| US-19 | Manage Book Catalogue (Admin) |
| US-20 | Chatbot/Agent Assistant |

US-18, US-19 and US-20 must not be automatically included in the baseline MVP architecture.

Their implementation depends on the latest approved project scope.

## 7. Detailed Core Functionality

### 7.1 Book Catalogue

The website should display a structured catalogue containing the book information required by the SRS.

Book information may include:

- Unique Book ID.
- Book title.
- Author.
- Publisher.
- Class or grade.
- Category.
- Edition.
- Price in Pakistani Rupees.
- Cover image.
- Description, where available.

Confirm the exact mandatory and optional fields using the existing requirements documents.

### 7.2 Search

Customers should be able to search books using their titles.

The search experience should support relevant matching and appropriate handling of empty results.

Determine exact matching behavior from the acceptance criteria.

### 7.3 Filtering

Customers should be able to filter books by:

- Publisher.
- Class or grade.
- Category.

The filters should operate individually and in combination where required.

### 7.4 Sorting

The catalogue should support:

- Price: Low to High.
- Price: High to Low.
- Title: A to Z.
- Title: Z to A.

### 7.5 Book Details

Customers should be able to view additional information about selected books.

The selected book must correspond to the correct catalogue record.

### 7.6 Shopping Cart

Customers should be able to:

- Add books to the cart.
- Increase or decrease quantities.
- Remove books.
- View item quantities and prices.
- View line totals.
- View the grand total in PKR.

The architecture should explicitly define cart state management, persistence behavior and validation rules.

### 7.7 Customer Information

The ordering process requires customer details, including:

- Customer name.
- Phone number.
- Delivery address.

Additional fields should only be introduced if confirmed by the SRS.

Personal information should not be persistently stored by the website under the current Version 1 privacy constraints.

### 7.8 WhatsApp Ordering

The system should construct a structured WhatsApp order message containing the necessary customer and order information.

The order message should include applicable details such as:

- Customer name.
- Phone number.
- Delivery address.
- Selected books.
- Quantities.
- Unit prices.
- Line totals.
- Grand total.
- Relevant payment instructions.

Customers should be redirected to the client's WhatsApp conversation.

Opening WhatsApp does not automatically prove that the customer has sent the message or that the client has accepted the order.

The architecture must distinguish these states accurately.

## 8. Business Rules and Constraints

Preserve the following baseline constraints unless the latest approved project documents explicitly supersede them:

- No Cash on Delivery.
- No customer registration or login.
- No embedded website payment gateway.
- No automatic payment verification.
- No customer order-tracking system.
- No stock availability status displayed to customers.
- Prices displayed in PKR.
- Advance payment arranged directly with the client.
- Client staff manually confirm orders, verify payments and arrange delivery.
- Customer names, phone numbers and delivery addresses must not be persistently stored by the website.
- The website must support HTTPS in production.

JazzCash, Easypaisa, email ordering, administrative functionality and chatbot integration require separate scope verification.

Do not introduce unnecessary features merely because they are common in e-commerce applications.

## 9. Non-Functional Requirements

The architecture must consider:

- Mobile responsiveness.
- Browser compatibility.
- Accessibility.
- Usability.
- Performance.
- Security.
- Privacy.
- Maintainability.
- Reliability.
- Deployment simplicity.
- Low operating costs.
- Ease of client handover.
- Error handling.
- Data integrity.

The SRS includes a usability objective of allowing a customer to complete the ordering process in approximately three minutes. Confirm its exact wording and measurement criteria.

## 10. Existing Project Implementation

A website prototype was developed during Sprint 1.

The prototype was previously supplied as an HTML implementation and included elements of catalogue browsing, searching, sorting and shopping cart functionality.

The current Antigravity project directory may contain a newer implementation.

The existing codebase must be examined before making technical recommendations.

Do not assume that the original HTML prototype represents the current production architecture.

Do not assume that the prototype functionality satisfies production acceptance criteria or the Definition of Done.

Identify reusable code, existing technical decisions, incomplete components and implementation gaps.

## 11. Scrum of Scrums Team Structure

The project transitioned from a single Scrum team during Sprint 1 to two Scrum teams from Sprint 2 onwards.

Both teams work on one shared product.

There is one Product Owner, one Chief Scrum Master, one shared Product Backlog, one shared Definition of Done and one integrated Release Plan.

### Team A – Customer Experience and Frontend

| Member | Role |
|---|---|
| Mah Gul Khan | Scrum Master A and Frontend Lead |
| Muhammad Ahmad Cheema | Frontend Developer |
| Hajra Masood | Client Liaison |
| Areeba Khalid | Documentation and Trello Manager |

### Team B – Backend and Technical Services

| Member | Role |
|---|---|
| Nashra Shakeel | Scrum Master B and Backend Lead |
| Sauban Ahmad | Backend and API Developer |
| Umar Javed | Chief Scrum Master, SoS Coordinator and conditional Chatbot Developer |
| Muhammad Ihtisham | Integration and Quality Assurance Lead |

Umar coordinates both teams while remaining a member of Team B.

Ihtisham is responsible for integration, testing, Definition of Done verification, deployment readiness and technical evidence.

Ihtisham supports both teams while remaining a member of Team B.

The architecture should support independent development by both teams without introducing unnecessary distributed-system complexity.

A division of responsibilities between two teams does not automatically require two independently deployed applications or microservices.

## 12. Sprint History and Planning

### Sprint 1 – 7–11 December 2026

Sprint 1 was conducted as one Scrum team.

Historical Scrum Master: Muhammad Ihtisham.

Activities included:

- Client pitching.
- Requirements gathering.
- Scope definition.
- User story preparation.
- Prototype development.
- Contract drafting.
- Sprint Review.
- Sprint Retrospective.

Sprint 1 was excluded from development velocity calculations.

Preserve actual historical records.

### Sprint 2 – 14–18 December 2026

The full planned scope consisted of the first eight user stories:

US-01 through US-08.

The earlier documentation cutoff covered Monday and Tuesday only.

| Date | Planned Focus |
|---|---|
| Monday, 14 December | US-01 and US-02; Sprint Planning and SoS-01 |
| Tuesday, 15 December | US-03, US-04 and US-05 |
| Wednesday, 16 December | US-06 and US-07 |
| Thursday, 17 December | US-08 and integration testing |
| Friday, 18 December | Integrated Sprint Review and retrospectives |

Proposed primary story ownership:

| Team A | Team B |
|---|---|
| US-01 | US-02 |
| US-05 | US-03 |
| US-06 | US-04 |
| US-07 | US-08 |

Both teams contribute to shared stories where necessary.

This schedule and allocation describe the earlier planning baseline, not necessarily the latest actual implementation status.

Read the current Sprint 2 and Sprint 3 records before determining progress.

### Sprint 3 – Planned Ordering Functionality

The planned focus includes customer information, validation, WhatsApp ordering and contact features.

### Sprint 4 – Planned Release Preparation

The planned focus includes integration, regression testing, client acceptance, deployment and handover.

Verify the latest release schedule and actual sprint status.

## 13. Cross-Team Dependencies

The existing project documentation includes dependencies such as:

- D01: Client catalogue data and assets.
- D02: Database schema.
- D03: Written approval for chatbot functionality.
- D04: Cart, customer form and WhatsApp ordering readiness.
- D05: API contract.
- D06: Domain, hosting and HTTPS confirmation.

Use the actual Dependency Log for owners, dates, statuses and closure evidence.

The architecture must minimize unnecessary dependencies and define clear technical handover points between Team A and Team B.

## 14. Definition of Done

Both teams follow one shared Definition of Done.

A story should only be considered complete when:

- Its acceptance criteria are satisfied.
- Relevant functionality is implemented.
- Code is reviewed.
- Cross-team integration is verified.
- Applicable tests pass.
- Responsive behavior is verified.
- Security and privacy requirements are satisfied.
- Relevant documentation is updated.
- No blocking or critical defects remain.
- Supporting evidence is available.

Consult the actual Definition of Done document for the exact agreed criteria.

## 15. Academic Evaluation Requirements

The instructor's SoS Phase-I evaluation is scheduled for 28 December 2026.

The evaluation carries 35 raw marks.

### Group Criteria

- Release Plan and Traceability: 5 marks.
- SoS Logs and Dependencies: 5 marks.
- Risk Register, RACI and Risk Response: 5 marks.
- Integrated Tested Increment: 5 marks.

### Individual Criteria

- Own Role and Artifact Evidence: 5 marks.
- Live Dependency Escalation: 5 marks.
- Risk/Priority Oral Scenario: 5 marks.

The technical architecture should make implementation, testing, contribution ownership and traceability easy to demonstrate.

The development process must produce genuine evidence rather than fabricated documentation.

Phase-II evaluation and Open House are subsequently planned for 4 and 5 January 2027, subject to the latest instructor schedule.

## 16. Existing Documentation

The project directory contains or is expected to contain:

- Project Charter.
- Project Goal Document.
- Stakeholder Vision Document.
- Software Requirements Specification.
- User Stories.
- Product Backlog.
- Team Roles.
- Talent and Skills Spreadsheet.
- RACI Matrix.
- Team Coordination Agreement.
- Empathy Maps.
- Definition of Done.
- Release Plan and Traceability.
- Sprint 2 Release Plan.
- Sprint Goal Worksheets.
- Meeting Schedule.
- Sprint Schedules.
- Capacity and Resource Board.
- Daily Scrum Records.
- Developer Standup Records.
- Meeting Logs.
- Dependency Log.
- SoS Board.
- Risk Report.
- Risk Worksheet.
- Integrated Status Tracker.
- Burndown Charts.
- Velocity Charts.
- Weekly Status Reports.
- Test and Demo Record.
- Sprint Reviews.
- Sprint Retrospectives.
- Sprint 1 Report.
- Sprint 1 Backlog.
- Client Evidence Log.
- Evidence Pack Index.
- Website Development Contract.
- Course Lecture Material.
- PMI Kickoff Templates.
- Source Code and Prototype.

Inspect the actual directory rather than assuming all these documents exist or are complete.

## 17. Documentation Authority and Open Decisions

This context file summarizes earlier project discussions.

It does not supersede:

1. The latest approved client requirements.
2. The signed commercial agreement.
3. The latest approved SRS.
4. The latest User Stories and acceptance criteria.
5. Confirmed Product Owner decisions.
6. Actual source code and verified implementation evidence.

Potential inconsistencies requiring verification include:

- Admin panel scope.
- Chatbot approval.
- Email ordering.
- JazzCash/Easypaisa integration.
- Launch dates.
- Catalogue data availability.
- Hosting provider.
- Domain ownership.
- Data persistence requirements.
- Current implementation progress.

Do not silently resolve conflicting requirements.

Record discrepancies and identify the decisions required.

## 18. Purpose of the Technical Architecture

The next task is to inspect the complete project directory and determine the most suitable technology stack and software architecture.

The architecture should be:

- Requirements-driven.
- Practical for an eight-member student team.
- Appropriate for a real small-business client.
- Affordable.
- Modular.
- Secure.
- Maintainable.
- Easy to integrate.
- Easy to test.
- Easy to deploy.
- Easy to explain during academic evaluation.

Do not select technologies solely because they are popular.

The final recommendation must be justified using actual project requirements, existing implementation, team skills, hosting constraints and delivery deadlines.