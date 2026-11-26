<script setup>
const props = defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: null }
})
</script>

<template>
  <div class="uiCard">
    <div v-if="$slots.prefix" class="prefix">
      <slot name="prefix" />
    </div>

    <span class="title">{{ title }}</span>

    <div v-if="$slots.suffix" class="suffix">
      <slot name="suffix" />
    </div>

    <p v-if="subtitle" class="subtitle">{{ subtitle }}</p>

    <div v-if="$slots.content" class="content">
      <slot name="content" />
    </div>
  </div>
</template>

<style scoped>
.uiCard {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  padding: 0.5rem;
  border-radius: var(--radius);
  background-color: var(--white500);
  box-shadow: var(--box-shadow);

  > .prefix {
    grid-column: 1;
    grid-row: 1;
    margin-inline-end: 0.5rem;
  }

  > .title {
    grid-column: 2;
    grid-row: 1;
    font-size: var(--body1);
    font-weight: var(--bold);
  }

  > .suffix {
    grid-column: 3;
    grid-row: 1;
  }

  > .subtitle {
    grid-column: 2 / -1;
    font-size: var(--body2);
    color: var(--grey600);
  }

  > .content {
    grid-column: 1 / -1;
    padding-top: 0.5rem;
  }
}
</style>
