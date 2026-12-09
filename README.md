# NexaAI — Multilingual AI Freelance & Services Marketplace

**Module:** PUSL2019 – Database Management Systems  
**Database:** `AIFreelanceDB` (Microsoft SQL Server, 3NF, 12 Normalized Tables)  
**Frontend Prototype:** HTML5, CSS3, Vanilla JavaScript (`index.html`, `styles.css`, `app.js`)

---

## Overview
**NexaAI** is a role-based AI freelance and services marketplace connecting **Freelancers**, **Clients / Organizations**, **Administrators**, and **Managers** across **English (`en`)**, **Sinhala (`si`)**, and **Tamil (`ta`)**. The project pairs a Third Normal Form (3NF) SQL Server relational database (`AIFreelanceDB`) with an interactive web prototype featuring a multilingual Smart Assistant, OTP verification, skill-based matching, milestone escrow with AI Quality Assurance (QA) gating, and executive reporting.

---

## Key Features

### Database (`AIFreelanceDB` — SQL Server)
* **12 Normalized Tables (3NF):** `Users`, `Freelancers`, `Clients`, `AISkills`, `FreelancerSkills`, `AIServices`, `Projects`, `ProjectSkills`, `Proposals`, `Assignments`, `Payments`, and `Reviews`.
* **Data Integrity Rules:** Primary keys, foreign keys, composite junction keys, `UNIQUE` rules (e.g., preventing duplicate freelancer bids per project and enforcing 1-to-1 role profiles), and domain `CHECK` constraints.
* **Triggers:**
  * `TRG_Assignments_SetProjectAssigned` — Automatically sets a project's status to `'Assigned'` upon contract creation.
  * `TRG_Payments_UpdateStatus` — Automatically recalculates `PaymentStatus` (`Pending`, `Partial`, `Paid`) and timestamps `PaidAt`.
* **User-Defined Functions (UDFs):** `fn_CalculatePlatformFee` (10% platform commission) and `fn_GetFreelancerAvgRating`.
* **Views & Stored Procedures:** `vw_FreelancerProjectSummary`, `vw_ProjectPaymentSummary`, `vw_ClientProjectSummary`, `sp_CreateProject`, `sp_GetFreelancersBySkill`, and `sp_RecordPayment`.

### Web Application (`NexaAI`)
* **Multilingual Interface & Smart Assistant:** Instant switching between English, Sinhala, and Tamil, plus natural-language intent detection that auto-fills authentication forms and role selections.
* **Role-Based Access & OTP Security:** Public self-registration restricted to **Freelancers** and **Clients** (protecting **Admin** and **Manager** staff accounts), custom validation modals, avatar selection, and 6-digit OTP login verification.
* **Freelancer & Client Studios:** AI scope/budget estimator, skill match scoring, dynamic profile skill management, fixed-price AI service catalog, escrow funding, AI QA milestone verification, contract messaging, and bidirectional reviews.
* **Admin & Manager Studios:** Account moderation, AI skill catalog management, dispute flagging, entity reports (Projects, Freelancers, Clients, Services, Payments), project/revenue trend analytics, and CSV export.

---

## How to Run
1. **Database Setup:** Open the `.sql` scripts in **SQL Server Management Studio (SSMS)** and execute the DDL schema, seed data, and programmable objects scripts against `AIFreelanceDB`.
2. **Web Prototype:** Open `index.html` in any modern web browser (or via VS Code Live Server). Use the Smart Assistant quick chips or sample accounts (OTP: `123456`) to explore each role workspace.
