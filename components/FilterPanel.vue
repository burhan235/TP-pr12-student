<script>
export default { props: { filters: {type:Array,required:true}, filter:{type:String,required:true}, query:{type:String,required:true} }, emits:['filter','query'] }
</script>
<template><section class="panel filters" aria-label="Фильтры"><div class="tabs"><button v-for="option in filters" :key="option.id" type="button" :class="{active:filter===option.id}" :aria-pressed="filter===option.id" @click="$emit('filter',option.id)">{{option.title}}</button></div><label>Поиск<input type="search" :value="query" placeholder="Название задачи" @input="$emit('query',$event.target.value)"></label></section></template>
