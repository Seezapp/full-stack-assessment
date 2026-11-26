<script setup>
import { ref, reactive, computed, watch } from 'vue'
import UIButton from '@/design-system/UIButton.vue'
import UIField from '@/design-system/UIField.vue'
import UIKeyValueList from '@/design-system/UIKeyValueList.vue'
import UIModal from '@/design-system/UIModal.vue'
import CircleCheckIcon from '@/icons/CircleCheckIcon.vue'
import NotAllowedIcon from '@/icons/NotAllowedIcon.vue'
import HourGlassIcon from '@/icons/HourGlassIcon.vue'
import { getStateLabel } from '@/design-system/entityStates'
import { formatCustomerName, formatVehicle, formatDateTime } from '@/utils/format'
import { showToast } from '@/utils/toast'
import { useTradeInApi } from './useTradeInApi'

const props = defineProps({
  tradeInId: { type: String, required: true }
})

const emit = defineEmits(['updated', 'close'])

const { fetchTradeIn, submitOffer, cancelOffer, acceptOffer, rejectOffer, rejectTradeIn } = useTradeInApi()

// STATE
const tradeIn = ref(null)
const loading = ref(false)
const loadingAction = reactive({})
const offer = reactive({ offerAmount: null, deduction: null })
const isRejectModalOpen = ref(false)
const rejectionReason = ref('')

// COMPUTED
const stateLabel = computed(() => getStateLabel('tradeIn', tradeIn.value?.state))

const canSubmitOffer = computed(() => ['pending', 'inReview', 'buyerRejected'].includes(tradeIn.value?.state))
const canRespondToOffer = computed(() => tradeIn.value?.state === 'offerSent')
const canRejectTradeIn = computed(() => ['pending', 'inReview'].includes(tradeIn.value?.state))
const isResolved = computed(() => ['accepted', 'vehicleReceived'].includes(tradeIn.value?.state))
const isClosed = computed(() => ['dealerRejected', 'cancelled'].includes(tradeIn.value?.state))

const formatMoney = amount => {
  if (!amount) return '—'

  return new Intl.NumberFormat('en-GB', { style: 'currency', currency: tradeIn.value.currency, maximumFractionDigits: 0 }).format(amount)
}

const offerBreakdownItems = computed(() => {
  const offerAmount = canSubmitOffer.value ? offer.offerAmount : tradeIn.value?.offerAmount
  const deduction = canSubmitOffer.value ? offer.deduction : tradeIn.value?.deduction
  const outstandingFinance = tradeIn.value?.outstandingFinanceAmount ?? 0
  const total = (offerAmount ?? 0) - (deduction ?? 0) - outstandingFinance

  return [
    { label: 'Offer amount', value: formatMoney(offerAmount) },
    { label: 'Deduction', value: deduction ? `– ${formatMoney(deduction)}` : '—' },
    { label: 'Outstanding finance', value: outstandingFinance ? `– ${formatMoney(outstandingFinance)}` : '—' },
    { label: 'Customer receives', value: formatMoney(total > 0 ? total : null), emphasis: 'total' }
  ]
})

// ACTIONS
const loadTradeIn = async () => {
  loading.value = true

  const { data, error } = await fetchTradeIn(props.tradeInId)

  if (error) showToast(`Couldn't load trade-in: ${error}`)

  tradeIn.value = data
  loading.value = false
}

const runAction = async (actionName, action) => {
  loadingAction[actionName] = true

  const { data, error } = await action()

  loadingAction[actionName] = false

  if (error) return showToast(error)

  tradeIn.value = data
  emit('updated')
}

const onSubmitOffer = () => runAction('submitOffer', () => submitOffer(tradeIn.value.id, offer))

const onCancelOffer = () => runAction('cancelOffer', () => cancelOffer(tradeIn.value.id))

const onAcceptOffer = () => runAction('acceptOffer', () => acceptOffer(tradeIn.value.id))

const onRejectOffer = () => runAction('rejectOffer', () => rejectOffer(tradeIn.value.id))

const onConfirmRejectTradeIn = async () => {
  isRejectModalOpen.value = false
  await runAction('rejectTradeIn', () => rejectTradeIn(tradeIn.value.id, { reason: rejectionReason.value }))
  rejectionReason.value = ''
}

// WATCHERS
watch(() => props.tradeInId, loadTradeIn, { immediate: true })

watch(tradeIn, newTradeIn => {
  offer.offerAmount = newTradeIn?.offerAmount ?? null
  offer.deduction = newTradeIn?.deduction ?? null
})
</script>

<template>
  <aside class="tradeInOfferPanel" :aria-busy="loading">
    <template v-if="tradeIn">
      <header>
        <div>
          <h2>{{ formatCustomerName(tradeIn) }}</h2>
          <span class="vehicle">{{ formatVehicle(tradeIn) }} · {{ tradeIn.mileage.toLocaleString('en-GB') }} miles</span>
        </div>
        <UIButton variant="ghost" aria-label="Close" @click="emit('close')">Close</UIButton>
      </header>

      <div :class="['stateBadge', tradeIn.state]">
        <CircleCheckIcon v-if="isResolved" aria-hidden="true" />
        <NotAllowedIcon v-if="isClosed" aria-hidden="true" />
        <HourGlassIcon v-if="canRespondToOffer" aria-hidden="true" width="0.75rem" height="0.75rem" />
        <span>{{ stateLabel }}</span>
      </div>
      <span v-if="tradeIn.offerSentAt" class="offerSentAt">Offer sent {{ formatDateTime(tradeIn.offerSentAt, tradeIn.siteTimeZone) }}</span>

      <div v-if="!isClosed" class="suggestedPrice">
        <span class="title">Suggested price</span>
        <span class="amount">{{ formatMoney(tradeIn.suggestedPrice) }}</span>
        <p class="disclaimer">Automated valuation based on similar vehicles. Use as guidance only.</p>
      </div>

      <form v-if="canSubmitOffer" id="offerForm" class="offerForm" @submit.prevent="onSubmitOffer">
        <UIField v-model="offer.offerAmount" label="Offer amount" type="number" :min="1" required />
        <UIField v-model="offer.deduction" label="Deduction" type="number" :min="0" />
      </form>

      <UIKeyValueList v-if="!isClosed" :items="offerBreakdownItems" bordered />

      <div class="actions">
        <UIButton v-if="canRejectTradeIn" variant="danger" :loading="loadingAction.rejectTradeIn" @click="isRejectModalOpen = true">Reject trade-in</UIButton>
        <UIButton v-if="canSubmitOffer" type="submit" form="offerForm" :loading="loadingAction.submitOffer">Send offer</UIButton>
        <template v-if="canRespondToOffer">
          <UIButton variant="secondary" :loading="loadingAction.cancelOffer" @click="onCancelOffer">Withdraw offer</UIButton>
          <UIButton variant="secondary" :loading="loadingAction.rejectOffer" @click="onRejectOffer">Customer declined</UIButton>
          <span class="acceptOffer">
            <UIButton :loading="loadingAction.acceptOffer" @click="onAcceptOffer">Customer accepted</UIButton>
          </span>
        </template>
      </div>
    </template>

    <UIModal :open="isRejectModalOpen" title="Reject trade-in" @close="isRejectModalOpen = false">
      <UIField v-model="rejectionReason" label="Reason" required />
      <template #actions>
        <UIButton variant="secondary" @click="isRejectModalOpen = false">Cancel</UIButton>
        <UIButton variant="danger" :disabled="!rejectionReason.trim()" @click="onConfirmRejectTradeIn">Reject</UIButton>
      </template>
    </UIModal>
  </aside>
</template>

<style scoped>
.tradeInOfferPanel {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 0.75rem;
  border-radius: var(--radius);
  background-color: var(--white500);
  box-shadow: var(--box-shadow);

  > header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;

    h2 {
      font-size: var(--subtitle2);
    }

    .vehicle {
      font-size: var(--body2);
      color: var(--grey600);
    }
  }

  > .stateBadge {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    font-size: var(--body2);
    font-weight: var(--semibold);

    &.accepted,
    &.vehicleReceived {
      color: #16a34a;
    }

    &.dealerRejected,
    &.cancelled {
      color: var(--grey600);
    }
  }

  > .suggestedPrice {
    display: flex;
    flex-direction: column;
    gap: 0.125rem;
    padding: 0.5rem;
    border-radius: var(--radius);
    background-color: var(--blue50);

    > .title {
      font-size: var(--caption);
      color: var(--blue700);
    }

    > .amount {
      font-size: var(--subtitle1);
      font-weight: var(--bold);
    }

    > .disclaimer {
      font-size: var(--caption);
      color: var(--grey600);
    }
  }

  > .offerForm {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.5rem;
  }

  > .actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 0.5rem;
  }

  .acceptOffer :deep(.uiButton) {
    background-color: #16a34a;
    border-color: #16a34a;
  }

  > .offerSentAt {
    font-size: var(--caption);
    color: var(--grey600);
  }
}
</style>
