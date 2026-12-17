import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database(path.join(__dirname, 'garden-shop.sqlite'));
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'user',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  price REAL NOT NULL,
  stock INTEGER NOT NULL DEFAULT 0,
  description TEXT DEFAULT '',
  emoji TEXT DEFAULT '🌱',
  color TEXT DEFAULT '#e9efe4',
  rating REAL DEFAULT 5,
  reviews INTEGER DEFAULT 0,
  tag TEXT DEFAULT ''
);
CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  delivery TEXT NOT NULL,
  total REAL NOT NULL,
  status TEXT NOT NULL DEFAULT 'Новый',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(user_id) REFERENCES users(id)
);
CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER NOT NULL,
  product_id INTEGER NOT NULL,
  product_name TEXT NOT NULL,
  price REAL NOT NULL,
  quantity INTEGER NOT NULL,
  FOREIGN KEY(order_id) REFERENCES orders(id) ON DELETE CASCADE
);
`);

const count = db.prepare('SELECT COUNT(*) AS count FROM products').get().count;
if (!count) {
  const seed = [
    ['Набор садовых инструментов «Эко»','Инструменты',1890,18,'Практичный набор для ежедневного ухода за растениями.','🧤','#e8eee2',4.9,128,'Хит продаж'],
    ['Лейка металлическая Garden','Полив',1450,24,'Стильная и прочная лейка для полива растений.','🪣','#e6eee9',4.8,86,''],
    ['Семена томата «Солнечный»','Семена',190,65,'Урожайный сорт томатов для теплиц и открытого грунта.','🍅','#f6e9df',4.7,214,'Новинка'],
    ['Органическое удобрение 2 кг','Удобрения',690,31,'Органическое питание для овощных и декоративных культур.','🌱','#e9eddb',4.9,173,''],
    ['Керамическое кашпо «Терра»','Кашпо',1190,12,'Минималистичное кашпо из керамики.','🪴','#f1e7df',4.8,59,''],
    ['Секатор профессиональный','Инструменты',990,20,'Острые лезвия для аккуратной обрезки веток.','✂️','#e6ece7',4.6,97,''],
    ['Шланг поливочный 15 м','Полив',1590,16,'Гибкий армированный шланг для полива сада.','💧','#e3edf0',4.7,42,''],
    ['Смесь семян газонной травы','Семена',850,40,'Смесь сортов для густого и красивого газона.','🌾','#e9efdf',4.8,112,''],
    ['Перчатки садовые Soft','Инструменты',390,53,'Лёгкие защитные перчатки с нескользящим покрытием.','🧤','#f0e9df',4.5,71,''],
    ['Грунт универсальный 10 л','Удобрения',320,80,'Воздухопроницаемый питательный грунт.','🪴','#e9e6dc',4.9,201,''],
    ['Набор кашпо для рассады','Кашпо',540,27,'Комплект ёмкостей для выращивания рассады.','🌿','#e4eee6',4.6,38,''],
    ['Опрыскиватель ручной 1 л','Полив',490,33,'Компактный распылитель для ухода за растениями.','🌧️','#e7edf0',4.7,64,'']
  ];
  const insert = db.prepare('INSERT INTO products (name,category,price,stock,description,emoji,color,rating,reviews,tag) VALUES (?,?,?,?,?,?,?,?,?,?)');
  const transaction = db.transaction(rows => rows.forEach(row => insert.run(...row)));
  transaction(seed);
}
const admin = db.prepare('SELECT id FROM users WHERE email=?').get('admin@gardenshop.ru');
if (!admin) {
  const hash = bcrypt.hashSync('admin123', 10);
  db.prepare('INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)').run('Администратор','admin@gardenshop.ru',hash,'admin');
}
export default db;
