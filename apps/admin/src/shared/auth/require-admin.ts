import { getUser } from "@chorka/auth/server";
import { redirect } from "next/navigation";

/**
 * Call it in every private page: a layout does not run again on each navigation.
 * It only hides the page. The API must also protect its routes with @Roles(["admin"]).
 */
export async function requireAdmin() {
  const user = await getUser();
  if (!user) redirect("/login");
  // Investors use the same login cookie, so being logged in is not enough.
  if (user.role !== "admin") redirect("/login?refused=1");
  return user;
}
