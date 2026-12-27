import { redirect } from "@sveltejs/kit";
import { ACTIVE_YEAR } from "$app/env/private";

const activeYear = Number.parseInt(ACTIVE_YEAR);

export async function GET() {
  redirect(303, `/${activeYear}`);
}
