<script setup>
const props = defineProps({
  message: { type: String, required: true }
})
</script>

<template>
  <div class="emptyState">{{ message }}</div>
</template>

<style scoped>
.emptyState {
  padding: 2rem 0;
  text-align: center;
  font-size: var(--body2);
  color: var(--grey600);
}
</style>
