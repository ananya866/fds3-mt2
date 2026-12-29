const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Request failed");
  return data;
}

export const getItems = (filters = {}) => {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => { if (value) params.set(key, value); });
  return request(`/items${params.toString() ? `?${params}` : ""}`);
};
export const getItem = (id) => request(`/items/${id}`);
export const createItem = (item) => request("/items", { method: "POST", body: JSON.stringify(item) });
export const updateItem = (id, updates) => request(`/items/${id}`, { method: "PUT", body: JSON.stringify(updates) });
export const deleteItem = (id) => request(`/items/${id}`, { method: "DELETE" });
