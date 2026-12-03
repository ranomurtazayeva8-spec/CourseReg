# CourseReg — Kurslarga onlayn yozilish platformasi

**CourseReg** — bu o'quv markazlari va ta'lim kurslariga onlayn yozilish hamda o'quv jarayonini boshqarish uchun yaratilgan veb-platforma.

## Jamoa a'zolari va rollar
* **Team Lead:** Murtazayeva Ra'no (`@ranomurtazayeva8-spec`) — Loyiha boshqaruvi, GitHub nazorati, hujjatlashtirish va integratsiya.
* **Backend:** Tojimuratova Hilola — REST API, autentifikatsiya va server mantig'i.
* **Frontend:** Ravshanova Shodiyona — Foydalanuvchi interfeysi va API integratsiyasi.
* **Database:** Meliqo'ziyeva Mubinabonu — Ma'lumotlar bazasi arxitekturasi va jadvallar.

## Loyihani ishga tushirish tartibi
1. Repozitoriyni yuklab oling: `git clone https://github.com`
2. `.env.example` faylidan nusxa olib `.env` faylini yarating va ma'lumotlar bazasi sozlamalarini kiriting.
3. `database/schema.sql` fayli orqali ma'lumotlar bazasi jadvallarini yarating.
4. Backend serverni ishga tushiring va `index.html` faylini brauzerda oching.

## Asosiy API Endpointlar
* `GET /api/courses` — Barcha kurslar ro'yxatini olish
* `POST /api/auth/register` — Yangi foydalanuvchini ro'yxatdan o'tkazish
* `POST /api/auth/login` — Tizimga kirish
* `POST /api/enroll` — Tanlangan kursga yozilish

