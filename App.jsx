
import {useState} from 'react'
const P=[
{id:1,name:'Firman Generator 1.9KVA',price:180000,cat:'Generators',emoji:'⚡',tag:'Best Seller',desc:'Reliable 1.9KVA power for your home and business. No more darkness wahala.'},
{id:2,name:'Quality APC Extension Box',price:8000,cat:'Accessories',emoji:'🔌',tag:'Quality',desc:'Strong quality extension box for safe and neat connections.'},
{id:3,name:'Solar Iron 300W',price:15000,cat:'Solar',emoji:'☀️',tag:'Solar',desc:'300W solar iron. Press your clothes with sun power, save fuel money.'},
{id:4,name:'Local Oven (Gas & Charcoal)',price:90000,cat:'Kitchen',emoji:'🔥',tag:'Premium',desc:'3 steps glass door, 10mm thick glass, fully well double padded with quality materials. Bake with gas or charcoal.'}]
const fmt=n=>'₦'+n.toLocaleString()
const wa=t=>`https://wa.me/2348066388011?text=${encodeURIComponent(t)}`
export default function App(){
const [q,setQ]=useState('');const [cat,setCat]=useState('All');const [sel,setSel]=useState(null)
const cats=['All',...new Set(P.map(p=>p.cat))]
const list=P.filter(p=>(cat==='All'||p.cat===cat)&&p.name.toLowerCase().includes(q.toLowerCase()))
return <div>
<div className="top">🚚 Fast delivery in Nigeria &nbsp;•&nbsp; 📱 Order on WhatsApp: 0806 638 8011</div>
<header><div className="logo">FIRE<span>ON</span><small>MULTI GLOBAL CONCEPT</small></div>
<nav><a href="#shop">Shop</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
<a className="btn" href={wa('Hello FIREON, I need enquiry')}>WhatsApp Us</a></header>

<section className="hero"><div><p className="tag">Premium Nigerian Electronics Store</p>
<h1>Power Your Home.<br/><span>Upgrade Your Life.</span></h1>
<p className="sub">Quality generators, solar products, kitchen and household appliances — at prices wey make sense.</p>
<div className="search"><input placeholder="Search generator, solar iron, oven..." value={q} onChange={e=>setQ(e.target.value)}/><a href="#shop">Search</a></div>
<div className="stats"><div><b>100%</b><small>Quality Products</small></div><div><b>Fast</b><small>WhatsApp Order</small></div><div><b>Best</b><small>Nigerian Prices</small></div></div></div>
<div className="heroCard"><div className="bigEmoji">⚡</div><h3>Firman Generator 1.9KVA</h3><strong>₦180,000</strong><a className="btn" href={wa('Hello FIREON, I want Firman Generator 1.9KVA - ₦180,000')}>Order Now</a></div></section>

<section className="cats">{cats.map(c=><button key={c} className={cat===c?'active':''} onClick={()=>setCat(c)}>{c}</button>)}</section>

<section id="shop"><p className="tag">Our Products</p><h2>Featured Products</h2>
{list.length===0?<p>No product found. Try another search.</p>:
<div className="grid">{list.map(p=><article key={p.id}><span className="badge">{p.tag}</span><div className="img">{p.emoji}</div><small>{p.cat}</small><h3>{p.name}</h3><p>{p.desc}</p><strong>{fmt(p.price)}</strong>
<div className="row"><button className="ghost" onClick={()=>setSel(p)}>View Details</button><a className="btn" href={wa(`Hello FIREON, I want to order: ${p.name} - ${fmt(p.price)}`)}>WhatsApp Order</a></div></article>)}</div>}
</section>

<section className="why"><h2>Why Choose FIREON?</h2><div className="grid">
<div>✅<h3>Quality Guaranteed</h3><p>Products wey we trust, na im we sell.</p></div>
<div>💰<h3>Best Prices</h3><p>Premium quality, Nigerian pocket price.</p></div>
<div>🚚<h3>Fast Delivery</h3><p>Order today, receive am quick.</p></div>
<div>📱<h3>Easy Ordering</h3><p>One tap WhatsApp, we don start talk.</p></div></div></section>

<section id="about" className="about"><p className="tag">About Us</p><h2>Your Trusted Electronics Plug</h2><p>FIREON MULTI GLOBAL CONCEPT na Nigerian store for quality electronics and household appliances. From generators to solar products and kitchen equipment, we help families and businesses power their life without stress.</p></section>

<section id="contact" className="cta"><h2>Ready to Order?</h2><p>Chat us for WhatsApp, we reply fast.</p><a className="btn white" href={wa('Hello FIREON, I want to make enquiry')}>Chat on WhatsApp</a></section>

<footer><div className="logo">FIRE<span>ON</span><small>MULTI GLOBAL CONCEPT</small></div><p>WhatsApp: 0806 638 8011</p><p>© 2026 FIREON MULTI GLOBAL CONCEPT</p></footer>
<a className="float" href={wa('Hello FIREON')}>💬 WhatsApp</a>

{sel&&<div className="modal" onClick={()=>setSel(null)}><div className="box" onClick={e=>e.stopPropagation()}><button className="x" onClick={()=>setSel(null)}>✕</button><div className="img">{sel.emoji}</div><small>{sel.cat}</small><h3>{sel.name}</h3><p>{sel.desc}</p><strong>{fmt(sel.price)}</strong><a className="btn full" href={wa(`Hello FIREON, I want to order: ${sel.name} - ${fmt(sel.price)}`)}>Order on WhatsApp</a></div></div>}
</div>}
