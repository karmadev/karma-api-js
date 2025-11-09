/**
 * @karmalicious/karma-api-js
 * Official JavaScript/TypeScript SDK for Karma Common API
 */

// Export all generated APIs and models
export * from './generated/src'

// Re-export commonly used types for convenience
export type {
  Configuration,
  ConfigurationParameters,
} from './generated/src/runtime'

// Helper function to create a configured client
export function createKarmaClient(config: {
  apiKey: string
  baseUrl?: string
}) {
  const {
    Configuration,
    InventoryApi,
    OrdersApi,
    SchedulesApi,
    ChannelsApi,
    MenuLayoutsApi,
    WebhooksApi,
    APIKeysApi,
    VariantGroupsApi,
    CustomTagsApi,
    CoursingsApi,
    AlertsApi,
    TablesApi,
    TableGroupsApi,
    LocationMapsApi,
    TabsApi,
    TerminalsApi,
    VouchersApi,
    ArticlesApi,
  } = require('./generated/src')

  const configuration = new Configuration({
    basePath: config.baseUrl || 'https://common-api.karmalicious.com',
    headers: {
      'X-API-Key': config.apiKey,
    },
  })

  return {
    inventory: new InventoryApi(configuration),
    orders: new OrdersApi(configuration),
    schedules: new SchedulesApi(configuration),
    channels: new ChannelsApi(configuration),
    menuLayouts: new MenuLayoutsApi(configuration),
    webhooks: new WebhooksApi(configuration),
    apiKeys: new APIKeysApi(configuration),
    variantGroups: new VariantGroupsApi(configuration),
    customTags: new CustomTagsApi(configuration),
    coursings: new CoursingsApi(configuration),
    alerts: new AlertsApi(configuration),
    tables: new TablesApi(configuration),
    tableGroups: new TableGroupsApi(configuration),
    locationMaps: new LocationMapsApi(configuration),
    tabs: new TabsApi(configuration),
    terminals: new TerminalsApi(configuration),
    vouchers: new VouchersApi(configuration),
    articles: new ArticlesApi(configuration),
  }
}
