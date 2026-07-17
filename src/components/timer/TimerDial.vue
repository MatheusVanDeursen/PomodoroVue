<script setup>
import { ref, computed, onUnmounted } from 'vue'

// Agora o componente recebe o tempo do pai para desenhar o anel
const props = defineProps({
  time: {
    type: Number,
    required: true,
  },
  maxTime: {
    type: Number,
    default: 90, // Valor padrão de 60 minutos
  },
})

const emit = defineEmits(['update:time'])

const dialContainer = ref(null)
// Mudamos para 'ref' para que o Vue reaja a ele no <template>
const isDragging = ref(false)

// --- MATEMÁTICA DO SVG ---
const RADIUS = 120
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

// Calcula quanto do anel deve estar vazio (offset)
// Baseado no tempo máximo configurável
const strokeOffset = computed(() => {
  const progress = props.time / (props.maxTime * 60)
  // Evita que o progresso passe de 100% ou caia de 0%
  const clampedProgress = Math.max(0, Math.min(1, progress))
  return CIRCUMFERENCE - clampedProgress * CIRCUMFERENCE
})

// --- LÓGICA DE ARRASTE (Mantida) ---
const startDrag = (event) => {
  isDragging.value = true
  window.addEventListener('mousemove', onDrag)
  window.addEventListener('mouseup', stopDrag)
  window.addEventListener('touchmove', onDrag, { passive: false })
  window.addEventListener('touchend', stopDrag)
}

const stopDrag = () => {
  isDragging.value = false
  window.removeEventListener('mousemove', onDrag)
  window.removeEventListener('mouseup', stopDrag)
  window.removeEventListener('touchmove', onDrag)
  window.removeEventListener('touchend', stopDrag)
}

const onDrag = (event) => {
  if (!isDragging.value || !dialContainer.value) return

  if (event.type === 'touchmove') event.preventDefault()

  const clientX = event.touches ? event.touches[0].clientX : event.clientX
  const clientY = event.touches ? event.touches[0].clientY : event.clientY

  const rect = dialContainer.value.getBoundingClientRect()
  const centerX = rect.left + rect.width / 2
  const centerY = rect.top + rect.height / 2

  let angleRad = Math.atan2(clientY - centerY, clientX - centerX) + Math.PI / 2

  if (angleRad < 0) angleRad += 2 * Math.PI

  const degrees = angleRad * (180 / Math.PI)
  const minutes = (degrees / 360) * props.maxTime

  let snappedMinutes = Math.round(minutes / 5) * 5
  if (snappedMinutes === 0 && minutes > props.maxTime / 2) snappedMinutes = props.maxTime

  emit('update:time', snappedMinutes * 60)
}

onUnmounted(() => {
  stopDrag()
})
</script>

<template>
  <div
    ref="dialContainer"
    class="dial-container"
    @mousedown="startDrag"
    @touchstart.prevent="startDrag"
  >
    <svg viewBox="0 0 300 300">
      <circle cx="150" cy="150" r="120" class="track" />
      <circle
        cx="150"
        cy="150"
        r="120"
        class="progress"
        :style="{
          strokeDasharray: CIRCUMFERENCE,
          strokeDashoffset: strokeOffset,
          /* Truque de Ouro: Desliga a transição durante o arraste para o anel grudar no mouse, 
             e liga de novo quando for uma contagem regressiva normal */
          transition: isDragging ? 'none' : 'stroke-dashoffset 0.3s ease',
        }"
      />
    </svg>
  </div>
</template>

<style scoped>
.dial-container {
  width: 300px;
  height: 300px;
  position: relative;
  cursor: pointer;
  /* Impede que o usuário selecione texto sem querer ao arrastar */
  user-select: none;
}

svg {
  width: 100%;
  height: 100%;
  /* Gira o SVG para que o ponto inicial do traço comece no topo (12 horas) */
  transform: rotate(-90deg);
}

.track {
  fill: none;
  stroke: #eaeaea;
  stroke-width: 12;
}

.progress {
  fill: none;
  stroke: #c47b5a; /* Um tom de laranja temporário para o teste */
  stroke-width: 12;
  stroke-linecap: round;
}
</style>
