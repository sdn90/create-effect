import { Effect, Schema, String } from "effect";

export class EmptyName extends Schema.TaggedError<EmptyName, { readonly brand: unique symbol }>()(
  "EmptyName",
  {},
) {}

export const greet = Effect.fn("greet")(function* (name: string) {
  const trimmed = String.trim(name);
  if (trimmed === "") {
    return yield* EmptyName.make({});
  }
  yield* Effect.log(`greeting ${trimmed}`);
  return `Hello, ${trimmed}!`;
});
