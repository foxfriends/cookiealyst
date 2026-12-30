import { building } from "$app/env";
import { defineEnvVars } from "@sveltejs/kit/env";
import * as v from "valibot";

export const variables = defineEnvVars({
  ENV: { schema: building ? v.optional(v.string()) : v.string() },
  ACTIVE_YEAR: { schema: building ? v.optional(v.string()) : v.string() },
  DATABASE_URL: { schema: building ? v.optional(v.string()) : v.string() },
  IMAGES_DIR: { schema: building ? v.optional(v.string()) : v.string() },
});
