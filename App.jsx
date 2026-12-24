const products=[
{name:"Firman Generator 1.9KVA",price:"\u20A6180,000",desc:"Reliable power for your home and business.",emoji:"\u26A1"},
{name:"Quality APC Extension Box",price:"\u20A68,000",desc:"Quality extension box for safe connections.",emoji:"\uD83D\uDD0C"},
{name:"Solar Iron 300W",price:"\u20A615,000",desc:"300W solar iron, easy and efficient.",emoji:"\u2600\uFE0F"},
{name:"Local Oven (Gas & Charcoal)",price:"\u20A690,000",desc:"3 steps glass door, 10mm thick glass, fully well double padded with quality materials.",emoji:"\uD83D\uDD25"}];
const wa=p=>`https://wa.me/2348066388011?text=${encodeURIComponent("Hello FIREON, I want to order: "+p)}`;
export default function App(){return <div>
<header><div className="logo">FIREON <span>MULTI GLOBAL CONCEPT</span></div><a className="btn" href={wa("general enquiry")}>WhatsApp Us</a></header>
<section className="hero"><p className="tag">Premium Nigerian Electronics Store</p><h1>Power Your Home.<br/><span>Upgrade Your Life.</span></h1><p>Quality generators, solar products and household appliances you can trust.</p><a className="btn big" href="#shop">Shop Now</a></section>
<section id="shop"><h2>Featured Products</h2><div className="grid">{products.map(p=><article key={p.name}><div className="img">{p.emoji}</div><h3>{p.name}</h3><p>{p.desc}</p><strong>{p.price}</strong><a className="btn" href={wa(p.name+" - "+p.price)}>Order on WhatsApp</a></article>)}</div></section>
<section className="why"><h2>Why Choose Us</h2><div className="grid"><div>\u2705 Quality Products</div><div>\uD83D\uDCB0 Best Prices</div><div>\uD83D\uDE9A Fast Delivery</div><div>\uD83D\uDCF1 Easy WhatsApp Order</div></div></section>
<section><h2>About Us</h2><p>FIREON MULTI GLOBAL CONCEPT sells quality electronics and household appliances in Nigeria.</p></section>
<footer><h3>FIREON MULTI GLOBAL CONCEPT</h3><p>WhatsApp: 0806 638 8011</p></footer>
<a className="float" href={wa("general enquiry")}>WhatsApp</a></div>}