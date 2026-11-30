-- 1. O'qituvchilar jadvali (Teachers)
CREATE TABLE teachers (
    teacher_id SERIAL PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    phone_number VARCHAR(25) UNIQUE NOT NULL,
    specialty VARCHAR(100) NOT NULL,          -- Masalan: 'Backend Developer'
    experience_years INT DEFAULT 1 CHECK (experience_years >= 0),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Kurslar jadvali (Courses - Saytda ko'rsatiladigan kurslar)
CREATE TABLE courses (
    course_id SERIAL PRIMARY KEY,
    title VARCHAR(150) UNIQUE NOT NULL,       -- Masalan: 'Backend Dasturlash'
    description TEXT,
    price DECIMAL(12, 2) NOT NULL DEFAULT 0 CHECK (price >= 0),
    duration_months INT DEFAULT 3 CHECK (duration_months > 0),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Guruhlar jadvali (Groups - Kurs va O'qituvchini bog'laydi)
CREATE TABLE groups (
    group_id SERIAL PRIMARY KEY,
    group_name VARCHAR(100) UNIQUE NOT NULL,  -- Masalan: 'Backend-12'
    course_id INT NOT NULL REFERENCES courses(course_id) ON DELETE CASCADE,
    teacher_id INT REFERENCES teachers(teacher_id) ON DELETE SET NULL,
    schedule_days VARCHAR(50) NOT NULL,       -- Masalan: 'Dushanba, Chorshanba, Juma'
    lesson_time VARCHAR(50) NOT NULL,         -- Masalan: '18:00 - 20:00'
    max_students INT DEFAULT 20 CHECK (max_students > 0),
    start_date DATE NOT NULL,
    status VARCHAR(20) DEFAULT 'recruiting' CHECK (status IN ('recruiting', 'active', 'completed'))
);

-- 4. Kursga yozilishlar jadvali (Enrollments - index.html dagi formaga mos)
CREATE TABLE enrollments (
    enrollment_id SERIAL PRIMARY KEY,
    student_name VARCHAR(150) NOT NULL,       -- Formadagi: id="studentName"
    student_phone VARCHAR(25) NOT NULL,       -- Formadagi: id="studentPhone"
    course_id INT REFERENCES courses(course_id) ON DELETE SET NULL,
    course_name VARCHAR(150) NOT NULL,        -- Formadagi: id="selectedCourse"
    group_id INT REFERENCES groups(group_id) ON DELETE SET NULL, -- Menejer guruhga biriktirganda to'ldiriladi
    status VARCHAR(20) DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'enrolled', 'rejected')),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    -- Bir xil raqam bilan bitta kursga qayta ariza tashlashni cheklash:
    UNIQUE(student_phone, course_name)
);

-- 5. Tezkor qidiruv indekslari
CREATE INDEX idx_groups_course ON groups(course_id);
CREATE INDEX idx_groups_teacher ON groups(teacher_id);
CREATE INDEX idx_enrollments_phone ON enrollments(student_phone);
CREATE INDEX idx_enrollments_group ON enrollments(group_id);

-- 6. Boshlang'ich test ma'lumotlari (Jamoa tekshirishi uchun)
INSERT INTO teachers (full_name, phone_number, specialty, experience_years) VALUES
('Alisher Valiyev', '+998901112233', 'Python & Django Backend', 5),
('Malika Sobirova', '+998904445566', 'Frontend React JS', 4);

INSERT INTO courses (title, description, price, duration_months) VALUES
('Backend Dasturlash', 'Python, Django va ma''lumotlar bazasi', 1500000.00, 6),
('Frontend Dasturlash', 'HTML, CSS, JavaScript va React', 1400000.00, 5);

INSERT INTO groups (group_name, course_id, teacher_id, schedule_days, lesson_time, max_students, start_date) VALUES
('Backend-01', 1, 1, 'Dushanba, Chorshanba, Juma', '18:30 - 20:30', 20, '2026-12-10'),
('Frontend-01', 2, 2, 'Seshanba, Payshanba, Shanba', '16:00 - 18:00', 18, '2026-12-12');

INSERT INTO enrollments (student_name, student_phone, course_id, course_name, group_id, status) VALUES
('Sardor Rahimov', '+998901234567', 1, 'Backend Dasturlash', 1, 'enrolled'),
('Dilnoza Karimova', '+998939876543', 2, 'Frontend Dasturlash', NULL, 'new');
