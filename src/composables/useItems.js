import { ref, computed } from 'vue'
import { visibleItems, counts, validateTitle, makeItem, removeItem, normalizeItems } from '../taskLogic.js'

export function useItems(initialItems, filters, states) {
  const items = ref([]), filter = ref('all'), query = ref(''), loading = ref(true), error = ref(''), mode = ref('success'), notice = ref('')
  let nextId = 1
  const visible = computed(() => visibleItems(items.value, filter.value, query.value))
  const stats = computed(() => counts(items.value))
  const statuses = computed(() => filters.filter(f => f.id !== 'all'))
  const visibleCount = computed(() => visible.value.length)
  function loadItems(records = initialItems) {
    loading.value = true
    try { items.value = normalizeItems(records); nextId = items.value.reduce((max,i)=>Math.max(max,i.id),0)+1; error.value = '' }
    catch (e) { items.value = []; error.value = e.message }
    finally { loading.value = false }
  }
  function setMode(value, records = initialItems) {
    mode.value = value; notice.value = ''; loading.value = value === 'loading'
    error.value = value === 'error' ? (states.find(s=>s.state==='error')?.message || 'Ошибка') : ''
    if (value === 'empty' || value === 'success') { loadItems(value==='empty'?[]:records); filter.value='all'; query.value='' }
  }
  function addItem(title, priority) {
    const problem = validateTitle(title)
    if (problem) return problem
    try { const item = makeItem(nextId,title,priority); items.value.push(item); nextId++; filter.value='all'; query.value=''; notice.value='Задача добавлена'; return '' }
    catch(e) { return e.message }
  }
  function remove(id) { items.value = removeItem(items.value,id); notice.value='Задача удалена' }
  function changeStatus(id,status) { if (!statuses.value.some(s=>s.id===status)) return; items.value=items.value.map(i=>i.id===id?{...i,status}:i); notice.value='Статус изменён' }
  return {items,filter,query,loading,error,mode,notice,visible,stats,statuses,visibleCount,loadItems,setMode,addItem,remove,changeStatus}
}
