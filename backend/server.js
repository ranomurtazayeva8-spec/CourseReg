const express = require('express');
const { DatabaseSync } = require('node:sqlite');
const crypto = require('crypto');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Ma'lumotlar bazasini ulash
const db = new DatabaseSync('./database.db');

// Jadvallar bo'lmasa avtomatik yaratish
db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        login TEXT UNIQUE,
        password TEXT
    );
    CREATE TABLE IF NOT EXISTS courses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        description TEXT
    );
    CREATE TABLE IF NOT EXISTS enrollments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT,
        phone TEXT
    );
`);

// Parolni SHA-256 bilan hashlash
function hashPassword(password) {
    return crypto.createHash('sha256').update(password).digest('hex');
}

// 1-VAZIFA: REGISTER VA LOGIN API (Token bilan)
app.post('/api/register', (req, res) => {
    const { login, password } = req.body;
    if (!login || !password) return res.status(400).json({ error: "Login va parolni kiriting!" });

    try {
        const hashed = hashPassword(password);
        const stmt = db.prepare('INSERT INTO users (login, password) VALUES (?, ?)');
        stmt.run(login, hashed);
        res.status(201).json({ message: "Muvaffaqiyatli ro'yxatdan o'tdingiz!" });
    } catch (err) {
        res.status(400).json({ error: "Bu login allaqachon band!" });
    }
});

app.post('/api/login', (req, res) => {
    const { login, password } = req.body;
    if (!login || !password) return res.status(400).json({ error: "Login va parolni kiriting!" });

    const hashed = hashPassword(password);
    const stmt = db.prepare('SELECT * FROM users WHERE login = ? AND password = ?');
    const user = stmt.get(login, hashed);

    if (!user) return res.status(401).json({ error: "Login yoki parol noto'g'ri!" });

    const token = crypto.randomBytes(24).toString('hex');
    res.json({ message: "Kirish muvaffaqiyatli!", token: token, user: user.login });
});

// 2-VAZIFA: QIDIRUV API (So'z bo'yicha topish)
app.get('/api/courses', (req, res) => {
    const search = req.query.search;
    let rows;

    if (search) {
        const stmt = db.prepare('SELECT * FROM courses WHERE title LIKE ? OR description LIKE ?');
        rows = stmt.all(`%${search}%`, `%${search}%`);
    } else {
        const stmt = db.prepare('SELECT * FROM courses');
        rows = stmt.all();
    }

    res.json(rows);
});

// 3-VAZIFA: ARIZA API (Ism, Email, Telefon)
app.post('/api/enroll', (req, res) => {
    const { name, email, phone } = req.body;
    if (!name || !email || !phone) {
        return res.status(400).json({ error: "Ism, email va telefon raqamni to'liq kiriting!" });
    }

    const stmt = db.prepare('INSERT INTO enrollments (name, email, phone) VALUES (?, ?, ?)');
    stmt.run(name, email, phone);
    res.status(201).json({ message: "Arizangiz bazaga muvaffaqiyatli saqlandi!" });
});

app.listen(PORT, () => {
    console.log(`Hilolaning Backend serveri ishga tushdi: http://localhost:${PORT}`);
});
