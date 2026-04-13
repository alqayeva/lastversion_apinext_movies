"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import type { Movie } from "@/types/movie";

interface MovieCardProps {
  movie: Movie;
  setMovies: React.Dispatch<React.SetStateAction<Movie[]>>;
}

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

export default function MovieCard({ movie, setMovies }: MovieCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const router = useRouter();

  const handleDelete = async (e: React.MouseEvent): Promise<void> => {
    e.stopPropagation();
    if (!confirm(`"${movie.title}" silinsin?`)) return;

    setIsDeleting(true);
    try {
      await api.delete(`/movie-list/${movie.id}/`);
      setMovies((prev) => prev.filter((m) => m.id !== movie.id));
    } catch (err) {
      alert("Xəta baş verdi");
      console.error(err);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleNavigate = () => {
    router.push(`/movies/${movie.id}`);
  };

  const stars = Math.round(movie.imdb / 2);
  const firstImage = movie.movie_images?.[0]?.image;
  const imageUrl = firstImage
    ? firstImage.startsWith("http")
      ? firstImage
      : `${BASE_URL}${firstImage}`
    : null;

  return (
    <div
      onClick={handleNavigate}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative aspect-[2/3] rounded-xl overflow-hidden bg-[#14141f] cursor-pointer"
    >
      {/* Image */}
      <div className="absolute inset-0">
        {imageUrl && !imageError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={movie.title}
            className={`w-full h-full object-cover transition-all duration-500 ${
              isHovered ? "scale-110 brightness-75" : "scale-100"
            }`}
            onError={() => setImageError(true)}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-neutral-800 to-neutral-900 flex items-center justify-center">
            <span className="text-4xl opacity-20">🎬</span>
          </div>
        )}
        
        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
      </div>

      {/* Top Badge */}
      <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 bg-black/60 backdrop-blur-sm rounded-md">
        <span className="text-yellow-400 text-xs">★</span>
        <span className="text-white text-xs font-bold">{movie.imdb}</span>
      </div>

      {/* Delete Button */}
      <button
        onClick={handleDelete}
        disabled={isDeleting}
        className={`absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white/70 transition-all duration-300 hover:bg-red-500 hover:text-white ${
          isHovered ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
        }`}
      >
        {isDeleting ? (
          <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        )}
      </button>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        {/* Genres */}
        <div className="flex flex-wrap gap-1.5 mb-2">
          {movie.genres?.slice(0, 2).map((g) => (
            <span
              key={g.id}
              className="px-2 py-0.5 text-[10px] uppercase tracking-wider text-white/80 bg-white/10 rounded-full"
            >
              {g.title}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 className="text-white font-semibold text-sm leading-tight mb-2 line-clamp-2">
          {movie.title}
        </h3>

        {/* Stars & Duration */}
        <div className="flex items-center justify-between">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }, (_, i) => (
              <span
                key={i}
                className={`text-xs ${i < stars ? "text-yellow-400" : "text-white/20"}`}
              >
                ★
              </span>
            ))}
          </div>
          <span className="text-[10px] text-white/50">{movie.duration} dəq</span>
        </div>
      </div>
    </div>
  );
}