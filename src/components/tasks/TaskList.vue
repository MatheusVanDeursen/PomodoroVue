<script setup>
import { ref } from 'vue'
import draggable from 'vuedraggable'
import { useTasks } from '../../composables/useTasks'

const { tasks, addTask, toggleTask, deleteTask } = useTasks()
const newTaskTitle = ref('')

const handleAdd = () => {
  addTask(newTaskTitle.value)
  newTaskTitle.value = ''
}
</script>

<template>
  <div class="task-module-teste">
    <h3>Tarefas</h3>

    <form @submit.prevent="handleAdd" class="task-form">
      <input v-model="newTaskTitle" type="text" placeholder="Adicionar nova tarefa..." />
      <button type="submit">Add</button>
    </form>

    <!-- O componente draggable substitui a tag <ul> -->
    <!-- Usamos v-model diretamente na nossa ref 'tasks' -->
    <draggable
      v-if="tasks.length > 0"
      v-model="tasks"
      item-key="id"
      class="task-list"
      handle=".drag-handle"
      ghost-class="ghost"
    >
      <!-- Slot obrigatório '#item' para renderizar cada tarefa -->
      <template #item="{ element: task }">
        <div class="task-item" :class="{ 'is-done': task.done }">
          <span class="drag-handle" title="Arrastar">⠿</span>

          <input type="checkbox" :checked="task.done" @change="toggleTask(task.id)" />
          <span class="task-title">{{ task.title }}</span>
          <button @click="deleteTask(task.id)" class="delete-btn">✕</button>
        </div>
      </template>
    </draggable>

    <p v-else class="empty-state">Sua lista está limpa.</p>
  </div>
</template>

<style scoped>
.task-module-teste {
  border: 1px solid #ccc;
  padding: 1.5rem;
  width: 320px;
  background: #fff;
  font-family: sans-serif;
  margin-top: 2rem;
}

.task-form {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.task-form input {
  flex: 1;
  padding: 0.4rem;
}

.task-list {
  display: flex;
  flex-direction: column;
}

.task-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid #eee;
  background: #fff; /* Fundo sólido previne bugs visuais durante o arraste */
}

/* Estilização do ícone de arrastar */
.drag-handle {
  cursor: grab;
  color: #bbb;
  padding: 0 4px;
  font-size: 1.2rem;
  user-select: none;
}

.drag-handle:active {
  cursor: grabbing;
}

/* Classe aplicada automaticamente ao item que está sendo arrastado */
.ghost {
  opacity: 0.4;
  background-color: #f0f0f0;
}

.task-title {
  flex: 1;
}

.is-done .task-title {
  text-decoration: line-through;
  color: #999;
}

.delete-btn {
  background: none;
  border: none;
  color: #ff4444;
  cursor: pointer;
}

.empty-state {
  font-size: 0.9rem;
  color: #888;
  text-align: center;
}
</style>
