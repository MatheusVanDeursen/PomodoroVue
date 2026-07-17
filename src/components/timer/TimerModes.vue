<script setup>
defineProps({
  currentMode: {
    type: String,
    required: true,
  },
})

// Agora ele emite APENAS o ID do modo escolhido
defineEmits(['changeMode'])

// Removemos a propriedade 'time' daqui. O componente ficou mais "burro".
const modes = [
  { id: 'Foco', label: 'Foco' },
  { id: 'Pausa Curta', label: 'Pausa Curta' },
  { id: 'Pausa Longa', label: 'Pausa Longa' },
]
</script>

<template>
  <div class="timer-modes">
    <button
      v-for="mode in modes"
      :key="mode.id"
      :class="['mode-btn', { active: currentMode === mode.id }]"
      @click="$emit('changeMode', mode.id, mode.time)"
    >
      {{ mode.label }}
    </button>
  </div>
</template>

<style scoped>
.timer-modes {
  display: flex;
  gap: 0.5rem;
  background-color: rgba(255, 255, 255, 0.1);
  padding: 0.5rem;
  border-radius: 30px;
  margin-bottom: 2rem;
}

.mode-btn {
  background: transparent;
  border: none;
  color: #ccc;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
}

.mode-btn:hover {
  color: #fff;
}

/* O botão selecionado ganha destaque */
.mode-btn.active {
  background-color: rgba(255, 255, 255, 0.2);
  color: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}
</style>
