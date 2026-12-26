// Consumers import this file by URL, where this repository's import map does not
// apply, so the dependency has to be an inline specifier.
// deno-lint-ignore no-import-prefix
import type { Condition, Event, Listener } from "jsr:@hooksmith/core@^0.2.0";

export function metadataEquals(
  key: string,
  expected: unknown,
): Condition {
  return {
    name: `external-metadata:${key}`,
    evaluate(event) {
      return event.metadata?.[key] === expected;
    },
  };
}

export function logFromExternalExtension<
  TEvent extends Event = Event,
>(): Listener<TEvent> {
  return {
    name: "external-log",
    run(event, { log }) {
      log.info(`External extension handled ${event.type}`);
      return {
        success: true,
        message: "Handled by hooksmith-test-extension",
        data: {
          extension: "Kralizek/hooksmith-test-extension",
        },
      };
    },
  };
}
