const BASE_URL = "http://127.0.0.1:8000/api";

const getToken = () => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
};

const getHeaders = () => {
  const headers = {
    "Content-Type": "application/json",
  };

  const token = getToken();
  if (token) {
    headers["Authorization"] = `Token ${token}`;
  }

  return headers;
};

const handleError = async (res) => {
  if (!res.ok) {
    let message = `HTTP error! status: ${res.status}`;
    try {
      const data = await res.json();
      message = data.detail || data.message || JSON.stringify(data);
    } catch {}
    throw new Error(message);
  }
  return res;
};

export const api = {
  get: async (endpoint) => {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      headers: getHeaders(),
    });

    await handleError(res);
    return res.json();
  },

  post: async (endpoint, body) => {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(body),
    });

    await handleError(res);
    return res.json();
  },

  delete: async (endpoint) => {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      method: "DELETE",
      headers: getHeaders(),
    });

    await handleError(res);
    return true;
  },
};

export const uploadImage = async (movieId, file) => {
  const formData = new FormData();
  formData.append("movie", movieId);
  formData.append("image", file);

  const res = await fetch(`${BASE_URL}/movie-image-upload/`, {
    method: "POST",
    headers: {
      Authorization: `Token ${getToken()}`,
    },
    body: formData,
  });

  await handleError(res);
  return res.json();
};