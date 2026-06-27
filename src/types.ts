// ─── Shared types ────────────────────────────────────────────────────────────

export interface KarmaClientConfig {
  /** API key from the Karma Merchant Dashboard. */
  apiKey: string
  /** Location ID this client operates on. */
  locationId: number
  /**
   * API base URL. Defaults to production.
   * Use 'https://common-api.development.karma.life' for development.
   */
  baseUrl?: string
}

// ─── Surplus ─────────────────────────────────────────────────────────────────

export type SurplusStatus = 'active' | 'upcoming' | 'expired'

export interface SurplusItem {
  id: number
  externalId: string | null
  name: string
  description: string | null
  imageUrl: string | null
  basePriceCents: number | null
}

export interface SurplusEntry {
  id: number
  itemId: number
  locationId: number
  ministock: number
  validFrom: string
  validUntil: string | null
  discountPercentage: number | null
  overridePriceCents: number | null
  computedPriceCents: number | null
  note: string | null
  createdAt: string
  updatedAt: string
}

export interface SurplusEntryWithItem extends SurplusEntry {
  status: SurplusStatus
  item: SurplusItem
}

/** Inline item definition for find-or-create. Mutually exclusive with `itemId`. */
export interface SurplusItemSpec {
  /** Your system's stable identifier (SKU, PLU, barcode). Used for idempotent lookups. */
  externalId: string
  title: string
  description?: string
  imageUrl?: string
  /** Full (non-discounted) price in cents. */
  basePriceCents: number
  /** Existing Karma category tag key, e.g. "FOOD", "BEVERAGE". */
  category?: string
  /** Existing Karma allergen tag keys, e.g. ["GLUTEN", "MILK"]. */
  allergens?: string[]
}

export interface AddSurplusInput {
  /** Existing Karma item ID. Mutually exclusive with `item`. */
  itemId?: number
  /** Item definition for find-or-create. Mutually exclusive with `itemId`. */
  item?: SurplusItemSpec
  /** Number of surplus units available. Replaces any existing quantity for this item/date. */
  quantity: number
  /**
   * Single selling day (YYYY-MM-DD). Sell window is midnight → store closing time.
   * Mutually exclusive with `validFrom`.
   */
  date?: string
  /** Start of explicit sell window. Mutually exclusive with `date`. */
  validFrom?: string
  /** End of explicit sell window. */
  validUntil?: string
  /** Discount off base price (50–90). Mutually exclusive with `overridePriceCents`. */
  discountPercentage?: number
  /** Fixed surplus price in cents. Mutually exclusive with `discountPercentage`. */
  overridePriceCents?: number
  note?: string
}

export interface AddSurplusResult {
  surplusEntry: SurplusEntry
  item: { id: number; created: boolean }
}

export interface UpdateSurplusInput {
  ministock?: number
  discountPercentage?: number
  overridePriceCents?: number
  note?: string
  validUntil?: string
}

export interface ListSurplusOptions {
  /** Only return entries with valid_from on or after this date (YYYY-MM-DD). */
  from?: string
  /** Only return entries with valid_from on or before this date (YYYY-MM-DD). */
  to?: string
}

// ─── API response envelope ────────────────────────────────────────────────────

export interface KarmaApiError {
  code: string
  message: string
}

export class KarmaError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
  ) {
    super(message)
    this.name = 'KarmaError'
  }
}
