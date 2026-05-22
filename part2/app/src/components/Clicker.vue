<template>
  <div class="wrap">
    <div class="count">Score: {{ count }}</div>
    <div class="btn" @click="onClick">
      <slot>
        <button>Click</button>
      </slot>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const props = defineProps({
  amount: { type: Number, default: 1 }
});

const emit = defineEmits(["button-clicked"]);

const count = ref(0);

const onClick = () => {
  count.value += props.amount;
  emit("button-clicked");
};
</script>

<style scoped>
.wrap { border: 1px solid #ddd; border-radius: 10px; padding: 10px; width: 170px; }
.count { margin-bottom: 8px; font-family: Arial, sans-serif; }
.btn { display: inline-block; cursor: pointer; }
</style>