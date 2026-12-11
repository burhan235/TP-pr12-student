<script setup>
import { ref, computed, onMounted } from 'vue'
import FilterPanel from './components/FilterPanel.vue'
import ItemList from './components/ItemList.vue'
import brokenItems from './data/broken_items.json'
import initialItems from './data/items.json'
import previousItems from './data/items-pr12.json'
import edgeCases from './data/edge_cases.json'
import filters from './data/filters.json'
import states from './data/ui_states.json'
import { useItems } from './composables/useItems.js'
const source = ref('current')
const records = computed(() => source.value==='broken'?brokenItems:source.value==='previous'?previousItems:source.value==='current'?initialItems:edgeCases.find(c=>c.case===source.value)?.items ?? [])
const {filter,query,loading,error,mode,notice,visible,stats,statuses,visibleCount,loadItems,setMode:applyMode,addItem,remove,changeStatus} = useItems(initialItems,filters,states)
const title = ref(''), priority = ref(2), formError = ref('')
function setMode(value) { applyMode(value, records.value) }
function add() { formError.value = addItem(title.value,priority.value); if (!formError.value) title.value='' }
onMounted(() => loadItems(records.value))
</script>
<template><header><div class="wrap brand"><span>Менеджер задач</span><span>ПР №14 · Vue 3</span></div></header><main class="wrap"><section class="intro"><p class="eyebrow">COMPOSITION API / QUALITY AUDIT</p><h1>Каталог задач</h1><p>Управление задачами, статусами и приоритетами.</p></section><section class="stats"><div v-for="f in filters" :key="f.id" class="panel"><span>{{f.title}}</span><strong>{{stats[f.id]}}</strong></div></section><section class="panel scenario"><label>Источник данных<select v-model="source" @change="setMode('success')"><option value="broken">Повреждённые данные (ПР14)</option><option value="current">Практика 13</option><option value="previous">Практика 12 (сравнение)</option><option v-for="c in edgeCases" :key="c.case" :value="c.case">{{c.case}}</option></select></label><label>Проверка состояния<select :value="mode" @change="setMode($event.target.value)"><option v-for="s in states" :key="s.state" :value="s.state">{{({loading:'Загрузка',error:'Ошибка',empty:'Пустой список',success:'Успех'})[s.state]}}</option></select></label><small>Учебная имитация состояний из ui_states.json. Успех восстанавливает выбранный набор задач.</small></section><p v-if="loading" class="panel" role="status">Загрузка данных…</p><section v-else-if="error" class="panel" role="alert"><h2>Ошибка загрузки</h2><p>{{error}}</p><button @click="setMode('success')">Повторить</button></section><template v-else><form class="panel create" @submit.prevent="add" novalidate><h2>Новая задача</h2><div class="form-row"><label>Название<input v-model="title" placeholder="Введите название" :aria-invalid="!!formError" @input="formError=''"><small v-if="formError" class="error" role="alert">{{formError}}</small></label><label>Приоритет<select v-model.number="priority"><option v-for="n in 3" :key="n" :value="n">{{n}}</option></select></label><button class="primary">Добавить</button></div></form><p v-if="notice" class="notice" role="status">{{notice}}</p><FilterPanel :filters="filters" :filter="filter" :query="query" @filter="filter=$event" @query="query=$event"/><p class="muted">Показано: {{visibleCount}} из {{stats.all}}</p><section v-if="visibleCount===0" class="panel empty"><h2>Задачи не найдены</h2><p>Добавьте задачу или измените фильтр.</p><button @click="filter='all';query=''">Сбросить фильтр</button></section><ItemList v-else :items="visible" :statuses="statuses" @remove="remove" @status="changeStatus"/></template></main><footer class="wrap">Практическая работа №14 · Vue 3 · Composition API</footer></template>
