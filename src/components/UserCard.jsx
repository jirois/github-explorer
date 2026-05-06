export default function UserCard({ user }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        marginBottom: "2rem",
        gap: "1.5rem",
      }}
    >
      <img
        src={user.avatar_url}
        alt={user.login}
        width={80}
        height={80}
        style={{ borderRadius: "50%" }}
      />
      <div>
        <h2 style={{ margin: "0 0 4px" }}>{user.name || user.login}</h2>
        {user.bio && (
          <p style={{ margin: "0 0 8px", color: "#555" }}>{user.bio}</p>
        )}
        <div
          style={{
            display: "flex",
            gap: "1rem",
            fontSize: "14px",
            color: "#888",
          }}
        >
          <span>👥 {user.followers} followers</span>
          <span>· {user.following} following</span>
          <span>· 📦 {user.public_repos} repos</span>
          <a
            href={user.html_url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: "13px" }}
          >
            View on GitHub ↗
          </a>
        </div>
      </div>
    </div>
  );
}
