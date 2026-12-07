const coursesData = {
    frontend: {
        tag: "🔥 Eng mashhur yo‘nalish",
        title: "Frontend Dasturlash",
        desc: "Noldan boshlab zamonaviy, tezkor va barcha qurilmalarga moslashuvchan veb-saytlar hamda veb-ilovalarni yaratishni o‘rganasiz.",
        duration: "4 oy (haftada 3 kun)",
        price: "600 000 so'm/oy",
        mentor: "Jamshid Aliyev",
        topics: ["HTML5 & CSS3 (Flexbox, Grid)", "JavaScript (ES6+, DOM, API)", "React.js va Redux Toolkit", "Git, GitHub va Jamoaviy ish", "Tailwind CSS & Bootstrap", "Real Portfolio loyihalar"],
        address: "Toshkent sh., Chilonzor tumani, Bunyodkor ko‘chasi 42-uy (Novza metrosi yonida)",
        phone1: "+998 90 123 45 67",
        phone2: "+998 71 200 11 22",
        mapUrl: "https://google.com"
    },
    backend: {
        tag: "⚡ Yuqori talab",
        title: "Backend Dasturlash",
        desc: "Saytlar va mobil ilovalarning ichki mantiqini, server qismini, ma'lumotlar bazasi va xavfsiz API larni yaratishni o‘rganing.",
        duration: "5 oy (haftada 3 kun)",
        price: "700 000 so'm/oy",
        mentor: "Sardor Rahimov",
        topics: ["Python dasturlash tili", "PostgreSQL va SQL so‘rovlar", "Django & Django REST Framework", "Telegram Botlar yaratish", "Docker va Linux asoslari", "Click/Payme to‘lov tizimlari"],
        address: "Toshkent sh., Yunusobod tumani, Amir Temur shoh ko‘chasi 108-uy (Bodomzor metrosi)",
        phone1: "+998 93 456 78 90",
        phone2: "+998 71 200 33 44",
        mapUrl: "https://google.com"
    },
    uiux: {
        tag: "🎨 Ijodiy kasb",
        title: "UI/UX Dizayn",
        desc: "Foydalanuvchilar uchun tushunarli, qulay va zamonaviy veb-sayt hamda mobil ilova dizaynlarini chizishni noldan o‘zlashtiring.",
        duration: "3 oy (haftada 3 kun)",
        price: "550 000 so'm/oy",
        mentor: "Malika Karimova",
        topics: ["Figma dasturi to‘liq", "UX tadqiqot va User Flow", "Typography va Ranglar nazariyasi", "Design System yaratish", "Interaktiv Prototiplash", "Behance va Dribbble portfolio"],
        address: "Toshkent sh., Mirzo Ulug‘bek tumani, Mustaqillik shoh ko‘chasi 75-uy",
        phone1: "+998 99 777 88 99",
        phone2: "+998 71 200 55 66",
        mapUrl: "https://google.com"
    },
    flutter: {
        tag: "📱 Mobil dasturlash",
        title: "Flutter Mobil Dasturlash",
        desc: "Bitta kod yozish orqali ham Android, ham iOS smartfonlari uchun mukammal ishlaydigan mobil ilovalar tuzing.",
        duration: "5 oy (haftada 3 kun)",
        price: "750 000 so'm/oy",
        mentor: "Bekzod Tursunov",
        topics: ["Dart dasturlash asoslari", "Flutter Widgetlar arxitekturasi", "State Management (Bloc/Provider)", "REST API va Firebase ulash", "Xaritalar va Push-bildirishnomalar", "Play Market va App Store ga joylash"],
        address: "Toshkent sh., Shayxontohur tumani, Navoiy ko‘chasi 27-uy (Xadra maydoni)",
        phone1: "+998 91 222 33 44",
        phone2: "+998 71 200 77 88",
        mapUrl: "https://google.com"
    },
    cyber: {
        tag: "🛡️ Axborot xavfsizligi",
        title: "Kiberxavfsizlik",
        desc: "Kompaniya tarmoqlari va veb-saytlarini kiberhujumlardan himoya qilish hamda zaifliklarni aniqlash mutaxassisi bo‘ling.",
        duration: "4 oy (haftada 3 kun)",
        price: "800 000 so'm/oy",
        mentor: "Otabek Yusupov",
        topics: ["Kompyuter tarmoqlari (TCP/IP)", "Kali Linux va Terminal", "Veb-ilovalar zaifliklari (OWASP)", "Etik xakerlik (Pentesting)", "Kriptografiya asoslari", "Tizimlarni himoyalash amaliyoti"],
        address: "Toshkent sh., Mirobod tumani, Oybek ko‘chasi 16-uy (Oybek metrosi yonida)",
        phone1: "+998 94 555 66 77",
        phone2: "+998 71 200 99 00",
        mapUrl: "https://google.com"
    },
    smm: {
        tag: "📈 Marketing & Biznes",
        title: "SMM va Digital Marketing",
        desc: "Ijtimoiy tarmoqlar orqali bizneslarning savdosini oshirish, brendni tanitish va professional reklama yoqishni o‘rganing.",
        duration: "2 oy (haftada 3 kun)",
        price: "450 000 so'm/oy",
        mentor: "Dilnoza Saidova",
        topics: ["Kontent-reja va Kopirayting", "Instagram va Telegram rivojlantirish", "Facebook & Instagram Targeting", "Mobilografiya va Reels montaj", "Raqobatchilar tahlili", "Real mijozlar bilan ishlash"],
        address: "Toshkent sh., Yakkasaroy tumani, Shota Rustaveli ko‘chasi 53-uy",
        phone1: "+998 95 888 99 00",
        phone2: "+998 71 200 12 34",
        mapUrl: "https://google.com"
    }
};

let registrations = JSON.parse(localStorage.getItem('courseRegs')) || [];
renderRegistrations();

function submitCourseForm(event, courseTitle) {
    event.preventDefault();
    const form = event.target;
    const fullName = form.fullName.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const feedback = form.querySelector('.form-feedback');

    const newReg = {
        id: Date.now(),
        course: courseTitle,
        name: fullName,
        email: email,
        phone: phone,
        date: new Date().toLocaleDateString('uz-UZ')
    };

    registrations.unshift(newReg);
    localStorage.setItem('courseRegs', JSON.stringify(registrations));
    renderRegistrations();

    feedback.style.color = '#16a34a';
    feedback.textContent = `✅ Rahmat, ${fullName}! Arizangiz qabul qilindi.`;
    form.reset();

    setTimeout(() => {
        feedback.textContent = '';
    }, 4000);
}

function renderRegistrations() {
    const list = document.getElementById('registrationsList');
    const countBadge = document.getElementById('regCount');
    countBadge.textContent = registrations.length;

    if (registrations.length === 0) {
        list.innerHTML = '<p class="empty-msg">Hozircha birorta kursga ariza yubormadingiz.</p>';
        return;
    }

    list.innerHTML = registrations.map(item => `
        <div class="reg-item">
            <div>
                <strong>${item.course}</strong> <br>
                <small>👤 ${item.name} • 📧 ${item.email} • 📞 ${item.phone}</small>
            </div>
            <span style="color: #16a34a; font-weight: 700; font-size: 0.85rem;">Qabul qilindi (${item.date})</span>
        </div>
    `).join('');
}

function openCourseModal(courseKey) {
    const data = coursesData[courseKey];
    if (!data) return;

    document.getElementById('modalTag').textContent = data.tag;
    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalDesc').textContent = data.desc;
    document.getElementById('modalDuration').textContent = data.duration;
    document.getElementById('modalPrice').textContent = data.price;
    document.getElementById('modalMentor').textContent = data.mentor;
    document.getElementById('modalAddress').textContent = data.address;

    const p1 = document.getElementById('modalPhone1');
    p1.textContent = data.phone1;
    p1.href = `tel:${data.phone1.replace(/\s+/g, '')}`;

    const p2 = document.getElementById('modalPhone2');
    p2.textContent = data.phone2;
    p2.href = `tel:${data.phone2.replace(/\s+/g, '')}`;

    document.getElementById('modalMapLink').href = data.mapUrl;

    document.getElementById('modalTopics').innerHTML = data.topics.map(t => `<li>${t}</li>`).join('');
    document.getElementById('courseModal').classList.add('active');
}

function closeCourseModal() {
    document.getElementById('courseModal').classList.remove('active');
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCourseModal();
});

function filterCourses(category, btnElement) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    btnElement.classList.add('active');

    document.querySelectorAll('.course-row-card').forEach(card => {
        card.style.display = (category === 'all' || card.dataset.category === category) ? 'grid' : 'none';
    });
}
const TRANSLATIONS = {
  uz: {
    brand: "EduStart",
    loginTitle: "Tizimga kirish",
    loginSubtitle: "Kurslarga yozilish uchun login va parolni kiriting",
    loginBtn: "Kirish",
    logoutBtn: "Chiqish",
    coursesTab: "Kurslar (6+)",
    profileTab: "Kabinetim",
    adminTab: "Admin panel",
    searchPlaceholder: "Kurs nomi yoki ustoz bo'yicha qidirish...",
    allCategories: "Barcha yo'nalishlar",
    onlySaved: "Faqat sevimlilar",
    resetFilters: "Tozalash",
    enrollBtn: "Kursga yozilish",
    enrolledBadge: "Siz yozilgansiz ✅",
    detailsBtn: "Batafsil",
    myCoursesTitle: "Mening kurslarim",
    cancelEnrollBtn: "Bekor qilish",
    profileTitle: "Profil ma'lumotlari",
    saveProfileBtn: "Saqlash",
    confirmEnrollTitle: "Kursga yozilishni tasdiqlash",
    confirmBtn: "Tasdiqlash",
    cancelBtn: "Yopish",
    addCourseTitle: "Yangi kurs qo'shish",
    addCourseBtn: "Kurs qo'shish",
    deleteBtn: "O'chirish",
    enrollmentsListTitle: "Yozilgan o'quvchilar ro'yxati"
  },
  ru: {
    brand: "EduStart",
    loginTitle: "Вход в систему",
    loginSubtitle: "Введите логин и пароль для записи на курсы",
    loginBtn: "Войти",
    logoutBtn: "Выйти",
    coursesTab: "Курсы",
    profileTab: "Кабинет",
    adminTab: "Админ панель",
    searchPlaceholder: "Поиск по названию курса или преподавателю...",
    allCategories: "Все направления",
    onlySaved: "Только избранное",
    resetFilters: "Сбросить",
    enrollBtn: "Записаться",
    enrolledBadge: "Вы записаны ✅",
    detailsBtn: "Подробнее",
    myCoursesTitle: "Мои курсы",
    cancelEnrollBtn: "Отменить",
    profileTitle: "Данные профиля",
    saveProfileBtn: "Сохранить",
    confirmEnrollTitle: "Подтверждение записи",
    confirmBtn: "Подтвердить",
    cancelBtn: "Закрыть",
    addCourseTitle: "Добавить курс",
    addCourseBtn: "Добавить",
    deleteBtn: "Удалить",
    enrollmentsListTitle: "Список записанных студентов"
  },
  en: {
    brand: "EduStart",
    loginTitle: "Sign In",
    loginSubtitle: "Enter your login and password to enroll in courses",
    loginBtn: "Sign In",
    logoutBtn: "Logout",
    coursesTab: "Courses",
    profileTab: "My Cabinet",
    adminTab: "Admin Panel",
    searchPlaceholder: "Search by course title or instructor...",
    allCategories: "All categories",
    onlySaved: "Saved only",
    resetFilters: "Reset",
    enrollBtn: "Enroll now",
    enrolledBadge: "Enrolled ✅",
    detailsBtn: "Details",
    myCoursesTitle: "My Enrolled Courses",
    cancelEnrollBtn: "Cancel",
    profileTitle: "Profile Settings",
    saveProfileBtn: "Save changes",
    confirmEnrollTitle: "Confirm Enrollment",
    confirmBtn: "Confirm",
    cancelBtn: "Close",
    addCourseTitle: "Add New Course",
    addCourseBtn: "Add Course",
    deleteBtn: "Delete",
    enrollmentsListTitle: "Enrolled Students"
  }
};

function getLang() {
  return localStorage.getItem("platform_lang_v1") || "uz";
}

function setLang(lang) {
  localStorage.setItem("platform_lang_v1", lang);
}

function t(key) {
  const lang = getLang();
  return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.uz[key] || key;
}



function handleAuth(e) {
    e.preventDefault();
    localStorage.setItem('loggedUser', document.getElementById('authEmail').value);
    document.getElementById('authModal').style.display = 'none';
}
function logoutUser() {
    localStorage.removeItem('loggedUser');
    location.reload();
}
if (localStorage.getItem('loggedUser') && document.getElementById('authModal')) {
    document.getElementById('authModal').style.display = 'none';
}
function searchCourses() {
    const q = document.getElementById('courseSearch').value.toLowerCase();
    document.querySelectorAll('.course-row-card').forEach(c => {
        c.style.display = c.innerText.toLowerCase().includes(q) ? 'grid' : 'none';
    });
}
function openProfileModal() {
    document.getElementById('profEmail').value = localStorage.getItem('loggedUser') || '';
    document.getElementById('profName').value = localStorage.getItem('userFullName') || '';
    document.getElementById('profRegCount').textContent = (JSON.parse(localStorage.getItem('courseRegs')) || []).length;
    document.getElementById('profileModal').style.display = 'flex';
}
function closeProfileModal() {
    document.getElementById('profileModal').style.display = 'none';
}
function saveProfile() {
    localStorage.setItem('userFullName', document.getElementById('profName').value.trim());
    document.getElementById('profMsg').textContent = 'Profil saqlandi!';
    setTimeout(() => { document.getElementById('profMsg').textContent = ''; closeProfileModal(); }, 1200);
}
window.filterCourses = function(category, btnElement) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');
    document.querySelectorAll('.course-row-card').forEach(card => {
        card.style.display = (category === 'all' || card.getAttribute('data-category') === category) ? 'grid' : 'none';
    });
};
(function renderMentorAndLocation(){
    const extra = {
        frontend: { exp: "6 yillik tajriba • Senior Frontend (EPAM)", loc: "Toshkent sh., Chilonzor t., Bunyodkor ko'chasi 42-uy (Novza metrosi)", map: "https://google.com" },
        backend: { exp: "7 yillik tajriba • Senior Python & DevOps", loc: "Toshkent sh., Yunusobod t., Amir Temur shoh ko'chasi 108-uy (Bodomzor metrosi)", map: "https://google.com" },
        uiux: { exp: "5 yillik tajriba • Lead Product Designer", loc: "Toshkent sh., Mirzo Ulug'bek t., Mustaqillik shoh ko'chasi 75-uy", map: "https://google.com" },
        flutter: { exp: "5 yillik tajriba • Mobile Tech Lead (iOS/Android)", loc: "Toshkent sh., Shayxontohur t., Navoiy ko'chasi 27-uy (Xadra maydoni)", map: "https://google.com" },
        cyber: { exp: "8 yillik tajriba • Sertifikatlangan Pentester (CEH)", loc: "Toshkent sh., Mirobod t., Oybek ko'chasi 16-uy (Oybek metrosi)", map: "https://google.com" },
        smm: { exp: "4 yillik tajriba • Digital Marketing Strategist", loc: "Toshkent sh., Yakkasaroy t., Shota Rustaveli ko'chasi 53-uy", map: "https://google.com" }
    };
    document.querySelectorAll('.course-info-side').forEach(side => {
        const m = (side.getAttribute('onclick') || '').match(/'([^']+)'/);
        if (m && extra[m[1]]) {
            const d = extra[m[1]];
            const box = document.createElement('div');
            box.style.cssText = 'margin-top:12px;padding:10px 12px;background:#f8fafc;border-left:3px solid #4f46e5;border-radius:8px;font-size:13px;color:#334155;line-height:1.5;';
            box.innerHTML = '<div><strong>Ustoz haqida:</strong> ' + d.exp + '</div><div><strong>Manzil:</strong> ' + d.loc + ' <a href="' + d.map + '" target="_blank" onclick="event.stopPropagation()" style="color:#4f46e5;font-weight:700;text-decoration:underline;margin-left:4px;">Xaritada ko\'rish ↗</a></div>';
            side.appendChild(box);
        }
    });
})();

Object.assign(coursesData,{ai:{tag:'Kelajak kasbi',title:'Suniy Intellekt va Data Science',desc:'Python va Machine Learning asoslari.',duration:'6 oy',price:'850 000 som/oy',mentor:'Jasur Qodirov',topics:['Python','Machine Learning'],address:'Toshkent sh., IT Park 4-bino',phone1:'+998 90 999 11 22',phone2:'+998 71 200 88 99',mapUrl:'https://google.com'},motion:{tag:'Video & 3D',title:'Grafika va Motion Dizayn',desc:'Photoshop va After Effects.',duration:'4 oy',price:'650 000 som/oy',mentor:'Aziza Nurmatova',topics:['Photoshop','After Effects'],address:'Toshkent sh., Qatortol 60-uy',phone1:'+998 93 777 44 55',phone2:'+998 71 200 66 77',mapUrl:'https://google.com'},network:{tag:'Tarmoqlar',title:'Tarmoq Administratori (CCNA)',desc:'Cisco va Linux serverlar.',duration:'3 oy',price:'700 000 som/oy',mentor:'Sherzod Hamidov',topics:['Cisco','Linux'],address:'Toshkent sh., Shahrisabz 10-uy',phone1:'+998 99 555 22 33',phone2:'+998 71 200 44 55',mapUrl:'https://google.com'},qa:{tag:'Sifat nazorati',title:'QA Testing va Avtomatlashtirish',desc:'Manual va Automation Testing.',duration:'3 oy',price:'550 000 som/oy',mentor:'Nilufar Karimova',topics:['Postman','Selenium'],address:'Toshkent sh., Bobur 34-uy',phone1:'+998 94 333 11 00',phone2:'+998 71 200 22 11',mapUrl:'https://google.com'}});
document.querySelectorAll('.course-info-side').forEach(s=>{const ex={ai:'6 yillik tajriba • AI Engineer (IT Park) | Toshkent sh., IT Park 4-bino',motion:'5 yillik tajriba • Art Director | Toshkent sh., Qatortol 60-uy',network:'7 yillik tajriba • Cisco CCNP | Toshkent sh., Shahrisabz 10-uy',qa:'4 yillik tajriba • Senior QA Lead | Toshkent sh., Bobur 34-uy'};const m=(s.getAttribute('onclick')||'').match(/'([^']+)'/);if(m&&ex[m[1]]&&!s.innerHTML.includes('Ustoz haqida:')){const b=document.createElement('div');b.style.cssText='margin-top:12px;padding:10px 12px;background:#f8fafc;border-left:3px solid #4f46e5;border-radius:8px;font-size:13px;color:#334155;';b.innerHTML='<strong>Ustoz haqida & Manzil:</strong> '+ex[m[1]];s.appendChild(b);}});

Object.assign(coursesData,{cpp:{tag:'Sport dasturlash',title:'C++ va Algoritmlar',desc:'C++ tili va murakkab algoritmlar.',duration:'4 oy',price:'600 000 som/oy',mentor:'Javohir Tursunov',topics:['Pointers & Memory','STL & Algoritmlar'],address:'Toshkent sh., Olmazor t., Universitet kochasi 4-uy',phone1:'+998 90 111 22 33',phone2:'+998 71 200 10 20',mapUrl:'https://google.com'},gamedev:{tag:'Oyin yaratish',title:'GameDev (Unity 3D & C#)',desc:'Unity dvijogida 3D oyinlar yaratish.',duration:'5 oy',price:'750 000 som/oy',mentor:'Rustam Alimov',topics:['C# skriptlar','3D fizika va animatsiya'],address:'Toshkent sh., Shayxontohur t., Beruniy 12-uy',phone1:'+998 93 222 33 44',phone2:'+998 71 200 30 40',mapUrl:'https://google.com'},devops:{tag:'Bulutli tizimlar',title:'DevOps va Cloud (AWS)',desc:'Docker, Kubernetes va AWS bulut serverlari.',duration:'4 oy',price:'850 000 som/oy',mentor:'Farrux Sobirov',topics:['Linux & Bash','Docker & Kubernetes'],address:'Toshkent sh., Mirzo Ulugbek t., IT Park 2-bino',phone1:'+998 99 333 44 55',phone2:'+998 71 200 50 60',mapUrl:'https://google.com'},buxgalteriya:{tag:'Moliya & Biznes',title:'1C Buxgalteriya va Soliq',desc:'Noldan balansgacha buxgalteriya va 1C 8.3.',duration:'3 oy',price:'500 000 som/oy',mentor:'Gulnora Azizova',topics:['1C 8.3 dasturi','Soliq hisobotlari'],address:'Toshkent sh., Chilonzor t., Muqimiy kochasi 15-uy',phone1:'+998 94 444 55 66',phone2:'+998 71 200 70 80',mapUrl:'https://google.com'}});
document.querySelectorAll('.course-info-side').forEach(s=>{const ex={cpp:'6 yillik tajriba • ICPC Finalist | Toshkent sh., Universitet kochasi 4-uy',gamedev:'5 yillik tajriba • Unity Game Developer | Toshkent sh., Beruniy 12-uy',devops:'8 yillik tajriba • Senior DevOps Engineer | Toshkent sh., IT Park 2-bino',buxgalteriya:'10 yillik tajriba • Bosh hisobchi | Toshkent sh., Muqimiy 15-uy'};const m=(s.getAttribute('onclick')||'').match(/'([^']+)'/);if(m&&ex[m[1]]&&!s.innerHTML.includes('Ustoz haqida')){const b=document.createElement('div');b.style.cssText='margin-top:12px;padding:10px 12px;background:#f8fafc;border-left:3px solid #4f46e5;border-radius:8px;font-size:13px;color:#334155;';b.innerHTML='<strong>Ustoz haqida & Manzil:</strong> '+ex[m[1]];s.appendChild(b);}});

document.addEventListener('DOMContentLoaded',()=>{const list=document.getElementById('courseList');document.querySelectorAll('.course-row-card').forEach(c=>{if(c.parentElement!==list)list.appendChild(c);});});


