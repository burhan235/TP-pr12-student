<script>
import FilterPanel from './components/FilterPanel.vue'
import ItemList from './components/ItemList.vue'
import initialItems from './data/items.json'
import filters from './data/filters.json'
import states from './data/ui_states.json'
import {visibleItems,counts,validateTitle,makeItem,removeItem} from './taskLogic.js'
export default {
  components:{FilterPanel,ItemList},
  data(){return {items:[],filters,states,filter:'all',query:'',loading:true,error:'',mode:'success',title:'',priority:2,formError:'',notice:'',nextId:1}},
  computed:{visible(){return visibleItems(this.items,this.filter,this.query)},stats(){return counts(this.items)},statuses(){return this.filters.filter(f=>f.id!=='all')},visibleCount(){return this.visible.length}},
  mounted(){this.loadItems()},
  methods:{
    loadItems(){try{this.items=initialItems.map(i=>({...i}));this.nextId=Math.max(0,...this.items.map(i=>i.id))+1;this.error=''}catch(e){this.error=e.message}finally{this.loading=false}},
    setMode(mode){this.mode=mode;this.notice='';this.loading=mode==='loading';this.error=mode==='error'?(this.states.find(s=>s.state==='error')?.message||'Ошибка'):'';if(mode==='empty'||mode==='success'){this.loadItems();if(mode==='empty')this.items=[];this.filter='all';this.query=''}},
    add(){this.formError=validateTitle(this.title);if(this.formError)return;this.items.push(makeItem(this.nextId++,this.title,this.priority));this.title='';this.filter='all';this.query='';this.notice='Задача добавлена'},
    remove(id){this.items=removeItem(this.items,id);this.notice='Задача удалена'},
    changeStatus(id,status){if(!this.statuses.some(s=>s.id===status))return;this.items=this.items.map(i=>i.id===id?{...i,status}:i);this.notice='Статус изменён'}
  }
}
</script>
<template><header><div class="wrap brand"><span>Менеджер задач</span><span>ПР №12 · Vue 3</span></div></header><main class="wrap"><section class="intro"><p class="eyebrow">OPTIONS API / УЧЕБНЫЙ ПРОЕКТ</p><h1>Каталог задач</h1><p>Управление задачами, статусами и приоритетами.</p></section><section class="stats"><div v-for="f in filters" :key="f.id" class="panel"><span>{{f.title}}</span><strong>{{stats[f.id]}}</strong></div></section><section class="panel scenario"><label>Проверка состояния<select :value="mode" @change="setMode($event.target.value)"><option v-for="s in states" :key="s.state" :value="s.state">{{({loading:'Загрузка',error:'Ошибка',empty:'Пустой список',success:'Успех'})[s.state]}}</option></select></label><small>Учебная имитация состояний из ui_states.json. Успех восстанавливает исходные задачи.</small></section><p v-if="loading" class="panel" role="status">Загрузка данных…</p><section v-else-if="error" class="panel" role="alert"><h2>Ошибка загрузки</h2><p>{{error}}</p><button @click="setMode('success')">Повторить</button></section><template v-else><form class="panel create" @submit.prevent="add" novalidate><h2>Новая задача</h2><div class="form-row"><label>Название<input v-model="title" placeholder="Введите название" :aria-invalid="!!formError" @input="formError=''"><small v-if="formError" class="error" role="alert">{{formError}}</small></label><label>Приоритет<select v-model.number="priority"><option v-for="n in 3" :key="n" :value="n">{{n}}</option></select></label><button class="primary">Добавить</button></div></form><p v-if="notice" class="notice" role="status">{{notice}}</p><FilterPanel :filters="filters" :filter="filter" :query="query" @filter="filter=$event" @query="query=$event"/><p class="muted">Показано: {{visibleCount}} из {{stats.all}}</p><section v-if="visibleCount===0" class="panel empty"><h2>Задачи не найдены</h2><p>Добавьте задачу или измените фильтр.</p><button @click="filter='all';query=''">Сбросить фильтр</button></section><ItemList v-else :items="visible" :statuses="statuses" @remove="remove" @status="changeStatus"/></template></main><footer class="wrap">Практическая работа №12 · Vue 3 · Options API</footer></template>
