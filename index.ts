/**
 * UPD Oracle — Standalone deployment runner.
 *
 * Imports the oracle service package and wires it with environment config.
 *
 * Environment variables:
 *   SIGNER_PRIVATE_KEY  — Required. Private key of the oracle signer.
 *   PORT                — Optional. Defaults to 3000.
 *   CORS_ORIGIN         — Optional. Defaults to '*'.
 *
 * Usage:
 *   SIGNER_PRIVATE_KEY=0x... tsx index.ts
 */

import {
  startOracleService,
  BinanceFeed,
  loadConfigFromEnv,
} from '@permissionless-technologies/upd-oracle'

const config = loadConfigFromEnv()

await startOracleService({
  config,
  feed: new BinanceFeed(),
})
