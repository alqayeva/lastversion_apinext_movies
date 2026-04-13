"use client";

import { useState } from "react";
import { api } from "@/lib/api";

type Genre = {
  id: number;
  title: string;
};

type Studio = {
  id: number;
  title: string;
};

type Movie = {
  id: number;
  title: string;
  imdb: number;
};

type Props = {
  genres: Genre[];
  studios: Studio[];
  setMovies: React.Dispatch<React.SetStateAction<Movie[]>>;
  close: () => void;
};

export default function MovieFormModal({
  genres,
  studios,
  setMovies,
  close,
}: Props) {
  const [form, setForm] = useState({
    title: "",
    imdb: "",
    duration: "",
    release: "",
    studio: 0,
    genres: [] as number[],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 🎯 GENRE TOGGLE
  const toggleGenre = (id: number) => {
    setForm((prev) => ({
      ...prev,
      genres: prev.genres.includes(id)
        ? prev.genres.filter((g) => g !== id)
        : [...prev.genres, id],
    }));
  };

  // 🎯 SUBMIT
  const submit = async () => {
    if (!form.title.trim()) {
      alert("Filmin adını daxil edin");
      return;
    }
    
    setIsSubmitting(true);
    try {
      const payload = {
        title: form.title,
        imdb: Number(form.imdb),
        duration: Number(form.duration),
        release: form.release,
        studio_id: Number(form.studio),
        genres_ids: form.genres,
      };

      const data = await api.post("/movie-list/", payload);
      setMovies((prev) => [...prev, data]);
      close();
    } catch (err: any) {
      alert(err.message);
      console.log(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={styles.overlay} onClick={close}>
      <style>{globalCss}</style>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div style={styles.header}>
          <h2 style={styles.title}>🎬 Yeni Film</h2>
          <button style={styles.closeBtn} onClick={close}>×</button>
        </div>

        {/* Form */}
        <div style={styles.form}>
          {/* TITLE */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Film adı</label>
            <input
              style={styles.input}
              placeholder="Məsələn: Inception"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>

          {/* Row: IMDB & Duration */}
          <div style={styles.row}>
            <div style={{ ...styles.inputGroup, flex: 1 }}>
              <label style={styles.label}>IMDB Reytinqi</label>
              <input
                style={styles.input}
                type="number"
                step="0.1"
                min="0"
                max="10"
                placeholder="8.5"
                value={form.imdb}
                onChange={(e) => setForm({ ...form, imdb: e.target.value })}
              />
            </div>
            <div style={{ ...styles.inputGroup, flex: 1 }}>
              <label style={styles.label}>Müddət (dəq)</label>
              <input
                style={styles.input}
                type="number"
                placeholder="120"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
              />
            </div>
          </div>

          {/* RELEASE */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Buraxılış tarixi</label>
            <input
              style={styles.input}
              type="date"
              value={form.release}
              onChange={(e) => setForm({ ...form, release: e.target.value })}
            />
          </div>

          {/* STUDIO */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Studiya</label>
            <select
              style={styles.select}
              value={form.studio}
              onChange={(e) => setForm({ ...form, studio: Number(e.target.value) })}
            >
              <option value={0} style={styles.option}>Studiya seçin</option>
              {studios.map((s) => (
                <option key={s.id} value={s.id} style={styles.option}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>

          {/* GENRES */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Janrlar</label>
            <div style={styles.genresGrid}>
              {genres.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  style={{
                    ...styles.genreChip,
                    ...(form.genres.includes(g.id) ? styles.genreChipActive : {}),
                  }}
                  onClick={() => toggleGenre(g.id)}
                >
                  {form.genres.includes(g.id) && <span style={styles.check}>✓</span>}
                  {g.title}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={styles.footer}>
          <button style={styles.cancelBtn} onClick={close}>
            Ləğv et
          </button>
          <button 
            style={styles.saveBtn} 
            onClick={submit}
            disabled={isSubmitting}
          >
            {isSubmitting ? "⏳ Gözləyin..." : "💾 Yadda saxla"}
          </button>
        </div>
      </div>
    </div>
  );
}

const globalCss = `
  @keyframes modalIn {
    from {
      opacity: 0;
      transform: scale(0.95) translateY(-20px);
    }
    to {
      opacity: 1;
      transform: scale(1) translateY(0);
    }
  }
  @keyframes overlayIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
`;

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.85)",
    backdropFilter: "blur(8px)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
    animation: "overlayIn 0.3s ease",
  },
  modal: {
    background: "linear-gradient(145deg, #1a1a2e 0%, #16213e 100%)",
    borderRadius: 20,
    width: "90%",
    maxWidth: 500,
    maxHeight: "90vh",
    overflow: "auto",
    boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.1)",
    animation: "modalIn 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "24px 24px 0",
  },
  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: 700,
    margin: 0,
    fontFamily: "'Inter', system-ui, sans-serif",
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: "50%",
    border: "none",
    background: "rgba(255,255,255,0.1)",
    color: "#fff",
    fontSize: 24,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.2s",
  },
  form: {
    padding: "20px 24px",
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  label: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 13,
    fontWeight: 500,
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  input: {
    padding: "12px 16px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 10,
    color: "#fff",
    fontSize: 15,
    fontFamily: "inherit",
    outline: "none",
    transition: "all 0.2s",
  },
  select: {
    padding: "12px 16px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 10,
    color: "#fff",
    fontSize: 15,
    fontFamily: "inherit",
    outline: "none",
    cursor: "pointer",
    appearance: "none",
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23fff' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "right 16px center",
    paddingRight: 40,
  },
  // 🎯 YENI: Option-lar üçün tünd fon və ağ mətn
  option: {
    background: "#1a1a2e",
    color: "#fff",
    padding: "10px",
    fontSize: 15,
  },
  row: {
    display: "flex",
    gap: 12,
  },
  genresGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 4,
  },
  genreChip: {
    padding: "8px 14px",
    borderRadius: 20,
    border: "1px solid rgba(255,255,255,0.2)",
    background: "transparent",
    color: "rgba(255,255,255,0.7)",
    fontSize: 13,
    cursor: "pointer",
    transition: "all 0.2s",
    display: "flex",
    alignItems: "center",
    gap: 6,
  },
  genreChipActive: {
    background: "#e50914",
    borderColor: "#e50914",
    color: "#fff",
  },
  check: {
    fontSize: 12,
  },
  footer: {
    display: "flex",
    gap: 12,
    padding: "0 24px 24px",
  },
  cancelBtn: {
    flex: 1,
    padding: "14px 24px",
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.2)",
    background: "transparent",
    color: "#fff",
    fontSize: 15,
    fontWeight: 500,
    cursor: "pointer",
    transition: "all 0.2s",
  },
  saveBtn: {
    flex: 1,
    padding: "14px 24px",
    borderRadius: 12,
    border: "none",
    background: "linear-gradient(135deg, #e50914 0%, #b20710 100%)",
    color: "#fff",
    fontSize: 15,
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s",
    boxShadow: "0 4px 15px rgba(229,9,20,0.3)",
  },
};