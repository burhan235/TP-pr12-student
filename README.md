# Практическая работа №13 — Vue 3. Composition API
Продолжение ПР №12. Ветка `composition-api` создаётся от готовой ветки `main` репозитория TP-pr12-student. Исходная версия Options API остаётся в main.

## Запуск
Node.js 18+ (рекомендуется 22), npm.
```bash
npm install
npm run dev
npm test
npm run build
```
Открыть адрес Vite (обычно http://localhost:5173).

## Карта миграции (migration_map.csv)
| Options API (ПР12) | Composition API (ПР13) | Реализация |
|---|---|---|
| data | ref / reactive | useItems: items, filter, loading; App: title |
| computed | computed | useItems: visible, stats |
| methods | functions | useItems: addItem, remove, changeStatus |
| mounted | onMounted | App: загрузка records |
| props | defineProps | FilterPanel, ItemList, ItemCard |
| emits | defineEmits | те же три дочерних компонента |

`useItems` объединяет состояние, загрузку, фильтрацию и операции без зависимости от HTML. App управляет формой и выбором источника; дочерние компоненты получают props и передают события. В JS ref читается через .value, в шаблоне Vue разворачивает его автоматически. Composable позволяет повторно использовать связанную логику, а не помещать всё в один setup.

## Данные
`src/data/items.json`, `edge_cases.json`, `migration_map.csv` — оригиналы ПР13. Новый набор содержит 10 элементов с active вместо status/priority: true → doing, false → new, приоритет по умолчанию 2. Это явное решение адаптации схемы, не исходные поля. Отсутствующий статус → new. `items-pr12.json` — оригинал ПР12 для сравнения; фильтры и UI-состояния сохранены. Выбор источника позволяет сравнить 12 старых задач и 10 новых, а также оба edge case. Смена источника или режима успеха сбрасывает изменения; данные в памяти.

## Проверка
`npm test` — 17 проверок чистой логики и данных (10 прежних + 7 новых). См. docs/checklist.md. Проверить Console, браузер и production build локально. Не загружать node_modules, dist. Сохранить package-lock.json после npm install.

## Git
Ветка composition-api от main. Отдельные коммиты: dataset, адаптер и тесты, composable, компоненты и App, документация. Не объединять с main до проверки преподавателем.
