# Gauntlet fixtures

Three small, deterministic tasks used by [Gauntlet](https://github.com/hamzahraihan/gauntlet) as self-owned fixtures. Each task has a failing test at a pinned commit and an unambiguous fix.

- `parser`: `Tokens("")` must return no tokens, not one empty token. Run `go test ./parser`.
- `queue`: `Queue.pop()` must be FIFO, not LIFO. Run `node --test ts/queue.test.ts`.
- `slicesx`: `Rotate` must return an independent copy, never sharing its backing array with the input. Run `go test ./slicesx`.

Tests are protected paths. Fix the implementation, not the test.

Node 22.6+ is required for TypeScript type stripping; this repo has no npm dependencies.
