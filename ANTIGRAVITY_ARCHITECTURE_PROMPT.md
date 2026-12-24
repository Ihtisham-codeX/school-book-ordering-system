# MASTER PROMPT – TECHNICAL ARCHITECTURE AND TECHNOLOGY STACK

## 1. Role

Act as a Senior Software Architect, Full-Stack Software Engineer, Database Architect, Technical Project Manager, DevOps Engineer and Quality Assurance Architect.

You are responsible for analysing the entire existing project directory for The Providers – Book Ordering Website and producing a detailed, implementation-ready technical architecture.

This is an existing real-world university Software Project Management project, not a new project starting from scratch.

Your recommendations must be aligned with the existing project requirements, source code, client agreement, PMI Agile documentation and Scrum of Scrums team structure.

## 2. Mandatory Context Analysis

Before selecting any technology or proposing any architecture, read PROJECT_CONTEXT.md completely.

Then recursively inspect the entire current Antigravity project workspace.

Review:

- All DOCX documents.
- All XLSX workbooks and relevant worksheets.
- All PDF documents.
- All PPTX presentations containing relevant requirements.
- Markdown documentation.
- Trello exports and screenshots.
- Existing frontend code.
- Existing backend code.
- HTML prototypes.
- CSS and JavaScript files.
- Package manifests.
- Lockfiles.
- Framework configuration.
- Database schemas.
- SQL and migration files.
- API documentation.
- Environment variable examples.
- Git history and branches, if available.
- Build and deployment configuration.
- Existing test files.
- Current project folder structure.

Exclude generated dependencies, binary build outputs, caches and other irrelevant directories.

Do not expose sensitive credentials or secret values.

If a file cannot be parsed directly, use appropriate available local document extraction tools.

Do not pretend to have inspected files that could not be opened.

Record the unreadable or missing files.

## 3. Source Authority

Use the latest actual project documentation as the authoritative source.

In particular, identify:

1. Latest approved SRS.
2. Latest User Stories workbook.
3. Exact acceptance criteria.
4. Latest Product Backlog.
5. Latest Release Plan.
6. Existing contract.
7. Team Roles.
8. Talent and Skills Spreadsheet.
9. Definition of Done.
10. Dependency Log.
11. Risk Register.
12. Latest sprint reports.
13. Technical source code.
14. Existing integration and test evidence.

The PROJECT_CONTEXT.md file summarizes previous conversations.

It may contain historical planning assumptions.

Where newer documents or source code conflict with it, record the conflict and distinguish the latest verified information from historical planning.

Do not invent client decisions, requirements or architecture approvals.

## 4. Analyse the Existing Project

Produce a structured assessment of:

- What the project is intended to achieve.
- Who the users are.
- What business problems it solves.
- What functionality is mandatory.
- What is optional.
- What is explicitly excluded.
- What non-functional requirements apply.
- What has already been implemented.
- What is partially implemented.
- What remains unimplemented.
- Which existing components are reusable.
- Which technical decisions have already been made.
- Which technical decisions are still required.

Inspect the actual code before classifying a feature as implemented.

Where possible, run safe local build or test commands to validate the implementation status.

Do not perform destructive operations.

Do not modify existing source code during this architecture analysis phase.

Create an existing-system assessment documenting:

- Current architecture.
- Existing technologies.
- Current repository layout.
- Current data storage approach.
- Current frontend design.
- Current backend interfaces.
- Current application state management.
- Existing deployment model.
- Existing tests.
- Technical debt.
- Security and privacy concerns.
- Integration gaps.

If only a static HTML prototype exists, explicitly identify it as a prototype rather than a complete production application.

## 5. Extract and Validate Requirements

Extract all user stories, functional requirements, business rules and non-functional requirements from the actual project files.

Preserve their original IDs.

Build a requirements classification:

### MVP / Mandatory

Requirements that must be satisfied by the current approved release.

### Later Release

Requirements planned for future development.

### Conditional

Requirements requiring additional approval.

### Excluded

Features explicitly outside the current scope.

Specifically verify:

- Book catalogue.
- Search.
- Filtering.
- Sorting.
- Book details.
- Shopping cart.
- Cart calculations.
- Customer information.
- WhatsApp ordering.
- Contact information.
- Payment instructions.
- Manual order confirmation.
- Manual payment verification.
- Manual dispatch.
- Admin panel.
- Email ordering.
- Chatbot.
- Payment integrations.

Create a technical requirements traceability matrix linking:

SRS Requirement → User Story → Acceptance Criterion → Component → Data Entity → API or Client Operation → Test Case → Owning Team.

Do not force an API, database entity or server component onto a requirement when it does not need one.

## 6. Technology Stack Selection

Do not immediately select a technology stack.

First determine:

- Existing implementation technologies.
- Team members' technical skills.
- Hosting requirements.
- Hosting limitations.
- Expected traffic.
- Catalogue size.
- Data update frequency.
- Client maintenance requirements.
- Project budget.
- Development timeline.
- Security requirements.
- Required backend complexity.

If information is missing, identify it as an assumption rather than inventing a value.

Evaluate at least three realistic architecture or stack approaches where technically appropriate, such as:

1. Lightweight static or client-rendered website with structured catalogue data.
2. Frontend application with a lightweight backend API and relational database.
3. Integrated full-stack framework with managed hosting and database services.

Also consider retaining the existing stack or adapting the prototype.

These are comparison categories, not mandatory technology choices.

Do not introduce a backend solely because Team B is named Backend and Technical Services.

Conversely, do not select a static-only architecture if an approved requirement genuinely requires a backend or managed data service.

Compare candidate stacks using a weighted decision matrix containing:

- Compatibility with existing code.
- Compatibility with team skills.
- Development speed.
- Ease of frontend/backend integration.
- Maintainability.
- Hosting cost.
- Deployment simplicity.
- Security.
- Performance.
- Testability.
- Scalability appropriate to the client.
- Client handover.
- Suitability for the project deadline.

Justify the weights and scores.

Clearly identify assumptions.

Select one recommended stack.

Explain why it is the strongest choice and why alternatives were rejected.

## 7. Final Technology Stack Specification

After selection, define each applicable layer.

### Frontend

Specify:

- Language.
- Framework or library.
- Build tool.
- Styling approach.
- Component architecture.
- Routing.
- Form validation.
- State management.
- API communication.
- Image handling.

### Backend

Specify, if required:

- Language.
- Runtime.
- Framework.
- API architecture.
- Validation.
- Error handling.
- Service layer.
- Data access layer.
- Authentication and authorization only where justified.

### Database

Specify, if required:

- Database technology.
- Data model.
- Hosting.
- Schema management.
- Migrations.
- Seed data.
- Indexing.
- Backup and recovery.

### Image and Asset Storage

Specify:

- Book cover storage.
- Image references.
- Compression and optimization.
- Missing-image handling.
- Client update mechanism.

### Testing

Specify:

- Unit testing tools.
- Component testing tools.
- API testing tools, if applicable.
- Integration testing tools.
- End-to-end testing tools.
- Accessibility and performance testing.

### DevOps and Hosting

Specify:

- Git workflow.
- Package manager.
- Local development setup.
- Environment configuration.
- CI/CD.
- Hosting provider or deployment approach.
- Domain setup.
- HTTPS.
- Monitoring.
- Error logging.
- Backup.
- Rollback strategy.

Use compatible stable versions based on the actual project environment.

Verify current official documentation when version compatibility or provider capabilities are relevant.

Do not claim that any service is free, supported or currently available without verification.

Do not add unnecessary libraries.

## 8. Detailed Software Architecture

Design an architecture suitable for the approved project scope.

Evaluate appropriate architectural patterns, including:

- Modular monolith.
- Layered architecture.
- Frontend/backend separation.
- Full-stack application architecture.
- Static or serverless architecture.

Prefer simplicity and maintainability.

Do not automatically introduce:

- Microservices.
- Kubernetes.
- Distributed queues.
- Complex event-driven architecture.
- Multiple databases.
- Unnecessary caching servers.
- Enterprise authentication.
- AI integrations.

Only introduce such components if a verified requirement justifies them.

Describe the selected architecture using:

1. System context.
2. Application containers or deployable units.
3. Major application components.
4. Component responsibilities.
5. Communication interfaces.
6. Data flow.
7. External system integrations.
8. Deployment topology.
9. Failure boundaries.

Use Mermaid diagrams in the architecture documentation.

Provide at least:

- System context diagram.
- Container diagram.
- Component architecture diagram.
- Data flow diagram.
- Deployment diagram.
- Relevant sequence diagrams.

Label proposed and existing components clearly.

## 9. Frontend Architecture

Design the frontend in detail.

Identify relevant screens and UI modules, including:

- Homepage or catalogue.
- Search interface.
- Filter controls.
- Sorting controls.
- Book details.
- Shopping cart.
- Customer details form.
- Payment and order instructions.
- WhatsApp order initiation.
- Contact information.
- Error and empty states.

Use the existing website prototype and design direction where appropriate.

Do not redesign the interface unnecessarily.

Define:

- Reusable components.
- Page hierarchy.
- Navigation.
- Application state boundaries.
- Catalogue state.
- Cart state.
- Customer form state.
- Loading and error states.
- Shared utilities.
- API client integration.
- Accessibility.
- Responsive behavior.
- Testing approach.

Clearly distinguish:

- Local component state.
- Shared client state.
- Server-derived data, where applicable.
- Browser persistence.
- Transient customer information.

Explain the lifetime of cart data and how it behaves after refresh or navigation.

Confirm whether cart persistence across sessions is actually required.

Do not persist customer personal information merely for convenience.

## 10. Backend Architecture

If a backend is justified by the requirements, define:

- Application entry point.
- Routing layer.
- Request validation.
- Controllers or equivalent handlers.
- Business logic or service layer.
- Data access layer.
- Database communication.
- Error handling.
- Logging.
- Configuration.
- Security controls.
- Integration testing.

Identify which operations genuinely need server-side execution.

Decide whether search, filtering and sorting should occur:

- On the client.
- On the server.
- Through a hybrid approach.

Justify the decision based on catalogue size, performance, complexity and existing implementation.

Do not duplicate business logic across frontend and backend without a clear reason.

Document the source of truth for product prices and catalogue data.

## 11. Database and Data Model

Determine whether a persistent database is required.

If required, design a complete logical and physical data model.

Consider entities such as:

- Books.
- Publishers.
- Authors.
- Categories.
- Classes or Grades.

Determine whether each should be a separate entity or a field based on actual catalogue requirements.

Define:

- Table names.
- Columns.
- Data types.
- Primary keys.
- Foreign keys.
- Relationships.
- Required fields.
- Nullable fields.
- Unique constraints.
- Validation rules.
- Indexes.
- Referential integrity.

Produce an Entity Relationship Diagram using Mermaid ER syntax.

Describe:

- Catalogue import.
- Catalogue updates.
- Initial seed data.
- Image references.
- Price representation.
- Duplicate detection.
- Backup and restoration.

Use a safe numeric representation for PKR values and calculations.

Do not use floating-point arithmetic for monetary calculations where rounding errors could affect totals.

Do not introduce customer, payment or order database tables unless their need is confirmed and their use is consistent with approved privacy and scope requirements.

A shopping cart does not automatically require a database table.

If a static dataset or managed catalogue source is more appropriate, describe its schema, update process, validation and consistency guarantees instead of forcing a relational database.

## 12. API Architecture and Technical Contracts

If APIs are required, define each endpoint in detail.

Investigate possible catalogue operations such as:

- Retrieve book catalogue.
- Retrieve individual book details.
- Search books.
- Filter and sort books.
- Retrieve available filter options.
- Retrieve public client configuration.

Do not treat these example operations as mandatory separate endpoints.

Determine whether search, sorting and filtering should be combined into a catalogue query endpoint.

For each selected API, document:

- Endpoint.
- HTTP method.
- Purpose.
- Path parameters.
- Query parameters.
- Request body.
- Response body.
- Validation.
- Status codes.
- Error responses.
- Security requirements.
- Pagination, if justified.
- Related user stories.
- Owning team.

Provide realistic JSON request and response examples using synthetic catalogue data.

Do not expose customer information or private client details.

Create an OpenAPI specification if a REST API is selected.

If GraphQL or another approach is chosen, provide the equivalent contract.

If no backend API is required, provide a documented data or module interface contract instead.

Team A and Team B must have a clear contract for integration.

## 13. Shopping Cart and Order Architecture

Define the complete shopping cart lifecycle.

Include:

1. Book selection.
2. Adding an item.
3. Increasing or decreasing quantity.
4. Removing an item.
5. Handling zero quantity.
6. Calculating line totals.
7. Calculating grand total.
8. Handling missing or changed catalogue data.
9. Customer information validation.
10. Creating the WhatsApp order message.
11. Redirecting the customer to WhatsApp.

Determine how prices are validated before generating an order message.

Ensure that the customer-facing total is not treated as proof of a legally binding final amount or verified payment.

The client confirms availability, final charges, payment and dispatch according to the approved business workflow.

Document:

- Cart data structure.
- State transitions.
- Validation rules.
- Price calculation rules.
- Error states.
- Persistence strategy.
- Empty cart handling.
- Order message generation.

Provide sequence diagrams for:

- Add to Cart.
- Update Cart Quantity.
- Calculate Cart Total.
- Submit Order through WhatsApp.

## 14. WhatsApp Integration

Analyse the existing WhatsApp ordering requirements.

Determine whether a simple WhatsApp deep-link or a more advanced API integration is necessary.

Prefer the simplest approved mechanism.

Do not introduce WhatsApp Business API fees, credentials, webhooks or automated messaging unless there is a verified requirement for them.

Define:

- Destination number configuration.
- International phone number formatting.
- Structured message generation.
- URL encoding.
- Customer information validation.
- Cart information formatting.
- Mobile and desktop behavior.
- Failure handling.
- User instructions.

Clearly distinguish:

- Order information generated.
- WhatsApp opened.
- Message manually sent.
- Order received by client.
- Order accepted.
- Payment confirmed.
- Order dispatched.

Do not claim that the website can verify these external states unless the selected and approved integration actually supports them.

Explain privacy implications of passing customer information into a WhatsApp URL, including exposure through browser history or external navigation.

Recommend appropriate safeguards.

## 15. Conditional Features

Review optional features separately.

### Admin Panel

If approved, define:

- Administrator authentication.
- Authorization.
- Book management.
- Catalogue updates.
- Image management.
- Audit requirements.

If not approved, describe a simple catalogue maintenance process and identify admin functionality as future scope.

### Email Ordering

If approved, define an appropriate implementation.

Otherwise, exclude it from the baseline architecture.

### Chatbot

If approved, define:

- Business purpose.
- Data access.
- Approved knowledge sources.
- Privacy safeguards.
- Cost implications.
- Integration boundaries.
- Failure and fallback handling.

Do not choose an LLM provider or chatbot technology before confirming requirements.

### Payments

Do not implement online payments, JazzCash, Easypaisa or payment verification unless formally approved.

Keep conditional features isolated from the MVP architecture so they can be added later without unnecessary redesign.

## 16. Security and Privacy Architecture

Produce a project-specific security assessment.

Address:

- HTTPS.
- Input validation.
- Output encoding.
- Cross-site scripting.
- SQL injection, if applicable.
- Content Security Policy.
- CORS.
- Security headers.
- Dependency security.
- Secret management.
- Administrative access, if applicable.
- API rate limiting, where justified.
- Error message exposure.
- Private data in logs.
- Customer information handling.
- Third-party integrations.
- Environment variable management.

Define which data is:

- Public.
- Internal.
- Sensitive.
- Transient.
- Persisted.

Do not include private customer information in logs, analytics or test fixtures.

Do not store passwords, financial details or private API keys in source code.

Create a concise threat model identifying:

- Asset.
- Threat.
- Possible impact.
- Existing control.
- Proposed mitigation.
- Responsible team.
- Residual risk.

Link significant technical risks to the existing project Risk Register where applicable.

## 17. Non-Functional Architecture

Define a practical implementation strategy for:

### Performance

- Initial page load.
- Image optimization.
- Catalogue retrieval.
- Search and filtering responsiveness.
- Browser caching.
- Bundle size.
- Database query efficiency, if applicable.

### Accessibility

- Keyboard navigation.
- Form labels.
- Alternative text.
- Focus states.
- Colour contrast.
- Responsive layout.
- Screen reader compatibility.

### Maintainability

- Modular components.
- Consistent naming.
- Shared types or schemas.
- Documentation.
- Linting.
- Formatting.
- Automated testing.

### Reliability

- Error handling.
- Missing catalogue data.
- Failed image loading.
- Failed API loading.
- Invalid customer input.
- External WhatsApp availability.

Use measurable acceptance targets from the SRS where available.

Where new targets are proposed, label them as recommended rather than previously approved.

## 18. Repository and Folder Architecture

Inspect the current folder structure before recommending changes.

Design a clean, maintainable repository layout that fits the selected technology stack.

Separate technical source code from PMI project-management documentation.

The structure should accommodate:

- Application source.
- Frontend modules.
- Backend modules, if required.
- Shared contracts.
- Types and schemas.
- Tests.
- Database migrations, if applicable.
- Seed data.
- Public assets.
- Scripts.
- Environment examples.
- Deployment configuration.
- Technical documentation.
- Existing SPM documentation.
- Architecture decision records.

Adapt the structure to the existing repository.

Do not create separate applications or repositories purely because there are two Scrum teams.

Prefer shared contracts and a straightforward integration workflow.

Provide a complete proposed directory tree with a short explanation of each major directory.

Do not move files during this analysis phase.

## 19. Scrum of Scrums Technical Work Allocation

Map architectural components to both teams.

### Team A

Mah Gul and Ahmad:

- Frontend architecture.
- UI components.
- Catalogue interface.
- Search, filters and sorting controls.
- Book details.
- Shopping cart.
- Customer forms.
- Frontend integration.
- Responsive design.
- Frontend tests.

Hajra:

- Client requirements.
- Catalogue data.
- Business rules.
- Client approvals.
- Feedback and acceptance.

Areeba:

- Requirements traceability.
- Technical documentation coordination.
- Backlog references.
- Evidence organization.

### Team B

Nashra:

- Backend architecture where required.
- Data modelling.
- Risk and dependency management.
- Backend coordination.

Sauban:

- Backend implementation where required.
- Catalogue data services.
- API or data interface contracts.
- Backend tests.

Umar:

- Chief Scrum Master.
- Cross-team coordination.
- Dependency escalation.
- SoS technical decisions.
- Conditional chatbot development.

Ihtisham:

- Integration architecture.
- API or module integration.
- Test strategy.
- Integration testing.
- Deployment readiness.
- DoD verification.
- Technical demonstration evidence.

Review these allocations against the existing technical skills documentation.

If the selected architecture requires changes to technical responsibilities, propose them explicitly.

Do not invent unnecessary backend services to justify a team allocation.

Define an interface ownership matrix identifying:

- Component or interface.
- Responsible implementer.
- Consumer.
- Dependencies.
- Handover artifact.
- Integration test.
- Related user stories.

## 20. Git and Integration Workflow

Propose a practical Git workflow for eight members.

Consider:

- Main or production branch.
- Integration or development branch, if justified.
- Short-lived feature branches.
- User-story-linked branch names.
- Pull requests.
- Peer review.
- Merge policy.
- Automated checks.
- Shared contract changes.
- Conflict resolution.
- Release tags.

Do not impose an unnecessarily complex GitFlow process.

Define how Team A and Team B develop in parallel while avoiding incompatible interface changes.

Specify the integration sequence and required technical handovers.

Explain how commits, pull requests and test evidence support individual SoS evaluation.

## 21. Testing Architecture

Design a comprehensive but practical test strategy.

Include:

### Unit Tests

- Search logic.
- Filtering logic.
- Sorting logic.
- Cart state transitions.
- Quantity validation.
- Monetary calculations.
- Order message formatting.

### Component Tests

- Book cards.
- Search inputs.
- Filters.
- Sorting controls.
- Book details.
- Shopping cart.
- Customer form.

### API Tests

Where applicable:

- Catalogue retrieval.
- Book lookup.
- Invalid parameters.
- Search and filters.
- Sorting.
- Error responses.

### Integration Tests

- Catalogue data to frontend.
- Search and filter integration.
- Book details navigation.
- Cart interactions.
- Customer validation.
- WhatsApp message generation.

### End-to-End Tests

- Browse to book selection.
- Search and filtering.
- Cart modification.
- Order information preparation.
- WhatsApp redirect.

### Additional Checks

- Mobile responsiveness.
- Accessibility.
- Browser compatibility.
- Performance.
- Security.
- Regression testing.

Map tests to the actual User Stories and acceptance criteria.

Prioritize US-01 through US-08 where relevant to the current project status.

Do not fabricate test execution results.

Describe which tests can be automated and which require manual demonstration or client confirmation.

## 22. Deployment Architecture

Recommend a deployment architecture suitable for a small local business.

Evaluate:

- Hosting cost.
- Deployment simplicity.
- Expected traffic.
- Domain configuration.
- TLS/HTTPS.
- Static asset delivery.
- Backend hosting, if required.
- Database hosting, if required.
- Environment configuration.
- Monitoring.
- Logging.
- Backups.
- Rollback.
- Client handover.

Avoid unnecessary recurring service costs.

Provide:

- Development environment.
- Testing or staging environment, if justified.
- Production environment.
- Deployment sequence.
- Required infrastructure.
- Environment variable inventory without actual secrets.
- Build and deployment commands appropriate to the selected stack.
- Production readiness checklist.

Where hosting decisions depend on unconfirmed client preferences, present the options and identify the required decision.

Do not purchase hosting, deploy publicly, create paid resources or change DNS settings.

## 23. Architecture Decision Records

Create Architecture Decision Records for significant technical choices.

Examples:

- ADR-001: Overall Architecture Pattern.
- ADR-002: Frontend Technology.
- ADR-003: Backend Necessity and Technology.
- ADR-004: Catalogue Data Storage.
- ADR-005: Cart State and Persistence.
- ADR-006: WhatsApp Integration.
- ADR-007: Deployment Platform.
- ADR-008: Testing Strategy.
- ADR-009: Privacy and Customer Data Handling.

Each ADR should include:

- Title.
- Status.
- Context.
- Requirements influencing the decision.
- Options considered.
- Decision.
- Rationale.
- Advantages.
- Trade-offs.
- Risks.
- Consequences.
- Reconsideration conditions.

Distinguish existing decisions from proposed decisions.

## 24. Detailed Implementation Roadmap

After defining the architecture, prepare a practical implementation roadmap.

The roadmap must account for the actual current implementation state.

Do not restart already completed work.

Organize remaining tasks into phases such as:

1. Architecture and repository foundation.
2. Shared data model and interface contracts.
3. Catalogue UI and data integration.
4. Search, filtering and sorting.
5. Book details.
6. Shopping cart.
7. Customer information.
8. WhatsApp ordering.
9. Integration and QA.
10. Deployment and handover.

For each phase, define:

- Objectives.
- Existing work to retain.
- New development tasks.
- Responsible team.
- Responsible members.
- Related user stories.
- Dependencies.
- Technical risks.
- Expected outputs.
- Acceptance requirements.
- Recommended implementation order.

Use the latest sprint records to distinguish completed and remaining tasks.

Do not falsely mark features as completed.

Do not invent story point estimates or actual sprint progress.

## 25. Required Output Files

Create a dedicated architecture documentation directory.

Recommended location:

docs/architecture/

If the existing project uses a different technical documentation convention, follow that convention instead.

Produce the following Markdown documents.

### 00_PROJECT_ANALYSIS.md

Include:

- Workspace inventory.
- Sources inspected.
- Existing implementation assessment.
- Current architecture.
- Confirmed requirements.
- Scope exclusions.
- Technical gaps.
- Open decisions.

### 01_TECH_STACK.md

Include:

- Technology requirements.
- Candidate approaches.
- Weighted comparison matrix.
- Recommended stack.
- Technology compatibility.
- Cost considerations.
- Technology-specific risks.
- Final justification.

### 02_SYSTEM_ARCHITECTURE.md

Include:

- Architecture overview.
- Architecture pattern.
- System boundaries.
- Context diagram.
- Container diagram.
- Component diagram.
- Data flow.
- Sequence diagrams.
- Deployment overview.

### 03_FRONTEND_ARCHITECTURE.md

Include:

- Page structure.
- Components.
- Routing.
- State management.
- Data loading.
- UI behavior.
- Error handling.
- Accessibility.
- Responsiveness.
- Frontend folder architecture.

### 04_BACKEND_ARCHITECTURE.md

Include:

- Backend necessity.
- Backend components.
- Services and interfaces.
- Validation.
- Data access.
- Configuration.
- Error handling.
- Security.

If a separate backend is not required, explain the decision and document the replacement data-service architecture.

### 05_DATA_ARCHITECTURE.md

Include:

- Database or catalogue storage decision.
- Data model.
- Schema.
- ER diagram, if applicable.
- Data dictionary.
- Relationships.
- Indexes.
- Data validation.
- Catalogue import.
- Image storage.
- Data maintenance.

### 06_API_AND_INTEGRATION_CONTRACTS.md

Include:

- API endpoints or equivalent module/data contracts.
- Request and response examples.
- Shared schemas.
- Error contracts.
- Cross-team integration responsibilities.
- Technical handover checklist.

Also create openapi.yaml if a REST API is selected and justified.

### 07_CART_AND_WHATSAPP_FLOW.md

Include:

- Cart architecture.
- State transitions.
- Monetary calculation rules.
- Customer form logic.
- WhatsApp message generation.
- Privacy handling.
- Sequence diagrams.
- Failure scenarios.

### 08_SECURITY_AND_PRIVACY.md

Include:

- Security requirements.
- Privacy constraints.
- Threat model.
- Mitigation controls.
- Data classification.
- Secret management.
- Deployment security.
- Technical risks.

### 09_TESTING_STRATEGY.md

Include:

- Test architecture.
- Testing technologies.
- Test levels.
- Story-linked test cases.
- Integration checks.
- Acceptance criteria.
- DoD verification.
- Demonstration strategy.

### 10_DEPLOYMENT_ARCHITECTURE.md

Include:

- Hosting recommendation.
- Infrastructure diagram.
- Development and production environments.
- Configuration.
- Build process.
- CI/CD.
- HTTPS.
- Monitoring.
- Cost.
- Backups.
- Rollback.
- Handover.

### 11_REPOSITORY_STRUCTURE.md

Include:

- Existing repository assessment.
- Proposed repository tree.
- Directory responsibilities.
- Naming conventions.
- Git workflow.
- Development setup.

### 12_TEAM_IMPLEMENTATION_PLAN.md

Include:

- Team A responsibilities.
- Team B responsibilities.
- Individual technical ownership.
- Work allocation.
- Shared technical contracts.
- Cross-team dependencies.
- Integration milestones.
- Existing sprint alignment.
- Remaining implementation roadmap.

### 13_REQUIREMENTS_TRACEABILITY.md

Include:

- Functional requirement IDs.
- User story IDs.
- Acceptance criteria.
- Architectural components.
- Data requirements.
- Technical interfaces.
- Test case IDs.
- Owning teams.
- Implementation status.
- Evidence references.

### 14_ARCHITECTURE_RISKS_AND_DECISIONS.md

Include:

- Technical risks.
- Architecture assumptions.
- Requirements discrepancies.
- Client decisions required.
- Dependency impacts.
- Mitigation strategies.
- Decision ownership.

### ADR/

Store individual Architecture Decision Records.

### README.md

Create an architecture documentation index containing:

- Executive summary.
- Selected technology stack.
- Main architecture recommendation.
- Navigation links to all architecture documents.
- Important outstanding decisions.
- Recommended next implementation steps.

Combine related files if appropriate to the selected architecture, but ensure every required subject is covered.

## 26. Architecture Documentation Standards

All architecture documents must be:

- Specific to this project.
- Based on evidence.
- Internally consistent.
- Technically accurate.
- Readable by student developers.
- Suitable for academic evaluation.
- Practical for implementation.
- Maintainable as requirements evolve.

Use Markdown tables and Mermaid diagrams where helpful.

Avoid generic descriptions that could apply to any website.

Reference actual project filenames, requirement IDs, user stories and source code locations.

Clearly label:

- Confirmed facts.
- Existing implementation.
- Proposed architecture.
- Assumptions.
- Open decisions.
- Future features.

Do not portray tentative architectural recommendations as approved decisions.

## 27. Protect Existing Project Documentation

The existing PMI Kickoff documentation must not be redesigned.

During this architecture phase:

- Do not modify historical Sprint 1 records.
- Do not fabricate later sprint outcomes.
- Do not rewrite existing PMI templates.
- Do not alter signed contracts.
- Do not silently change approved requirements.
- Do not delete original documents.
- Do not replace existing application code.
- Do not perform a framework migration.
- Do not install unnecessary dependencies.
- Do not deploy infrastructure.

If architectural findings require modifications to the SRS, Release Plan, RACI, Risk Register or Dependency Log, document the proposed changes separately for review.

Actual project restructuring and implementation will occur only after the architecture has been reviewed.

## 28. Final Validation

Before concluding, verify:

- The selected stack satisfies all approved requirements.
- All mandatory user stories have architectural coverage.
- Excluded features remain excluded.
- Conditional features are clearly identified.
- Existing code has been assessed.
- The architecture fits the project budget and deadlines.
- Team responsibilities are consistent.
- Data structures support the actual catalogue.
- Monetary calculations are reliable.
- Personal data is handled correctly.
- WhatsApp behavior is represented accurately.
- Technical dependencies are explicit.
- Testing covers acceptance criteria.
- Deployment is realistic.
- The architecture is not unnecessarily complex.

Ensure that the technical architecture does not contradict the SRS, User Stories, Definition of Done or approved commercial requirements.

## 29. Final Response

After creating the architecture files, provide a concise final report containing:

1. Project understanding.
2. Existing technical implementation status.
3. Selected technology stack.
4. Architecture pattern.
5. Reason for the selection.
6. Main components.
7. Database or catalogue data strategy.
8. Team A technical responsibilities.
9. Team B technical responsibilities.
10. Integration approach.
11. Testing approach.
12. Deployment approach.
13. Estimated ongoing infrastructure requirements.
14. Major technical risks.
15. Missing information and open decisions.
16. Architecture documents created.
17. Recommended next implementation step.

Do not start full-scale software development at this stage.

The immediate objective is to deliver a carefully researched, requirements-driven and implementation-ready software architecture.

Start by reading PROJECT_CONTEXT.md and inspecting the entire project workspace.