import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, ArrowRight, Menu, X, ChevronDown, MoveRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './style.css';

gsap.registerPlugin(ScrollTrigger);

const products = [
  ['01', 'Steel almirahs', 'Secure, spacious wardrobes with shelves, lockers and premium powder-coated finishes.'],
  ['02', 'Trunks & storage chests', 'Hard-wearing steel trunks designed for homes, hostels, travel and secure storage.'],
  ['03', 'Lockers & cabinets', 'Personal, office and industrial lockers in configurations made for your space.'],
  ['04', 'Beds, racks & utility', 'Bunk beds, cots, filing units, shoe racks and purpose-built steel furniture.'],
];
const industries = ['Homes & apartments', 'Hostels & schools', 'Offices & institutions', 'Factories & warehouses'];
const process = [
  ['01', 'Select', 'CRCA steel chosen for strength and surface quality.'],
  ['02', 'Cut', 'Every panel cut with clean, repeatable accuracy.'],
  ['03', 'Form', 'Pressed, folded and reinforced for everyday use.'],
  ['04', 'Assemble', 'Securely welded and precisely fitted.'],
  ['05', 'Finish', 'Anti-rust treatment and durable powder coating.'],
  ['06', 'Deliver', 'Packed carefully and delivered ready to use.'],
];

function ParticleWord() {
  const canvasRef = useRef();
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const pointer = { x: -1000, y: -1000 };
    let particles = [];
    let frame;
    let visible = false;
    let running = false;

    const build = () => {
      const box = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(box.width * ratio);
      canvas.height = Math.round(box.height * ratio);
      const source = document.createElement('canvas');
      source.width = canvas.width;
      source.height = canvas.height;
      const sourceContext = source.getContext('2d');
      let fontSize = Math.min(source.width * 0.23, 310 * ratio);
      sourceContext.font = `800 ${fontSize}px Syne, sans-serif`;
      const maxWidth = source.width * 0.9;
      if (sourceContext.measureText('FORGE').width > maxWidth) {
        fontSize *= maxWidth / sourceContext.measureText('FORGE').width;
        sourceContext.font = `800 ${fontSize}px Syne, sans-serif`;
      }
      sourceContext.textAlign = 'center';
      sourceContext.textBaseline = 'middle';
      sourceContext.fillText('FORGE', source.width / 2, source.height * 0.57);
      const pixels = sourceContext.getImageData(0, 0, source.width, source.height).data;
      const gap = Math.max(7, Math.round(7 * ratio));
      particles = [];
      for (let y = 0; y < source.height; y += gap) for (let x = 0; x < source.width; x += gap) {
        if (pixels[(y * source.width + x) * 4 + 3] > 120) particles.push({ x, y, homeX: x, homeY: y, vx: 0, vy: 0, size: 1.35 + Math.random() * 1.15 });
      }
    };
    const render = () => {
      const ratio = canvas.width / canvas.getBoundingClientRect().width;
      context.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((particle) => {
        const dx = particle.x - pointer.x * ratio;
        const dy = particle.y - pointer.y * ratio;
        const distance = Math.hypot(dx, dy) || 1;
        if (distance < 115 * ratio) {
          const power = (1 - distance / (115 * ratio)) * 2.4;
          particle.vx += (dx / distance) * power * ratio;
          particle.vy += (dy / distance) * power * ratio;
        }
        particle.vx += (particle.homeX - particle.x) * 0.025;
        particle.vy += (particle.homeY - particle.y) * 0.025;
        particle.vx *= 0.83;
        particle.vy *= 0.83;
        particle.x += particle.vx;
        particle.y += particle.vy;
        context.fillStyle = distance < 88 * ratio ? '#85704f' : '#a7aaa3';
        context.beginPath();
        context.arc(particle.x, particle.y, particle.size * ratio, 0, Math.PI * 2);
        context.fill();
      });
      if (visible) frame = requestAnimationFrame(render); else { frame = undefined; running = false; }
    };
    const start = () => { if (visible && !running) { running = true; frame = requestAnimationFrame(render); } };
    const move = (event) => { const box = canvas.getBoundingClientRect(); pointer.x = event.clientX - box.left; pointer.y = event.clientY - box.top; };
    const leave = () => { pointer.x = -1000; pointer.y = -1000; };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) start(); }, { threshold: 0.08 });
    build(); observer.observe(canvas);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerleave', leave);
    window.addEventListener('resize', build);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); canvas.removeEventListener('pointermove', move); canvas.removeEventListener('pointerleave', leave); window.removeEventListener('resize', build); };
  }, []);
  return <div className="footer-word" aria-label="FORGE"><canvas ref={canvasRef} /></div>;
}

function App() {
  const [open, setOpen] = useState(false);
  const [nav, setNav] = useState(false);
  const [loader, setLoader] = useState('visible');
  const app = useRef();

  useEffect(() => {
    const finish = () => {
      const leaveTimer = window.setTimeout(() => setLoader('leaving'), 1050);
      const removeTimer = window.setTimeout(() => setLoader('gone'), 1750);
      return () => { window.clearTimeout(leaveTimer); window.clearTimeout(removeTimer); };
    };
    if (document.readyState === 'complete') return finish();
    window.addEventListener('load', finish, { once: true });
    return () => window.removeEventListener('load', finish);
  }, []);

  useEffect(() => {
    const onScroll = () => setNav(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    const context = gsap.context(() => {
      gsap.from('.hero-copy > *', { y: 32, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out', delay: 0.1 });
      gsap.utils.toArray('.reveal').forEach((element) => {
        gsap.from(element, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 86%' },
        });
      });
      gsap.utils.toArray('.stat-number').forEach((element) => {
        gsap.fromTo(element, { innerText: 0 }, {
          innerText: Number(element.dataset.value), duration: 1.1, snap: { innerText: 1 },
          scrollTrigger: { trigger: element, start: 'top 86%' },
        });
      });
    }, app);
    return () => { window.removeEventListener('scroll', onScroll); context.revert(); };
  }, []);

  const menuItems = ['About', 'Products', 'Solutions', 'Projects', 'Quality', 'Contact'];
  return <div ref={app} className="app">
    {loader !== 'gone' && <div className={`loader loader-${loader}`} aria-hidden="true"><div className="loader-panel loader-left" /><div className="loader-panel loader-right" /><div className="loader-content"><p className="loader-kicker">FORGE / STEEL FURNITURE / INDIA</p><div className="loader-mark">FORGE<span>®</span></div><p className="loader-message">MADE TO <em>ENDURE.</em></p><div className="loader-bottom"><span>PREPARING YOUR EXPERIENCE</span><div className="loader-track"><i /></div><span>100</span></div></div></div>}
    <header className={nav ? 'scrolled' : ''}>
      <a href="#top" className="logo">FORGE<span>®</span></a>
      <nav>{menuItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}</nav>
      <a href="#contact" className="quote">Get a quote <ArrowUpRight size={15} /></a>
      <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
    </header>
    {open && <div className="mobile-menu">{menuItems.map((item) => <a onClick={() => setOpen(false)} href={`#${item.toLowerCase()}`} key={item}>{item}</a>)}</div>}
    <main id="top">
      <section className="hero">
        <div className="hero-media" /><div className="noise" />
        <div className="hero-copy">
          <p className="eyebrow"><i />Built for everyday strength</p>
          <h1>STORAGE<br />THAT<br /><em>LASTS.</em></h1>
          <p className="hero-note">Modern steel furniture and storage, made to keep homes, institutions and businesses organised for years.</p>
          <div className="actions"><a className="button solid" href="#products">Explore products <ArrowRight size={16} /></a><a className="button line" href="#contact">Get a quote</a></div>
        </div>
        <p className="hero-caption">PREMIUM STEEL FURNITURE · EST. [YEAR]</p>
        <a className="scroll" href="#about">Scroll to explore <ChevronDown size={17} /></a>
      </section>
      <section id="about" className="statement wrap"><p className="eyebrow reveal">Made for real life</p><h2 className="reveal">We don’t just make furniture.<br /><span>We make space work harder.</span></h2><div className="statement-foot reveal"><p>From a trusted steel trunk to a complete hostel room, FORGE brings thoughtful storage, dependable build quality and clean, modern design to the spaces people use every day.</p><a href="#process" className="text-link">See how it’s made <MoveRight size={18} /></a></div></section>
      <section className="numbers"><div className="wrap number-grid">{[['[YEARS]', 'years of experience'], ['[PRODUCTS]', 'product solutions'], ['[ORDERS]', 'orders delivered'], ['100', 'quality focus']].map(([number, label]) => <div className="reveal" key={label}><b className={number === '100' ? 'stat-number' : ''} data-value={number === '100' ? number : undefined}>{number === '100' ? '0' : number}</b><span>{number === '100' ? '%' : ''}</span><p>{label}</p></div>)}</div></section>
      <section id="products" className="products"><div className="wrap section-intro reveal"><p className="eyebrow">Our product range</p><h2>Built for the<br />way you live.</h2><p>From single pieces for the home to complete setups for institutions and workplaces.</p></div><div className="product-list">{products.map(([number, title, description]) => <article className="product" key={title}><span>{number}</span><h3>{title}</h3><p>{description}</p><a href="#contact" aria-label={`Explore ${title}`}><ArrowUpRight /></a></article>)}</div></section>
      <section id="solutions" className="standards wrap"><div className="reveal"><p className="eyebrow">The FORGE standard</p><h2>Every detail<br />has a purpose.</h2><p>Strong steel. Reinforced construction. Smooth, durable finishes. Quality you can see and use every day.</p><a href="#quality" className="button line">Our quality system</a></div><div className="standard-list reveal">{[['01', 'Strong body', 'Durable steel construction for regular use.'], ['02', 'Secure locking', 'Reliable hardware to protect what matters.'], ['03', 'Anti-rust finish', 'Clean, long-lasting powder-coated surfaces.'], ['04', 'Made to last', 'Thoughtful reinforcement at every key point.']].map(([number, title, text]) => <div key={number}><b>{number}</b><span>{title}</span><p>{text}</p></div>)}</div></section>
      <section id="projects" className="projects"><div className="wrap reveal"><p className="eyebrow">Solutions in use</p><h2>Made for rooms<br /><span>that do more.</span></h2></div><div className="project-row"><article><div className="project-img project-one" /><p>01 / HOME STORAGE</p><h3>Everyday essentials</h3><span>Almirahs, trunks & shoe racks</span></article><article><div className="project-img project-two" /><p>02 / HOSTEL FURNITURE</p><h3>Built for shared living</h3><span>Bunk beds, lockers & study units</span></article><article><div className="project-img project-three" /><p>03 / WORKPLACE STORAGE</p><h3>Order at work</h3><span>Cabinets, racks & filing storage</span></article></div></section>
      <section id="quality" className="quality"><div className="quality-top wrap"><p className="eyebrow">Quality, in every form</p><h2>Nothing leaves<br />to chance.</h2><p>Our standard is simple: every product should feel solid, look refined and keep working long after it is brought home or put to work.</p></div><div className="quality-flow wrap">{['Steel sheet', 'Cut & formed', 'Reinforced', 'Powder coated', 'Delivered'].map((item, index) => <React.Fragment key={item}><div className="flow-item reveal"><b>0{index + 1}</b><span>{item}</span></div>{index < 4 && <i>→</i>}</React.Fragment>)}</div></section>
      <section className="process" id="process"><div className="process-heading wrap"><p className="eyebrow">How we work</p><h2>From sheet<br />to shelf.</h2></div><div className="process-track">{process.map(([number, title, text]) => <article className="process-step" key={number}><b>{number}</b><h3>{title}</h3><p>{text}</p><div className="process-line" /></article>)}</div></section>
      <section className="industries"><p className="eyebrow">Industries served</p>{industries.map((industry, index) => <a href="#contact" className="industry" key={industry}><span>0{index + 1}</span>{industry}<ArrowUpRight /></a>)}</section>
      <section className="quote-section" id="contact"><div><p className="eyebrow">Start a conversation</p><h2>MAKE<br />SPACE<br /><em>STRONGER.</em></h2></div><form><label>Your name<input required placeholder="Name" /></label><label>Company / institution<input placeholder="Company name" /></label><label>Email<input type="email" required placeholder="Email address" /></label><label>What do you need?<textarea placeholder="Product, quantity and delivery location" /></label><button className="button solid">Request a quote <ArrowRight size={16} /></button></form></section>
    </main>
    <footer>
      <div className="footer-top"><div className="footer-logo">FORGE<span>®</span></div><p>Modern steel storage<br />for everyday life.</p></div>
      <div className="footer-grid"><div><p className="footer-label">Explore</p><a href="#about">About us</a><a href="#products">Products</a><a href="#solutions">Why FORGE</a></div><div><p className="footer-label">Product lines</p><a href="#products">Almirahs & trunks</a><a href="#products">Lockers & cabinets</a><a href="#products">Beds & racks</a></div><div><p className="footer-label">Get in touch</p><a href="mailto:hello@forge-steel.example">[EMAIL ADDRESS]</a><p>[PHONE NUMBER]</p><p>[LOCATION]</p></div><div><p className="footer-label">Bulk orders</p><p>Homes, hostels, offices and factories.</p><a href="#contact">Request a quote →</a></div></div>
      <div className="footer-map-row"><div><p className="footer-label">Serving India</p><h3>Built here.<br />Ready for every space.</h3><p>Storage solutions built for homes, hostels, offices and industry.</p></div><div className="world-map" role="img" aria-label="World map with India marked"><svg viewBox="0 0 600 240" aria-hidden="true"><defs><pattern id="mapDots" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" /></pattern></defs><g fill="url(#mapDots)"><path d="M35 58l24-25 51-9 43 17 23 32-15 29-35 3-19 26-41-13-28-30z"/><path d="M122 116l28 15 16 44-9 46-21 13-18-41 4-38z"/><path d="M239 50l28-23 51-11 37 7 37 18 37 9 20 23-17 23-36 4-21 25-36 0-27-19-37-3-35-25z"/><path d="M333 118l33-1 27 21 7 35-22 43-24-7-19-46z"/><path d="M401 56l40-15 39 12 24-12 48 15 23 25-16 29-36 10-43-10-37 8-29-18-16-25z"/><path d="M482 133l35 5 27 36-4 40-29 14-19-43z"/><path d="M540 126l27 9 15 23-13 24-27-7-15-25z"/></g><g className="map-labels"><text x="68" y="132">N. AMERICA</text><text x="110" y="230">S. AMERICA</text><text x="280" y="42">EUROPE</text><text x="332" y="220">AFRICA</text><text x="454" y="132">ASIA</text><text x="528" y="235">AUSTRALIA</text></g><line className="india-line" x1="421" y1="107" x2="452" y2="91"/><text className="india-text" x="457" y="89">INDIA</text><circle className="india-dot" cx="421" cy="107" r="5"/><circle className="india-ring" cx="421" cy="107" r="10"/></svg></div></div>
      <div className="footer-meta"><span>© 2026 FORGE. Built to last.</span><span>Privacy policy · Terms</span><span>Made for everyday strength.</span></div>
      <ParticleWord />
    </footer>
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
