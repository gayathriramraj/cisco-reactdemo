// All HTTP communication lives here, not in the UI components.
const BASE = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api').replace(/\/$/, '');
async function request(path, options = {}) {
    const response = await fetch(`${BASE}${path}`, options);
    if (!response.ok) {
        const detail = await response.text();
        throw new Error(`HTTP ${response.status}: ${detail.slice(0, 250)}`);
    }
    return response.json();
}
export const getProducts = signal => request('/products/', { signal });
export const createProduct = product => request('/products/', {
    method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(product)
});
export const adjustStock = (id, change) => request(`/products/${id}/adjust_stock/`, {
    method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({change})
});
