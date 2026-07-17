import { ref, watch, computed } from 'vue'

// 1. O ESTADO GLOBAL: Variáveis fora da função criam um Singleton real
const sessions = ref([])
const STORAGE_KEY = 'pomodoro_history_local'

// Hidratação imediata no momento em que o arquivo é importado
const saved = localStorage.getItem(STORAGE_KEY)
if (saved) {
  sessions.value = JSON.parse(saved)
}

// O Watcher global que garante a persistência na memória sempre
watch(
  sessions,
  (newSessions) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newSessions))
  },
  { deep: true },
)

export function useHistory() {
  const addSession = (durationInSeconds, type = 'Foco') => {
    sessions.value.push({
      id: Date.now().toString(),
      timestamp: Date.now(),
      duration: durationInSeconds,
      type: type,
    })
  }

  const clearHistory = () => {
    // Como o watch está ativo lá em cima, zerar o array aqui
    // zera automaticamente o localStorage também
    sessions.value = []
  }

  const totalFocusTimeToday = computed(() => {
    const today = new Date().setHours(0, 0, 0, 0)
    const focusSessionsToday = sessions.value.filter((session) => {
      return session.timestamp >= today && session.type === 'Foco'
    })
    return Math.floor(focusSessionsToday.reduce((acc, curr) => acc + curr.duration, 0) / 60)
  })

  return {
    sessions,
    addSession,
    clearHistory,
    totalFocusTimeToday,
  }
}
