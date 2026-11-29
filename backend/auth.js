// Yangi foydalanuvchini ro'yxatdan o'tkazish (Sign Up)
function registerUser(fullName, phone, password) {
    if (!fullName || !phone || !password) {
        return { success: false, message: "Barcha maydonlarni to'ldiring!" };
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Telefon raqam oldin ro'yxatdan o'tganini tekshirish
    const isExist = users.some(user => user.phone === phone);
    if (isExist) {
        return { success: false, message: "Bu telefon raqam oldin ro'yxatdan o'tgan!" };
    }

    const newUser = {
        id: Date.now(),
        fullName: fullName,
        phone: phone,
        password: password,
        enrolledCourses: []
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    return { success: true, message: "Muvaffaqiyatli ro'yxatdan o'tdingiz!", user: newUser };
}

// Tizimga kirish (Login)
function loginUser(phone, password) {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(u => u.phone === phone && u.password === password);
    if (!user) {
        return { success: false, message: "Telefon raqam yoki parol noto'g'ri!" };
    }

    localStorage.setItem("currentUser", JSON.stringify(user));
    return { success: true, message: "Xush kelibsiz, " + user.fullName, user: user };
}

// Hozir tizimda kirib turgan foydalanuvchini olish
function getCurrentUser() {
    return JSON.parse(localStorage.getItem("currentUser"));
}

// Tizimdan chiqish (Logout)
function logoutUser() {
    localStorage.removeItem("currentUser");
    return { success: true, message: "Tizimdan chiqdingiz." };
}
