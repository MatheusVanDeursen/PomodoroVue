import { ref } from 'vue'

// 1. Agora o composable pode receber uma função de callback
export function useTimer(onComplete = null) {
  const timeLeft = ref(0)
  const isRunning = ref(false)

  let intervalId = null
  let targetTime = null
  let originalDuration = 0

  const STORAGE_KEY = 'pomodoro_timer_state'

  const saveState = () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        targetTime,
        originalDuration,
        timeLeft: timeLeft.value,
        isRunning: isRunning.value,
      }),
    )
  }

  const loadState = () => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return

    const parsed = JSON.parse(saved)
    originalDuration = parsed.originalDuration

    if (parsed.isRunning && parsed.targetTime) {
      const now = Date.now()

      if (parsed.targetTime > now) {
        targetTime = parsed.targetTime
        isRunning.value = true
        intervalId = setInterval(tick, 1000)
        tick()
      } else {
        // Se a página foi fechada e o tempo acabou offline:
        timeLeft.value = 0
        targetTime = null
        isRunning.value = false
        saveState() // Salva para não disparar 2 vezes caso o usuário dê F5 de novo

        // 2. Dispara o aviso de conclusão
        if (onComplete) onComplete()
      }
    } else {
      timeLeft.value = parsed.timeLeft
      targetTime = parsed.targetTime
      isRunning.value = parsed.isRunning
    }
  }

  const tick = () => {
    if (!targetTime) return

    const now = Date.now()
    const remaining = Math.round((targetTime - now) / 1000)

    if (remaining <= 0) {
      timeLeft.value = 0
      pause()

      // 3. Dispara o aviso de conclusão no uso normal
      if (onComplete) onComplete()
    } else {
      timeLeft.value = remaining
    }
    saveState()
  }

  const start = (durationInSeconds) => {
    originalDuration = durationInSeconds
    timeLeft.value = durationInSeconds
    targetTime = Date.now() + durationInSeconds * 1000
    isRunning.value = true

    if (intervalId) clearInterval(intervalId)
    intervalId = setInterval(tick, 1000)

    saveState()
  }

  const pause = () => {
    isRunning.value = false
    if (intervalId) {
      clearInterval(intervalId)
      intervalId = null
    }
    targetTime = null
    saveState()
  }

  const resume = () => {
    if (timeLeft.value <= 0 || isRunning.value) return
    targetTime = Date.now() + timeLeft.value * 1000
    isRunning.value = true

    if (intervalId) clearInterval(intervalId)
    intervalId = setInterval(tick, 1000)
    saveState()
  }

  const stop = () => {
    pause()
    timeLeft.value = 0
    originalDuration = 0
    saveState()
  }

  const reset = () => {
    pause()
    timeLeft.value = originalDuration
    saveState()
  }

  loadState()

  return {
    timeLeft,
    isRunning,
    start,
    pause,
    resume,
    reset,
    stop,
  }
}
