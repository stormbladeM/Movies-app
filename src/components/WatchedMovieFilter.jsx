function WatchedMovieFilter({ sortBy, setSortBy, filterRating, setFilterRating, onExport, watchedCount }) {
  return (
    <div className="mb-4 p-4 rounded-xl bg-white/5 border border-white/10">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-3 flex-1">
          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-400 font-medium">Sort by</label>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer"
            >
              <option value="dateAdded">Date Added</option>
              <option value="title">Title (A-Z)</option>
              <option value="rating">Your Rating</option>
              <option value="imdbRating">IMDb Rating</option>
              <option value="runtime">Runtime</option>
            </select>
          </div>
          
          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-400 font-medium">Min Rating</label>
            <select 
              value={filterRating} 
              onChange={(e) => setFilterRating(Number(e.target.value))}
              className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer"
            >
              <option value="0">All Ratings</option>
              <option value="5">5+ ⭐</option>
              <option value="7">7+ ⭐</option>
              <option value="8">8+ ⭐</option>
              <option value="9">9+ ⭐</option>
            </select>
          </div>
        </div>
        
        {watchedCount > 0 && (
          <button 
            onClick={onExport}
            className="btn-secondary flex items-center gap-2 whitespace-nowrap"
          >
            <span>📥</span>
            <span>Export</span>
          </button>
        )}
      </div>
    </div>
  );
}

export default WatchedMovieFilter;
