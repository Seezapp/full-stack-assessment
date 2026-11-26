<script setup>
import { computed } from 'vue'
import DotIcon from '@/icons/DotIcon.vue'
import { getStateCategory, getStateLabel } from './entityStates'

const props = defineProps({
  entity: { type: String, required: true },
  state: { type: String, default: null },
  tight: { type: Boolean, default: false }
})

const stateCategory = computed(() => getStateCategory(props.entity, props.state))
const stateLabel = computed(() => getStateLabel(props.entity, props.state))
</script>

<template>
  <div :class="['uiStatusChip', stateCategory, { tight }]">
    <slot name="icon">
      <DotIcon width="0.75rem" height="0.75rem" />
    </slot>
    <span>{{ stateLabel }}</span>
    <slot name="suffix"></slot>
  </div>
</template>

<style scoped>
.uiStatusChip {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  width: fit-content;
  padding: 0.25rem 0.5rem;
  border: 1px solid var(--black50);
  border-radius: var(--radius);
  background-color: var(--white500);
  font-size: var(--caption);
  font-weight: var(--regular);
  white-space: nowrap;
  flex-shrink: 0;

  &.tight {
    padding: 0.125rem 0.25rem;
  }

  &.waitingForCustomer {
    background-color: var(--blue50);
    border-color: var(--blue50);
    color: var(--blue700);
  }

  &.waitingForDealer {
    background-color: var(--yellow50);
    border-color: var(--yellow50);
    color: var(--yellow800);
  }

  &.resolved {
    background-color: var(--green50);
    border-color: var(--green50);
    color: var(--green700);
  }

  &.terminated {
    background-color: var(--grey100);
    border-color: var(--grey100);
    color: var(--grey600);
  }
}
</style>
