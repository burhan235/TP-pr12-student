export function visibleItems(items, filter, query = '') {
  const q = query.trim().toLowerCase()
  return items.filter(item => (filter === 'all' || item.status === filter) && item.title.toLowerCase().includes(q))
}
export function validateTitle(title) { return typeof title !== 'string' || !title.trim() ? 'Введите название задачи' : '' }
export function counts(items) { return { all: items.length, new: items.filter(i => i.status === 'new').length, doing: items.filter(i => i.status === 'doing').length, done: items.filter(i => i.status === 'done').length } }
export function makeItem(id, title, priority) {
  if (validateTitle(title)) throw new Error(validateTitle(title))
  if (![1,2,3].includes(priority)) throw new Error('Некорректный приоритет')
  return { id, title: title.trim(), status: 'new', priority }
}
export function removeItem(items,id) { return items.filter(i=>i.id!==id) }
