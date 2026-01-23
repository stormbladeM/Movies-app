const average = (arr) =>
  arr.reduce((acc, cur, i, arr) => acc + cur / arr.length, 0);

function WatchedMovieSummary({ watched }) {
  const avgImdbRating = average(watched.map((movie) => movie.imdbRating)).toFixed(1);
  const avgUserRating = average(watched.map((movie) => movie.userRating)).toFixed(1);
  const avgRuntime = Math.round(average(watched.map((movie) => movie.runtime)));

  return (
    <div className="mb-6 p-6 rounded-xl bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30">
      <h2 className="text-sm uppercase tracking-wide text-gray-400 mb-4 font-semibold">
        Your Stats
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard icon="🎬" label="Movies" value={watched.length} />
        <StatCard icon="⭐" label="IMDb" value={avgImdbRating} />
        <StatCard icon="🌟" label="Your Rating" value={avgUserRating} />
        <StatCard icon="⏱️" label="Runtime" value={`${avgRuntime} min`} />
      </div>
    </div>
  );
}

function StatCard({ icon, label, value }) {
  return (
    <div className="text-center p-4 rounded-lg bg-white/5 backdrop-blur-sm">
      <div className="text-2xl mb-1">{icon}</div>
      <div className="text-sm text-gray-400 mb-1">{label}</div>
      <div className="text-xl font-bold">{value}</div>
    </div>
  );
}

export default WatchedMovieSummary;
