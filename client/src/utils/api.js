const API_BASE = import.meta.env.VITE_API_URL ?? "/api";

const request = async (path, options = {}) => {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers ?? {}),
    },
    ...options,
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.message ?? "Request failed.");
  }

  return response.json();
};

export const getAlgorithms = () => request("/algorithms");

export const getRuns = () => request("/runs");

export const saveRun = (payload) =>
  request("/runs", {
    method: "POST",
    body: JSON.stringify(payload),
  });
