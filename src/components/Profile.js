function Profile({ user }) {
  return (
    <div className="card">
      <h2>Profile</h2>

      <p><strong>Name:</strong> {user.displayName}</p>
      <p><strong>Email:</strong> {user.email}</p>
    </div>
  );
}

export default Profile;
