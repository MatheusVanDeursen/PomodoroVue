<script setup>
import { computed } from 'vue'
import { useHistory } from '../../composables/useHistory'

const { sessions, totalFocusTimeToday, clearHistory } = useHistory()

// Formata o timestamp (ex: 14:30)
const formatTime = (timestamp) => {
  return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

// Formata a duração de segundos para minutos (ex: 25 min)
const formatDuration = (seconds) => {
  return `${Math.floor(seconds / 60)} min`
}

// Inverte a lista para mostrar o mais recente no topo
const reversedSessions = computed(() => {
  return [...sessions.value].reverse()
})
</script>

<template>
  <div class="history-panel">
    <div class="history-header">
      <h3>Histórico de Hoje</h3>
      <button v-if="sessions.length" @click="clearHistory" class="clear-btn">Limpar</button>
    </div>

    <!-- Resumo do Dia -->
    <div class="summary-card">
      <span class="summary-label">Tempo Total de Foco:</span>
      <span class="summary-value">{{ totalFocusTimeToday }} min</span>
    </div>

    <!-- Lista de Sessões -->
    <ul v-if="sessions.length > 0" class="session-list">
      <li v-for="session in reversedSessions" :key="session.id" class="session-item">
        <div class="session-info">
          <span class="session-type" :class="{ 'is-focus': session.type === 'Foco' }">
            {{ session.type }}
          </span>
          <span class="session-time">{{ formatTime(session.timestamp) }}</span>
        </div>
        <span class="session-duration">+ {{ formatDuration(session.duration) }}</span>
      </li>
    </ul>

    <p v-else class="empty-state">Nenhuma sessão concluída ainda.</p>
  </div>
</template>

<style scoped>
.history-panel {
  border: 1px solid #ccc;
  padding: 1.5rem;
  width: 320px;
  background: #fff;
  font-family: sans-serif;
  margin-top: 2rem;
}

.history-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.history-header h3 {
  margin: 0;
  font-size: 1.2rem;
}

.clear-btn {
  background: none;
  border: none;
  color: #888;
  cursor: pointer;
  font-size: 0.85rem;
  text-decoration: underline;
}

.summary-card {
  background: #f5f5f5;
  padding: 1rem;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.summary-label {
  font-size: 0.9rem;
  color: #555;
}

.summary-value {
  font-size: 1.2rem;
  font-weight: bold;
  color: #4caf50;
}

.session-list {
  list-style: none;
  padding: 0;
  margin: 0;
  max-height: 250px;
  overflow-y: auto;
}

.session-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.8rem 0;
  border-bottom: 1px solid #eee;
}

.session-info {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.session-type {
  font-size: 0.9rem;
  font-weight: bold;
  color: #888;
}

.session-type.is-focus {
  color: #c47b5a;
}

.session-time {
  font-size: 0.75rem;
  color: #aaa;
}

.session-duration {
  font-weight: bold;
  color: #333;
}

.empty-state {
  text-align: center;
  color: #888;
  font-size: 0.9rem;
  padding: 2rem 0;
}
</style>
