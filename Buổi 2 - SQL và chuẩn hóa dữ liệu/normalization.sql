-- Bai 2: Chuan hoa du lieu ve 3NF

BEGIN;

CREATE SCHEMA normalization;

CREATE TABLE normalization.employees (
    employee_id VARCHAR(10) PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

CREATE TABLE normalization.projects (
    project_id VARCHAR(10) PRIMARY KEY,
    project_name VARCHAR(150) NOT NULL,
    project_budget NUMERIC(14,2) NOT NULL,
    CHECK (project_budget >= 0)
);

CREATE TABLE normalization.employee_projects (
    employee_id VARCHAR(10) NOT NULL,
    project_id VARCHAR(10) NOT NULL,
    role_in_project VARCHAR(100) NOT NULL,
    hourly_rate NUMERIC(10,2) NOT NULL,

    PRIMARY KEY (employee_id, project_id),

    FOREIGN KEY (employee_id)
        REFERENCES normalization.employees(employee_id)
        ON DELETE RESTRICT,

    FOREIGN KEY (project_id)
        REFERENCES normalization.projects(project_id)
        ON DELETE RESTRICT,

    CHECK (hourly_rate >= 0)
);

INSERT INTO normalization.employees
(employee_id, name)
VALUES
('E001', 'Trần Văn A'),
('E002', 'Lê Thị B');

INSERT INTO normalization.projects
(project_id, project_name, project_budget)
VALUES
('P100', 'Website E-commerce', 50000),
('P200', 'Mobile App', 30000);

INSERT INTO normalization.employee_projects
(employee_id, project_id, role_in_project, hourly_rate)
VALUES
('E001', 'P100', 'Backend Dev', 50),
('E001', 'P200', 'Team Lead', 60),
('E002', 'P100', 'Frontend Dev', 45);

COMMIT;