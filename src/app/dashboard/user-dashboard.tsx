type Profile = {
  username: string | null;
  email: string | null;
} | null;

export default function UserDashboard({ profile }: { profile: Profile }) {
  return (
    <div>
      <h1>User Dashboard</h1>
      <p>Welcome to your dashboard</p>
      {profile && (
        <div>
          {profile.username && <p>Username: {profile.username}</p>}
          {profile.email && <p>Email: {profile.email}</p>}
        </div>
      )}
    </div>
  );
}
