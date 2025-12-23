import { verifySession, getUser } from "@/app/lib/dal";

export async function GET() {
  // User authentication and role verification
  const session = await verifySession();
  const user = await getUser();

  // Check if the user is authenticated
  if (!session || !user) {
    // User is not authenticated
    return new Response(null, { status: 401 });
  }

  // Check if the user has the 'admin' role
  const userRole = user.role || "user";
  if (userRole !== "admin") {
    // User is authenticated but does not have the right permissions
    return new Response(null, { status: 403 });
  }

  // Continue for authorized users
  return new Response(JSON.stringify({ message: "Authorized" }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
