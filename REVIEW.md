# Review: "Days since submitted" column and search

**Change:** adds a "Days since submitted" column, overdue highlighting and search to `src/trade-ins/TradeInList.vue`.

**Reviewer:** Sam (frontend)

**Status:** changes requested

Reply under each comment as you would on a pull request.

---

### 1. `src/trade-ins/TradeInList.vue` line 73

```js
const handleSearch = async () => {
  loading.value = true
  pageInfo.value.page = 1
  await fetchTradeIns({ page: 1, search: search.value }).then(({ data, error }) => {
```

This fetch/then/toast block is the same as the one in `loadTradeIns` above. Can we not duplicate it?

> **Reply:**

---

### 2. `src/trade-ins/TradeInList.vue` line 185

```css
    color: #e80008;
```

`#e80008`: please use `--red500`.

> **Reply:**

---

### 3. `src/trade-ins/TradeInList.vue` line 40

```js
const isActionable = ti => ['inReview', 'buyerRejected'].includes(ti.state)
```

We already have these grouped in `entityStates.js`.

> **Reply:**

---

### 4. General

nit: naming in this file is a bit all over the place.

> **Reply:**

---

### 5. General

While you're in here: orders and test drives will need the same search, table and paging. Can you pull this into a `useListPage` composable so they can reuse it?

> **Reply:**
