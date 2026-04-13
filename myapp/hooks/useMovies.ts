"use client";

import { useEffect, useState, useCallback } from "react";
import { api } from "@/lib/api";
import type { Movie, Genre, Studio } from "@/types/movie";

export const useMovies = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [studios, setStudios] = useState<Studio[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);

    try {
      const [moviesRes, genresRes, studiosRes] = await Promise.all([
        api.get("/movie-list/"),
        api.get("/genre-list/"),
        api.get("/studio-list/"),
      ]);

      setMovies(moviesRes.results ?? moviesRes ?? []);
      setGenres(genresRes.results ?? genresRes ?? []);
      setStudios(studiosRes.results ?? studiosRes ?? []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    movies,
    genres,
    studios,
    loading,
    setMovies,
    refetch: fetchData,
  };
};