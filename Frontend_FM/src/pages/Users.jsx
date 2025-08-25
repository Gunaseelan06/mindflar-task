
export default function Users({ user }) {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const otherUsers = users.filter((u) => u.username !== user.username);

  return (
    <div className="container">
      <h2>Users List</h2>
      {otherUsers.length === 0 ? (
        <p>No other users registered.</p>
      ) : (
        <ul>
          {otherUsers.map((u, i) => (
            <li key={i}>
              <strong>Name:</strong> {u.username} <br />
              <strong>Email:</strong> {u.email} <br />
              <strong>Mobile Number:</strong> {u.mobile}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

