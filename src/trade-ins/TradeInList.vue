<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import UITable from '@/design-system/UITable.vue'
import UIStatusChip from '@/design-system/UIStatusChip.vue'
import UIButton from '@/design-system/UIButton.vue'
import { showToast } from '@/utils/toast'
import { formatVehicle, formatDate } from '@/utils/format'
import { useTradeInApi } from './useTradeInApi'

const emit = defineEmits(['select'])

const { fetchTradeIns } = useTradeInApi()

// STATE
const tradeIns = ref([])
const pageInfo = ref({ page: 1, pages: 1, total: 0 })
const search = ref('')
const loading = ref(false)

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'customer', label: 'Customer' },
  { key: 'vehicle', label: 'Vehicle' },
  { key: 'site', label: 'Site' },
  { key: 'state', label: 'Status' },
  { key: 'daysOld', label: 'Days since submitted', align: 'end' },
  { key: 'created', label: 'Submitted' }
]

// HELPERS
const formatName = ti => {
  let name = ''
  if (ti.firstName) name += ti.firstName
  if (ti.lastName) name += ` ${ti.lastName}`
  return name.trim() || ti.email
}

const daysSince = isoDate => Math.floor((Date.now() - new Date(isoDate).getTime()) / (1000 * 60 * 60 * 24))

const isActionable = ti => ['inReview', 'buyerRejected'].includes(ti.state)

// COMPUTED
const rows = computed(() =>
  tradeIns.value.map(ti => ({
    ...ti,
    customer: formatName(ti),
    vehicle: formatVehicle(ti),
    daysOld: daysSince(ti.created),
    created: formatDate(ti.created),
    overdue: isActionable(ti) && daysSince(ti.created) > 3,
    closed: ['dealerRejected', 'cancelled'].includes(ti.state)
  }))
)

watch(search, value => {
  if (!value) handleSearch()
})

const resultsLabel = computed(() => `${pageInfo.value.total} trade-ins`)

// DATA
const loadTradeIns = async () => {
  loading.value = true
  const { data, error } = await fetchTradeIns({ page: pageInfo.value.page, search: search.value })
  if (data) {
    tradeIns.value = data.nodes
    pageInfo.value = data.pageInfo
  }
  if (error) showToast(`Couldn't load trade-ins: ${error}`)
  loading.value = false
}

const handleSearch = async () => {
  loading.value = true
  pageInfo.value.page = 1
  await fetchTradeIns({ page: 1, search: search.value }).then(({ data, error }) => {
    if (data) {
      tradeIns.value = data.nodes
      pageInfo.value = data.pageInfo
    } else if (error) {
      showToast(`Couldn't search trade-ins: ${error}`)
    }
    loading.value = false
  })
}

const onPageChange = async page => {
  loading.value = true
  await fetchTradeIns({ page, search: search.value }).then(({ data, error }) => {
    if (data) {
      tradeIns.value = data.nodes
      pageInfo.value = data.pageInfo
    } else if (error) {
      showToast(`Couldn't load page ${page}: ${error}`)
    }
    loading.value = false
  })
}

const clickRow = row => emit('select', row.id)

onMounted(async () => {
  loading.value = true
  const { data, error } = await fetchTradeIns({ page: 1 })
  if (data) {
    tradeIns.value = data.nodes
    pageInfo.value = data.pageInfo
  }
  if (error) showToast(`Couldn't load trade-ins: ${error}`)
  loading.value = false
})

defineExpose({ loadTradeIns })
</script>

<template>
  <section class="tradeInList">
    <header>
      <h1>Trade-ins</h1>
      <span class="resultsLabel">{{ resultsLabel }}</span>
    </header>

    <div class="searchBar">
      <input v-model="search" type="search" placeholder="Search by name, email, vehicle or ID" aria-label="Search trade-ins" @keydown.enter="handleSearch" />
      <UIButton variant="secondary" @click="handleSearch">Search</UIButton>
    </div>

    <UITable :columns="columns" :rows="rows" :loading="loading" empty-message="No trade-ins match your search" @row-click="clickRow">
      <template #cell-state="{ row }">
        <UIStatusChip entity="tradeIn" :state="row.state" />
      </template>
      <template #cell-daysOld="{ row }">
        <span :class="['daysOld', { overdue: row.overdue }]">{{ row.closed ? '—' : row.daysOld }}</span>
      </template>
    </UITable>

    <footer class="pagination">
      <UIButton variant="secondary" :disabled="pageInfo.page <= 1" @click="onPageChange(pageInfo.page - 1)">Previous</UIButton>
      <span>Page {{ pageInfo.page }} of {{ pageInfo.pages }}</span>
      <UIButton variant="secondary" :disabled="pageInfo.page >= pageInfo.pages" @click="onPageChange(pageInfo.page + 1)">Next</UIButton>
    </footer>
  </section>
</template>

<style scoped>
.tradeInList {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 0;

  > header {
    display: flex;
    align-items: baseline;
    gap: 0.5rem;

    > h1 {
      font-size: var(--subtitle1);
    }

    > .resultsLabel {
      font-size: var(--body2);
      color: var(--grey600);
    }
  }

  > .searchBar {
    display: flex;
    gap: 0.5rem;

    > input {
      flex: 1;
      height: var(--field-height);
      padding: 0 0.5rem;
      border: var(--field-border-light);
      border-radius: var(--radius);
      font-size: 13px;
    }
  }

  .daysOld.overdue {
    padding: 0 0.25rem;
    border-radius: 6px;
    background-color: #fff4e5;
    color: #e80008;
    font-weight: var(--bold);
  }

  > .pagination {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 0.5rem;
    font-size: var(--body2);
  }
}
</style>
