# Практическая работа №12 — Vue 3. Options API
Менеджер задач: фильтрация, поиск, создание, удаление и изменение статуса. Данные преподавателя сохранены без изменений в `src/data`.

## Запуск
Node.js 18+ (рекомендуется 22), npm. Официальная команда создания аналогичного каркаса: `npm create vite@latest TP-pr12-student -- --template vue` (в данном архиве каркас подготовлен вручную, поскольку реестр npm недоступен в среде подготовки).

```bash
npm install
npm run dev
npm test
npm run build
npm run preview
```
Откройте адрес из Terminal (обычно http://localhost:5173).

## Архитектура
- `App.vue`: владелец состояния; `data()` хранит задачи, фильтр, поиск, loading, error; `mounted()` загружает локальный JSON; `computed` вычисляет список и счётчики; `methods` изменяют состояние.
- `FilterPanel`: props filters/filter/query, emits filter/query.
- `ItemList`: принимает массив через props, передаёт события remove/status наверх.
- `ItemCard`: props item/statuses, emits remove/status, ключ id в ItemList.
- `taskLogic.js`: фильтрация, подсчёт, валидация и операции с задачами.
- `src/data`: items.json, filters.json и ui_states.json действительно импортируются приложением.
- `tests`: десять проверок логики и данных через встроенный node:test.

Состояния loading/error/empty/success воспроизводятся через селектор «Проверка состояния». Это учебная имитация, а не сетевой запрос. «Успех» возвращает исходные данные. Изменения хранятся в памяти до перезагрузки. HTML выводится интерполяцией Vue, без v-html. PHP не используется.

## Проверка
См. `docs/checklist.md`. Проверки логики не заменяют проверки в браузере. После npm install выполните production build и проверьте Console. Vue Devtools при наличии: App → data, ItemList → props. Не добавляйте node_modules и dist в Git; package-lock.json после npm install добавьте.
