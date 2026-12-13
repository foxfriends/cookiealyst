import { redirect } from "@sveltejs/kit";
import { env } from "$env/dynamic/private";

const activeYear = Number.parseInt(env.ACTIVE_YEAR);

export async function GET() {
  redirect(303, `/${ACTIVE_YEAR}`);
}
