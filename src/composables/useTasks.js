import { ref, watch } from 'vue'

export function useTasks() {
  const tasks = ref([])
  const STORAGE_KEY = 'pomodoro_tasks_local'

  // 1. Hidratação (Buscar dados salvos ao iniciar)
  const loadTasks = () => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      tasks.value = JSON.parse(saved)
    }
  }

  // 2. Persistência Automática (Salvar sempre que houver mudança)
  watch(
    tasks,
    (newTasks) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newTasks))
    },
    { deep: true },
  )

  // 3. Mutações
  const addTask = (title) => {
    if (!title.trim()) return

    tasks.value.push({
      id: Date.now().toString(), // Gera um ID único baseado no tempo
      title: title.trim(),
      done: false,
    })
  }

  const toggleTask = (id) => {
    const task = tasks.value.find((t) => t.id === id)
    if (task) task.done = !task.done
  }

  const deleteTask = (id) => {
    tasks.value = tasks.value.filter((t) => t.id !== id)
  }

  // Executa a hidratação na criação do composable
  loadTasks()

  return {
    tasks,
    addTask,
    toggleTask,
    deleteTask,
  }
}
