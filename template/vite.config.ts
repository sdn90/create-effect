import { antipattern, correctness, effectNative, strict, style } from "@effect/tsgo/oxlint-presets";
import { defineConfig } from "vite-plus";

export default defineConfig({
  lint: {
    extends: [strict, effectNative, style, correctness, antipattern],
    rules: {
      "effecttsgo/unstable-api-usage": "off",
    },
    options: {
      typeAware: true,
      typeCheck: true,
      denyWarnings: true,
    },
  },
  fmt: {},
});
