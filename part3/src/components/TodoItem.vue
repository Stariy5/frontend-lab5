<template>
  <div class="row">
    <label class="left">
      <input type="checkbox" :checked="todo.completed" @change="$emit('toggle', todo.id, !todo.completed)" />
      <span :class="{ done: todo.completed }">{{ todo.title }}</span>
    </label>
    <button class="trash" @click="$emit('ask-delete', todo.id)">🗑</button>
  </div>
</template>

<script setup>
defineProps({
  todo: { type: Object, required: true }
});

defineEmits(["toggle", "ask-delete"]);
</script>

<style scoped>
.row { display: flex; align-items: center; justify-content: space-between; padding: 10px 12px; border: 1px solid #e5e5e5; border-radius: 12px; }
.left { display: flex; align-items: center; gap: 10px; }
.done { text-decoration: line-through; color: #888; }
.trash { border: none; background: transparent; cursor: pointer; font-size: 18px; }
</style>