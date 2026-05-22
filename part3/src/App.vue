<template>
  <div class="page">
    <h1>ToDo List</h1>

    <div class="toggle">
      <label class="chk">
        <input type="checkbox" v-model="useApi" />
        <span>Use Fake API (jsonplaceholder)</span>
      </label>
    </div>

    <div class="bar">
      <input v-model.trim="newTitle" class="inp" placeholder="New Task" @keydown.enter="addTask" />
      <button class="btn" @click="addTask" :disabled="busy">Add</button>
    </div>

    <div class="list">
      <TodoItem
        v-for="t in todos"
        :key="t.id"
        :todo="t"
        @toggle="toggleTask"
        @ask-delete="openDelete"
      />
    </div>

    <Popup v-model="showDelete" @confirm="confirmDelete">
      <div class="msg">
        <div class="title">Delete?</div>
        <div>Please ensure and then confirm!</div>
      </div>
    </Popup>

    <div v-if="error" class="err">{{ error }}</div>
  </div>
</template>

<script setup>
import { ref, watchEffect } from "vue";
import TodoItem from "./components/TodoItem.vue";
import Popup from "./components/Popup.vue";

const LS_TODOS = "lab5_part3_todos";
const LS_USEAPI = "lab5_part3_use_api";

const todos = ref(JSON.parse(localStorage.getItem(LS_TODOS) || "[]"));
const useApi = ref(localStorage.getItem(LS_USEAPI) === "1");
const newTitle = ref("");
const busy = ref(false);
const error = ref("");
const showDelete = ref(false);
const pendingDeleteId = ref(null);

watchEffect(() => {
  localStorage.setItem(LS_TODOS, JSON.stringify(todos.value));
  localStorage.setItem(LS_USEAPI, useApi.value ? "1" : "0");
});

const api = "https://jsonplaceholder.typicode.com/todos";

const mustOk = async (res) => {
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res;
};

const genLocalId = () => Date.now() + Math.floor(Math.random() * 1000000);

const addTask = async () => {
  const title = newTitle.value;
  if (!title || busy.value) return;

  busy.value = true;
  error.value = "";
  try {
    const localId = genLocalId();

    if (useApi.value) {
      const res = await mustOk(await fetch(api, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: 1, title, completed: false })
      }));
      const data = await res.json();
      todos.value = [{ id: localId, apiId: data.id, title, completed: false }, ...todos.value];
    } else {
      todos.value = [{ id: localId, title, completed: false }, ...todos.value];
    }

    newTitle.value = "";
  } catch (e) {
    error.value = String(e);
  } finally {
    busy.value = false;
  }
};

const toggleTask = async (id, nextCompleted) => {
  if (busy.value) return;

  busy.value = true;
  error.value = "";
  try {
    const item = todos.value.find((t) => t.id === id);
    if (!item) return;

    if (useApi.value) {
      const apiId = item.apiId ?? item.id;
      const res = await mustOk(await fetch(`${api}/${apiId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: nextCompleted })
      }));
      await res.json();
    }

    todos.value = todos.value.map((t) => (t.id === id ? { ...t, completed: nextCompleted } : t));
  } catch (e) {
    error.value = String(e);
  } finally {
    busy.value = false;
  }
};

const openDelete = (id) => {
  pendingDeleteId.value = id;
  showDelete.value = true;
};

const confirmDelete = async () => {
  const id = pendingDeleteId.value;
  showDelete.value = false;
  if (id === null || busy.value) return;

  busy.value = true;
  error.value = "";
  try {
    const item = todos.value.find((t) => t.id === id);
    if (!item) return;

    if (useApi.value) {
      const apiId = item.apiId ?? item.id;
      await mustOk(await fetch(`${api}/${apiId}`, { method: "DELETE" }));
    }

    todos.value = todos.value.filter((t) => t.id !== id);
    pendingDeleteId.value = null;
  } catch (e) {
    error.value = String(e);
  } finally {
    busy.value = false;
  }
};
</script>

<style scoped>
.page { max-width: 520px; margin: 0 auto; padding: 16px; font-family: Arial, sans-serif; }
.toggle { margin: 10px 0 12px; }
.chk { display: inline-flex; align-items: center; gap: 10px; cursor: pointer; }
.bar { display: flex; gap: 10px; margin: 12px 0 16px; }
.inp { flex: 1; padding: 10px 12px; border-radius: 12px; border: 1px solid #ddd; }
.btn { padding: 10px 14px; border-radius: 12px; border: 1px solid #333; background: #fff; cursor: pointer; }
.btn:disabled { opacity: .5; cursor: not-allowed; }
.list { display: grid; gap: 10px; }
.err { margin-top: 12px; color: #c00; }
.title { font-size: 20px; font-weight: 700; margin-bottom: 8px; }
</style>