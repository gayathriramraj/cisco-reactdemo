import { useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';
export default function ProductsPage({ products, updateStock, saving }) {
    const [query, setQuery] = useState('');
    const filtered = products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
    return <section><h1>Products</h1><label className="search">Search products<input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by name" /></label>
        <p>{filtered.length} product(s)</p><div className="product-grid">{filtered.map(p => <ProductCard key={p.id} product={p} saving={saving} onAdd={() => updateStock(p.id,1)} onRemove={() => updateStock(p.id,-1)} />)}</div>
        {filtered.length === 0 && <div className="card">No products found.</div>}
    </section>;
}
