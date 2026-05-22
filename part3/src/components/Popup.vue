<template>
  <teleport to="body">
    <div v-if="modelValue" class="backdrop" @click="close">
      <div class="card" @click.stop>
        <slot />
        <div class="actions">
          <button class="btn" @click="close">Cancel</button>
          <button class="btn danger" @click="$emit('confirm')">Yes</button>
        </div>
      </div>
    </div>
  </teleport>
</template>

<script setup>
defineProps({
  modelValue: { type: Boolean, default: false }
});

const emit = defineEmits(["update:modelValue", "confirm"]);

const close = () => emit("update:modelValue", false);
</script>

<style scoped>
.backdrop { position: fixed; inset: 0; background: rgba(0,0,0,.45); display: flex; align-items: center; justify-content: center; }
.card { width: min(420px, 92vw); background: #fff; border-radius: 14px; padding: 16px; font-family: Arial, sans-serif; }
.actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 14px; }
.btn { padding: 8px 12px; border-radius: 10px; border: 1px solid #333; background: #fff; cursor: pointer; }
.danger { border-color: #c00; color: #c00; }
</style>