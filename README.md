# UPD Oracle

Standalone deployment of the UPD price oracle service. Signs ETH/USD price attestations consumed by the [PriceOracle](https://permissionless-technologies.com/docs/upd) contract.

Built on [`@permissionless-technologies/upd-oracle`](https://www.npmjs.com/package/@permissionless-technologies/upd-oracle) from the [universal-private-dollar](https://github.com/permissionless-technologies/universal-private-dollar) SDK.

## Setup

```bash
npm install
cp .env.example .env   # configure SIGNER_PRIVATE_KEY
```

## Environment Variables

| Variable | Required | Default | Description |
|---|---|---|---|
| `SIGNER_PRIVATE_KEY` | Yes | — | Private key of the oracle signer (must match `SIGNER_ROLE` on PriceOracle contract) |
| `PORT` | No | `3000` | HTTP port |
| `CORS_ORIGIN` | No | `*` | Allowed CORS origin |

## Run

```bash
# Development
npm run dev

# Production
npm start
```

## Docker

```bash
docker build -t upd-oracle .
docker run -e SIGNER_PRIVATE_KEY=0x... -p 3000:3000 upd-oracle
```

## API

| Endpoint | Description |
|---|---|
| `GET /v1/ethusd` | Returns a signed ETH/USD price attestation |
| `GET /health` | Health check |

### Example Response

```json
{
  "price": "2129860000000000000000",
  "decimals": 18,
  "dataTimestamp": "1775049897205",
  "assetPair": "0x267f...a078",
  "signature": "0x57b4...901c"
}
```

## Documentation

Full UPD system documentation: https://permissionless-technologies.com/docs/upd

## License

AGPL-3.0-or-later
