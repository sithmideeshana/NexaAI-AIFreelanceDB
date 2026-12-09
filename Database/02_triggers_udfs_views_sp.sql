USE AIFreelanceDB;
GO

-- Clean re-run order
IF OBJECT_ID('dbo.TRG_Assignments_SetProjectAssigned', 'TR') IS NOT NULL DROP TRIGGER dbo.TRG_Assignments_SetProjectAssigned;
IF OBJECT_ID('dbo.TRG_Payments_UpdateStatus', 'TR') IS NOT NULL DROP TRIGGER dbo.TRG_Payments_UpdateStatus;
IF OBJECT_ID('dbo.fn_CalculatePlatformFee', 'FN') IS NOT NULL DROP FUNCTION dbo.fn_CalculatePlatformFee;
IF OBJECT_ID('dbo.fn_GetFreelancerAvgRating', 'FN') IS NOT NULL DROP FUNCTION dbo.fn_GetFreelancerAvgRating;
IF OBJECT_ID('dbo.vw_FreelancerProjectSummary', 'V') IS NOT NULL DROP VIEW dbo.vw_FreelancerProjectSummary;
IF OBJECT_ID('dbo.vw_ProjectPaymentSummary', 'V') IS NOT NULL DROP VIEW dbo.vw_ProjectPaymentSummary;
IF OBJECT_ID('dbo.sp_CreateProject', 'P') IS NOT NULL DROP PROCEDURE dbo.sp_CreateProject;
IF OBJECT_ID('dbo.sp_GetFreelancersBySkill', 'P') IS NOT NULL DROP PROCEDURE dbo.sp_GetFreelancersBySkill;
IF OBJECT_ID('dbo.sp_RecordPayment', 'P') IS NOT NULL DROP PROCEDURE dbo.sp_RecordPayment;
IF OBJECT_ID('dbo.vw_ClientProjectSummary', 'V') IS NOT NULL DROP VIEW dbo.vw_ClientProjectSummary;
GO

-- ============================================================================
-- 1. TRIGGERS (2)
-- ============================================================================

-- Trigger 1: Automatically mark a project as 'Assigned' when an assignment is created
CREATE TRIGGER dbo.TRG_Assignments_SetProjectAssigned
ON dbo.Assignments
AFTER INSERT
AS
BEGIN
    SET NOCOUNT ON;

    UPDATE p
    SET p.ProjectStatus = 'Assigned'
    FROM dbo.Projects p
    INNER JOIN inserted i ON p.ProjectID = i.ProjectID
    WHERE p.ProjectStatus = 'Open';
END;
GO

-- Trigger 2: Automatically update PaymentStatus when a payment is inserted or updated
CREATE TRIGGER dbo.TRG_Payments_UpdateStatus
ON dbo.Payments
AFTER INSERT, UPDATE
AS
BEGIN
    SET NOCOUNT ON;

    UPDATE pay
    SET pay.PaymentStatus = CASE
        WHEN pay.PaidAmount <= 0 THEN 'Pending'
        WHEN pay.PaidAmount < pay.TotalAmount THEN 'Partial'
        ELSE 'Paid'
    END,
    pay.PaidAt = CASE
        WHEN pay.PaidAmount > 0 AND pay.PaidAt IS NULL THEN GETDATE()
        ELSE pay.PaidAt
    END
    FROM dbo.Payments pay
    INNER JOIN inserted i ON pay.PaymentID = i.PaymentID
    WHERE pay.PaymentStatus <> 'Refunded';
END;
GO

-- ============================================================================
-- 2. USER-DEFINED FUNCTIONS (2)
-- ============================================================================

-- UDF 1: Calculate platform fee (default 10%) for a given amount
CREATE FUNCTION dbo.fn_CalculatePlatformFee
(
    @Amount DECIMAL(10,2),
    @FeeRate DECIMAL(5,4) = 0.1000
)
RETURNS DECIMAL(10,2)
AS
BEGIN
    IF @Amount IS NULL OR @Amount < 0 RETURN 0.00;
    RETURN ROUND(@Amount * @FeeRate, 2);
END;
GO

-- UDF 2: Calculate average rating received by a freelancer from Reviews
CREATE FUNCTION dbo.fn_GetFreelancerAvgRating
(
    @FreelancerID INT
)
RETURNS DECIMAL(3,2)
AS
BEGIN
    DECLARE @AvgRating DECIMAL(3,2);
    DECLARE @TargetUserID INT;

    SELECT @TargetUserID = UserID
    FROM dbo.Freelancers
    WHERE FreelancerID = @FreelancerID;

    SELECT @AvgRating = CAST(AVG(CAST(Rating AS DECIMAL(5,2))) AS DECIMAL(3,2))
    FROM dbo.Reviews
    WHERE RevieweeUserID = @TargetUserID;

    RETURN ISNULL(@AvgRating, 0.00);
END;
GO

-- ============================================================================
-- 3. VIEWS (2)
-- ============================================================================

-- View 1: Freelancer project & earnings summary
CREATE VIEW dbo.vw_FreelancerProjectSummary
AS
SELECT
    f.FreelancerID,
    u.FullName AS FreelancerName,
    f.Headline,
    f.HourlyRate,
    dbo.fn_GetFreelancerAvgRating(f.FreelancerID) AS CalculatedRating,
    COUNT(a.AssignmentID) AS TotalAssignments,
    ISNULL(SUM(a.AgreedAmount), 0.00) AS TotalContractValue
FROM dbo.Freelancers f
INNER JOIN dbo.Users u ON f.UserID = u.UserID
LEFT JOIN dbo.Assignments a ON f.FreelancerID = a.FreelancerID
GROUP BY
    f.FreelancerID,
    u.FullName,
    f.Headline,
    f.HourlyRate;
GO

-- View 2: Project & payment summary for clients/managers
CREATE VIEW dbo.vw_ProjectPaymentSummary
AS
SELECT
    p.ProjectID,
    p.Title AS ProjectTitle,
    p.ProjectStatus,
    c.OrganizationName,
    p.BudgetAmount,
    a.AssignmentID,
    a.AgreedAmount,
    ISNULL(pay.PaidAmount, 0.00) AS PaidAmount,
    ISNULL(pay.PaymentStatus, 'No Payment Yet') AS PaymentStatus
FROM dbo.Projects p
INNER JOIN dbo.Clients c ON p.ClientID = c.ClientID
LEFT JOIN dbo.Assignments a ON p.ProjectID = a.ProjectID
LEFT JOIN dbo.Payments pay ON a.AssignmentID = pay.AssignmentID;
GO

-- View 3: Client project & budget overview
CREATE VIEW dbo.vw_ClientProjectSummary
AS
SELECT
    c.ClientID,
    c.OrganizationName,
    c.Industry,
    COUNT(p.ProjectID) AS TotalProjectsPosted,
    ISNULL(SUM(p.BudgetAmount), 0.00) AS TotalBudgetCommitted,
    SUM(CASE WHEN p.ProjectStatus = 'Open' THEN 1 ELSE 0 END) AS OpenProjects,
    SUM(CASE WHEN p.ProjectStatus IN ('Assigned', 'In Progress', 'Completed') THEN 1 ELSE 0 END) AS ActiveOrCompletedProjects
FROM dbo.Clients c
LEFT JOIN dbo.Projects p ON c.ClientID = p.ClientID
GROUP BY
    c.ClientID,
    c.OrganizationName,
    c.Industry;
GO

-- ============================================================================
-- 4. STORED PROCEDURES (2)
-- ============================================================================

-- Stored Procedure 1: Create a new AI project (and optionally link 1 required skill)
CREATE PROCEDURE dbo.sp_CreateProject
    @ClientID INT,
    @Title VARCHAR(160),
    @RequirementsSummary VARCHAR(500),
    @BudgetAmount DECIMAL(10,2),
    @SkillID INT = NULL
AS
BEGIN
    SET NOCOUNT ON;

    INSERT INTO dbo.Projects (ClientID, Title, RequirementsSummary, BudgetAmount, ProjectStatus)
    VALUES (@ClientID, @Title, @RequirementsSummary, @BudgetAmount, 'Open');

    DECLARE @NewProjectID INT = SCOPE_IDENTITY();

    IF @SkillID IS NOT NULL
    BEGIN
        INSERT INTO dbo.ProjectSkills (ProjectID, SkillID)
        VALUES (@NewProjectID, @SkillID);
    END

    SELECT * FROM dbo.Projects WHERE ProjectID = @NewProjectID;
END;
GO

-- Stored Procedure 2: Retrieve freelancers who have a specific AI SkillID
CREATE PROCEDURE dbo.sp_GetFreelancersBySkill
    @SkillID INT
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        f.FreelancerID,
        u.FullName AS FreelancerName,
        u.Email,
        f.HourlyRate,
        s.SkillName,
        fs.ProficiencyLevel,
        fs.YearsExperience
    FROM dbo.FreelancerSkills fs
    INNER JOIN dbo.Freelancers f ON fs.FreelancerID = f.FreelancerID
    INNER JOIN dbo.Users u ON f.UserID = u.UserID
    INNER JOIN dbo.AISkills s ON fs.SkillID = s.SkillID
    WHERE fs.SkillID = @SkillID;
END;
GO


SELECT * FROM dbo.vw_FreelancerProjectSummary;
SELECT * FROM dbo.vw_ProjectPaymentSummary;
SELECT dbo.fn_CalculatePlatformFee(600.00, DEFAULT) AS SampleFee;
EXEC dbo.sp_GetFreelancersBySkill @SkillID = 5;
GO

-- Stored Procedure 3: Record or increment a payment on an Assignment (triggers TRG_Payments_UpdateStatus)
CREATE PROCEDURE dbo.sp_RecordPayment
    @AssignmentID INT,
    @PaymentIncrement DECIMAL(10,2),
    @FeeRate DECIMAL(5,4) = 0.1000
AS
BEGIN
    SET NOCOUNT ON;

    IF @PaymentIncrement <= 0
    BEGIN
        RAISERROR('Payment amount must be greater than zero.', 16, 1);
        RETURN;
    END;

    DECLARE @PaymentID INT;
    DECLARE @TotalAmount DECIMAL(10,2);
    DECLARE @CurrentPaid DECIMAL(10,2);

    SELECT @TotalAmount = AgreedAmount
    FROM dbo.Assignments
    WHERE AssignmentID = @AssignmentID;

    IF @TotalAmount IS NULL
    BEGIN
        RAISERROR('AssignmentID does not exist.', 16, 1);
        RETURN;
    END;

    SELECT TOP 1
        @PaymentID = PaymentID,
        @CurrentPaid = PaidAmount
    FROM dbo.Payments
    WHERE AssignmentID = @AssignmentID
    ORDER BY PaymentID DESC;

    IF @PaymentID IS NULL
    BEGIN
        DECLARE @NewPaid DECIMAL(10,2) = CASE WHEN @PaymentIncrement > @TotalAmount THEN @TotalAmount ELSE @PaymentIncrement END;
        INSERT INTO dbo.Payments (AssignmentID, TotalAmount, PaidAmount, PlatformFee, PaymentStatus, PaidAt)
        VALUES (
            @AssignmentID,
            @TotalAmount,
            @NewPaid,
            dbo.fn_CalculatePlatformFee(@NewPaid, @FeeRate),
            'Pending',
            GETDATE()
        );
    END
    ELSE
    BEGIN
        DECLARE @UpdatedPaid DECIMAL(10,2) = CASE
            WHEN @CurrentPaid + @PaymentIncrement > @TotalAmount THEN @TotalAmount
            ELSE @CurrentPaid + @PaymentIncrement
        END;

        UPDATE dbo.Payments
        SET
            PaidAmount = @UpdatedPaid,
            PlatformFee = dbo.fn_CalculatePlatformFee(@UpdatedPaid, @FeeRate)
        WHERE PaymentID = @PaymentID;
    END;

    SELECT * FROM dbo.Payments WHERE AssignmentID = @AssignmentID;
END;
GO