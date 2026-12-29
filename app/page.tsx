"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
const whatsappUrl = "https://wa.me/2347041943795?text=" + encodeURIComponent("Hello VCL, I would like to make an enquiry.");
const categories = ["All brands", "Science & industry", "Spaces & opportunity"];
const brands = [
    { name: "Scientifrika", category: "Science & industry", image: "/images/scientifrika.jpg", description: "Connecting science, technology and industry through international exhibitions, conferences and workshops.", url: "https://scientifrika.com/", color: "purple" },
    { name: "Reliability Africa", category: "Science & industry", image: "/images/reliability.jpg", description: "A meeting point for industrial science, automation, reliability engineering and renewable energy.", url: "https://reliabilityafrica.com/", color: "red" },
    { name: "Smartcity Afrika", category: "Science & industry", image: "/images/smartcity.png", description: "An international exhibition connecting smart city technologies, intelligent infrastructure and sustainable urban development across Africa.", url: "https://smartcityafrika.com/", color: "green" },
    { name: "Cerene", category: "Spaces & opportunity", image: "/images/cerene.png", description: "Inspiring coworking spaces that bring people, ideas and possibilities together.", url: "https://cerene.ng/", color: "orange" },
];
function Symbol({ type }: {
    type: "spark" | "people" | "grid";
}) {
    return <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    {type === "spark" ? <><path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z"/><path d="M20 2v4M18 4h4"/></> : type === "people" ? <><circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4v3"/></> : <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>}
  </svg>;
}
export default function Home() {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuButton = useRef<HTMLButtonElement>(null);
    useEffect(() => {
        if (!menuOpen) return;
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setMenuOpen(false);
                menuButton.current?.focus();
            }
        };
        window.addEventListener("keydown", closeOnEscape);
        return () => window.removeEventListener("keydown", closeOnEscape);
    }, [menuOpen]);
    const [category, setCategory] = useState("All brands");
    const visibleBrands = brands.filter((brand) => category === "All brands" || brand.category === category);
    return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><div className="container header-inner">
      <a className="logo" href="#home" aria-label="Vethan Concepts home" onClick={() => setMenuOpen(false)}><Image src="/images/vethan-logo.jpeg" alt="Vethan Concepts Ltd" width={184} height={89} priority/></a>
      <nav className="desktop-nav" aria-label="Main navigation"><a href="#about">Who we are</a><a href="#brands">Our brands</a><a href="#approach">Our purpose</a></nav>
      <a className="button button-dark header-cta" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Let?s connect on WhatsApp (opens in a new tab)">Let’s connect</a>
      <button ref={menuButton} className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobile-nav" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(!menuOpen)}><span className={menuOpen ? "menu-lines open" : "menu-lines"}><i /><i /></span></button>
    </div>{menuOpen && <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">{[["Who we are", "about"], ["Our brands", "brands"], ["Our purpose", "approach"], ["Let’s connect", "contact"]].map(([label, id]) => <a key={id} href={id === "contact" ? whatsappUrl : `#${id}`} target={id === "contact" ? "_blank" : undefined} rel={id === "contact" ? "noopener noreferrer" : undefined} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>}</header>

    <main id="main">
      <section className="hero" id="home" aria-labelledby="hero-heading"><div className="hero-grid" aria-hidden="true"/><div className="container hero-inner">
        <div className="hero-copy"><p className="eyebrow light"><span /> CONNECTING IDEAS. CREATING POSSIBILITIES.</p><h1 id="hero-heading">Great ideas.<br />Meaningful<br /><span>connections.</span></h1><p className="hero-description">We build brands that bring people, ideas and opportunities together. For communities. For businesses. For what comes next.</p><div className="hero-actions"><a href="#brands" className="button button-cyan">Explore our brands</a><a className="text-link light-link" href="#about">Get to know Vethan <span className="small-line"/></a></div><div className="hero-footnote"><span className="footnote-mark">V</span><p>A world of possibilities.<br /><strong>One connected vision.</strong></p></div></div>
        <div className="hero-visual"><div className="visual-frame"><Image src="/images/dvcl.PNG" alt="Vethan Concepts team gathered outside a building" fill priority sizes="(max-width: 850px) 100vw, 50vw" className="hero-team-image"/><div className="photo-shade"/><div className="visual-caption"><span className="caption-line"/><p>Building connections.<br /><strong>Opening possibilities.</strong></p></div></div><div className="visual-stamp"><Symbol type="spark"/><span>Different brands.<br /><strong>Shared ambition.</strong></span></div><div className="visual-outline" aria-hidden="true"/></div>
      </div><div className="container hero-bottom"><span>ROOTED IN NIGERIA. CONNECTED BY POSSIBILITY.</span><a href="#about">Discover our world <span aria-hidden="true">↓</span></a></div></section>

      <section className="brand-ribbon" aria-label="Our featured brands">
        <div className="container ribbon-inner">
          <p>ONE FAMILY.<br /><strong>MANY POSSIBILITIES.</strong></p>
          <div className="ribbon-marquee">
            <div id="brand-marquee-track" className="ribbon-track">
              {[0, 1].map((copy) => (
                <div className="ribbon-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
                  {[brands[0], brands[2], brands[3], brands[1]].map((brand) => (
                    <div className="ribbon-logo" key={brand.name}>
                      <Image src={brand.image} alt={copy === 0 ? brand.name : ""} width={180} height={75} className={brand.color} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="about section-space"><div className="container about-grid"><div><p className="eyebrow"><span /> WHO WE ARE</p><h2>Different ventures.<br />One shared <span className="blue-text">purpose.</span></h2></div><div className="about-copy"><p className="lead">Vethan Concepts Limited is a diversified, forward-thinking company creating innovative solutions, transformative experiences and sustainable business opportunities across multiple industries.</p><p>A subsidiary of Vethan Concepts Group Limited (VCGL), we connect people, businesses, industries and communities through a growing portfolio of brands and strategic initiatives that inspire collaboration, accelerate growth and create lasting value.</p><p>Our operations span exhibitions and conferences, science and technology, industrial reliability, smart city development, workforce development and flexible workspaces. Each brand shares a commitment to excellence, innovation and meaningful impact.</p><p>We believe progress begins with bold ideas, purposeful partnerships and the ability to transform opportunities into practical solutions. By bridging industry gaps and empowering individuals and businesses, we are helping advance Africa&apos;s economic, technological and industrial future.</p><a href="#contact" className="text-link">Start a conversation <span className="small-line"/></a></div></div></section>

      <section id="brands" className="portfolio section-space" aria-labelledby="brands-heading"><div className="container"><div className="section-heading"><div><p className="eyebrow"><span /> THE VETHAN FAMILY</p><h2 id="brands-heading">A portfolio of <span className="blue-text">possibilities.</span></h2></div><p>Distinct identities. A connected vision.<br />Find your next connection within our brands.</p></div><div className="filter-row" role="group" aria-label="Filter brands by focus">{categories.map((item) => <button type="button" key={item} aria-pressed={category === item} className={category === item ? "filter active" : "filter"} onClick={() => setCategory(item)}>{item}{item === "All brands" && <span>{String(brands.length).padStart(2, "0")}</span>}</button>)}</div><p className="sr-only" role="status">Showing {visibleBrands.length} brands</p><div className="brand-grid">
        {visibleBrands.map((brand) => <article className={`brand-card ${brand.color}`} key={brand.name}><div className="brand-art"><Image src={brand.image} alt={brand.name} width={240} height={130} className={`brand-image ${brand.color}`}/></div><div className="brand-card-body"><h3>{brand.name}</h3><p className="brand-description">{brand.description}</p><a href={brand.url ?? `mailto:info@vcgl.ng?subject=${encodeURIComponent(`Enquiry about ${brand.name}`)}`} {...(brand.url ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="brand-link">{brand.url ? "Explore brand" : "Enquire about this brand"}<span className="sr-only">{brand.url ? `: ${brand.name} (opens in a new tab)` : `: ${brand.name}`}</span><span className="link-line" aria-hidden="true"/></a></div></article>)}
      </div><p className="portfolio-note">Independent expressions. A shared commitment to connection, innovation and growth.</p></div></section>

      <section id="approach" className="purpose section-space"><div className="container purpose-grid"><div className="purpose-intro"><p className="eyebrow"><span /> WHAT CONNECTS US</p><h2>More than brands.<br /><span className="blue-text">Better possibilities.</span></h2><p>Our work takes different forms.<br />The thinking behind it stays connected.</p><div className="purpose-signature" aria-hidden="true"><span /><span /><span /></div></div><div className="purpose-values"><div className="value"><span className="value-icon"><Symbol type="spark"/></span><div><h3>Ideas with purpose</h3><p>Creating platforms where innovation meets the needs of people and businesses.</p></div></div><div className="value"><span className="value-icon"><Symbol type="people"/></span><div><h3>People at the centre</h3><p>Making space for meaningful connections, shared knowledge and new opportunities.</p></div></div><div className="value"><span className="value-icon"><Symbol type="grid"/></span><div><h3>Growth through connection</h3><p>Bringing different communities and industries together to move ideas forward.</p></div></div></div></div></section>

      <section id="contact" className="contact section-space"><div className="container contact-grid"><div className="contact-intro"><p className="eyebrow light"><span /> LET’S CONNECT</p><h2>Good things start<br />with a <span>conversation.</span></h2><p>Have an idea, a question or a partnership in mind?<br />We’d love to hear from you.</p><a className="button button-cyan" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Say hello to VCL on WhatsApp (opens in a new tab)">Say hello to VCL</a><div className="direct-contact"><a href="mailto:info@vcgl.ng">info@vcgl.ng</a><span /><a href="tel:+2347041943795">+234 704 194 3795</a></div></div><div className="office-list"><div className="office"><p className="office-label">COME FIND US</p><h3>Head office <span>Ogudu, Lagos</span></h3><address>House 13 Osogbo Street, off Celestial Way,<br />Ogudu, 100242, Lagos, Nigeria.</address><a href="https://www.google.com/maps/search/?api=1&query=House+13+Osogbo+Street+Ogudu+Lagos+Nigeria" target="_blank" rel="noopener noreferrer">View on Google Maps<span className="sr-only"> (opens in a new tab)</span></a></div><div className="office"><h3>Operational office <span>Yaba, Lagos</span></h3><address>445 Herbert Macaulay Way,<br />Yaba, Lagos State, Nigeria.</address><a href="https://www.google.com/maps/search/?api=1&query=445+Herbert+Macaulay+Way+Yaba+Lagos+Nigeria" target="_blank" rel="noopener noreferrer">View on Google Maps<span className="sr-only"> (opens in a new tab)</span></a></div></div>
      <div className="contact-group">
        <Image src="/New%20Vcgl%20Subsidiaries%20wheel.png" alt="Vethan Concepts Group of Companies wheel logo" width={200} height={200} className="group-wheel" />
        <p>VCL, A subsidiary of Vethan Concepts Group Ltd.</p>
      </div></div></section>
    </main>

    <footer className="footer"><div className="container"><div className="footer-top"><a href="#home" className="logo" aria-label="Back to Vethan Concepts home"><Image src="/images/vethan-logo.jpeg" alt="Vethan Concepts Ltd" width={170} height={82}/></a><p>Connecting people. Inspiring possibilities.</p><a href="#home" className="back-top">Back to top <span aria-hidden="true">↑</span></a></div><div className="footer-bottom"><p>© 2026 Vethan Concepts Limited. All rights reserved.</p></div></div></footer>
  </>;
}
