export default function RepoList({ repos }) {
  if (!repos.length) return null;

  return (
    <div>
      <h3>Top Repositories</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {repos.map((repo) => (
          <li
            key={repo.id}
            style={{
              padding: "12px",
              border: "1px solid #e0e0e0",
              borderRadius: "6px",
              marginBottom: "8px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <a
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                style={{ fontSize: "14px", fontWeight: "bold" }}
              >
                {repo.name}
              </a>
              <span>⭐ {repo.stargazers_count}</span>
            </div>

            {repo.description && (
              <p style={{ margin: "8px 0", color: "#555" }}>
                {repo.description}
              </p>
            )}
            {repo.language && (
              <small style={{ color: "#888" }}>{repo.language}</small>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
