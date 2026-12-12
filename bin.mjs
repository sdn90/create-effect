#!/usr/bin/env node
import { cpSync, existsSync, readdirSync, renameSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const [target] = process.argv.slice(2);

if (target === undefined) {
  console.error("Usage: vp create @sdn90/effect -- <directory>");
  process.exit(1);
}

const destination = resolve(target);

if (existsSync(destination) && readdirSync(destination).length > 0) {
  console.error(`${target} already exists and is not empty`);
  process.exit(1);
}

cpSync(fileURLToPath(new URL("template", import.meta.url)), destination, { recursive: true });
renameSync(join(destination, "_gitignore"), join(destination, ".gitignore"));
