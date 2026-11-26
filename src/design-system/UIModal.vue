<script setup>
import { watch, onBeforeUnmount } from 'vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  title: { type: String, default: null }
})

const emit = defineEmits(['close'])

const handleBackdropClick = event => {
  if (event.target === event.currentTarget) emit('close')
}

const handleKeydown = event => {
  if (event.key === 'Escape') emit('close')
}

watch(
  () => props.open,
  open => {
    if (open) {
      document.addEventListener('keydown', handleKeydown)
    } else {
      document.removeEventListener('keydown', handleKeydown)
    }
  }
)

onBeforeUnmount(() => document.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="uiModal" @click="handleBackdropClick">
      <div class="container" role="dialog" aria-modal="true" :aria-label="title">
        <h3 v-if="title">{{ title }}</h3>

        <div class="content">
          <slot />
        </div>

        <div v-if="$slots.actions" class="actions">
          <slot name="actions" />
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.uiModal {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: var(--z-index-modal);
  backdrop-filter: blur(4px);

  > .container {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    width: 100%;
    max-width: min(24rem, calc(100% - 3rem));
    padding: 0.5rem;
    border-radius: var(--radius-dialog);
    background-color: var(--white500);
    box-shadow: var(--box-shadow-dialog);

    > h3 {
      font-size: var(--subtitle2);
    }

    > .actions {
      display: flex;
      justify-content: flex-end;
      gap: 0.5rem;
      padding-top: 0.5rem;
      border-top: var(--field-border-light);
    }
  }
}
</style>
