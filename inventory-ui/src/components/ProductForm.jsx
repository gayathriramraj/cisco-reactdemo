import { useState } from 'react';
export default function ProductForm({ onSave, saving }) {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [stock, setStock] = useState('');
    const [message, setMessage] = useState('');
    async function handleSubmit(e) {
        e.preventDefault();
        setMessage('');
        const p = Number(price), s = Number(stock);
        if (!name.trim() || name.trim().length > 100 || !price || !stock || !Number.isFinite(p) || p < 0.01 || p > 99999999.99 || !Number.isSafeInteger(s) || s < 0 || s > 2147483647) {
            setMessage('Enter a valid name, positive price and non-negative whole stock quantity.'); return;
        }
        // Callback prop invokes addProduct in App.jsx.
        if (await onSave({name: name.trim(), price: p, stock: s})) {
            setName(''); setPrice(''); setStock(''); setMessage('Product saved successfully. Open Products to view it.');
        }
    }
    return <form className="card form" onSubmit={handleSubmit}>
        <h2>Add Product</h2><p>Enter the inventory details below.</p>
        <label>Product name<input required maxLength={100} value={name} onChange={e => setName(e.target.value)} placeholder="Wireless Mouse" /></label>
        <label>Price (₹)<input required type="number" min="0.01" max="99999999.99" step="0.01" value={price} onChange={e => setPrice(e.target.value)} placeholder="1200" /></label>
        <label>Stock quantity<input required type="number" min="0" max="2147483647" step="1" value={stock} onChange={e => setStock(e.target.value)} placeholder="20" /></label>
        <button disabled={saving} type="submit">{saving ? 'Saving…' : 'Save Product'}</button>
        {message && <p role="status">{message}</p>}
    </form>;
}
