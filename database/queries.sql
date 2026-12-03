-- 1. Barcha faol kurslar va ularning o'rtacha reytingini chiqarish
SELECT 
    c.course_id, 
    c.title, 
    c.price, 
    c.duration_months, 
    c.level,
    COALESCE(ROUND(AVG(r.rating), 1), 0) AS avg_rating,
    COUNT(DISTINCT e.student_id) AS enrolled_students
FROM courses c
LEFT JOIN course_reviews r ON c.course_id = r.course_id
LEFT JOIN enrollments e ON c.course_id = e.course_id AND e.status = 'enrolled'
WHERE c.is_active = TRUE
GROUP BY c.course_id;

-- 2. Talabaning har bir kurs bo'yicha o'zlashtirish (progress) foizini hisoblash
SELECT 
    u.user_id,
    u.full_name AS student_name,
    c.title AS course_title,
    COUNT(l.lesson_id) AS total_lessons,
    COUNT(CASE WHEN lp.is_completed = TRUE THEN 1 END) AS completed_lessons,
    ROUND(
        (COUNT(CASE WHEN lp.is_completed = TRUE THEN 1 END)::DECIMAL / NULLIF(COUNT(l.lesson_id), 0)) * 100, 
        1
    ) AS progress_percent
FROM enrollments e
JOIN users u ON e.student_id = u.user_id
JOIN courses c ON e.course_id = c.course_id
LEFT JOIN lessons l ON c.course_id = l.course_id
LEFT JOIN lesson_progress lp ON l.lesson_id = lp.lesson_id AND lp.student_id = u.user_id
WHERE u.role = 'student'
GROUP BY u.user_id, u.full_name, c.title;

-- 3. O'qituvchi va unga biriktirilgan guruhlar ro'yxati
SELECT 
    u.full_name AS teacher_name,
    tp.specialty,
    tp.experience_years,
    g.group_name,
    c.title AS course_title,
    g.schedule_days,
    g.lesson_time
FROM users u
JOIN teacher_profiles tp ON u.user_id = tp.teacher_id
LEFT JOIN groups g ON u.user_id = g.teacher_id
LEFT JOIN courses c ON g.course_id = c.course_id
WHERE u.role = 'teacher';

-- 4. Talaba darsni tugatganida progressni yangilash (Backend API uchun)
INSERT INTO lesson_progress (student_id, lesson_id, is_completed, completed_at)
VALUES (4, 3, TRUE, CURRENT_TIMESTAMP)
ON CONFLICT (student_id, lesson_id) 
DO UPDATE SET is_completed = TRUE, completed_at = CURRENT_TIMESTAMP;
