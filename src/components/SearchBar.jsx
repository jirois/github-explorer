import { useState } from "react";

export default function SearchBar({ onSearch, loading }) {
  const [input, setInput] = useState("");

  const handleSearch = () => {
    if (input.trim()) return;
    onSearch(input.trim());
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div
      style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}
    >
      <input
        type="text"
        placeholder="Search GitHub username..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={loading}
        style={{ flex: 1, padding: "10px", fontSize: "15px" }}
      />
      <button
        onClick={handleSearch}
        disabled={loading}
        style={{ padding: "10px 20px", marginLeft: 10 }}
      >
        {loading ? "Searching..." : "Search"}
      </button>
    </div>
  );
}
