<script>
export default { props:{item:{type:Object,required:true}, statuses:{type:Array,required:true}}, emits:['remove','status'], computed:{statusTitle(){return this.statuses.find(s=>s.id===this.item.status)?.title ?? this.item.status}} }
</script>
<template><article class="task"><div class="task-top"><span class="tag" :class="item.status">{{statusTitle}}</span><span class="muted">#{{item.id}}</span></div><h3>{{item.title}}</h3><p>Приоритет: {{item.priority}}</p><label>Статус<select :value="item.status" @change="$emit('status',item.id,$event.target.value)"><option v-for="s in statuses" :key="s.id" :value="s.id">{{s.title}}</option></select></label><button class="danger" @click="$emit('remove',item.id)">Удалить</button></article></template>
