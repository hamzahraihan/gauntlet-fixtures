# Gauntlet fixtures

Two small, deterministic tasks used by [Gauntlet](https://github.com/hamzahraihan/gauntlet) as self-owned fixtures. Each task has a failing test at the repository's first commit and an unambiguous fix.

- `parser`: `Tokens("")` must return no tokens, not one empty token. Run `go test ./parser`.
- `queue`: `Queue.pop()` must be FIFO, not LIFO. Run `node --test ts/queue.test.ts`.

Tests are protected paths. Fix the implementation, not the test.

Node 22.6+ is required for TypeScript type stripping; this repo has no npm dependencies.
