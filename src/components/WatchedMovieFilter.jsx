function WatchedMovieFilter({ sortBy, setSortBy, filterRating, setFilterRating, onExport, watchedCount }) {
  return (
    <div className="watched-filter">
      <div className="filter-controls">
        <div className="filter-group">
          <label>Sort by:</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="dateAdded">Date Added</option>
            <option value="title">Title (A-Z)</option>
            <option value="rating">Your Rating</option>
            <option value="imdbRating">IMDb Rating</option>
            <option value="runtime">Runtime</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label>Min Rating:</label>
          <select value={filterRating} onChange={(e) => setFilterRating(Number(e.target.value))}>
            <option value="0">All Ratings</option>
            <option value="5">5+ ⭐</option>
            <option value="7">7+ ⭐</option>
            <option value="8">8+ ⭐</option>
            <option value="9">9+ ⭐</option>
          </select>
        </div>
      </div>
      
      {watchedCount > 0 && (
        <button className="btn-export" onClick={onExport}>
          📥 Export Watchlist
        </button>
      )}
    </div>
  );
}

export default WatchedMovieFilter;
