# GitHub Profile Explorer

> Search any GitHub user and instantly view their profile, stats, and top repositories — built as part of a May 2026 portfolio rebuild.

---

## What It Does

- Search any GitHub username and fetch their profile in real time
- Display avatar, bio, followers, following, and public repo count
- List top 10 repositories sorted by stars with language and description
- Handles errors gracefully — user not found, rate limit, network failure

---

## Tech Stack

| Layer | Tool                                       |
| ----- | ------------------------------------------ |
| UI    | React (Vite)                               |
| Data  | GitHub REST API (no auth required)         |
| Async | `fetch` + `Promise.all`                    |
| State | `useState` + `useCallback` via custom hook |

---

## Project Structure

```
github-explorer/
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx       # Controlled input, Enter key + button search
│   │   ├── UserCard.jsx        # Avatar, bio, follower stats
│   │   ├── RepoList.jsx        # Top repos sorted by stars
│   │   └── ErrorMessage.jsx    # 404, rate limit, network errors
│   ├── hooks/
│   │   └── useGithub.js        # Fetch logic, loading + error state
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── index.html
```

---

## Getting Started

```bash
git clone https://github.com/yourusername/github-explorer.git
cd github-explorer
npm install
npm run dev
```

No API key needed. GitHub allows 60 unauthenticated requests per hour.

---

## Key Concepts Practiced

- `fetch` + `async/await` with real-world error handling
- `Promise.all` for parallel API calls
- `useCallback` to stabilize function references
- Custom hooks that own their loading and error state
- Conditional rendering across multiple UI states

---

## Roadmap

- [ ] Recent searches saved to `localStorage`
- [ ] Debounced search as you type
- [ ] Loading skeleton while fetching
- [ ] Filter repos by language

---
