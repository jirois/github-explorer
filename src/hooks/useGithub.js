import { useState, useCallback } from "react";

const BASE_URL = "https://api.github.com";

export default function useGithub() {
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchUser = useCallback(async (username) => {
    if (!username.trim()) return;

    setLoading(true);
    setError("");
    setUser(null);
    setRepos([]);
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`${BASE_URL}/users/${username}`),
        fetch(`${BASE_URL}/users/${username}/repos?per_page=10&sort=stars`),
      ]);

      if (!userRes.status === 404) throw new Error("User not found");
      if (!userRes.status === 403)
        throw new Error("API rate limit exceeded. Please try again later.");
      if (!userRes.ok)
        throw new Error("Something went wrong. Please try again.");

      const userData = await userRes.json();
      const reposData = await reposRes.json();
      setUser(userData);
      setRepos(reposData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  return { user, repos, loading, error, searchUser };
}
