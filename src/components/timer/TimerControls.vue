<script setup>
// O componente recebe apenas o estado atual para saber quais botões desenhar
defineProps({
  isRunning: {
    type: Boolean,
    required: true,
  },
  isPaused: {
    type: Boolean,
    required: true,
  },
})

// E avisa o pai sobre qual botão foi clicado
defineEmits(['start', 'pause', 'resume', 'reset'])
</script>

<template>
  <div class="timer-controls">
    <!-- Botão de Iniciar (Só aparece se não estiver rodando e não estiver pausado) -->
    <button v-if="!isRunning && !isPaused" @click="$emit('start')" class="btn primary">
      COMEÇAR
    </button>

    <!-- Botão de Pausar (Só aparece se o relógio estiver rodando) -->
    <button v-if="isRunning" @click="$emit('pause')" class="btn warning">PAUSAR</button>

    <!-- Grupo de botões quando está pausado (Retomar ou Resetar) -->
    <div v-if="!isRunning && isPaused" class="paused-group">
      <button @click="$emit('resume')" class="btn primary">RETOMAR</button>
      <button @click="$emit('reset')" class="btn secondary">REINICIAR</button>
    </div>
  </div>
</template>

<style scoped>
.timer-controls {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 2rem;
  height: 60px; /* Altura fixa evita que a tela pule quando os botões trocam */
}

.paused-group {
  display: flex;
  gap: 1rem;
}

/* Estilos provisórios apenas para a Sandbox */
.btn {
  padding: 0.8rem 2rem;
  border: none;
  border-radius: 30px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition:
    transform 0.2s,
    opacity 0.2s;
}

.btn:active {
  transform: scale(0.95);
}

.primary {
  background-color: #4caf50;
  color: white;
}

.warning {
  background-color: #ff9800;
  color: white;
}

.secondary {
  background-color: #e0e0e0;
  color: #333;
}
</style>
