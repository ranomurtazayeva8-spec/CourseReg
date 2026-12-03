-- Test ma'lumotlari (Seed Data)
-- Barcha test foydalanuvchilar uchun parol: 'password123' (bcrypt hash ko'rinishida)

-- 1. Foydalanuvchilar (1 ta admin, 2 ta teacher, 3 ta student)
INSERT INTO users (full_name, email, phone_number, password_hash, role) VALUES
('Admin Rahimov', 'admin@coursereg.uz', '+998900000001', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'admin'),
('Alisher Valiyev', 'alisher@coursereg.uz', '+998901112233', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'teacher'),
('Malika Sobirova', 'malika@coursereg.uz', '+998904445566', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'teacher'),
('Sardor Rahimov', 'sardor@student.uz', '+998901234567', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'student'),
('Dilnoza Karimova', 'dilnoza@student.uz', '+998939876543', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'student'),
('Jasur Toshmatov', 'jasur@student.uz', '+998945556677', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'student');

-- 2. O'qituvchilar profili
INSERT INTO teacher_profiles (teacher_id, specialty, bio, experience_years) VALUES
(2, 'Python & PostgreSQL Backend', '5 yillik tajribaga ega Senior Backend dasturchi', 5),
(3, 'Frontend React & UI/UX', '4 yillik tajribaga ega Frontend mutaxassisi', 4);

-- 3. Kurslar
INSERT INTO courses (title, description, price, duration_months, level) VALUES
('Backend Dasturlash', 'Python, REST API va PostgreSQL ma''lumotlar bazasini noldan o''rganing', 1500000.00, 6, 'beginner'),
('Frontend Dasturlash', 'HTML, CSS, JavaScript va zamonaviy React asoslari', 1400000.00, 5, 'beginner'),
('Ma''lumotlar bazasi arxitekturasi', 'SQL, normalizatsiya, indekslar va optimallashtirish', 1200000.00, 3, 'intermediate');

-- 4. Guruhlar
INSERT INTO groups (group_name, course_id, teacher_id, schedule_days, lesson_time, max_students, start_date, status) VALUES
('Backend-01', 1, 2, 'Dushanba, Chorshanba, Juma', '18:30 - 20:30', 20, '2026-12-10', 'active'),
('Frontend-01', 2, 3, 'Seshanba, Payshanba, Shanba', '16:00 - 18:00', 18, '2026-12-12', 'recruiting');

-- 5. Kursga yozilishlar
INSERT INTO enrollments (student_id, course_id, group_id, status) VALUES
(4, 1, 1, 'enrolled'),
(5, 1, 1, 'enrolled'),
(6, 2, 2, 'new');

-- 6. Darslar
INSERT INTO lessons (course_id, title, content, order_number) VALUES
(1, '1-dars: Ma''lumotlar bazasi va SQL kirish', 'Jadvallar, Primary Key va Foreign Key tushunchalari', 1),
(1, '2-dars: SELECT, JOIN va murakkab so''rovlar', 'Jadvallarni o''zaro bog''lab ma''lumot olish', 2),
(1, '3-dars: REST API va Backend integratsiya', 'Bazani serverga ulash asoslari', 3),
(2, '1-dars: HTML5 va CSS3 asoslari', 'Web sahifa strukturasini qurish', 1);

-- 7. Talaba progressi (Sardor 3 ta darsdan 2 tasini tugatgan = 66.7%)
INSERT INTO lesson_progress (student_id, lesson_id, is_completed, completed_at) VALUES
(4, 1, TRUE, CURRENT_TIMESTAMP),
(4, 2, TRUE, CURRENT_TIMESTAMP),
(4, 3, FALSE, NULL);

-- 8. Sharhlar, Bildirishnomalar va Sertifikat
INSERT INTO course_reviews (course_id, student_id, rating, comment) VALUES
(1, 4, 5, 'Juda tushunarli va amaliyotga boy kurs ekan!');

INSERT INTO notifications (user_id, title, message) VALUES
(4, 'Kursga qabul qilindingiz!', 'Tabriklaymiz, siz Backend-01 guruhiga muvaffaqiyatli qo''shildingiz.');
