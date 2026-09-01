# hooksmith-test-extension

Unpublished external extension used to validate Hooksmith’s remote module integration model.

This repository is intentionally **not published to JSR**. Hooksmith consumes `mod.ts` directly as a remote Deno module.

It is used by the [Hooksmith](https://github.com/Kralizek/hooksmith) CI pipeline to verify that an extension can be imported and executed from an unrelated repository without being published to JSR.

It exports:

- `metadataEquals(key, value)` — a simple condition.
- `logFromExternalExtension()` — a listener that writes through Hooksmith's logger and returns a successful result.

The extension depends only on `@hooksmith/core`.
