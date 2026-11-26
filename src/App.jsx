import { useMemo, useState } from 'react';
import { Search, ShoppingCart, Store, PackagePlus, LayoutDashboard, Menu, X, Plus, Minus, Trash2, Star, Truck, ShieldCheck, Headphones } from 'lucide-react';
import './App.css';

const starterProducts = [
  { id: 1, name: 'Wireless Bluetooth Headphones', category: 'Electronics', price: 1499, oldPrice: 2299, rating: 4.5, reviews: 128, emoji: '🎧', color: '#e8efff', seller: 'TechWorld' },
  { id: 2, name: 'Classic Everyday Backpack', category: 'Fashion', price: 899, oldPrice: 1299, rating: 4.3, reviews: 86, emoji: '🎒', color: '#f5eadc', seller: 'Urban Store' },
  { id: 3, name: 'Stainless Steel Water Bottle', category: 'Home', price: 399, oldPrice: 599, rating: 4.6, reviews: 214, emoji: '🥤', color: '#e1f4ed', seller: 'Daily Needs' },
  { id: 4, name: 'Smart Fitness Watch', category: 'Electronics', price: 2199, oldPrice: 3499, rating: 4.2, reviews: 97, emoji: '⌚', color: '#f1e8ff', seller: 'TechWorld' },
  { id: 5, name: 'Premium Cotton T-Shirt', category: 'Fashion', price: 549, oldPrice: 799, rating: 4.4, reviews: 153, emoji: '👕', color: '#fff0e8', seller: 'Style Hub' },
  { id: 6, name: 'Desk Organizer Set', category: 'Home', price: 699, oldPrice: 999, rating: 4.1, reviews: 61, emoji: '🗂️', color: '#eaf3f8', seller: 'Daily Needs' },
  { id: 7, name: 'Portable Mini Speaker', category: 'Electronics', price: 1199, oldPrice: 1799, rating: 4.7, reviews: 302, emoji: '🔊', color: '#fce8ef', seller: 'TechWorld' },
  { id: 8, name: 'Ceramic Coffee Mug Set', category: 'Home', price: 449, oldPrice: 699, rating: 4.5, reviews: 74, emoji: '☕', color: '#f7f0df', seller: 'Daily Needs' }
];

const money = n => '₹' + Number(n).toLocaleString('en-IN');

export default function App() {
  const [products, setProducts] = useState(starterProducts);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [page, setPage] = useState('shop');
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [notice, setNotice] = useState('');
  const [newProduct, setNewProduct] = useState({ name: '', price: '', category: 'Electronics' });

  const filtered = useMemo(() => products.filter(p =>
    (category === 'All' || p.category === category) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  ), [products, category, search]);

  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  function toast(message) {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 2400);
  }
  function addToCart(product) {
    setCart(old => old.some(x => x.id === product.id)
      ? old.map(x => x.id === product.id ? { ...x, qty: x.qty + 1 } : x)
      : [...old, { ...product, qty: 1 }]);
    toast('Added to your cart');
  }
  function changeQty(id, delta) {
    setCart(old => old.map(x => x.id === id ? { ...x, qty: x.qty + delta } : x).filter(x => x.qty > 0));
  }
  function submitProduct(e) {
    e.preventDefault();
    if (!newProduct.name.trim() || Number(newProduct.price) <= 0) return;
    const p = { id: Date.now(), name: newProduct.name.trim(), category: newProduct.category,
      price: Number(newProduct.price), oldPrice: Math.round(Number(newProduct.price) * 1.25),
      rating: 5, reviews: 0, emoji: '📦', color: '#eaf3f8', seller: 'My Store' };
    setProducts(old => [p, ...old]);
    setNewProduct({ name: '', price: '', category: 'Electronics' });
    setPage('shop');
    toast('Your product has been listed');
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="icon-btn mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu">{mobileMenu ? <X/> : <Menu/>}</button>
        <button className="brand" onClick={() => setPage('shop')}><span className="brand-mark">S</span><span>shop<span className="brand-accent">hub</span><small>seller marketplace</small></span></button>
        <div className="delivery"><span>Delivering to</span><strong>📍 India</strong></div>
        <div className="searchbar">
          <select value={category} onChange={e => setCategory(e.target.value)} aria-label="Category">
            {['All', 'Electronics', 'Fashion', 'Home'].map(c => <option key={c}>{c}</option>)}
          </select>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." aria-label="Search products" />
          <button aria-label="Search"><Search size={20}/></button>
        </div>
        <button className="header-link" onClick={() => setPage('seller')}><span>Hello, Seller</span><strong>Account & Lists</strong></button>
        <button className="cart-button" onClick={() => setCartOpen(true)}><ShoppingCart/><b>{count}</b><strong>Cart</strong></button>
      </header>

      <nav className={`subnav ${mobileMenu ? 'show' : ''}`}>
        <button onClick={() => {setPage('shop'); setMobileMenu(false)}}><Menu size={16}/> All</button>
        <button onClick={() => {setCategory('Electronics'); setPage('shop')}}>Electronics</button>
        <button onClick={() => {setCategory('Fashion'); setPage('shop')}}>Fashion</button>
        <button onClick={() => {setCategory('Home'); setPage('shop')}}>Home & Kitchen</button>
        <button onClick={() => setPage('seller')}>Seller Central</button>
        <span className="nav-spacer"/>
        <span className="nav-tag">DEMO STORE · INDIA</span>
      </nav>

      {page === 'shop' ? (
        <main>
          <section className="hero">
            <div className="hero-copy"><span className="eyebrow">YOUR EVERYDAY MARKETPLACE</span><h1>Discover more.<br/><em>Shop smarter.</em></h1><p>Great finds from independent sellers, all in one place.</p><button className="primary-btn" onClick={() => document.getElementById('products').scrollIntoView({behavior:'smooth'})}>Explore products <span>→</span></button></div>
            <div className="hero-art"><div className="hero-circle">🛍️</div><span className="float-card card-one">✨ Great deals</span><span className="float-card card-two">📦 Fast delivery</span><span className="hero-spark">✳</span></div>
          </section>
          <section className="benefits">
            <div><Truck/><span><b>Fast delivery</b><small>Across India</small></span></div>
            <div><ShieldCheck/><span><b>Secure shopping</b><small>Shop with confidence</small></span></div>
            <div><Headphones/><span><b>Seller support</b><small>We're here to help</small></span></div>
          </section>
          <section className="products-section" id="products">
            <div className="section-heading"><div><span className="eyebrow">HANDPICKED FOR YOU</span><h2>Popular products</h2></div><span className="result-count">{filtered.length} products</span></div>
            <div className="category-pills">{['All','Electronics','Fashion','Home'].map(c => <button key={c} className={category===c?'active':''} onClick={() => setCategory(c)}>{c === 'All' ? '✨' : c === 'Electronics' ? '⚡' : c === 'Fashion' ? '👕' : '🏡'} {c}</button>)}</div>
            {filtered.length ? <div className="product-grid">{filtered.map(p => <article className="product-card" key={p.id}>
              <div className="product-image" style={{background:p.color}}><span>{p.emoji}</span><small>{p.category}</small></div>
              <div className="product-info"><span className="seller-name">{p.seller}</span><h3>{p.name}</h3><div className="rating"><span>★ {p.rating}</span><small>({p.reviews} reviews)</small></div><div className="price-row"><strong>{money(p.price)}</strong><del>{money(p.oldPrice)}</del></div><button className="add-btn" onClick={() => addToCart(p)}>Add to cart <Plus size={15}/></button></div>
            </article>)}</div> : <div className="empty-state">No products found. Try another search.</div>}
          </section>
        </main>
      ) : (
        <main className="seller-page">
          <div className="seller-heading"><div><span className="eyebrow">SELLER CENTRAL</span><h1>Welcome to your store</h1><p>Manage your listings and grow your business.</p></div><div className="seller-avatar">S</div></div>
          <div className="stats-grid"><div className="stat-card"><span>Total products</span><strong>{products.length}</strong><small>Active listings</small></div><div className="stat-card"><span>Cart items</span><strong>{count}</strong><small>Demo customer activity</small></div><div className="stat-card"><span>Cart value</span><strong>{money(total)}</strong><small>Demo order value</small></div></div>
          <div className="seller-columns">
            <form className="listing-form" onSubmit={submitProduct}><div className="form-title"><PackagePlus/><div><h2>Add a product</h2><p>Create a new marketplace listing</p></div></div>
              <label>Product name<input required value={newProduct.name} onChange={e=>setNewProduct({...newProduct,name:e.target.value})} placeholder="e.g. Cotton kurta"/></label>
              <label>Price (₹)<input required type="number" min="1" value={newProduct.price} onChange={e=>setNewProduct({...newProduct,price:e.target.value})} placeholder="e.g. 799"/></label>
              <label>Category<select value={newProduct.category} onChange={e=>setNewProduct({...newProduct,category:e.target.value})}><option>Electronics</option><option>Fashion</option><option>Home</option></select></label>
              <button className="primary-btn full-btn" type="submit">Publish product <span>→</span></button>
            </form>
            <div className="listing-panel"><div className="panel-title"><LayoutDashboard/><div><h2>Your listings</h2><p>Products currently in your demo store</p></div></div>
              {products.slice(0,6).map(p=><div className="listing-row" key={p.id}><span className="listing-emoji">{p.emoji}</span><div><b>{p.name}</b><small>{p.category} · {p.seller}</small></div><strong>{money(p.price)}</strong></div>)}
            </div>
          </div>
          <p className="demo-note">Demo only: products and cart are stored in browser memory and reset when you refresh. No real orders or payments are processed.</p>
        </main>
      )}

      <footer><div className="footer-brand">shophub<span>.</span></div><p>A learning project built with React, Docker, Nginx & AWS.</p><small>© 2026 ShopHub Demo Marketplace</small></footer>

      {cartOpen && <div className="drawer-backdrop" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><div><h2>Your cart</h2><small>{count} items</small></div><button className="icon-btn" onClick={()=>setCartOpen(false)}><X/></button></div>
        {cart.length ? <><div className="cart-items">{cart.map(item=><div className="cart-item" key={item.id}><span className="cart-emoji" style={{background:item.color}}>{item.emoji}</span><div className="cart-item-info"><b>{item.name}</b><strong>{money(item.price)}</strong><div className="qty-control"><button onClick={()=>changeQty(item.id,-1)}><Minus size={13}/></button><span>{item.qty}</span><button onClick={()=>changeQty(item.id,1)}><Plus size={13}/></button><button className="remove-btn" onClick={()=>setCart(old=>old.filter(x=>x.id!==item.id))}><Trash2 size={14}/></button></div></div></div>)}</div><div className="cart-total"><span>Subtotal</span><strong>{money(total)}</strong></div><button className="primary-btn full-btn" onClick={()=>toast('Checkout is disabled in this demo')}>Proceed to checkout →</button><p className="demo-note">Demo checkout only. No payment is collected.</p></> : <div className="empty-cart"><span>🛒</span><h3>Your cart is empty</h3><p>Add something you love.</p><button className="primary-btn" onClick={()=>setCartOpen(false)}>Continue shopping</button></div>}
      </aside></div>}
      {notice && <div className="toast">✓ {notice}</div>}
    </div>
  );
}