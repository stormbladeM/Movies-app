import { useRef } from "react";
import { useKey } from "./useKey";

export default function NavBar({ setQuery, query, onShowTrending, movieCount }) {
  return (
    <nav className="glass-effect rounded-2xl p-4 md:p-6 mb-6 animate-fade-in shadow-2xl">
      <div className="flex flex-col md:flex-row items-center gap-4">
        <Logo onClick={onShowTrending} />
        <Search setQuery={setQuery} query={query} />
        <div className="flex items-center gap-3">
          <button 
            className="btn-secondary flex items-center gap-2"
            onClick={onShowTrending}
          >
            <span>🔥</span>
            <span className="hidden sm:inline">Trending</span>
          </button>
          {query && (
            <div className="px-4 py-2 bg-purple-600/30 rounded-lg">
              <span className="text-sm font-medium">
                {movieCount} results
              </span>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

function Logo({ onClick }) {
  return (
    <button 
      onClick={onClick}
      className="flex items-center gap-3 cursor-pointer group transition-all duration-300 hover:scale-105"
    >
      <span className="text-4xl group-hover:rotate-12 transition-transform duration-300">🍿</span>
      <h1 className="text-2xl md:text-3xl font-bold gradient-text">
        CineTrack
      </h1>
    </button>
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
    <div className="flex-1 w-full md:w-auto relative">
      <input
        className="w-full px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl"
        className="w-full px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white placeholder-gray-400"
        className="w-full px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        ref={inputElement}
      />
      {query && (
        <button
          onClick={() => setQuery("")}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
        >
          ✕
        </button>
      )}
    </div>
  );
}
