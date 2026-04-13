"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { api, uploadImage } from "@/lib/api";
import { Movie } from "@/types/movie";

const BASE_URL = "http://127.0.0.1:8000";

export default function MovieDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    api.get(`/movie-list/${id}/`)
      .then(setMovie)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !movie) return;
    setUploading(true);
    try {
      const newImage = await uploadImage(movie.id, file);
      setMovie((prev) =>
        prev ? { ...prev, movie_images: [...(prev.movie_images || []), newImage] } : prev
      );
    } catch {
      alert("Şəkil yüklənərkən xəta baş verdi");
    } finally {
      setUploading(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-[#0c0c0e] flex items-center justify-center">
      <div className="w-6 h-6 rounded-full border border-white/20 border-t-white animate-spin" />
    </div>
  );

  if (!movie) return (
    <div className="min-h-screen bg-[#0c0c0e] flex items-center justify-center">
      <p className="text-white/30 text-sm">Film tapılmadı</p>
    </div>
  );

  const posterUrl = movie.movie_images?.[0]?.image
    ? movie.movie_images[0].image.startsWith("http")
      ? movie.movie_images[0].image
      : `${BASE_URL}${movie.movie_images[0].image}`
    : null;

  const otherImages = movie.movie_images?.slice(1) ?? [];

  return (
    <div className="min-h-screen bg-[#0c0c0e] text-white" style={{ fontFamily: "'DM Sans', sans-serif" }}>

      {/* Top bar */}
      <div className="px-10 py-6 border-b border-white/[0.05]">
        <button
          onClick={() => router.back()}
          className="text-white/30 hover:text-white text-sm transition-colors duration-150 flex items-center gap-2"
        >
          ← Geri
        </button>
      </div>

      {/* Main layout */}
      <div className="flex min-h-[calc(100vh-73px)]">

        {/* Left: Poster */}
        <div className="w-[360px] flex-shrink-0 border-r border-white/[0.05] p-8 flex flex-col gap-6">
          {posterUrl ? (
            <div className="w-full aspect-[2/3] rounded-xl overflow-hidden bg-white/5">
              <img src={posterUrl} alt={movie.title} className="w-full h-full object-cover" />
            </div>
          ) : (
            <div className="w-full aspect-[2/3] rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center">
              <span className="text-white/10 text-sm">Poster yoxdur</span>
            </div>
          )}

          {/* Upload */}
          <label className="w-full py-3 rounded-lg border border-white/10 text-white/40 hover:text-white hover:border-white/20 text-sm text-center cursor-pointer transition-all duration-150">
            {uploading ? "Yüklənir..." : "+ Şəkil əlavə et"}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
              disabled={uploading}
            />
          </label>
        </div>

        {/* Right: Details */}
        <div className="flex-1 px-12 py-10 flex flex-col gap-10 max-w-3xl">

          {/* Title + IMDb */}
          <div>
            <p className="text-white/20 text-xs tracking-widest uppercase mb-3">Film</p>
            <h1
              className="text-6xl font-black uppercase leading-none mb-5"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              {movie.title}
            </h1>
            <div className="flex items-center gap-2">
              <span className="text-[#fbbf24] text-sm">★</span>
              <span className="text-white font-semibold">{movie.imdb}</span>
              <span className="text-white/20 text-sm">/ 10 IMDb</span>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-white/[0.05]" />

          {/* Info rows */}
          <div className="flex flex-col gap-5">
            {[
              { label: "Müddət", value: `${movie.duration} dəqiqə` },
              { label: "Buraxılış", value: movie.release ?? "—" },
              { label: "Studiya", value: movie.studio?.title ?? "—" },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-baseline gap-6">
                <span className="text-white/25 text-xs tracking-widest uppercase w-24 flex-shrink-0">{label}</span>
                <span className="text-white/80 text-sm">{value}</span>
              </div>
            ))}

            {/* Genres */}
            {movie.genres && movie.genres.length > 0 && (
              <div className="flex items-baseline gap-6">
                <span className="text-white/25 text-xs tracking-widest uppercase w-24 flex-shrink-0">Janrlar</span>
                <div className="flex flex-wrap gap-2">
                  {movie.genres.map((g) => (
                    <span
                      key={g.title}
                      className="px-3 py-1 rounded-full text-xs border border-white/10 text-white/50"
                    >
                      {g.title}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Divider */}
          <div className="h-px bg-white/[0.05]" />

          {/* Other images */}
          {otherImages.length > 0 && (
            <div>
              <p className="text-white/20 text-xs tracking-widest uppercase mb-4">Şəkillər</p>
              <div className="grid grid-cols-3 gap-3">
                {otherImages.map((img) => {
                  const url = img.image.startsWith("http") ? img.image : `${BASE_URL}${img.image}`;
                  return (
                    <div key={img.id} className="aspect-video rounded-lg overflow-hidden bg-white/5">
                      <img src={url} alt="movie" className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}