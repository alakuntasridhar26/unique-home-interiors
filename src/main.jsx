import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const phone = '+91 72880 54609';
const waNumber = '917288054609';
const waUrl = `https://wa.me/${waNumber}`;
const services = [
  ['01', 'Full-home interiors', 'A considered approach to every room, shaped around the way you live.'],
  ['02', 'Modular kitchens', 'Hard-working layouts, thoughtful storage and details that feel like you.'],
  ['03', 'Wardrobes & storage', 'Made-to-measure solutions that make the most of every inch.'],
  ['04', 'Living & dining', 'Warm, welcoming spaces designed for everyday moments together.'],
];
const inspiration = [
  ['Soft, sunlit living', 'Living room', 'photo-1600210492486-724fe5c67fb0', 'A warm living room with natural tones and soft daylight'],
  ['A quieter kitchen', 'Kitchen', 'photo-1600607687939-ce8a6c25118c', 'A calm modern kitchen with pale cabinetry'],
  ['Slow mornings', 'Bedroom', 'photo-1616486338812-3dadae4b4ace', 'A serene bedroom with layered natural textures'],
  ['A place to gather', 'Dining', 'photo-1600566753086-00f18fb6b3ea', 'A warm dining area with timber accents'],
];
const concepts = [
  ['01 / Living', 'Earthy, open & easy', 'photo-1600210492486-724fe5c67fb0', 'Living room reference with a natural palette and sculptural furniture', 'A reference direction in natural textures and a relaxed palette.'],
  ['02 / Kitchen', 'Light with intention', 'photo-1600607687939-ce8a6c25118c', 'Kitchen reference with a stone island and understated cabinets', 'A reference direction balancing clean lines with warm materials.'],
];
const imageUrl = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const details = [
      'Hello Unique Home Interiors, I would like to discuss a consultation.',
      `Name: ${data.get('name')}`, `Phone: ${data.get('phone')}`,
      `Email: ${data.get('email') || 'Not provided'}`, `Space: ${data.get('space')}`,
      `Approximate budget: ${data.get('budget') || 'Not specified'}`,
      `A little about my plans: ${data.get('message') || 'Not provided'}`,
    ].join('\n');
    setSubmitted(true);
    window.open(`${waUrl}?text=${encodeURIComponent(details)}`, '_blank', 'noopener,noreferrer');
  }

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Unique Home Interiors home" onClick={closeMenu}>
        <span className="brand-mark" aria-hidden="true">U<span>H</span></span>
        <span className="brand-name">UNIQUE HOME <small>INTERIORS · HYDERABAD</small></span>
      </a>
      <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-nav" onClick={() => setMenuOpen(!menuOpen)}>
        <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span><span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
      </button>
      <nav id="primary-nav" className={`primary-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
        <a href="#services" onClick={closeMenu}>What we do</a><a href="#inspiration" onClick={closeMenu}>Inspiration</a>
        <a href="#concepts" onClick={closeMenu}>Our approach</a><a className="nav-cta" href="#contact" onClick={closeMenu}>Start a conversation <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
    <main id="main">
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />Thoughtful home interiors · Hyderabad</p>
          <h1 id="hero-title">A home that feels <em>like yours.</em></h1>
          <p className="hero-intro">We bring care, clarity and a little bit of magic to the spaces you call home. Designed around your life, not just the room.</p>
          <div className="hero-actions"><a className="button button-dark" href="#contact">Let’s plan your space <span aria-hidden="true">↗</span></a><a className="text-link" href="#services">Explore what we do <span aria-hidden="true">↓</span></a></div>
          <div className="hero-note"><span className="note-star" aria-hidden="true">✳</span><span>Made for real life.<br /><strong>Designed with you.</strong></span></div>
        </div>
        <div className="hero-visual"><img src={imageUrl(inspiration[0][2], 1400)} alt="A warm, sunlit living room in natural tones" fetchPriority="high" />
          <div className="hero-image-caption"><span>AN INTERIOR, IN BALANCE</span><span>HYDERABAD · EST. WITH YOU</span></div>
          <div className="hero-stamp" aria-hidden="true"><span>HOME IS<br />A FEELING</span><b>✳</b></div>
        </div>
      </section>
      <section className="intro-strip" aria-label="Our philosophy"><p>Good design is more than what you see.</p><span aria-hidden="true">✳</span><p>It’s how your everyday feels.</p></section>
      <section className="section services-section" id="services" aria-labelledby="services-title">
        <div className="section-heading"><div><p className="eyebrow">A thoughtful start to finish</p><h2 id="services-title">Spaces for the way<br /><em>you live.</em></h2></div><p className="section-lede">Every home has its own rhythm. We listen first, then bring the pieces together—from the big picture to the small, satisfying details.</p></div>
        <div className="service-grid">{services.map(([number, title, description]) => <article className="service-card" key={number}><span className="service-number">{number}</span><div><h3>{title}</h3><p>{description}</p></div><span className="service-arrow" aria-hidden="true">↗</span></article>)}</div>
        <div className="service-footnote"><span aria-hidden="true">✳</span> One clear conversation can make a lovely beginning.</div>
      </section>
      <section className="inspiration-section" id="inspiration" aria-labelledby="inspiration-title">
        <div className="section-heading inspiration-heading"><div><p className="eyebrow">A little visual daydream</p><h2 id="inspiration-title">Find your kind<br /><em>of feeling.</em></h2></div><div><p className="section-lede">A few moods and materials to spark an idea. Save what speaks to you and bring it to our first conversation.</p><p className="reference-note"><span aria-hidden="true">✳</span> Inspiration gallery · reference imagery only</p></div></div>
        <div className="inspiration-grid">{inspiration.map(([title, type, image, alt], index) => <figure className={`inspiration-card inspiration-card-${index + 1}`} key={title}><img src={imageUrl(image)} alt={alt} loading="lazy" /><figcaption><span>{type}</span><strong>{title}</strong></figcaption></figure>)}</div>
        <p className="image-disclaimer">Images are visual references to help explore style and mood; they do not represent completed projects by Unique Home Interiors.</p>
      </section>
      <section className="concept-section" id="concepts" aria-labelledby="concept-title">
        <div className="concept-topline"><p className="eyebrow">Our approach</p><span>Personal by design <i aria-hidden="true">✳</i></span></div>
        <div className="section-heading concept-heading"><div><h2 id="concept-title">Not a template.<br /><em>A starting point.</em></h2></div><p className="section-lede">These design concept references show directions we can explore together. Your home, your preferences, your plan—made one conversation at a time.</p></div>
        <div className="concept-grid">{concepts.map(([label, title, image, alt, detail]) => <article className="concept-card" key={label}><div className="concept-image"><img src={imageUrl(image, 1200)} alt={alt} loading="lazy" /><span className="concept-badge">DESIGN CONCEPT · REFERENCE</span></div><div className="concept-meta"><span>{label}</span><span>Visual direction</span></div><h3>{title}</h3><p>{detail}</p></article>)}</div>
        <p className="image-disclaimer">Concept imagery is illustrative only. It is not a claim of a completed client project.</p>
      </section>
      <section className="contact-section" id="contact" aria-labelledby="contact-title">
        <div className="contact-copy"><p className="eyebrow">Let’s make room for what matters</p><h2 id="contact-title">Tell us what<br /><em>home means to you.</em></h2><p>Share a little about your space. We’ll take it from there, together.</p><a className="contact-phone" href={`tel:${phone.replaceAll(' ', '')}`}>Or call us <strong>{phone}</strong><span aria-hidden="true">↗</span></a><div className="contact-flower" aria-hidden="true">✳</div></div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <p className="form-intro">A few details are all we need to begin.</p>
          <div className="form-row"><label>Your name<input name="name" type="text" autoComplete="name" placeholder="What should we call you?" required /></label><label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="Your best contact number" required /></label></div>
          <label>Email address <span className="optional">(optional)</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" /></label>
          <div className="form-row"><label>What are you planning?<select name="space" defaultValue="" required><option value="" disabled>Select a space</option><option>Full home interiors</option><option>Kitchen</option><option>Wardrobe / storage</option><option>Living or dining room</option><option>Something else</option></select></label><label>Approximate budget <span className="optional">(optional)</span><select name="budget" defaultValue=""><option value="">Choose a range</option><option>Under ₹5 lakh</option><option>₹5–10 lakh</option><option>₹10–20 lakh</option><option>₹20 lakh and above</option><option>Not sure yet</option></select></label></div>
          <label>Anything else you’d like us to know? <span className="optional">(optional)</span><textarea name="message" rows="3" placeholder="A location, a timeline, a thought you can’t stop thinking about…" /></label>
          <button type="submit" className="button button-light">Continue on WhatsApp <span aria-hidden="true">↗</span></button><p className="form-privacy">Your details will be shared with us in WhatsApp only when you choose to continue.</p>
          {submitted && <p className="form-status" role="status">Your message is ready in WhatsApp. If it didn’t open, please try again or call {phone}.</p>}
        </form>
      </section>
    </main>
    <footer className="site-footer">
      <div className="footer-main"><a className="brand footer-brand" href="#top" aria-label="Unique Home Interiors, back to top"><span className="brand-mark" aria-hidden="true">U<span>H</span></span><span className="brand-name">UNIQUE HOME <small>INTERIORS · HYDERABAD</small></span></a><p>Spaces that feel like<br /><em>they were always yours.</em></p><div className="footer-contact"><span>Let’s talk about your home</span><a href={`tel:${phone.replaceAll(' ', '')}`}>{phone}</a><a href={waUrl} target="_blank" rel="noreferrer">Message us on WhatsApp <span aria-hidden="true">↗</span></a></div></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Unique Home Interiors</span><a href="#top">Back to the beginning ↑</a><span>Thoughtfully designed in Hyderabad</span></div>
    </footer>
    <a className="floating-whatsapp" href={waUrl} target="_blank" rel="noreferrer" aria-label={`Chat with Unique Home Interiors on WhatsApp at ${phone}`}><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3.2A12.6 12.6 0 0 0 5.2 22.3L3.5 28l5.9-1.6A12.6 12.6 0 1 0 16 3.2Zm0 22.1c-2 0-3.8-.6-5.3-1.6l-.4-.2-3.5.9.9-3.4-.2-.4a9.9 9.9 0 1 1 8.5 4.7Zm5.4-7.4c-.3-.1-1.8-.9-2.1-1-.3-.1-.5-.1-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.1-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.5-.5.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.1-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.8 4.3.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.1-1.4-.1-.2-.3-.3-.6-.4Z"/></svg><span>Chat with us</span></a>
  </>;
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
