<script setup>
import { ref, computed, onMounted } from 'vue'
import UITable from '@/design-system/UITable.vue'
import UIStatusChip from '@/design-system/UIStatusChip.vue'
import UIButton from '@/design-system/UIButton.vue'
import { showToast } from '@/utils/toast'
import { formatCustomerName, formatDateTime } from '@/utils/format'
import { useTestDriveApi } from './useTestDriveApi'

const { fetchTestDrives } = useTestDriveApi()

// STATE
const testDrives = ref([])
const pageInfo = ref({ page: 1, pages: 1, total: 0 })
const loading = ref(false)

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'customer', label: 'Customer' },
  { key: 'vehicle', label: 'Vehicle' },
  { key: 'site', label: 'Site' },
  { key: 'state', label: 'Status' },
  { key: 'scheduled', label: 'Scheduled' },
  { key: 'salesRep', label: 'Sales rep' }
]

// COMPUTED
const rows = computed(() =>
  testDrives.value.map(testDrive => ({
    ...testDrive,
    customer: formatCustomerName(testDrive),
    vehicle: `${testDrive.make} ${testDrive.model}`,
    scheduled: formatDateTime(testDrive.scheduledAt, testDrive.siteTimeZone)
  }))
)

// DATA
const onPageChange = async page => {
  loading.value = true

  const { data, error } = await fetchTestDrives({ page })

  if (data) {
    testDrives.value = data.nodes
    pageInfo.value = data.pageInfo
  }
  if (error) showToast(`Couldn't load test drives: ${error}`)

  loading.value = false
}

onMounted(async () => {
  loading.value = true

  const { data, error } = await fetchTestDrives({ page: 1 })

  if (data) {
    testDrives.value = data.nodes
    pageInfo.value = data.pageInfo
  }
  if (error) showToast(`Couldn't load test drives: ${error}`)

  loading.value = false
})
</script>

<template>
  <section class="testDriveList">
    <header>
      <h1>Test drives</h1>
    </header>

    <UITable :columns="columns" :rows="rows" :loading="loading" empty-message="No test drives booked">
      <template #cell-state="{ row }">
        <UIStatusChip entity="testDrive" :state="row.state" />
      </template>
      <template #cell-salesRep="{ row }">
        <span class="salesRep">{{ row.salesRep }}</span>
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
.testDriveList {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 0;

  > header > h1 {
    font-size: var(--subtitle1);
  }

  .salesRep {
    color: #757575;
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
