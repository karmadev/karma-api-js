/**
 * Basic usage example for @karmalicious/karma-api-js
 */

import { createKarmaClient } from '../src'

async function main() {
  // Create a client instance
  const client = createKarmaClient({
    apiKey: 'karma_dev_your_api_key_here',
    baseUrl: 'http://localhost:8081', // or use production URL
  })

  try {
    // Example 1: Fetch inventory items
    console.log('Fetching inventory items...')
    const inventoryResponse = await client.inventory.apiV1InventoryGet({
      locationId: 100,
      page: 1,
      limit: 10,
    })
    console.log('Inventory items:', inventoryResponse)

    // Example 2: Fetch schedules
    console.log('\nFetching schedules...')
    const schedulesResponse = await client.schedules.apiV1SchedulesGet({
      locationId: 100,
    })
    console.log('Schedules:', schedulesResponse)

    // Example 3: Fetch channels
    console.log('\nFetching channels...')
    const channelsResponse = await client.channels.apiV1ChannelsGet({
      locationId: 100,
    })
    console.log('Channels:', channelsResponse)

  } catch (error) {
    console.error('Error:', error)
  }
}

// Run the example
main()
