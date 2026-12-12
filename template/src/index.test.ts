import { assert, describe, it } from "@effect/vitest";
import { Effect } from "effect";
import { EmptyName, greet } from "./index.ts";

describe("greet", () => {
  it.effect("greets a trimmed name", () =>
    Effect.gen(function* () {
      const greeting = yield* greet("  Ada ");
      assert.strictEqual(greeting, "Hello, Ada!");
    }),
  );

  it.effect("fails with EmptyName for a blank name", () =>
    Effect.gen(function* () {
      const error = yield* Effect.flip(greet("   "));
      assert.instanceOf(error, EmptyName);
    }),
  );
});
