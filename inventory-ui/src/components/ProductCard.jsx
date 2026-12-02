export default function ProductCard({ product, onAdd, onRemove, saving }) {
    const { name, price, stock, available } = product;
    return <article className="product card">
        <div className="product-top"><span className="tag">PRODUCT #{product.id}</span>
            <span className={available ? 'badge in' : 'badge out'}>{available ? 'In Stock' : 'Out of Stock'}</span></div>
        <h2>{name}</h2><p className="price">{Number(price).toLocaleString('en-IN', {style:'currency', currency:'INR'})}</p>
        <div className="stock"><span>Available quantity</span><strong>{stock}</strong></div>
        <div className="actions"><button disabled={saving || stock === 0} onClick={onRemove} className="secondary">− Remove Stock</button><button disabled={saving} onClick={onAdd}>+ Add Stock</button></div>
    </article>;
}
