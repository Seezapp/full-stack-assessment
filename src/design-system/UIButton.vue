<script setup>
const props = defineProps({
  variant: { type: String, default: 'primary' }, // primary, secondary, danger, ghost
  type: { type: String, default: 'button' },
  form: { type: String, default: null },
  disabled: { type: Boolean, default: false },
  loading: { type: Boolean, default: false }
})

const emit = defineEmits(['click'])

const handleClick = event => emit('click', event)
</script>

<template>
  <button :type="type" :form="form" :disabled="disabled || loading" :aria-busy="loading" :class="['uiButton', variant, { loading }]" @click="handleClick">
    <slot></slot>
  </button>
</template>

<style scoped>
.uiButton {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  height: var(--field-height);
  padding: 0 0.5rem;
  border: 1px solid transparent;
  border-radius: var(--radius);
  font-size: var(--body2);
  font-weight: var(--semibold);
  white-space: nowrap;
  cursor: pointer;
  transition: opacity 0.3s ease;

  &:hover:not(:disabled) {
    opacity: 0.7;
  }

  &:focus-visible {
    outline: none;
    box-shadow: var(--field-focus-ring);
  }

  &.primary {
    background-color: var(--blue500);
    border-color: var(--blue500);
    color: var(--white500);
    font-weight: var(--bold);
  }

  &.secondary {
    background-color: transparent;
    border-color: var(--black50);
    color: var(--black500);
  }

  &.danger {
    background-color: var(--red600);
    border-color: var(--red600);
    color: var(--white500);
  }

  &.ghost {
    background-color: transparent;
    color: var(--blue500);
    padding: 0;
  }

  &.loading {
    cursor: progress;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
}
</style>
