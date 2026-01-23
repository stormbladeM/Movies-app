# 🍿 CineTrack - Modern Movie Tracking App

A beautiful, modern movie tracking application built with React and Tailwind CSS. Search for movies, view details, watch trailers, and maintain your personal watchlist.

## ✨ Features

### 🎬 Core Features
- **Movie Search** - Search thousands of movies with real-time results
- **Trending Section** - Discover popular and trending movies
- **Movie Details** - View comprehensive information including:
  - Plot, cast, director, genre
  - IMDb ratings
  - Release date and runtime
  - Movie posters
- **YouTube Trailers** - Watch official trailers directly in the app
- **Personal Watchlist** - Track movies you've watched
- **Star Ratings** - Rate movies from 1-10 stars

### 🛠️ Advanced Features
- **Sort & Filter** - Organize your watchlist by:
  - Date added
  - Title (A-Z)
  - Your rating
  - IMDb rating
  - Runtime
- **Filter by Rating** - Show only movies above a certain rating threshold
- **Export Watchlist** - Download your watchlist as JSON
- **Statistics Dashboard** - View your watching stats:
  - Total movies watched
  - Average IMDb rating
  - Average personal rating
  - Total runtime

### 🎨 UI/UX Features
- **Modern Glassmorphism Design** - Beautiful frosted glass effects
- **Dark Mode** - Eye-friendly dark theme
- **Smooth Animations** - Fade-in, slide-up, and scale animations
- **Responsive Layout** - Works perfectly on mobile, tablet, and desktop
- **Empty States** - Helpful messages when no content is available
- **Loading States** - Beautiful animated loaders
- **Debounced Search** - Optimized API calls with 500ms debounce
- **API Caching** - 5-minute cache for faster repeated searches
- **Lazy Loading** - Images load on-demand for better performance
- **Custom Scrollbar** - Styled scrollbars matching the theme
- **Keyboard Shortcuts**:
  - `Enter` - Focus search
  - `Escape` - Close movie details

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/stormbladeM/Movies-app.git
cd Movies-app

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## 🔑 API Configuration

This app uses two APIs:

### 1. OMDb API (Movie Data)
- **Current Key**: Pre-configured in the app
- **Rate Limit**: 1000 requests/day (free tier)
- **Get Your Own**: [OMDb API Key](http://www.omdbapi.com/apikey.aspx)
- **Location**: `src/components/App.jsx` - Update `KEY` constant

### 2. YouTube Data API (Trailers)
- **Current Key**: Included (replace with your own)
- **Get Your Own**:
  1. Go to [Google Cloud Console](https://console.cloud.google.com/)
  2. Create a new project
  3. Enable "YouTube Data API v3"
  4. Create credentials (API key)
- **Location**: `src/components/MovieDetails.jsx` - Line 65

```javascript
const YOUTUBE_API_KEY = "YOUR_KEY_HERE";
```

## 📚 Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **OMDb API** - Movie database
- **YouTube Data API** - Trailer videos
- **LocalStorage** - Data persistence

## 📝 Project Structure

```
Movies-app/
├── src/
│   ├── components/
│   │   ├── App.jsx              # Main app component
│   │   ├── Nav.jsx              # Navigation bar
│   │   ├── Box.jsx              # Collapsible box container
│   │   ├── MainBar.jsx          # Main layout grid
│   │   ├── MovieList.jsx        # Search results list
│   │   ├── Movies.jsx           # Movie card component
│   │   ├── MovieDetails.jsx     # Detailed movie view
│   │   ├── TrendingMovies.jsx   # Trending section
│   │   ├── WatchedMovieSummary.jsx  # Stats dashboard
│   │   ├── watchedMovie.jsx     # Watchlist items
│   │   ├── WatchedMovieFilter.jsx   # Sort/filter controls
│   │   ├── EmptyState.jsx       # Empty state messages
│   │   ├── starRating.jsx       # Star rating component
│   │   ├── useMovies.jsx        # Movie search hook
│   │   ├── useLocalStorageState.jsx  # LocalStorage hook
│   │   ├── useDebounce.jsx      # Debounce hook
│   │   └── useKey.jsx           # Keyboard shortcuts hook
│   ├── index.css            # Tailwind styles
│   └── main.jsx             # App entry point
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## 🌟 Features in Detail

### Glassmorphism Design
Modern frosted glass effect with backdrop blur, creating depth and visual interest while maintaining readability.

### Performance Optimizations
1. **Debounced Search** - Reduces API calls by waiting 500ms after user stops typing
2. **API Caching** - Stores search results for 5 minutes
3. **Lazy Loading** - Images load only when needed
4. **Abort Controllers** - Cancels pending requests when new ones are made

### Data Persistence
Your watchlist is automatically saved to browser's LocalStorage, so your data persists across sessions.

## 📸 Screenshots

*Coming soon*

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy (auto-detected as Vite app)
4. Done! ✨

### Other Platforms
- **Netlify**: Drag & drop build folder
- **GitHub Pages**: Use `gh-pages` package
- **Cloudflare Pages**: Connect GitHub repo

## 🐛 Known Issues

- OMDb API has a 1000 req/day limit on free tier
- Some movies may not have trailers available
- Old movies might have limited information

## 🛣️ Roadmap

- [ ] User authentication
- [ ] Multiple watchlists
- [ ] Social features (share lists)
- [ ] Movie recommendations
- [ ] TV show support
- [ ] Dark/Light theme toggle
- [ ] PWA support
- [ ] Mobile apps

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the project
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📝 License

This project is open source and available under the MIT License.

## 👏 Acknowledgments

- [OMDb API](http://www.omdbapi.com/) for movie data
- [YouTube Data API](https://developers.google.com/youtube/v3) for trailers
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [React](https://react.dev/) for the framework

---

**Made with ❤️ by [stormbladeM](https://github.com/stormbladeM)**

**Star ⭐ this repo if you find it useful!**
