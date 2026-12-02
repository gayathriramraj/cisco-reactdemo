export default function Dashboard({ products }) {
    const inStock = products.filter(p => p.available).length;
    return <section><h1>Dashboard</h1><p>Overview of your current inventory.</p>
        <div className="metrics">{[['Total products', products.length], ['In stock', inStock], ['Out of stock', products.length - inStock]].map(([label,value]) => <div className="card metric" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
        <div className="card overview"><h2>Stock by product</h2>{products.length === 0 ? <p>No products yet.</p> : products.map(p => <div className="bar-row" key={p.id}><div><span>{p.name}</span><strong>{p.stock}</strong></div><progress max={Math.max(1,...products.map(x=>x.stock))} value={p.stock} /></div>)}</div>
    </section>;
}
