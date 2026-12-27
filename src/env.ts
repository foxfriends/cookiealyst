import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
  ENV: {},
  ACTIVE_YEAR: {},
  DATABASE_URL: {},
});
