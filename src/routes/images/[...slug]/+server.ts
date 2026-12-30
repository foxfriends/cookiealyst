import * as path from "node:path";
import * as fs from "node:fs/promises";
import { IMAGES_DIR } from "$app/env/private";
import type { RequestHandler } from "./$types";
import { error } from "@sveltejs/kit";

export const GET: RequestHandler = async ({ params }) => {
  const normalized = path.normalize(params.slug);
  if (normalized.startsWith("..")) {
    error(404, "Image not found");
  }
  try {
    const image = path.join(IMAGES_DIR, params.slug);
    const file = await fs.readFile(image);
    return new Response(file);
  } catch {
    error(404, "Image not found");
  }
};
