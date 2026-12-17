# Garden Shop — full-stack учебный интернет-магазин

Проект организован по схеме `client/` + `server/`, как в предоставленном примере структуры.

## Стек
- Frontend: React, Vite, React Router, Context API, CSS
- Backend: Node.js, Express
- База данных: SQLite (`better-sqlite3`)
- Авторизация: bcryptjs + JWT

## Структура
```text
garden-shop/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
├── server/
│   ├── database/
│   │   └── db.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   └── orders.js
│   ├── .env.example
│   ├── index.js
│   └── package.json
├── package.json
└── README.md
```

## Установка и запуск
Требуется Node.js 18+.

1. Откройте корневую папку `garden-shop` в VS Code.
2. Установите зависимости:
   ```bash
   npm install
   npm install --prefix client
   npm install --prefix server
   ```
3. Скопируйте `server/.env.example` в `server/.env` и при желании измените `JWT_SECRET`.
4. Запустите клиент и сервер одновременно:
   ```bash
   npm run dev
   ```
5. Клиент: http://localhost:5173  
   API: http://localhost:5000/api

## Учётные записи
При первом запуске сервер создаёт демонстрационного администратора:
- Email: `admin@gardenshop.ru`
- Пароль: `admin123`

Для демонстрации зарегистрируйте обычного покупателя через страницу «Вход / регистрация».

## Реализовано
- Каталог товаров из SQLite, поиск и фильтр по категориям
- Карточки товаров и добавление в корзину
- Корзина с расчётом суммы
- Регистрация и вход с JWT
- Создание заказа для авторизованного пользователя
- История заказов покупателя
- Админ-панель: создание и удаление товаров, просмотр и изменение статуса заказов
- Защита маршрутов и проверка роли администратора

## Важно
Это учебный проект. Реальная оплата, интеграция со службой доставки, восстановление пароля, подтверждение email и промышленная защита персональных данных не подключены. Перед публикацией замените `JWT_SECRET`, настройте HTTPS, ограничения запросов и безопасное хранение секретов.
