"use server";
import { verifySession, getUser } from "@/app/lib/dal";

export async function serverAction(_formData: FormData) {
  const session = await verifySession();
  const user = await getUser();

  if (!session || !user) {
    return null;
  }

  const userRole = user.role || "user";
  if (userRole !== "admin") {
    return { error: "Unauthorized" };
  }

  // Proceed with the action for authorized users
  // Example: Process form data, perform admin operations, etc.
  // const action = _formData.get("action");
  // ... perform admin action ...

  return { success: true, message: "Action completed successfully" };
}
