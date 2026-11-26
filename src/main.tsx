import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Clock, Facebook, Layers3, Mail, MapPin, Menu, Monitor, Pause, Phone, Play, Plus, X } from 'lucide-react';
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { about, bookings, calendar, contact, copy, email, facebook, footer, halloween, home, logo, navigation, phone, photos, portfolio, serviceNames, serviceSlugs, services, type Photo } from './content';
import { LeadForm } from './LeadForm';
import '@fontsource-variable/dm-sans/wght.css';
import '@fontsource-variable/space-grotesk';
import './style.css';

function Picture({ asset, className, eager = false, decorative = false }: { asset: Photo; className?: string; eager?: boolean; decorative?: boolean }) {
  return <img className={className} src={asset.src} alt={decorative ? '' : asset.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}

function ButtonLink({ to, children, quiet = false }: { to: string; children: ReactNode; quiet?: boolean }) {
  const className = 'button ' + (quiet ? 'quiet' : 'primary');
  const contents = <>{children}<ArrowUpRight size={19} aria-hidden /></>;
  return to.startsWith('https://') ? <a href={to} className={className}>{contents}</a> : <Link className={className} to={to}>{contents}</Link>;
}

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      node.classList.add('revealed');
      observer.disconnect();
    }, { threshold: 0.08 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={'reveal ' + className}>{children}</div>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => { setOpen(false); }, [location]);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <div className="utility"><div className="shell utility-inner">
      <a href="tel:+16206555966"><Phone size={13} /> PHONE: +1 620-655-5966</a>
      <a href={'mailto:' + email}><Mail size={13} /> EMAIL: {email}</a>
      <a href={facebook}><Facebook size={13} /> ON FACEBOOK:</a>
    </div></div>
    <header className="header"><div className="shell nav-shell">
      <Link className="brand" to="/" aria-label="FAM Digital Marketing home"><Picture asset={logo} eager decorative /><span>FAM<small>DIGITAL MARKETING</small></span></Link>
      <button className="menu-toggle icon-button" aria-expanded={open} aria-controls="site-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav id="site-nav" className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
        {navigation.map(([label, path]) => <NavLink key={path} to={path} end={path === '/'}>{label}</NavLink>)}
      </nav>
      <div className="header-cta"><ButtonLink to="/book-online">SCHEDULE A CALL</ButtonLink></div>
    </div></header>
  </>;
}

function Footer() {
  const links = copy(footer, 'a');
  const routes = ['/', '/about', '/our-portfolio', '/contact', '/book-online'];

  return <footer className="footer"><div className="shell">
    <div className="footer-cta">
      <div className="footer-cta-mark"><ArrowUpRight size={28} /></div>
      <div><h2>Let’s <em>Grow Your Business</em></h2><p>Ready to take your brand to the next level? Book a free consultation with our team today.</p></div>
      <ButtonLink to="/book-online">BOOK A FREE CONSULTATION</ButtonLink>
    </div>
    <div className="footer-grid">
      <div className="footer-about">
        <Link className="brand footer-brand" to="/"><Picture asset={logo} decorative /><span>FAM<small>DIGITAL MARKETING</small></span></Link>
        <p>Unlocking your digital potential with creative marketing, design, and content that drives real results.</p>
        <a className="footer-social" href={facebook} aria-label="FAM Digital Marketing on Facebook"><Facebook size={23} /></a>
      </div>
      <div className="footer-column"><h2><Layers3 size={28} /> COMPANY</h2>{routes.map((to, i) => <Link to={to} key={to}>{links[i]}</Link>)}<Link to="/halloween-mini-sessions">Halloween Mini Sessions</Link></div>
      <div className="footer-column"><h2><Monitor size={28} /> SERVICES</h2>{serviceSlugs.map((slug, i) => <Link key={i} to={'/services#' + slug}>{links[i + 5]}</Link>)}</div>
      <div className="footer-column footer-contact"><h2><Phone size={28} /> CONTACT INFO</h2><a href="tel:+16206555966"><span className="contact-icon"><Phone size={18} /></span>{phone}</a><a href={'mailto:' + email}><span className="contact-icon"><Mail size={18} /></span>{email}</a><a href="https://maps.google.com/?q=122+S+Kansas+Ave+Suite+A+Liberal+KS+67901"><span className="contact-icon"><MapPin size={18} /></span>122 S Kansas Ave, Ste A Liberal, KS 67901</a><a href={facebook}><span className="contact-icon"><Facebook size={18} /></span>Facebook</a></div>
    </div>
    <div className="footer-base"><span>{copy(footer, 'p').at(-1)}</span><nav aria-label="Legal"><a href="#privacy">Privacy Policy</a><i /> <a href="#terms">Terms of Service</a></nav></div>
  </div></footer>;
}

function HomeHero() {
  const section = home[0];
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      if (preference.matches) video.current?.pause();
      else void video.current?.play().catch(() => {});
    };
    sync();
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);
  return <section className="home-hero">
    <div className="hero-frame">
      <video ref={video} muted loop playsInline preload="none" poster="/media/hero-lit.webp" src="/media/hero.mp4" aria-hidden
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <div className="hero-grid" aria-hidden />
      <button className="icon-button video-toggle" aria-label={playing ? 'Pause background video' : 'Play background video'} onClick={() => {
        if (playing) video.current?.pause();
        else void video.current?.play().catch(() => {});
      }}>{playing ? <Pause size={17} /> : <Play size={17} />}</button>
    </div>
    <div className="shell hero-content">
      <p className="eyebrow"><span />{copy(section, 'h6')[0]}</p>
      <h1>FAM DIGITAL<br /><em>MARKETING</em></h1>
      <p className="intro">{copy(section, 'p')[0]}</p>
      <div className="actions"><ButtonLink to="/contact">{copy(section, 'a')[0]}</ButtonLink><Link className="button quiet" to="/our-portfolio">OUR PORTFOLIO <ArrowUpRight size={18} /></Link></div>
    </div>
    <div className="shell hero-bottom"><a href="#services"><ArrowDown size={17} /> SERVICES WE OFFER</a><span>Liberal, KS</span></div>
  </section>;
}

function PageHero({ asset, eyebrow, title, children, className = '' }: { asset: Photo; eyebrow?: string; title: string; children?: ReactNode; className?: string }) {
  return <section className={'page-hero ' + className}><Picture asset={asset} eager decorative /><div className="shell page-hero-content">
    {eyebrow && <p className="eyebrow"><span />{eyebrow}</p>}<h1>{title}</h1>{children}
  </div></section>;
}

function HomeServices() {
  const section = home[1];
  const order = [0, 1, 3, 2, 4, 5];
  return <section id="services" className="shell section">
    <Reveal className="section-head"><h2>{copy(section, 'h2')[0]}</h2><ButtonLink to="/services" quiet>SERVICES</ButtonLink></Reveal>
    <div className="service-grid">{photos(section).map((asset, i) =>
      <Reveal key={asset.src}><Link className="service-card" to={'/services#' + serviceSlugs[order[i]]}>
        <div className="service-photo"><Picture asset={asset} decorative /><span className="card-arrow"><ArrowUpRight size={21} /></span></div>
        <div className="service-caption"><h3>{copy(section, 'h5')[i]}</h3><p>{copy(section, 'p')[i]}</p></div>
      </Link></Reveal>)}</div>
  </section>;
}

function Gallery({ images, preview = false }: { images: Photo[]; preview?: boolean }) {
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const openImage = selected !== null;
  useEffect(() => {
    const node = dialog.current;
    if (openImage && node && !node.open) node.showModal();
    if (!openImage && node?.open) node.close();
  }, [openImage]);
  const shift = (direction: number) => setSelected(index => index === null ? null : (index + direction + images.length) % images.length);
  return <>
    <div className={preview ? 'gallery gallery-preview' : 'gallery'}>
      {images.map((asset, i) => <Reveal key={asset.src}><button className="gallery-tile" aria-label={(asset.video ? 'Play portfolio video ' : 'View image ') + (i + 1)} onClick={event => { trigger.current = event.currentTarget; setSelected(i); }}>
        <Picture asset={asset} decorative={asset.alt.startsWith('http')} />{asset.duration !== undefined && <span className="video-length">{Math.floor(asset.duration / 60)}:{String(asset.duration % 60).padStart(2, '0')}</span>}
        <span className="card-arrow">{asset.video ? <Play size={21} /> : <Plus size={23} />}</span>
      </button></Reveal>)}
    </div>
    <dialog ref={dialog} className="lightbox" aria-label="Media gallery" onClose={() => { setSelected(null); trigger.current?.focus(); }}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      onKeyDown={event => { if (event.target instanceof HTMLVideoElement) return; if (event.key === 'ArrowLeft') shift(-1); if (event.key === 'ArrowRight') shift(1); }}>
      {selected !== null && <div className="lightbox-inner">
        <button className="icon-button close-lightbox" aria-label="Close gallery" onClick={() => dialog.current?.close()}><X /></button>
        {images[selected].video
          ? <video key={images[selected].src} src={images[selected].video} poster={images[selected].src} controls playsInline preload="metadata" aria-label={'Portfolio video ' + (selected + 1)} />
          : <Picture asset={images[selected]} eager decorative={images[selected].alt.startsWith('http')} />}
        <div className="lightbox-controls"><button className="icon-button" aria-label="Previous gallery item" onClick={() => shift(-1)}><ArrowLeft /></button>
          <span aria-live="polite">{selected + 1} / {images.length}</span>
          <button className="icon-button" aria-label="Next gallery item" onClick={() => shift(1)}><ArrowRight /></button></div>
      </div>}
    </dialog>
  </>;
}

function Proof({ section = home[6] }: { section?: typeof home[number] }) {
  const images = photos(section);
  return <section className="section shell"><Reveal className="proof">
    <div className="proof-image"><Picture asset={images[0]} decorative /></div>
    <div className="proof-copy"><p className="eyebrow"><span />{copy(section, 'h2')[0]}</p>
      <Picture className="quote-mark" asset={images[1]} decorative /><blockquote>{copy(section, 'p')[0]}</blockquote>
      <div className="review-meta"><cite>{copy(section, 'h6')[0]}</cite><Picture asset={images[2]} className="rating" decorative /></div>
    </div>
  </Reveal></section>;
}

function Trust({ section = home[5] }: { section?: typeof home[number] }) {
  return <section className="shell section"><Reveal className="section-head"><h2>{copy(section, 'h2')[0]}</h2></Reveal>
    <div className="trust-grid">{copy(section, 'h5').map((heading, i) => <Reveal key={heading} className="trust-card">
      <Picture asset={photos(section)[[0, 2, 1][i]]} decorative /><h3>{heading}</h3><p>{copy(section, 'p')[i]}</p>
    </Reveal>)}</div>
  </section>;
}

function Callout() {
  return <section className="shell section callout-section"><Reveal className="callout">
    <h2>{copy(home[7], 'h2')[0]}</h2><ButtonLink to="/book-online">{copy(home[7], 'a')[0]}</ButtonLink>
  </Reveal></section>;
}

function Paragraphs({ items }: { items: string[] }) {
  return <>{items.map((item, i) => <p key={i}>{item}</p>)}</>;
}

function Home() {
  return <>
    <HomeHero /><HomeServices />
    <section className="work-band"><div className="section shell">
      <Reveal className="section-head"><div><p className="eyebrow"><span />{copy(portfolio[0], 'h6')[0]}</p><h2>{copy(portfolio[0], 'h2')[0]}</h2></div><ButtonLink to="/our-portfolio" quiet>OUR PORTFOLIO</ButtonLink></Reveal>
      <Gallery images={photos(portfolio[1]).slice(0, 3)} preview />
    </div></section>
    <section className="shell section"><Reveal className="split">
      <div className="collage"><Picture asset={photos(home[2])[0]} decorative /><Picture asset={photos(home[2])[1]} /></div>
      <div className="body-copy"><p className="eyebrow"><span />{copy(home[2], 'h6')[0]}</p><h2>{copy(home[2], 'h2')[0]}</h2><Paragraphs items={copy(home[2], 'p')} /><ButtonLink to="/about" quiet>{copy(home[2], 'a')[0]}</ButtonLink></div>
    </Reveal></section>
    <section className="shell section compact"><Reveal className="split reverse">
      <Picture asset={photos(home[3])[0]} className="split-photo" /><div className="body-copy"><h2>{copy(home[3], 'h2')[0]}</h2><Paragraphs items={copy(home[3], 'p')} /></div>
    </Reveal></section>
    <Trust /><Proof />
    <section className="shell section" id="inquiry"><Reveal className="lead-layout">
      <div className="lead-intro"><Picture asset={photos(home[4])[1]} decorative /><Picture className="lead-texture" asset={photos(home[4])[0]} decorative /><div>
        <p className="eyebrow"><span />{copy(home[4], 'h6')[0]}</p><h2>{copy(home[4], 'h2')[0]}</h2>
        <Paragraphs items={copy(home[4], 'p')} /><ButtonLink to="/book-online" quiet>{copy(home[4], 'a')[0]}</ButtonLink>
      </div></div><LeadForm variant="home" />
    </Reveal></section><Callout />
  </>;
}

function About() {
  const intro = about[0], story = about[1], team = about[2];
  return <div className="about-page"><PageHero className="about-hero" asset={photos(intro)[0]} eyebrow={copy(intro, 'h6')[0]} title={copy(intro, 'h2')[0]}>
      <ButtonLink to="/contact">WORK WITH US</ButtonLink>
    </PageHero>
    <section className="about-story-band"><div className="shell section"><Reveal className="split about-story">
      <div className="about-collage"><Picture asset={photos(team)[0]} decorative /><Picture asset={photos(team)[1]} decorative /></div>
      <div className="body-copy"><p className="eyebrow"><span />OUR STORY</p><h2>{copy(story, 'h2')[0]}</h2><Paragraphs items={copy(story, 'p').slice(0, 1)} /></div>
    </Reveal></div></section>
    <section className="about-founder-band"><div className="shell section"><Reveal className="split reverse about-founder">
      <Picture className="split-photo founder" asset={photos(story)[0]} decorative /><div className="body-copy"><p className="eyebrow"><span />{copy(story, 'h6')[0]}</p><h2>{copy(story, 'h2')[1]}</h2><Paragraphs items={copy(story, 'p').slice(1)} /></div>
    </Reveal></div></section>
    <section className="about-team-band"><div className="shell section"><Reveal className="split about-team">
      <div className="body-copy"><p className="eyebrow"><span />OUR TEAM</p><h2>{copy(team, 'h2')[0]}</h2><Paragraphs items={copy(team, 'p')} /></div>
      <div className="about-collage"><Picture asset={photos(team)[0]} decorative /><Picture asset={photos(team)[1]} decorative /></div>
    </Reveal></div></section>
    <section className="about-values-band"><Trust section={about[3]} /></section><Callout />
  </div>;
}

function Services() {
  const intro = services[0];
  return <><PageHero asset={photos(intro)[0]} eyebrow={copy(intro, 'h6')[0]} title={copy(intro, 'h2')[0]}>
    <ButtonLink to="/contact">LET’S GET STARTED</ButtonLink>
  </PageHero>
    <div className="work-band"><nav className="shell service-nav" aria-label="Service sections">{serviceNames.map((name, i) => <a href={'#' + serviceSlugs[i]} key={name}>{name}</a>)}</nav></div>
    <div className="shell service-details">{services.slice(1, 7).map((section, i) => {
      const media = photos(section);
      const main = media.find(asset => asset.alt !== 'check.png')!;
      const check = media.find(asset => asset.alt === 'check.png')!;
      const paragraphs = copy(section, 'p');
      return <section key={main.src} id={serviceSlugs[i]} className="section"><Reveal className={'split ' + (i % 2 ? 'reverse' : '')}>
        <Picture asset={main} className="split-photo" /><div className="body-copy"><h2>{copy(section, 'h3')[0]}</h2><p>{paragraphs[0]}</p>
          <h3>{copy(section, 'h5')[0]}</h3><ul className="checklist">{paragraphs.slice(1, -1).map(item =>
            <li key={item}><Picture asset={check} decorative />{item}</li>)}</ul>
          <p>{paragraphs.at(-1)}</p><ButtonLink to={'/contact?service=' + serviceSlugs[i] + '#inquiry'}>{copy(section, 'a')[0]}</ButtonLink>
        </div>
      </Reveal></section>;
    })}</div><Proof section={services[7]} /><Callout />
  </>;
}

function Portfolio() {
  return <><PageHero asset={photos(portfolio[0])[0]} eyebrow={copy(portfolio[0], 'h6')[0]} title={copy(portfolio[0], 'h2')[0]} />
    <section className="shell section"><Reveal className="story body-copy"><h2>{copy(portfolio[1], 'h2')[0]}</h2><Paragraphs items={copy(portfolio[1], 'p')} /></Reveal>
      <Gallery images={photos(portfolio[1])} /></section><Callout /></>;
}

function Contact() {
  const intro = contact[0], details = contact[1];
  const paragraphs = copy(details, 'p');
  return <><PageHero asset={photos(intro)[0]} eyebrow={copy(intro, 'h6')[0]} title={copy(intro, 'h2')[0]} />
    <section className="shell section" id="inquiry"><Reveal className="lead-layout contact-layout">
      <div className="contact-intro body-copy"><h2>{copy(details, 'h3')[0]}</h2><Paragraphs items={paragraphs.slice(0, 2)} />
        <div className="contact-methods"><a href="tel:+16206555966"><Phone />{phone}</a><a href={'mailto:' + email}><Mail />{email}</a>
          <a href="https://maps.google.com/?q=122+S+Kansas+Ave+Suite+A+Liberal+KS+67901"><MapPin />{copy(details, 'h6')[2]}</a></div>
        <ButtonLink to="/book-online" quiet>SCHEDULE A CALL</ButtonLink>
      </div><div className="contact-form"><h2>{copy(details, 'h2')[0]}</h2><p>{paragraphs[2]}</p><LeadForm variant="contact" /></div>
    </Reveal></section>
    <div className="shell map-section"><iframe title="FAM Digital Marketing office location" loading="lazy"
      src="https://maps.google.com/maps?q=122+S+Kansas+Ave+Suite+A+Liberal+KS+67901&output=embed" /></div>
    <Callout />
  </>;
}

function Booking() {
  const [title, consultation] = copy(bookings, 'h2'), [description, time, price] = copy(bookings, 'p');
  return <><PageHero asset={photos(bookings)[0]} eyebrow={copy(bookings, 'h6')[0]} title={title}><p>{description}</p></PageHero>
    <section className="shell section"><Reveal className="split booking-card">
      <Picture asset={photos(bookings)[1]} className="split-photo" decorative /><div className="body-copy">
        <Link className="text-link" to="/">Home</Link><h2><Link to="/service-page/initial-consultation">{consultation}</Link></h2><div className="booking-meta"><span><Clock size={18} /> {time}</span><span>{price}</span></div>
        <ButtonLink to={calendar}>{copy(bookings, 'a').at(-1)}</ButtonLink>
      </div>
    </Reveal></section></>;
}

function Seasonal() {
  return <section className="shell section"><div className="section-head"><h1>Halloween Mini Sessions</h1></div><Gallery images={photos(halloween)} /></section>;
}

function Consultation() {
  return <><PageHero asset={photos(bookings)[1]} title="Initial Consultation">
    <ButtonLink to={calendar}>Book Now</ButtonLink>
  </PageHero><section className="shell section body-copy">
    <div className="actions"><Link className="text-link" to="/">Home</Link><Link className="text-link" to="/book-online">Service list</Link></div>
    <h2>Contact Details</h2><p>307 North Kansas Avenue ste b102, Liberal, KS, USA</p>
  </section></>;
}

function Calendar() {
  return <PageHero asset={photos(bookings)[1]} title="Schedule your service">
    <p>See available dates and times, and book what works for you</p>
    <ButtonLink to={calendar}>Book Now</ButtonLink>
  </PageHero>;
}

function App() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const label = navigation.find(([, path]) => path === pathname)?.[0] ?? ({
      '/book-online': 'Schedule a Call', '/halloween-mini-sessions': 'Halloween Mini Sessions', '/booking-calendar/initial-consultation': 'Initial Consultation', '/service-page/initial-consultation': 'Initial Consultation',
    } as Record<string, string>)[pathname];
    document.title = pathname === '/' ? 'FAM Digital Marketing' : `${label ?? 'Page not found'} | FAM Digital Marketing`;
    if (hash) {
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    } else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return <><Header /><main id="main" tabIndex={-1}><Routes>
    <Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/services" element={<Services />} />
    <Route path="/our-portfolio" element={<Portfolio />} /><Route path="/contact" element={<Contact />} /><Route path="/book-online" element={<Booking />} />
    <Route path="/service-page/initial-consultation" element={<Consultation />} /><Route path="/booking-calendar/initial-consultation" element={<Calendar />} /><Route path="/halloween-mini-sessions" element={<Seasonal />} />
    <Route path="*" element={<section className="shell section"><h1>Page not found</h1><ButtonLink to="/">Home</ButtonLink></section>} />
  </Routes></main><Footer /></>;
}

createRoot(document.getElementById('root')!).render(<BrowserRouter><App /></BrowserRouter>);
