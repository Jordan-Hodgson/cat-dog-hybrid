# Contributing

## Workflow

1. Create a branch from `main`: `git checkout -b feature/your-feature`
2. Make your changes, keeping commits atomic
3. Run `npm test` and `npm run lint` locally before pushing
4. Open a pull request against `main`
5. CodeRabbit will automatically review your PR — address its comments before requesting human review

## Commit Convention

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add breed scoring endpoint
fix: handle missing trait dominance
chore: bump zod to 3.23
```

## Code Standards

- **No `any`** in TypeScript — use `unknown` and narrow it
- **Validate at the boundary** — use Zod schemas for all request inputs
- **Error propagation** — async handlers must catch errors and pass to `next()`
- **Tests required** — new routes and utilities need corresponding tests

## CodeRabbit

This project uses [CodeRabbit](https://coderabbit.ai) for automated PR reviews. You can interact with it directly in your PR:

- `@coderabbitai review` — trigger a manual review
- `@coderabbitai summary` — regenerate the PR summary
- Reply to any comment to discuss or ask for clarification
