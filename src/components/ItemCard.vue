<script setup>
import { computed } from 'vue'
const props = defineProps({item:{type:Object,required:true},statuses:{type:Array,required:true}})
defineEmits(['remove','status'])
const statusTitle = computed(()=>props.statuses.find(s=>s.id===props.item.status)?.title ?? props.item.status)
</script>
<template><article class="task"><div class="task-top"><span class="tag" :class="item.status">{{statusTitle}}</span><span class="muted">#{{item.id}}</span></div><h3>{{item.title}}</h3><p>Приоритет: {{item.priority}}</p><label>Статус<select :value="item.status" @change="$emit('status',item.id,$event.target.value)"><option v-for="s in statuses" :key="s.id" :value="s.id">{{s.title}}</option></select></label><button class="danger" @click="$emit('remove',item.id)">Удалить</button></article></template>
