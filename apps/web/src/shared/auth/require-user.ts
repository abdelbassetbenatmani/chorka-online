import { getUser } from "@chorka/auth/server";
import { redirect } from "next/navigation";

/** Call it in every private page: a layout does not run again on each navigation. */
export async function requireUser() {
  const user = await getUser();
  if (!user) redirect("/login");
  return user;
}
