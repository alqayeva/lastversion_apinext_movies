"use client";

import { useState } from "react";
import { useMovies } from "@/hooks/useMovies";
import MovieCard from "@/components/movies/MovieCard";
import MovieFormModal from "@/components/movies/MovieFormModel";
import Link from "next/link";

export default function MoviesPage() {
  const { movies, genres, studios, loading, setMovies } = useMovies();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeGenre, setActiveGenre] = useState(null); // JS-də type annotation yoxdur

  // Düzgün filter logic
  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchesGenre =
      activeGenre === null
        ? true
        : movie.genres?.some((g) => g.id === activeGenre);

    return matchesSearch && matchesGenre;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080810] text-white flex flex-col items-center justify-center gap-4">
        <div className="w-10 h-10 border-[3px] border-white/10 border-t-[#e50914] rounded-full animate-spin" />
        <p className="text-white/60">Yüklənir...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080810] text-white relative overflow-hidden">
      {/* Background Glows */}
      <div className="fixed w-[600px] h-[600px] rounded-full bg-[#c0392b] blur-[150px] opacity-15 -top-[300px] -left-[200px] pointer-events-none" />
      <div className="fixed w-[600px] h-[600px] rounded-full bg-[#1a1a6e] blur-[150px] opacity-15 -bottom-[300px] -right-[200px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 pb-16 relative z-10">
        {/* Header */}
        <header className="flex items-center justify-between py-6 border-b border-white/[0.06]">
          <div>
            <Link href="/" className="font-bebas text-3xl tracking-[3px] text-white">
              CINE<span className="text-[#e50914]">AZ</span>
            </Link>
            <nav className="flex gap-1 mt-2">
              <Link 
                href="/" 
                className="px-3 py-1.5 rounded-md text-sm text-white/50 hover:text-white transition-colors"
              >
                Ana səhifə
              </Link>
              <span className="px-3 py-1.5 rounded-md text-sm bg-white/[0.08] text-white">
                Kinolar
              </span>
            </nav>
          </div>
          
          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 px-6 py-3 bg-[#e50914] hover:bg-[#f40612] text-white text-sm font-semibold rounded-lg transition-all duration-200 hover:scale-105 shadow-lg shadow-[#e50914]/30"
          >
            <span className="text-xl font-light">+</span>
            Film əlavə et
          </button>
        </header>

        {/* Hero */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 py-10">
          <div>
            <h1 className="font-bebas text-5xl tracking-wider">Kinolar</h1>
            <p className="text-white/40 text-sm mt-1">
              {filteredMovies.length} / {movies.length} film
            </p>
          </div>
          
          <div className="flex items-center gap-3 px-4 py-3 bg-white/5 border border-white/10 rounded-xl w-full sm:w-72">
            <span className="text-white/30">🔍</span>
            <input
              type="text"
              placeholder="Film axtar..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent border-none outline-none text-sm text-white placeholder:text-white/30 w-full"
            />
          </div>
        </div>

        {/* Genres */}
        <div className="flex flex-wrap gap-2 pb-8">
          <button
            onClick={() => setActiveGenre(null)}
            className={`px-4 py-2 rounded-full text-sm transition-all duration-200 ${
              activeGenre === null
                ? "bg-[#e50914] text-white border border-[#e50914]"
                : "bg-transparent text-white/60 border border-white/15 hover:border-white/30 hover:text-white"
            }`}
          >
            Hamısı
          </button>
          
          {genres.map((g) => (
            <button
              key={g.id}
              onClick={() => setActiveGenre(g.id)}
              className={`px-4 py-2 rounded-full text-sm transition-all duration-200 ${
                activeGenre === g.id
                  ? "bg-[#e50914] text-white border border-[#e50914]"
                  : "bg-transparent text-white/60 border border-white/15 hover:border-white/30 hover:text-white"
              }`}
            >
              {g.title}
            </button>
          ))}
        </div>

        {/* Movies Grid */}
        {filteredMovies.length === 0 ? (
          <div className="text-center py-20 text-white/40">
            <div className="text-5xl mb-4 opacity-30">🎬</div>
            <p>Film tapılmadı</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {filteredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} setMovies={setMovies} />
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {open && (
        <MovieFormModal
          genres={genres}
          studios={studios}
          setMovies={setMovies}
          close={() => setOpen(false)}
        />
      )}
    </div>
  );
}