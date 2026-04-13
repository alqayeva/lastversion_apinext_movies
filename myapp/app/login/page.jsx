"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    if (!form.username || !form.password) {
      setError("İstifadəçi adı və şifrə daxil edin");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://127.0.0.1:8000/api/auth/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.detail || "Giriş uğursuz oldu");
      }

      if (data.token) {
        localStorage.setItem("token", data.token);
        router.push("/movies");
      } else {
        throw new Error("Token alınmadı");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      maxWidth: "400px", 
      margin: "50px auto", 
      padding: "20px",
      border: "1px solid #ddd",
      borderRadius: "8px"
    }}>
      <h2 style={{ textAlign: "center" }}>Giriş</h2>
      
      {error && (
        <div style={{ 
          color: "red", 
          marginBottom: "10px", 
          padding: "10px",
          backgroundColor: "#fee",
          borderRadius: "4px"
        }}>
          {error}
        </div>
      )}

      <div style={{ marginBottom: "15px" }}>
        <label style={{ display: "block", marginBottom: "5px" }}>
          İstifadəçi adı:
        </label>
        <input
          type="text"
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          style={{ 
            width: "100%", 
            padding: "8px",
            borderRadius: "4px",
            border: "1px solid #ccc"
          }}
        />
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label style={{ display: "block", marginBottom: "5px" }}>
          Şifrə:
        </label>
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          style={{ 
            width: "100%", 
            padding: "8px",
            borderRadius: "4px",
            border: "1px solid #ccc"
          }}
        />
      </div>

      <button 
        onClick={handleLogin} 
        disabled={loading}
        style={{ 
          width: "100%", 
          padding: "10px",
          backgroundColor: loading ? "#ccc" : "#0070f3",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: loading ? "not-allowed" : "pointer"
        }}
      >
        {loading ? "Giriş edilir..." : "Daxil ol"}
      </button>
    </div>
  );
}