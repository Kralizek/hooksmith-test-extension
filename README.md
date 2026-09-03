# hooksmith-test-extension

Unpublished external extension used to validate Hooksmith's remote-module integration model.

This repository is intentionally **not published to JSR**. Hooksmith consumes `mod.ts` directly as a remote Deno module, proving that an extension does not need to share a repository or release train with the runtime.

It is used by the [Hooksmith](https://github.com/Kralizek/hooksmith) CI pipeline and the main repository's remote-extension example to verify that an unrelated repository can be imported and executed without JSR publication.

## Exports

- `metadataEquals(key, value)` — a simple condition.
- `logFromExternalExtension()` — a listener that writes through Hooksmith's logger and returns a successful result.

The extension depends only on `@hooksmith/core`. It deliberately does not depend on `@hooksmith/runtime`, demonstrating the intended extension boundary: third-party conditions and listeners can target the public contracts and remain independent of the runtime engine.

## Why this repository exists

Hooksmith supports several extension delivery models:

- packages published to JSR;
- local TypeScript modules;
- import-map aliases;
- remote Deno modules from unrelated repositories.

This repository is the CI-backed fixture for the last case. Provider integrations such as [hooksmith-aws](https://github.com/Kralizek/hooksmith-aws), [hooksmith-notifications](https://github.com/Kralizek/hooksmith-notifications), and [hooksmith-social](https://github.com/Kralizek/hooksmith-social) use normal published packages; this fixture makes sure publication remains optional rather than part of Hooksmith's extension contract.
