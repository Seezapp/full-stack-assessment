<script setup>
import EmptyState from './EmptyState.vue'

const props = defineProps({
  columns: { type: Array, required: true }, // [{ key, label, align }]; align: start (default), end
  rows: { type: Array, default: () => [] },
  rowKey: { type: String, default: 'id' },
  loading: { type: Boolean, default: false },
  emptyMessage: { type: String, default: 'Nothing to show' }
})

const emit = defineEmits(['rowClick'])

const handleRowClick = row => emit('rowClick', row)
</script>

<template>
  <div :class="['uiTable', { loading }]" :aria-busy="loading">
    <table>
      <thead>
        <tr>
          <th v-for="column in columns" :key="column.key" :class="column.align">{{ column.label }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row[rowKey]" tabindex="0" @click="handleRowClick(row)" @keydown.enter="handleRowClick(row)">
          <td v-for="column in columns" :key="column.key" :class="column.align">
            <slot :name="`cell-${column.key}`" :row="row">{{ row[column.key] ?? '' }}</slot>
          </td>
        </tr>
      </tbody>
    </table>

    <EmptyState v-if="!loading && rows.length === 0" :message="emptyMessage" />
  </div>
</template>

<style scoped>
.uiTable {
  overflow-x: auto;
  border-radius: var(--radius);
  background-color: var(--white500);
  box-shadow: var(--box-shadow);
  transition: opacity 0.2s;

  &.loading {
    opacity: 0.5;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: var(--body2);
  }

  th,
  td {
    padding: 0.5rem;
    text-align: start;
    white-space: nowrap;

    &.end {
      text-align: end;
    }
  }

  th {
    font-weight: var(--semibold);
    color: var(--grey600);
    border-bottom: var(--field-border-light);
  }

  tbody tr {
    cursor: pointer;

    &:hover {
      background-color: var(--grey50);
    }

    &:focus-visible {
      outline: none;
      box-shadow: inset var(--field-focus-ring);
    }

    &:not(:last-child) td {
      border-bottom: var(--field-border-light);
    }
  }
}
</style>
