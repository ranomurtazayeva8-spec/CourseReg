// Barcha mavjud kurslar ro'yxati (Boshlang'ich ma'lumotlar)
const defaultCourses = [
    {
        id: 1,
        title: "Frontend Dasturlash (HTML, CSS, JS)",
        teacher: "Azizbek Karimov",
        duration: "4 oy",
        price: 650000,
        availableSeats: 12,
        category: "Dasturlash"
    },
    {
        id: 2,
        title: "Backend Dasturlash (Node.js & Python)",
        teacher: "Sardor Alimov",
        duration: "5 oy",
        price: 750000,
        availableSeats: 8,
        category: "Dasturlash"
    },
    {
        id: 3,
        title: "Grafik Dizayn va UI/UX",
        teacher: "Madina Rustamova",
        duration: "3 oy",
        price: 550000,
        availableSeats: 15,
        category: "Dizayn"
    },
    {
        id: 4,
        title: "Ingliz tili (IELTS Intensive)",
        teacher: "Jasur Toshmatov",
        duration: "4 oy",
        price: 450000,
        availableSeats: 10,
        category: "Tillar"
    }
];

// Kurslarni localStorage'ga yuklash (agar hali saqlanmagan bo'lsa)
function initCourses() {
    if (!localStorage.getItem("courses")) {
        localStorage.setItem("courses", JSON.stringify(defaultCourses));
    }
}

// Barcha kurslarni olish funksiyasi (Frontend uchun)
function getAllCourses() {
    initCourses();
    return JSON.parse(localStorage.getItem("courses"));
}

// ID bo'yicha bitta kursni topish
function getCourseById(courseId) {
    const courses = getAllCourses();
    return courses.find(course => course.id === courseId);
}

// Loyiha ishga tushganda bazani tayyorlash
initCourses();
