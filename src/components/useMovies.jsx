import { useEffect, useState } from "react";
import { KEY } from "./App";

// Simple in-memory cache
const cache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export function useMovies(query) {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(
    function () {
      const controller = new AbortController();

      async function fetchMovies() {
        try {
          setIsLoading(true);
          setError("");

          // Check cache first
          const cacheKey = `search_${query}`;
          const cachedData = cache.get(cacheKey);
          
          if (cachedData && Date.now() - cachedData.timestamp < CACHE_DURATION) {
            setMovies(cachedData.data);
            setIsLoading(false);
            return;
          }

          const res = await fetch(
            `https://www.omdbapi.com/?apikey=${KEY}&s=${query}`,
            { signal: controller.signal }
          );
          
          if (!res.ok)
            throw new Error("Something is wrong with the fetch movies");
          
          const data = await res.json();

          if (data.Response === "False")
            throw new Error("Unable to fetch movie");
          
          // Cache the results
          cache.set(cacheKey, {
            data: data.Search,
            timestamp: Date.now(),
          });

          setMovies(data.Search);
        } catch (err) {
          if (err.name !== "AbortError") setError(err.message);
        } finally {
          setIsLoading(false);
        }
      }

      if (query.length < 3) {
        setMovies([]);
        setError("");
        return;
      }

      fetchMovies();
      
      return function () {
        controller.abort();
      };
    },
    [query]
  );

  return { movies, isLoading, error };
}
