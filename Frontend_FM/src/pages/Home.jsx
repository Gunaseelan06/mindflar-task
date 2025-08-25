export default function Home({ user }) {
  return (
    // <div className="container">
    //   <h2>Welcome, {user?.username}</h2>
    // </div>
    <div className="home-container">
  <h1>Welcome, {user?.username}</h1>
  <p>Enjoy your dashboard!</p>
</div>
  );
}
