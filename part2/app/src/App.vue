<template>
  <div class="page">
    <h1>100 Clickers</h1>
    <div class="grid">
      <Clicker
        v-for="n in 100"
        :key="n"
        :amount="n"
        @button-clicked="onClicked(n)"
      >
        <button class="custom">Click +{{ n }}</button>
      </Clicker>
    </div>
  </div>
</template>

<script setup>
import Clicker from "./components/Clicker.vue";

const onClicked = (n) => {
  alert(`Clicker ${n} clicked!`);
};
</script>

<style scoped>
.page { padding: 16px; font-family: Arial, sans-serif; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 10px; }
.custom { padding: 8px 10px; border-radius: 10px; border: 1px solid #333; background: #fff; cursor: pointer; }
</style>
