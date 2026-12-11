export function visibleItems(items, filter, query = '') {
  const q = String(query ?? '').trim().toLowerCase()
  return items.filter(item => (filter === 'all' || item.status === filter) && item.title.toLowerCase().includes(q))
}
export function validateTitle(title) { return typeof title !== 'string' || !title.trim() ? 'Введите название задачи' : '' }
export function counts(items) { const result = {all:items.length,new:0,doing:0,done:0}; for (const item of items) if (['new','doing','done'].includes(item.status)) result[item.status]++; return result }
export function makeItem(id, title, priority) {
  if (validateTitle(title)) throw new Error(validateTitle(title))
  if (![1,2,3].includes(priority)) throw new Error('Некорректный приоритет')
  return { id, title: title.trim(), status: 'new', priority }
}
export function removeItem(items,id) { return items.filter(i=>i.id!==id) }

// Адаптер нового dataset: active -> статус, отсутствующие поля -> безопасные значения.
export function normalizeItems(records) {
  if (!Array.isArray(records)) throw new Error('Некорректный список задач')
  const ids = new Set()
  return records.map(item => {
    if (!item || !Number.isSafeInteger(item.id) || item.id < 1 || ids.has(item.id) || (item.title != null && validateTitle(item.title))) throw new Error('Некорректная запись')
    ids.add(item.id)
    return {id:item.id,title:item.title == null ? `Без названия #${item.id}` : item.title.trim(),status:['new','doing','done'].includes(item.status)?item.status:(item.active===true?'doing':'new'),priority:[1,2,3].includes(item.priority)?item.priority:2}
  })
}
