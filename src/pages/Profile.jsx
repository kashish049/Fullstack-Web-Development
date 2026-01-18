import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user } = useAuth();

  if (!user) return <h3>Please login</h3>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Profile</h2>
      <p>Email: {user.email}</p>
    </div>
  );
}

export default Profile;
