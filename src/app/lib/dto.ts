import "server-only";
import { getUser } from "@/app/lib/dal";
import { db } from "./db";
import { users } from "./schema";
import { eq } from "drizzle-orm";

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
};

function canSeeUsername() {
  return true;
}

function canSeePhoneNumber(viewer: User | null, team: string) {
  return viewer?.email === team;
}

export async function getProfileDTO(slug: string) {
  const data = await db
    .select()
    .from(users)
    .where(eq(users.email, slug))
    .limit(1);

  const user = data[0];
  if (!user) return null;

  const currentUser = await getUser();

  // Or return only what's specific to the query here
  return {
    username: canSeeUsername() ? user.name : null,
    email: canSeePhoneNumber(currentUser, user.email) ? user.email : null,
  };
}
