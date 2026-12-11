<script setup>
import ItemCard from './ItemCard.vue'
defineProps({items:{type:Array,required:true},statuses:{type:Array,required:true}})
defineEmits(['remove','status'])
</script>
<template><div class="task-grid"><ItemCard v-for="item in items" :key="item.id" :item="item" :statuses="statuses" @remove="$emit('remove',$event)" @status="(id,status)=>$emit('status',id,status)"/></div></template>
