<script setup>
const props = defineProps({
  items: { type: Array, default: () => [] }, // [{ label, value, emphasis }]; emphasis: total, positive, negative, warning, muted
  bordered: { type: Boolean, default: false }
})
</script>

<template>
  <div :class="['uiKeyValueList', { bordered }]">
    <div v-for="item in items" :key="item.label" :class="['item', item.emphasis]">
      <span>{{ item.label }}</span>
      <slot name="item" :item="item">
        <span>{{ item.value ?? '—' }}</span>
      </slot>
    </div>
  </div>
</template>

<style scoped>
.uiKeyValueList {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;

  &.bordered {
    border: var(--field-border-light);
    border-radius: var(--radius);
    padding: 0.5rem;
  }

  > .item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.25rem 0;
    font-size: var(--body2);

    &.total {
      font-weight: var(--bold);
    }

    &.positive {
      color: var(--green600);
    }

    &.negative {
      color: var(--red600);
    }

    &.warning {
      color: var(--yellow700);
    }

    &.muted {
      color: var(--grey600);
    }
  }
}
</style>
