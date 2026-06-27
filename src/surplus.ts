import {
  AddSurplusInput,
  AddSurplusResult,
  KarmaError,
  ListSurplusOptions,
  SurplusEntry,
  SurplusEntryWithItem,
  UpdateSurplusInput,
} from './types'

async function request<T>(
  url: string,
  apiKey: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: {
      'X-API-Key': apiKey,
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })

  if (response.status === 204) return undefined as T

  const body = await response.json()

  if (!response.ok) {
    const err = body?.error ?? {}
    throw new KarmaError(response.status, err.code ?? 'UNKNOWN', err.message ?? response.statusText)
  }

  return body.data as T
}

export class SurplusClient {
  constructor(
    private readonly baseUrl: string,
    private readonly apiKey: string,
    private readonly locationId: number,
  ) {}

  private url(path: string = ''): string {
    return `${this.baseUrl}/api/v1/locations/${this.locationId}${path}`
  }

  /**
   * List all surplus entries for the location (all dates).
   * Returns entries enriched with each item's `externalId` and a computed
   * `status` field (`active`, `upcoming`, or `expired`).
   */
  async list(options: ListSurplusOptions = {}): Promise<SurplusEntryWithItem[]> {
    const params = new URLSearchParams()
    if (options.from) params.set('from', options.from)
    if (options.to) params.set('to', options.to)
    const qs = params.toString()

    const data = await request<{ surplusEntries: SurplusEntryWithItem[] }>(
      `${this.url('/helpers/surplus')}${qs ? `?${qs}` : ''}`,
      this.apiKey,
    )
    return data.surplusEntries
  }

  /**
   * Find or create an item by `externalId`, then upsert a surplus entry for
   * the given date. If a surplus entry already exists for this item on the
   * same date, its quantity is replaced.
   *
   * Returns 201 on creation, 200 on update — both return the same shape.
   */
  async add(input: AddSurplusInput): Promise<AddSurplusResult> {
    return request<AddSurplusResult>(
      this.url('/helpers/surplus/add'),
      this.apiKey,
      { method: 'POST', body: JSON.stringify(input) },
    )
  }

  /**
   * Update an existing surplus entry by ID.
   * Typically used to adjust quantity (e.g. +/- buttons) or change the discount.
   */
  async update(id: number, input: UpdateSurplusInput): Promise<SurplusEntry> {
    const data = await request<{ surplusEntry: SurplusEntry }>(
      `${this.url('/surplus')}/${id}`,
      this.apiKey,
      { method: 'PUT', body: JSON.stringify(input) },
    )
    return data.surplusEntry
  }

  /**
   * Delete a surplus entry. Customers will no longer see it in the app.
   * Use this to manually pull surplus you decide not to sell.
   */
  async delete(id: number): Promise<void> {
    return request<void>(
      `${this.url('/surplus')}/${id}`,
      this.apiKey,
      { method: 'DELETE' },
    )
  }
}
