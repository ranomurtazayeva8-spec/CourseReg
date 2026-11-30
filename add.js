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


