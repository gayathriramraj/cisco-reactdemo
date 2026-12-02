import { useState, useEffect, useRef } from 'react';
import { NavLink, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard.jsx';
import ProductsPage from './pages/ProductsPage.jsx';
import ProductForm from './components/ProductForm.jsx';
import { getProducts, createProduct, adjustStock } from './services/productService.js';
const apiMode = import.meta.env.VITE_DATA_MODE === 'api';
const sample = [
    {id:1,name:'Laptop',price:55000,stock:10,available:true},
    {id:2,name:'Monitor',price:15000,stock:5,available:true},
    {id:3,name:'Keyboard',price:1500,stock:0,available:false}
];
export default function App() {
    // Shared state belongs to the common parent of all three pages.
    const [products,setProducts] = useState(apiMode ? [] : sample);
    const [loading,setLoading] = useState(apiMode);
    const [loadFailed,setLoadFailed] = useState(false);
    const [error,setError] = useState('');
    const [saving,setSaving] = useState(false);
    const [reload,setReload] = useState(0);
    const busy = useRef(false);
    // Fetch on mount and retry; cancel the request when the effect is cleaned up.
    useEffect(() => {
        if (!apiMode) return;
        const controller = new AbortController();
        setLoading(true); setLoadFailed(false); setError('');
        getProducts(controller.signal).then(setProducts).catch(err => {
            if (!controller.signal.aborted) {setLoadFailed(true); setError(err.message);}
        }).finally(() => {if (!controller.signal.aborted) setLoading(false);});
        return () => controller.abort();
    }, [reload]);
    async function addProduct(product) {
        if (busy.current) return false;
        busy.current = true; setSaving(true); setError('');
        try {
            const saved = apiMode ? await createProduct(product) : {...product,id:Math.max(0,...products.map(p=>p.id))+1,available:product.stock>0};
            setProducts(previous => [...previous,saved]); return true;
        } catch(err) {setError(err.message); return false;}
        finally {busy.current=false; setSaving(false);}
    }
    async function updateStock(id,change) {
        if (busy.current) return;
        busy.current=true; setSaving(true); setError('');
        try {
            if (apiMode) {
                const updated = await adjustStock(id,change);
                setProducts(previous => previous.map(p => p.id===id ? updated : p));
            } else {
                setProducts(previous => previous.map(p => {
                    if (p.id!==id) return p;
                    const stock=Math.min(2147483647,Math.max(0,p.stock+change));
                    return {...p,stock,available:stock>0};
                }));
            }
        } catch(err) {setError(err.message);}
        finally {busy.current=false;setSaving(false);}
    }
    return <><header><div className="brand"><span className="brand-mark">CH</span><div><strong>CommerceHub</strong><small>Inventory management</small></div></div><span className="mode">{apiMode?'Django API mode':'React local mode'}</span></header>
        <nav><NavLink to="/" end>Dashboard</NavLink><NavLink to="/products">Products</NavLink><NavLink to="/add-product">Add Product</NavLink></nav>
        <main><p className="notice">{apiMode?'Connected to Django REST API. Changes are saved in SQLite.':'React state only. Refreshing the page resets your changes.'}</p>
        {error && <div role="alert" className="error">{error} {apiMode && <button disabled={saving || loading} onClick={()=>setReload(n=>n+1)}>Reload products</button>}</div>}
        {loading ? <p role="status">Loading products…</p> : loadFailed ? <p>Start Django and reload products.</p> : <Routes>
            <Route path="/" element={<Dashboard products={products} />} />
            <Route path="/products" element={<ProductsPage products={products} updateStock={updateStock} saving={saving} />} />
            <Route path="/add-product" element={<ProductForm onSave={addProduct} saving={saving} />} />
            <Route path="*" element={<p>Page not found. Use the navigation above.</p>} />
        </Routes>}
        </main></>;
}
