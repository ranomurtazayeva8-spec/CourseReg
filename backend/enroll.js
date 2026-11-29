// Talabani tanlangan kursga yozish funksiyasi
function enrollInCourse(courseId) {
    const currentUser = getCurrentUser();
    
    // 1. Foydalanuvchi tizimga kirganini tekshirish
    if (!currentUser) {
        return { success: false, message: "Kursga yozilish uchun avval tizimga kiring!" };
    }

    let courses = getAllCourses();
    let users = JSON.parse(localStorage.getItem("users")) || [];

    const courseIndex = courses.findIndex(c => c.id === courseId);
    const userIndex = users.findIndex(u => u.id === currentUser.id);

    if (courseIndex === -1) {
        return { success: false, message: "Bunday kurs topilmadi!" };
    }

    // 2. Joy bor-yo'qligini tekshirish
    if (courses[courseIndex].availableSeats <= 0) {
        return { success: false, message: "Afsuski, bu kursda bo'sh joy qolmagan!" };
    }

    // 3. Oldin shu kursga yozilmaganini tekshirish
    const alreadyEnrolled = users[userIndex].enrolledCourses.some(c => c.id === courseId);
    if (alreadyEnrolled) {
        return { success: false, message: "Siz bu kursga allaqachon yozilgansiz!" };
    }

    // 4. Kursga yozish va bo'sh joyni 1 taga kamaytirish
    courses[courseIndex].availableSeats -= 1;
    users[userIndex].enrolledCourses.push({
        id: courses[courseIndex].id,
        title: courses[courseIndex].title,
        teacher: courses[courseIndex].teacher,
        enrolledDate: new Date().toLocaleDateString()
    });

    // 5. Yangilangan ma'lumotlarni bazaga saqlash
    localStorage.setItem("courses", JSON.stringify(courses));
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(users[userIndex]));

    return { 
        success: true, 
        message: `"${courses[courseIndex].title}" kursiga muvaffaqiyatli yozildingiz!` 
    };
}

// Talaba yozilgan barcha kurslarni ko'rish (Shaxsiy kabinet uchun)
function getMyCourses() {
    const currentUser = getCurrentUser();
    if (!currentUser) return [];
    return currentUser.enrolledCourses;
}
