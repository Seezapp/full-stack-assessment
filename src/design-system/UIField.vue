<script setup>
import { useId } from 'vue'

const props = defineProps({
  modelValue: { type: [String, Number], default: null },
  label: { type: String, default: null },
  type: { type: String, default: 'text' },
  placeholder: { type: String, default: null },
  min: { type: Number, default: null },
  required: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false }
})

const emit = defineEmits(['update:modelValue'])

const inputId = useId()

const handleInput = event => {
  const value = event.target.value

  if (props.type !== 'number') return emit('update:modelValue', value)

  emit('update:modelValue', value === '' ? null : Number(value))
}
</script>

<template>
  <label :for="inputId" :class="['uiField', { disabled }]">
    <span v-if="label" class="label">{{ `${label}${required ? ' *' : ''}` }}</span>
    <input
      :id="inputId"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :min="min"
      :required="required"
      :disabled="disabled"
      :readonly="readonly"
      @input="handleInput"
    />
  </label>
</template>

<style scoped>
.uiField {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: var(--body2);

  > .label {
    color: var(--grey600);
  }

  > input {
    height: var(--field-height);
    padding: 0 0.5rem;
    border: var(--field-border-light);
    border-radius: var(--radius);
    background-color: var(--white500);
    font-size: var(--body2);

    &::placeholder {
      color: var(--field-placeholder-color);
    }

    &:focus-visible {
      outline: none;
      box-shadow: var(--field-focus-ring);
    }

    &:user-invalid {
      border-color: var(--field-invalid-color);
    }

    &:read-only {
      font-weight: var(--bold);
      border-color: transparent;
    }
  }

  &.disabled {
    opacity: 0.5;
  }
}
</style>
