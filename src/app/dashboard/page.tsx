import { verifySession, getUser } from "@/app/lib/dal";
import { redirect } from "next/navigation";
import UserDashboard from "./user-dashboard";
import { getProfileDTO } from "@/app/lib/dto";
import AdminDashboard from "./admin-dashboard"; // Uncomment when role field is added

export default async function Dashboard() {
  // * DAL
  const session = await verifySession();
  const user = await getUser();

  if (!session || !user) {
    redirect("/login");
  }

  // * DTO
  const profile = await getProfileDTO(user.email);

  // For now, always show user dashboard since schema doesn't have role field
  // TODO: Add role field to schema and user object, then uncomment below:
  const userRole = user.role || "user";
  if (userRole === "admin") {
    return <AdminDashboard />;
  }

  return <UserDashboard profile={profile} />;
}
