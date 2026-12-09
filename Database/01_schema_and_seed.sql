IF DB_ID('AIFreelanceDB') IS NULL
BEGIN
    CREATE DATABASE AIFreelanceDB;
END
GO

USE AIFreelanceDB;
GO

-- Clean re-run order
IF OBJECT_ID('dbo.Reviews', 'U') IS NOT NULL DROP TABLE dbo.Reviews;
IF OBJECT_ID('dbo.Payments', 'U') IS NOT NULL DROP TABLE dbo.Payments;
IF OBJECT_ID('dbo.Assignments', 'U') IS NOT NULL DROP TABLE dbo.Assignments;
IF OBJECT_ID('dbo.Proposals', 'U') IS NOT NULL DROP TABLE dbo.Proposals;
IF OBJECT_ID('dbo.ProjectSkills', 'U') IS NOT NULL DROP TABLE dbo.ProjectSkills;
IF OBJECT_ID('dbo.Projects', 'U') IS NOT NULL DROP TABLE dbo.Projects;
IF OBJECT_ID('dbo.AIServices', 'U') IS NOT NULL DROP TABLE dbo.AIServices;
IF OBJECT_ID('dbo.FreelancerSkills', 'U') IS NOT NULL DROP TABLE dbo.FreelancerSkills;
IF OBJECT_ID('dbo.AISkills', 'U') IS NOT NULL DROP TABLE dbo.AISkills;
IF OBJECT_ID('dbo.Freelancers', 'U') IS NOT NULL DROP TABLE dbo.Freelancers;
IF OBJECT_ID('dbo.Clients', 'U') IS NOT NULL DROP TABLE dbo.Clients;
IF OBJECT_ID('dbo.Users', 'U') IS NOT NULL DROP TABLE dbo.Users;
GO

-- 1. Users
CREATE TABLE dbo.Users (
    UserID INT IDENTITY(1,1) PRIMARY KEY,
    FullName VARCHAR(120) NOT NULL,
    Email VARCHAR(150) NOT NULL UNIQUE,
    PhoneNumber VARCHAR(25) NULL,
    UserRole VARCHAR(20) NOT NULL,
    AccountStatus VARCHAR(20) NOT NULL DEFAULT 'Active',
    PreferredLang VARCHAR(10) NOT NULL DEFAULT 'en',
    CreatedAt DATETIME NOT NULL DEFAULT GETDATE(),
    CONSTRAINT CHK_Users_Role CHECK (UserRole IN ('Freelancer', 'Client', 'Admin', 'Manager')),
    CONSTRAINT CHK_Users_Status CHECK (AccountStatus IN ('Active', 'Pending', 'Suspended')),
    CONSTRAINT CHK_Users_Lang CHECK (PreferredLang IN ('en', 'si', 'ta'))
);
GO

-- 2. Freelancers
CREATE TABLE dbo.Freelancers (
    FreelancerID INT IDENTITY(1,1) PRIMARY KEY,
    UserID INT NOT NULL UNIQUE,
    Headline VARCHAR(160) NOT NULL,
    HourlyRate DECIMAL(10,2) NOT NULL,
    AverageRating DECIMAL(3,2) NOT NULL DEFAULT 0.00,
    IsVerified BIT NOT NULL DEFAULT 0,
    CONSTRAINT FK_Freelancers_Users FOREIGN KEY (UserID) REFERENCES dbo.Users(UserID),
    CONSTRAINT CHK_Freelancers_Rate CHECK (HourlyRate >= 0),
    CONSTRAINT CHK_Freelancers_Rating CHECK (AverageRating BETWEEN 0.00 AND 5.00)
);
GO

-- 3. Clients
CREATE TABLE dbo.Clients (
    ClientID INT IDENTITY(1,1) PRIMARY KEY,
    UserID INT NOT NULL UNIQUE,
    OrganizationName VARCHAR(150) NOT NULL,
    Industry VARCHAR(100) NOT NULL,
    Country VARCHAR(80) NOT NULL,
    AverageRating DECIMAL(3,2) NOT NULL DEFAULT 0.00,
    CONSTRAINT FK_Clients_Users FOREIGN KEY (UserID) REFERENCES dbo.Users(UserID),
    CONSTRAINT CHK_Clients_Rating CHECK (AverageRating BETWEEN 0.00 AND 5.00)
);
GO

-- 4. AI Skills
CREATE TABLE dbo.AISkills (
    SkillID INT IDENTITY(1,1) PRIMARY KEY,
    SkillName VARCHAR(100) NOT NULL UNIQUE,
    Category VARCHAR(80) NOT NULL
);
GO

-- 5. FreelancerSkills
CREATE TABLE dbo.FreelancerSkills (
    FreelancerID INT NOT NULL,
    SkillID INT NOT NULL,
    ProficiencyLevel VARCHAR(20) NOT NULL DEFAULT 'Intermediate',
    YearsExperience INT NOT NULL DEFAULT 1,
    PRIMARY KEY (FreelancerID, SkillID),
    CONSTRAINT FK_FS_Freelancer FOREIGN KEY (FreelancerID) REFERENCES dbo.Freelancers(FreelancerID),
    CONSTRAINT FK_FS_Skill FOREIGN KEY (SkillID) REFERENCES dbo.AISkills(SkillID),
    CONSTRAINT CHK_FS_Proficiency CHECK (ProficiencyLevel IN ('Beginner', 'Intermediate', 'Expert')),
    CONSTRAINT CHK_FS_Exp CHECK (YearsExperience >= 0)
);
GO

-- 6. AI Services
CREATE TABLE dbo.AIServices (
    ServiceID INT IDENTITY(1,1) PRIMARY KEY,
    FreelancerID INT NOT NULL,
    SkillID INT NOT NULL,
    Title VARCHAR(150) NOT NULL,
    BasePrice DECIMAL(10,2) NOT NULL,
    DeliveryDays INT NOT NULL,
    IsActive BIT NOT NULL DEFAULT 1,
    CONSTRAINT FK_Services_Freelancer FOREIGN KEY (FreelancerID) REFERENCES dbo.Freelancers(FreelancerID),
    CONSTRAINT FK_Services_Skill FOREIGN KEY (SkillID) REFERENCES dbo.AISkills(SkillID),
    CONSTRAINT CHK_Services_Price CHECK (BasePrice > 0),
    CONSTRAINT CHK_Services_Days CHECK (DeliveryDays > 0)
);
GO

-- 7. Projects
CREATE TABLE dbo.Projects (
    ProjectID INT IDENTITY(1,1) PRIMARY KEY,
    ClientID INT NOT NULL,
    Title VARCHAR(160) NOT NULL,
    RequirementsSummary VARCHAR(500) NOT NULL,
    BudgetAmount DECIMAL(10,2) NOT NULL,
    ProjectStatus VARCHAR(20) NOT NULL DEFAULT 'Open',
    CreatedAt DATETIME NOT NULL DEFAULT GETDATE(),
    CONSTRAINT FK_Projects_Client FOREIGN KEY (ClientID) REFERENCES dbo.Clients(ClientID),
    CONSTRAINT CHK_Projects_Budget CHECK (BudgetAmount > 0),
    CONSTRAINT CHK_Projects_Status CHECK (ProjectStatus IN ('Open', 'Assigned', 'In Progress', 'Completed', 'Disputed', 'Cancelled'))
);
GO

-- 8. ProjectSkills
CREATE TABLE dbo.ProjectSkills (
    ProjectID INT NOT NULL,
    SkillID INT NOT NULL,
    PRIMARY KEY (ProjectID, SkillID),
    CONSTRAINT FK_PS_Project FOREIGN KEY (ProjectID) REFERENCES dbo.Projects(ProjectID),
    CONSTRAINT FK_PS_Skill FOREIGN KEY (SkillID) REFERENCES dbo.AISkills(SkillID)
);
GO

-- 9. Proposals
CREATE TABLE dbo.Proposals (
    ProposalID INT IDENTITY(1,1) PRIMARY KEY,
    ProjectID INT NOT NULL,
    FreelancerID INT NOT NULL,
    ProposedAmount DECIMAL(10,2) NOT NULL,
    EstimatedDays INT NOT NULL,
    CoverNote VARCHAR(400) NULL,
    ProposalStatus VARCHAR(20) NOT NULL DEFAULT 'Submitted',
    SubmittedAt DATETIME NOT NULL DEFAULT GETDATE(),
    CONSTRAINT UQ_Proposal_Project_Freelancer UNIQUE (ProjectID, FreelancerID),
    CONSTRAINT FK_Proposals_Project FOREIGN KEY (ProjectID) REFERENCES dbo.Projects(ProjectID),
    CONSTRAINT FK_Proposals_Freelancer FOREIGN KEY (FreelancerID) REFERENCES dbo.Freelancers(FreelancerID),
    CONSTRAINT CHK_Proposals_Amount CHECK (ProposedAmount > 0),
    CONSTRAINT CHK_Proposals_Days CHECK (EstimatedDays > 0),
    CONSTRAINT CHK_Proposals_Status CHECK (ProposalStatus IN ('Submitted', 'Accepted', 'Rejected', 'Withdrawn'))
);
GO

-- 10. Assignments
CREATE TABLE dbo.Assignments (
    AssignmentID INT IDENTITY(1,1) PRIMARY KEY,
    ProjectID INT NOT NULL UNIQUE,
    FreelancerID INT NOT NULL,
    AgreedAmount DECIMAL(10,2) NOT NULL,
    StartDate DATE NOT NULL DEFAULT CAST(GETDATE() AS DATE),
    AssignmentStatus VARCHAR(20) NOT NULL DEFAULT 'Active',
    CONSTRAINT FK_Assignments_Project FOREIGN KEY (ProjectID) REFERENCES dbo.Projects(ProjectID),
    CONSTRAINT FK_Assignments_Freelancer FOREIGN KEY (FreelancerID) REFERENCES dbo.Freelancers(FreelancerID),
    CONSTRAINT CHK_Assignments_Amount CHECK (AgreedAmount > 0),
    CONSTRAINT CHK_Assignments_Status CHECK (AssignmentStatus IN ('Active', 'Completed', 'Cancelled'))
);
GO

-- 11. Payments
CREATE TABLE dbo.Payments (
    PaymentID INT IDENTITY(1,1) PRIMARY KEY,
    AssignmentID INT NOT NULL,
    TotalAmount DECIMAL(10,2) NOT NULL,
    PaidAmount DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    PlatformFee DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    PaymentStatus VARCHAR(20) NOT NULL DEFAULT 'Pending',
    PaidAt DATETIME NULL,
    CONSTRAINT FK_Payments_Assignment FOREIGN KEY (AssignmentID) REFERENCES dbo.Assignments(AssignmentID),
    CONSTRAINT CHK_Payments_Total CHECK (TotalAmount > 0),
    CONSTRAINT CHK_Payments_Paid CHECK (PaidAmount >= 0 AND PaidAmount <= TotalAmount),
    CONSTRAINT CHK_Payments_Fee CHECK (PlatformFee >= 0),
    CONSTRAINT CHK_Payments_Status CHECK (PaymentStatus IN ('Pending', 'Partial', 'Paid', 'Refunded'))
);
GO

-- 12. Reviews
CREATE TABLE dbo.Reviews (
    ReviewID INT IDENTITY(1,1) PRIMARY KEY,
    AssignmentID INT NOT NULL,
    ReviewerUserID INT NOT NULL,
    RevieweeUserID INT NOT NULL,
    Rating INT NOT NULL,
    Comment VARCHAR(400) NULL,
    CreatedAt DATETIME NOT NULL DEFAULT GETDATE(),
    CONSTRAINT FK_Reviews_Assignment FOREIGN KEY (AssignmentID) REFERENCES dbo.Assignments(AssignmentID),
    CONSTRAINT FK_Reviews_Reviewer FOREIGN KEY (ReviewerUserID) REFERENCES dbo.Users(UserID),
    CONSTRAINT FK_Reviews_Reviewee FOREIGN KEY (RevieweeUserID) REFERENCES dbo.Users(UserID),
    CONSTRAINT CHK_Reviews_Rating CHECK (Rating BETWEEN 1 AND 5),
    CONSTRAINT CHK_Reviews_DifferentUsers CHECK (ReviewerUserID <> RevieweeUserID)
);
GO

-- ============================================================================
-- SAMPLE DATA (10+ RECORDS PER CORE ENTITY TABLE)
-- ============================================================================

-- 22 Users (UserIDs 1..10 = Freelancers, 11..20 = Clients, 21 = Admin, 22 = Manager)
INSERT INTO dbo.Users (FullName, Email, PhoneNumber, UserRole, AccountStatus, PreferredLang) VALUES
('Sithmi Deeshana', 'sithmi@example.lk', '+94771110001', 'Freelancer', 'Active', 'en'),
('Kasun Perera', 'kasun@example.lk', '+94771110002', 'Freelancer', 'Active', 'si'),
('Anjali Nair', 'anjali@example.lk', '+94771110003', 'Freelancer', 'Active', 'ta'),
('Dilshan Silva', 'dilshan@example.lk', '+94771110004', 'Freelancer', 'Active', 'si'),
('Nethmi Fernando', 'nethmi@example.lk', '+94771110005', 'Freelancer', 'Active', 'en'),
('Tharindu Jayasuriya', 'tharindu@example.lk', '+94771110006', 'Freelancer', 'Active', 'en'),
('Ishara Wijesinghe', 'ishara@example.lk', '+94771110007', 'Freelancer', 'Active', 'si'),
('Praveen Kumar', 'praveen@example.lk', '+94771110008', 'Freelancer', 'Active', 'ta'),
('Sachini Rathnayake', 'sachini@example.lk', '+94771110009', 'Freelancer', 'Active', 'en'),
('Dinesh Wickrama', 'dinesh@example.lk', '+94771110010', 'Freelancer', 'Active', 'si'),
('Horizon Labs Lanka', 'projects@horizonlabs.lk', '+94112220001', 'Client', 'Active', 'en'),
('Ceylon Retail Group', 'it@ceylonretail.lk', '+94112220002', 'Client', 'Active', 'si'),
('Lanka MedTech', 'ai@lankamedtech.lk', '+94112220003', 'Client', 'Active', 'ta'),
('Lanka Cloud Solutions', 'cloud@lankacloud.lk', '+94112220004', 'Client', 'Active', 'en'),
('Serendib FinTech', 'tech@serendibfintech.lk', '+94112220005', 'Client', 'Active', 'en'),
('Kandy Smart Agro', 'ops@kandyagro.lk', '+94112220006', 'Client', 'Active', 'si'),
('Southern Logistics Co', 'systems@southlog.lk', '+94112220007', 'Client', 'Active', 'en'),
('Jaffna Digital Media', 'media@jaffnadigital.lk', '+94112220008', 'Client', 'Active', 'ta'),
('Island EduTech', 'dev@islandedutech.lk', '+94112220009', 'Client', 'Active', 'en'),
('Colombo Health Care', 'it@colombohealth.lk', '+94112220010', 'Client', 'Active', 'si'),
('Nimal Admin', 'admin@aifreelance.lk', '+94713330001', 'Admin', 'Active', 'en'),
('Kavindi Manager', 'manager@aifreelance.lk', '+94764440001', 'Manager', 'Active', 'en');
GO

-- 10 Freelancers (UserIDs 1..10)
INSERT INTO dbo.Freelancers (UserID, Headline, HourlyRate, AverageRating, IsVerified) VALUES
(1, 'Generative AI, RAG & Python Engineer', 45.00, 4.90, 1),
(2, 'Machine Learning & Predictive Analytics Specialist', 38.00, 4.70, 1),
(3, 'NLP & Multilingual Chatbot Developer', 40.00, 4.80, 1),
(4, 'Computer Vision & OpenCV Engineer', 42.00, 4.60, 1),
(5, 'Data Analytics & BI Pipeline Developer', 35.00, 4.50, 1),
(6, 'MLOps, Docker & Model Deployment Specialist', 48.00, 4.85, 1),
(7, 'Speech Recognition & Audio AI Engineer', 41.00, 4.75, 1),
(8, 'Prompt Engineering & LLM Evaluation Specialist', 39.00, 4.90, 1),
(9, 'Time Series & Demand Forecasting Analyst', 37.00, 4.65, 1),
(10, 'Conversational AI & Chatbot Architect', 44.00, 4.80, 1);
GO

-- 10 Clients (UserIDs 11..20)
INSERT INTO dbo.Clients (UserID, OrganizationName, Industry, Country, AverageRating) VALUES
(11, 'Horizon Labs Lanka', 'Software & AI', 'Sri Lanka', 4.85),
(12, 'Ceylon Retail Group', 'Retail & E-Commerce', 'Sri Lanka', 4.60),
(13, 'Lanka MedTech', 'Healthcare Tech', 'Sri Lanka', 4.90),
(14, 'Lanka Cloud Solutions', 'Cloud & Infrastructure', 'Sri Lanka', 4.80),
(15, 'Serendib FinTech', 'Financial Services', 'Sri Lanka', 4.75),
(16, 'Kandy Smart Agro', 'AgriTech & IoT', 'Sri Lanka', 4.70),
(17, 'Southern Logistics Co', 'Supply Chain & Logistics', 'Sri Lanka', 4.65),
(18, 'Jaffna Digital Media', 'Media & Content AI', 'Sri Lanka', 4.85),
(19, 'Island EduTech', 'EdTech & Learning', 'Sri Lanka', 4.90),
(20, 'Colombo Health Care', 'Healthcare Services', 'Sri Lanka', 4.80);
GO

-- 10 AI Skills
INSERT INTO dbo.AISkills (SkillName, Category) VALUES
('Machine Learning', 'Core AI'),
('Deep Learning', 'Core AI'),
('Natural Language Processing', 'Language AI'),
('Computer Vision', 'Vision AI'),
('Generative AI', 'LLM & GenAI'),
('Large Language Models (LLMs)', 'LLM & GenAI'),
('Data Analytics', 'Data Science'),
('Time Series Forecasting', 'Data Science'),
('Speech Recognition', 'Audio AI'),
('Prompt Engineering & Evaluation', 'LLM & GenAI');
GO

-- 10 FreelancerSkills
INSERT INTO dbo.FreelancerSkills (FreelancerID, SkillID, ProficiencyLevel, YearsExperience) VALUES
(1, 5, 'Expert', 3),
(1, 6, 'Expert', 3),
(1, 3, 'Intermediate', 2),
(2, 1, 'Expert', 4),
(2, 8, 'Intermediate', 3),
(3, 3, 'Expert', 3),
(3, 9, 'Intermediate', 2),
(4, 4, 'Expert', 3),
(4, 2, 'Intermediate', 2),
(5, 7, 'Expert', 4);
GO

-- 10 AI Services
INSERT INTO dbo.AIServices (FreelancerID, SkillID, Title, BasePrice, DeliveryDays, IsActive) VALUES
(1, 5, 'Custom RAG Knowledge Assistant Setup', 450.00, 7, 1),
(1, 6, 'LLM Evaluation & Hallucination Audit', 300.00, 5, 1),
(2, 1, 'Customer Churn Prediction Model in Python', 350.00, 6, 1),
(2, 8, 'Sales Demand Forecasting Pipeline', 400.00, 7, 1),
(3, 3, 'Sinhala/Tamil Support Intent Classifier', 380.00, 6, 1),
(3, 9, 'Voice-to-Text Transcript Clean-up Tool', 280.00, 4, 1),
(4, 4, 'Defect Detection Vision Prototype', 500.00, 8, 1),
(4, 2, 'Custom CNN Image Classifier', 320.00, 5, 1),
(5, 7, 'Executive KPI & Analytics Dashboard', 290.00, 5, 1),
(5, 10, 'Prompt Rubric & Benchmark Suite', 250.00, 4, 1);
GO

-- 10 Projects (ClientIDs 1..10)
INSERT INTO dbo.Projects (ClientID, Title, RequirementsSummary, BudgetAmount, ProjectStatus) VALUES
(1, 'Document Q&A Bot for Policy Manuals', 'Build retrieval pipeline over PDF policy documents with citations.', 600.00, 'Assigned'),
(1, 'AI Support Ticket Triage System', 'Classify incoming tickets by urgency and topic.', 550.00, 'Assigned'),
(2, 'Monthly Inventory Demand Forecaster', 'Forecast SKU demand across 12 retail branches.', 700.00, 'Assigned'),
(2, 'Product Review Sentiment Analyzer', 'Analyze customer reviews in English and Sinhala.', 450.00, 'Open'),
(3, 'Medical Scan Image Quality Checker', 'Flag blurry or low-contrast scans before review.', 800.00, 'Assigned'),
(3, 'Clinical Note Summarization Assistant', 'Summarize structured intake notes safely.', 650.00, 'Open'),
(4, 'Automated SQL Report Generator', 'Natural language to safe read-only SQL helper.', 500.00, 'Open'),
(5, 'Shelf Stockout Alert Classifier', 'Detect low-shelf conditions from store photos.', 750.00, 'Open'),
(6, 'Appointment No-Show Risk Model', 'Predict missed bookings from historical logs.', 420.00, 'Open'),
(7, 'AI Output Quality Scoring Pipeline', 'Evaluate model responses against rubric criteria.', 520.00, 'Open');
GO

-- 10 ProjectSkills
INSERT INTO dbo.ProjectSkills (ProjectID, SkillID) VALUES
(1, 5), (1, 6), (2, 1), (2, 3), (3, 8),
(4, 3), (5, 4), (6, 6), (7, 7), (10, 10);
GO

-- 10 Proposals
INSERT INTO dbo.Proposals (ProjectID, FreelancerID, ProposedAmount, EstimatedDays, CoverNote, ProposalStatus) VALUES
(1, 1, 580.00, 7, 'Experienced with LangChain, embeddings, and RAG evaluation.', 'Accepted'),
(1, 3, 600.00, 8, 'Strong NLP background with multilingual text handling.', 'Rejected'),
(2, 2, 520.00, 6, 'Can deliver clean scikit-learn baseline + evaluation metrics.', 'Accepted'),
(3, 2, 680.00, 8, 'Experienced in time-series cross-validation and forecasting.', 'Accepted'),
(4, 3, 430.00, 6, 'Familiar with text classification and preprocessing.', 'Submitted'),
(5, 4, 760.00, 9, 'Hands-on experience with image preprocessing and CNNs.', 'Accepted'),
(6, 1, 620.00, 7, 'Can build structured summarization prompts and checks.', 'Submitted'),
(7, 5, 480.00, 6, 'Strong SQL and analytics background.', 'Submitted'),
(8, 4, 720.00, 8, 'Computer vision pipeline experience.', 'Submitted'),
(10, 1, 500.00, 5, 'Experienced in LLM rubric design and testing.', 'Submitted');
GO

-- 10 Assignments
INSERT INTO dbo.Assignments (ProjectID, FreelancerID, AgreedAmount, AssignmentStatus) VALUES
(1, 1, 580.00, 'Active'),
(2, 2, 520.00, 'Active'),
(3, 2, 680.00, 'Active'),
(5, 4, 760.00, 'Active'),
(4, 3, 430.00, 'Completed'),
(6, 1, 620.00, 'Completed'),
(7, 5, 480.00, 'Completed'),
(8, 4, 720.00, 'Completed'),
(9, 2, 400.00, 'Completed'),
(10, 1, 500.00, 'Completed');
GO

-- 10 Payments
INSERT INTO dbo.Payments (AssignmentID, TotalAmount, PaidAmount, PlatformFee, PaymentStatus, PaidAt) VALUES
(1, 580.00, 290.00, 29.00, 'Partial', GETDATE()),
(2, 520.00, 520.00, 52.00, 'Paid', GETDATE()),
(3, 680.00, 0.00, 0.00, 'Pending', NULL),
(4, 760.00, 760.00, 76.00, 'Paid', GETDATE()),
(5, 430.00, 430.00, 43.00, 'Paid', GETDATE()),
(6, 620.00, 620.00, 62.00, 'Paid', GETDATE()),
(7, 480.00, 480.00, 48.00, 'Paid', GETDATE()),
(8, 720.00, 720.00, 72.00, 'Paid', GETDATE()),
(9, 400.00, 400.00, 40.00, 'Paid', GETDATE()),
(10, 500.00, 500.00, 50.00, 'Paid', GETDATE());
GO

-- 10 Reviews (using valid Client UserIDs 11..20 and Freelancer UserIDs 1..10)
INSERT INTO dbo.Reviews (AssignmentID, ReviewerUserID, RevieweeUserID, Rating, Comment) VALUES
(5, 12, 3, 5, 'Clear communication and accurate sentiment results.'),
(6, 13, 1, 5, 'Well-structured summary pipeline and fast delivery.'),
(7, 14, 5, 4, 'Reliable SQL logic and helpful documentation.'),
(8, 15, 4, 5, 'Strong vision prototype and clear demo.'),
(9, 16, 2, 5, 'Solid model evaluation and clean code.'),
(10, 17, 1, 5, 'Thorough evaluation rubric and dependable turnaround.'),
(5, 3, 12, 5, 'Clear project scope and timely responses.'),
(6, 1, 13, 5, 'Smooth collaboration and clear expectations.'),
(7, 5, 14, 4, 'Well-defined reporting requirements.'),
(8, 4, 15, 5, 'Great client feedback during milestones.');
GO

-- Quick verification check
SELECT 'Users' AS TableName, COUNT(*) AS TotalRows FROM dbo.Users
UNION ALL SELECT 'Freelancers', COUNT(*) FROM dbo.Freelancers
UNION ALL SELECT 'Clients', COUNT(*) FROM dbo.Clients
UNION ALL SELECT 'AISkills', COUNT(*) FROM dbo.AISkills
UNION ALL SELECT 'FreelancerSkills', COUNT(*) FROM dbo.FreelancerSkills
UNION ALL SELECT 'AIServices', COUNT(*) FROM dbo.AIServices
UNION ALL SELECT 'Projects', COUNT(*) FROM dbo.Projects
UNION ALL SELECT 'ProjectSkills', COUNT(*) FROM dbo.ProjectSkills
UNION ALL SELECT 'Proposals', COUNT(*) FROM dbo.Proposals
UNION ALL SELECT 'Assignments', COUNT(*) FROM dbo.Assignments
UNION ALL SELECT 'Payments', COUNT(*) FROM dbo.Payments
UNION ALL SELECT 'Reviews', COUNT(*) FROM dbo.Reviews;
GO

SELECT TOP 10 * FROM dbo.Projects;
SELECT TOP 10 * FROM dbo.Proposals;
SELECT TOP 10 * FROM dbo.Assignments;
SELECT TOP 10 * FROM dbo.Reviews;
SELECT TOP 10 * FROM dbo.Clients;
SELECT TOP 10 * FROM dbo.Freelancers;
SELECT TOP 10 * FROM dbo.Users;
GO