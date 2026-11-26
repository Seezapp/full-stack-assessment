<script setup>
import { ref } from 'vue'
import UIButton from './design-system/UIButton.vue'
import TradeInList from './trade-ins/TradeInList.vue'
import TradeInOfferPanel from './trade-ins/TradeInOfferPanel.vue'
import TestDriveList from './test-drives/TestDriveList.vue'
import { toasts, dismissToast } from './utils/toast'

const pages = [
  { key: 'tradeIns', label: 'Trade-ins' },
  { key: 'testDrives', label: 'Test drives' }
]

const activePage = ref('tradeIns')
const tradeInListRef = ref(null)
const selectedTradeInId = ref(null)

const handleNavigate = pageKey => {
  activePage.value = pageKey
  selectedTradeInId.value = null
}

const handleSelect = id => (selectedTradeInId.value = id)

const handleClose = () => (selectedTradeInId.value = null)

const handleUpdated = () => tradeInListRef.value?.loadTradeIns()
</script>

<template>
  <nav class="appNav" aria-label="Main">
    <UIButton v-for="page in pages" :key="page.key" variant="ghost" :aria-current="activePage === page.key ? 'page' : undefined" @click="handleNavigate(page.key)">{{ page.label }}</UIButton>
  </nav>

  <main v-if="activePage === 'tradeIns'" :class="['app', { hasPanel: selectedTradeInId }]">
    <TradeInList ref="tradeInListRef" @select="handleSelect" />
    <TradeInOfferPanel v-if="selectedTradeInId" :trade-in-id="selectedTradeInId" @updated="handleUpdated" @close="handleClose" />
  </main>

  <main v-else class="app">
    <TestDriveList />
  </main>

  <div class="toasts" role="status">
    <button v-for="toast in toasts" :key="toast.id" :class="['toast', toast.type]" @click="dismissToast(toast.id)">{{ toast.message }}</button>
  </div>
</template>

<style scoped>
.appNav {
  display: flex;
  gap: 1rem;
  padding: 0.5rem 1rem;
  background-color: var(--white500);
  box-shadow: var(--box-shadow);

  > [aria-current='page'] {
    color: var(--black500);
    font-weight: var(--bold);
  }
}

.app {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: 1rem;
  padding: 1rem;

  &.hasPanel {
    grid-template-columns: minmax(0, 1fr) 22rem;
  }
}

.toasts {
  position: fixed;
  bottom: 1rem;
  right: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  z-index: var(--z-index-toast);

  > .toast {
    padding: 0.5rem 0.75rem;
    border: none;
    border-radius: var(--radius);
    font-size: var(--body2);
    text-align: start;
    cursor: pointer;

    &.error {
      background-color: var(--red50);
      color: var(--red700);
    }

    &.success {
      background-color: var(--green50);
      color: var(--green700);
    }
  }
}
</style>
