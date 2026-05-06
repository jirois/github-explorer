import { useGithub } from "./hooks/useGithub";
import SearchBar from "./components/SearchBar";
import RepoList from "./components/RepoList";
import ErrorMessage from "./components/ErrorMessage";
import UserCard from "./components/UserCard";

export default function App() {
  const { user, repos, searchUser, loading, error } = useGithub();

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "2rem" }}>
      <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>
        GitHub Explorer
      </h1>
      <SearchBar onSearch={searchUser} loading={loading} />
      <ErrorMessage message={error} />
      {user && <UserCard user={user} />}
      {repos.length > 0 && <RepoList repos={repos} />}
    </div>
  );
}
