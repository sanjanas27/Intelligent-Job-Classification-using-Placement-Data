CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    user_type VARCHAR(10) NOT NULL CHECK (user_type IN ('student', 'admin')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE student_profiles (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    department VARCHAR(50),
    cgpa DECIMAL(3,2) CHECK (cgpa >= 0 AND cgpa <= 10),
    batch_year VARCHAR(9),
    active_backlogs INTEGER DEFAULT 0,
    ssc_marks DECIMAL(5,2),
    hsc_marks DECIMAL(5,2),
    placement_training_status VARCHAR(20),
    resume_path VARCHAR(255),
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE skills (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL
);

CREATE TABLE student_skills (
    student_id INTEGER REFERENCES student_profiles(id) ON DELETE CASCADE,
    skill_id INTEGER REFERENCES skills(id) ON DELETE CASCADE,
    PRIMARY KEY (student_id, skill_id)
);

CREATE TABLE certifications (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES student_profiles(id) ON DELETE CASCADE,
    name VARCHAR(200) NOT NULL,
    issuing_organization VARCHAR(100),
    issue_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE projects (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES student_profiles(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    technologies_used TEXT,
    duration_months INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE extracurricular_activities (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES student_profiles(id) ON DELETE CASCADE,
    activity_name VARCHAR(200) NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE internships (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES student_profiles(id) ON DELETE CASCADE,
    company_name VARCHAR(100) NOT NULL,
    role VARCHAR(100) NOT NULL,
    start_date DATE,
    end_date DATE,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE placement_drives (
    id SERIAL PRIMARY KEY,
    company_name VARCHAR(100) NOT NULL,
    status VARCHAR(20) DEFAULT 'active',
    role VARCHAR(100) NOT NULL,
    package DECIMAL(10,2) NOT NULL,
    location VARCHAR(100) NOT NULL,
    drive_date DATE NOT NULL,
    eligibility_criteria JSONB NOT NULL DEFAULT '{
        "minCgpa": 0.0,
        "maxBacklogs": 0,
        "eligibleDegrees": ["btech", "be"],
        "eligibleBranches": ["CSE", "IT"]
    }',
    selection_process TEXT[] DEFAULT '{"aptitude", "technical", "coding", "technical_interview", "hr"}'::TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tests (
    id SERIAL PRIMARY KEY,
    drive_id INTEGER REFERENCES placement_drives(id), 
    title VARCHAR(200) NOT NULL,
    description TEXT,
    duration INTEGER NOT NULL, 
    total_questions INTEGER NOT NULL,
    passing_percentage DECIMAL(5,2),
    test_type VARCHAR(50), 
    status VARCHAR(20) DEFAULT 'active',
    scheduled_date TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE ml_predictions (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES student_profiles(id) ON DELETE CASCADE,
    overall_placement_chance DECIMAL(5,2),
    prediction_factors JSONB,
    company_wise_predictions JSONB,
    improvement_suggestions TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE drive_applications (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES student_profiles(id) ON DELETE CASCADE,
    drive_id INTEGER REFERENCES placement_drives(id) ON DELETE CASCADE,
    status VARCHAR(20) DEFAULT 'applied',
    applied_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(student_id, drive_id)
);


CREATE TABLE questions (
    id SERIAL PRIMARY KEY,
    test_id INTEGER REFERENCES tests(id) ON DELETE CASCADE,
    question_text TEXT NOT NULL,
    question_type VARCHAR(20) NOT NULL,
    options JSONB,
    correct_answer TEXT NOT NULL,
    marks INTEGER DEFAULT 1,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE test_attempts (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES student_profiles(id) ON DELETE CASCADE,
    test_id INTEGER REFERENCES tests(id) ON DELETE CASCADE,
    score DECIMAL(5,2),
    status VARCHAR(20),
    started_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP WITH TIME ZONE,
    UNIQUE(student_id, test_id)
);

CREATE TABLE notifications (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    recipient_type VARCHAR(20) NOT NULL CHECK (recipient_type IN ('all', 'individual', 'department', 'cgpa')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE student_notifications (
    notification_id INTEGER REFERENCES notifications(id) ON DELETE CASCADE,
    student_id INTEGER REFERENCES student_profiles(id) ON DELETE CASCADE,
    read_status BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMP WITH TIME ZONE,
    PRIMARY KEY (notification_id, student_id)
);

CREATE TABLE placement_records (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES student_profiles(id),
    company_name VARCHAR(100) NOT NULL,
    package DECIMAL(10,2) NOT NULL,
    role VARCHAR(100) NOT NULL,
    placement_date DATE NOT NULL,
    status VARCHAR(20) DEFAULT 'accepted',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE placement_summary (
    batch_year VARCHAR(9) NOT NULL,
    department VARCHAR(50) NOT NULL,
    total_placed INTEGER DEFAULT 0,
    average_package DECIMAL(10,2) DEFAULT 0,
    PRIMARY KEY (batch_year, department)
);

CREATE USER placement_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE placement_management TO placement_user;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO placement_user;

placement_db=# CREATE USER admin WITH PASSWORD 'clgadmin';
CREATE ROLE
placement_db=# GRANT ALL PRIVILEGES ON DATABASE placement_db TO admin;
GRANT
placement_db=# GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO admin;
GRANT