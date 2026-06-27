/**
 * @karmalicious/karma-api-js
 * Official JavaScript/TypeScript SDK for the Karma Common API.
 *
 * Currently covers the Helpers surface — ergonomic wrappers for external POS
 * integrations. New helpers will be added here as the surface grows.
 */

import { KarmaClientConfig } from './types'
import { SurplusClient } from './surplus'

export { KarmaError } from './types'
export type {
  KarmaClientConfig,
  SurplusEntry,
  SurplusEntryWithItem,
  SurplusItem,
  SurplusItemSpec,
  SurplusStatus,
  AddSurplusInput,
  AddSurplusResult,
  UpdateSurplusInput,
  ListSurplusOptions,
} from './types'

export interface KarmaClient {
  surplus: SurplusClient
}

/**
 * Create a Karma API client scoped to a single location.
 *
 * @example
 * ```typescript
 * import { createKarmaClient } from '@karmalicious/karma-api-js'
 *
 * const client = createKarmaClient({
 *   apiKey: 'karma_live_your_key_here',
 *   locationId: 1234,
 * })
 *
 * // Push surplus from your POS
 * await client.surplus.add({
 *   item: { externalId: 'sku-pasta', title: 'Pasta Bolognese', basePriceCents: 12900 },
 *   quantity: 5,
 *   discountPercentage: 50,
 *   date: '2024-12-20',
 * })
 *
 * // List all surplus
 * const entries = await client.surplus.list()
 * ```
 */
export function createKarmaClient(config: KarmaClientConfig): KarmaClient {
  const baseUrl = (config.baseUrl ?? 'https://common-api.karma.life').replace(/\/$/, '')

  return {
    surplus: new SurplusClient(baseUrl, config.apiKey, config.locationId),
  }
}
