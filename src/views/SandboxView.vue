<script setup>
import { ref, computed, watch } from 'vue'

import TimerDial from '../components/timer/TimerDial.vue'
import TimerControls from '../components/timer/TimerControls.vue'
import TimerModes from '../components/timer/TimerModes.vue'
import TaskList from '../components/tasks/TaskList.vue'
import HistoryPanel from '../components/layout/HistoryPanel.vue'

import { useTimer } from '../composables/useTimer'
import { useHistory } from '../composables/useHistory'

// 1. Instanciamos o histórico PRIMEIRO
const { addSession } = useHistory()

// 2. Definimos as variáveis de estado do modo
const currentMode = ref('Foco')

const STORAGE_KEY_MODES = 'pomodoro_modes_local'
const savedModes = localStorage.getItem(STORAGE_KEY_MODES)

const modeTimes = ref(
  savedModes
    ? JSON.parse(savedModes)
    : {
        Foco: 1500,
        'Pausa Curta': 300,
        'Pausa Longa': 900,
      },
)

watch(
  modeTimes,
  (newModes) => {
    localStorage.setItem(STORAGE_KEY_MODES, JSON.stringify(newModes))
  },
  { deep: true },
)

const initialTime = ref(modeTimes.value[currentMode.value])

// 3. AGORA instanciamos o relógio com a injeção do Callback
// Como essa função está no escopo, ela lê automaticamente o `initialTime` e o `currentMode` atual.
const { timeLeft, isRunning, start, pause, resume, reset, stop } = useTimer(() => {
  addSession(initialTime.value, currentMode.value)
})

// --- RESTO DO CÓDIGO (isPaused, tempoFormatado, handleDialUpdate, handleModeChange) PERMANECE O MESMO ---
const isPaused = computed(() => {
  return !isRunning.value && timeLeft.value > 0 && timeLeft.value < initialTime.value
})

const tempoFormatado = computed(() => {
  const tempoParaMostrar =
    !isRunning.value && timeLeft.value === 0 ? initialTime.value : timeLeft.value

  const minutos = String(Math.floor(tempoParaMostrar / 60)).padStart(2, '0')
  const segundos = String(tempoParaMostrar % 60).padStart(2, '0')
  return `${minutos}:${segundos}`
})

const handleDialUpdate = (novosSegundos) => {
  if (isRunning.value) return
  stop()
  initialTime.value = novosSegundos
  modeTimes.value[currentMode.value] = novosSegundos
}

const handleModeChange = (novoModo) => {
  if (isRunning.value) return
  stop()
  currentMode.value = novoModo
  initialTime.value = modeTimes.value[novoModo]
}
</script>

<template>
  <div class="v1-layout">
    <header class="app-header">
      <h1>Pomodoro Versão 1</h1>
    </header>

    <main class="dashboard-grid">
      <!-- Painel Esquerdo: Tarefas -->
      <aside class="glass-panel sidebar">
        <TaskList />
      </aside>

      <!-- Painel Central: Relógio -->
      <section class="glass-panel main-timer">
        <TimerModes :currentMode="currentMode" @changeMode="handleModeChange" />

        <div class="timer-display">
          {{ tempoFormatado }}
        </div>

        <div class="dial-wrapper">
          <TimerDial
            :time="timeLeft > 0 ? timeLeft : initialTime"
            @update:time="handleDialUpdate"
          />
        </div>

        <TimerControls
          :isRunning="isRunning"
          :isPaused="isPaused"
          @start="start(initialTime)"
          @pause="pause"
          @resume="resume"
          @reset="reset"
        />

        <!-- Botão sutil apenas para facilitar testes da V1 sem precisar esperar o tempo zerar -->
        <button class="test-finish-btn" @click="simularConclusao">Forçar Conclusão (Teste)</button>
      </section>

      <!-- Painel Direito: Histórico -->
      <aside class="glass-panel sidebar">
        <HistoryPanel />
      </aside>
    </main>
  </div>
</template>

<style scoped>
/* --- Fundo Sóbrio e Elegante --- */
.v1-layout {
  min-height: 100vh;
  /* Gradiente escuro puxando para um tom de azul marinho profundo */
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  color: #f8fafc;
  font-family: 'Inter', sans-serif;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.app-header {
  margin-bottom: 3rem;
  text-align: center;
}

.app-header h1 {
  font-size: 2rem;
  font-weight: 300;
  letter-spacing: 1px;
}

/* --- Grid de Layout --- */
.dashboard-grid {
  display: grid;
  grid-template-columns: 320px 1fr 320px;
  gap: 2rem;
  width: 100%;
  max-width: 1200px;
  align-items: start;
}

/* --- A Mágica do Glassmorphism --- */
.glass-panel {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  padding: 2rem;
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.2);
}

/* --- Estilos do Temporizador Central --- */
.main-timer {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 500px;
}

.timer-display {
  font-size: 5rem;
  font-weight: 700;
  margin: 1rem 0;
  text-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  font-variant-numeric: tabular-nums; /* Mantém os números com largura fixa para não tremer */
}

.dial-wrapper {
  margin-bottom: 2rem;
  /* Adiciona um brilho muito sutil atrás do SVG para dar profundidade */
  filter: drop-shadow(0 0 20px rgba(196, 123, 90, 0.15));
}

.sidebar {
  /* Remove as bordas feias que tínhamos nos componentes isolados e adapta ao Glass */
  display: flex;
  flex-direction: column;
  height: 100%;
}

/* --- Ajuste global para componentes injetados nos painéis de vidro --- */
:deep(.task-module-teste),
:deep(.history-panel) {
  border: none;
  background: transparent;
  padding: 0;
  margin: 0;
  width: 100%;
  color: inherit;
}

:deep(.task-item),
:deep(.summary-card) {
  background: rgba(0, 0, 0, 0.2);
  color: #fff;
  border-color: rgba(255, 255, 255, 0.05);
}

:deep(.task-form input) {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #fff;
  border-radius: 8px;
}

:deep(.task-form input::placeholder) {
  color: #888;
}

.test-finish-btn {
  margin-top: 2rem;
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.3);
  cursor: pointer;
  font-size: 0.8rem;
  text-decoration: underline;
}
.test-finish-btn:hover {
  color: rgba(255, 255, 255, 0.6);
}

/* Responsividade básica para telas menores */
@media (max-width: 1024px) {
  .dashboard-grid {
    grid-template-columns: 1fr;
    max-width: 500px;
  }
}
</style>
