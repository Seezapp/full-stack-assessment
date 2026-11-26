# Design system

Components live in `src/design-system/`, tokens in `src/styles/` and icons in `src/icons/`.

## Design guidelines

- **Patterns are designed for the product, not for one page.** Trade-ins, orders, test drives and inventory are built from the same page patterns. When a design introduces a new control or layout on one page, expect it to appear on the others.

## Components

| Component | Props | Slots | Notes |
|---|---|---|---|
| `UIButton` | `variant`: `primary` \| `secondary` \| `danger` \| `ghost`; `type`; `form`; `disabled`; `loading` | default | Emits `click`. |
| `UIStatusChip` | `entity` (for example `tradeIn`); `state`; `tight` | `icon` (defaults to a dot), `suffix` | Colour and label come from `entityStates.js`. |
| `UITable` | `columns: [{ key, label, align }]` (`align`: `start` or `end`); `rows`; `rowKey`; `loading`; `emptyMessage` | `cell-<key>` with `{ row }` | Emits `rowClick`. Renders `row[key]` when no slot is given. |
| `UIKeyValueList` | `items: [{ label, value, emphasis }]`; `bordered` | `item` with `{ item }` | `emphasis`: `total` \| `positive` \| `negative` \| `warning` \| `muted`. |
| `UICard` | `title`; `subtitle` | `prefix`, `suffix`, `content` | |
| `UIModal` | `open`; `title` | default, `actions` | Emits `close` on Escape or a backdrop click. |
| `UIField` | `v-model`; `label`; `type`; `placeholder`; `min`; `required`; `disabled`; `readonly` | | Text and number input with a label. |
| `EmptyState` | `message` | | |

## State categories

`src/design-system/entityStates.js` provides:

- the state-to-category map
- the state labels
- three helpers: `getStateCategory`, `isStateInCategory` and `getStateLabel`

| Category | Background | Text |
|---|---|---|
| `waitingForCustomer` | `--blue50` | `--blue700` |
| `waitingForDealer` | `--yellow50` | `--yellow800` |
| `resolved` | `--green50` | `--green700` |
| `terminated` | `--grey100` | `--grey600` |

## Tokens

- **Colour:**
  - `--black*`, `--grey*`, `--white100`, `--white500`
  - `--blue*`, `--red*`, `--green*`, `--yellow*`, in steps from 50 to 900 (`colors.css`)
- **Font size:** `--title1` (30px), `--title2` (24px), `--subtitle1` (20px), `--subtitle2` (16px), `--body1` (14px), `--body2` (12px), `--caption` (10px), `--overline` (8px)
- **Font weight:** `--regular`, `--medium`, `--semibold`, `--bold`
- **Radius:** `--radius` (0.5rem), `--radius-dialog` (0.75rem)
- **Fields:** `--field-height`, `--field-border-light`, `--field-focus-ring`, `--field-placeholder-color`, `--field-invalid-color`
- **Elevation:** `--box-shadow`, `--box-shadow-dialog`, `--z-index-modal`, `--z-index-toast`

## Icons

`ClockIcon`, `DotIcon`, `CircleCheckIcon`, `NotAllowedIcon`, `HourGlassIcon`.
