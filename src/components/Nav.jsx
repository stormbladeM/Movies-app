import { useRef } from "react";
import { useKey } from "./useKey";

export default function NavBar({ setQuery, query, children, onShowTrending }) {
  return (
    <nav className="nav-bar">
      <Logo />
      <Search setQuery={setQuery} query={query} />
      <button className="btn-trending" onClick={onShowTrending}>
        🔥 Trending
      </button>
      {children}
    </nav>
  );
}

function Logo() {
  return (
    <div className="logo">
      <span role="img">🍿</span>
      <h1>usePopcorn</h1>
    </div>
  );
}

function Search({ setQuery, query }) {
  const inputElement = useRef(null);

  useKey("Enter", function () {
    if (document.activeElement === inputElement.current) return;
    inputElement.current.focus();
    setQuery("");
  });

  return (
    <input
      className="search"
      type="text"
      placeholder="Search movies..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      ref={inputElement}
    />
  );
}

export function NumResult({ movies }) {
  return (
    <p className="num-results">
      Found <strong>{movies?.length || 0}</strong> results
    </p>
  );
}
