# cat-dog-hybrid

A REST API for managing hybrid pet records and trait classification. Built with TypeScript, Express, and Zod.

## Quick Start

```bash
npm install
npm run dev
```

The API runs on `http://localhost:3000`.

## API Reference

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/health` | Health check |
| `GET` | `/api/v1/pets` | List all pets (supports `?q=` search) |
| `POST` | `/api/v1/pets` | Create a pet |
| `GET` | `/api/v1/pets/:id` | Get a pet by ID |
| `PATCH` | `/api/v1/pets/:id` | Update a pet |
| `DELETE` | `/api/v1/pets/:id` | Delete a pet |

### Pet Schema

```json
{
  "name": "Catdog",
  "species": "hybrid",
  "traits": [
    { "name": "purring", "dominance": 0.8, "source": "cat" },
    { "name": "fetching", "dominance": 0.6, "source": "dog" }
  ]
}
```

`species` must be one of: `cat`, `dog`, `hybrid`.  
`dominance` is a float between `0` and `1`.

## Development

```bash
npm run dev          # Start with hot reload
npm test             # Run tests with coverage
npm run lint         # ESLint
npm run typecheck    # TypeScript type check
npm run build        # Compile to dist/
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).
