// ═══════════════════════════════════════════
//   NARKOZ PERFUMERY — App.jsx
// ═══════════════════════════════════════════
import { useState, useEffect, useRef } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import "./App.css";

// ─── Constants ───────────────────────────────
const INSTAGRAM_URL = "https://www.instagram.com/narkoz.id?igsh=enVjZGl4am8zZzRl";
const WHATSAPP_URL  = "https://wa.me/6281217193797";
const PHONE_DISPLAY = "+62 812-1719-3797";
const IG_HANDLE     = "@narkoz.id";

// ─── Products ────────────────────────────────
const products = [
  {
    id: 1, name: "Narkoz", category: "Eau de Parfum",
    notes: "Elegant · Luxurious · Timeless",
    description: "Ketika parfum jadi bagian dari identitasmu. A signature fragrance that defines elegance.",
    details: {
      story: "Signature scent yang terasa mahal sejak semprotan pertama. Bersih, rapi, dan classy — cocok untuk kamu yang ingin aroma ‘identitas’.",
      bestFor: ["Daily premium", "Office", "Formal"],
      performance: { projection: "Medium", longevity: "6–8 jam" },
    },
    volume: "50ml · 100ml", img: "/media/narkoz.png", tag: "Bestseller",
  },
  {
    id: 2, name: "Vandal", category: "Eau de Parfum",
    notes: "Citrus · Leather · Black Pepper",
    description: "Aroma pemberontak yang elegan. Perpaduan antara kebebasan dan kemewahan dalam setiap semprotan.",
    details: {
      story: "Aroma tegas dengan karakter maskulin-modern. Awal segar yang cepat berubah jadi hangat-leathery dan spicy — meninggalkan jejak yang kuat.",
      bestFor: ["Malam", "Event", "Date night"],
      performance: { projection: "Strong", longevity: "8–12 jam" },
    },
    volume: "50ml · 100ml", img: "/media/vandal.jpg", tag: "Bestseller",
  },
  {
    id: 3, name: "Hades", category: "Parfum Extrait",
    notes: "Oud · Dark Chocolate · Incense",
    description: "Kedalaman yang memikat dari kegelapan. Aroma maskulin yang misterius dan tak tertandingi.",
    details: {
      story: "Gelap, smoky, dan intens. Oud + incense memberi aura misterius; dark chocolate menambah depth yang ‘rich’.",
      bestFor: ["Night out", "Cold weather", "Statement scent"],
      performance: { projection: "Strong", longevity: "10–14 jam" },
    },
    volume: "50ml", img: "/media/hades.jpg", tag: "Limited",
  },
  {
    id: 4, name: "Raven", category: "Eau de Parfum",
    notes: "Rose Noir · Vetiver · Musk",
    description: "Keanggunan yang tajam dan berwibawa. Seperti sayap yang membelah malam, penuh dengan karakter.",
    details: {
      story: "Rose gelap yang elegan, dipadatkan dengan vetiver dan musk. Aromanya sophisticated, clean-dark, dan berwibawa.",
      bestFor: ["Formal", "Office", "All season"],
      performance: { projection: "Medium-Strong", longevity: "7–10 jam" },
    },
    volume: "50ml · 100ml", img: "/media/raven.jpg", tag: "New",
  },
  {
    id: 5, name: "Amritha", category: "Eau de Parfum",
    notes: "White Floral · Honey · Amber",
    description: "Sentuhan surgawi yang abadi. Kesegaran bunga yang memabukkan dan memberikan kedamaian jiwa.",
    details: {
      story: "White floral yang creamy dengan sentuhan madu dan amber. Manisnya halus, terasa hangat dan ‘glowing’ di kulit.",
      bestFor: ["Daily", "Casual", "Gift-worthy"],
      performance: { projection: "Medium", longevity: "6–9 jam" },
    },
    volume: "50ml · 100ml", img: "/media/amritha.jpg", tag: "Bestseller",
  },
  {
    id: 6, name: "Lusicious", category: "Eau de Parfum",
    notes: "Vanilla · Caramel · Sandalwood",
    description: "Kemewahan yang menggoda indera. Perpaduan manis dan sensual yang melekat indah di kulit.",
    details: {
      story: "Gourmand yang classy: vanilla-caramel lembut ditopang sandalwood yang creamy. Manisnya dewasa, bukan ‘makanan’.",
      bestFor: ["Night", "Cozy", "Date"],
      performance: { projection: "Medium", longevity: "7–10 jam" },
    },
    volume: "50ml · 100ml", img: "/media/luscious.jpg", tag: "New",
  },
];

// ─── Tag class map ────────────────────────────
const tagClass = {
  Bestseller: "tag--bestseller",
  New: "tag--new",
  Limited: "tag--limited",
};

// ════════════════════════════════════
// Hook: InView
// ════════════════════════════════════
function useInView(threshold = 0.14) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// ════════════════════════════════════
// Component: AnimatedSection
// ════════════════════════════════════
function AnimatedSection({ children, className = "", style = {}, delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`fade-up ${inView ? "in-view" : ""} ${className}`}
      style={{ transitionDelay: `${delay}s`, ...style }}
    >
      {children}
    </div>
  );
}

// ════════════════════════════════════
// Component: ProductCard
// ════════════════════════════════════
function ProductCard({ product, index }) {
  const [ref, inView] = useInView();

  return (
    <article
      ref={ref}
      className="product-card"
      tabIndex={0}
      role="button"
      aria-label={`Lihat detail parfum ${product.name}`}
      data-product-card="true"
      data-product-id={product.id}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(52px)",
        transition: `opacity 0.75s ease ${index * 0.1}s, transform 0.75s ease ${index * 0.1}s, border-color 0.35s, box-shadow 0.35s`,
      }}
    >
      <div className="product-card__img-wrap">
        <img src={product.img} alt={`Narkoz ${product.name} Parfum`} className="product-card__img" loading="lazy" />
        <div className="product-card__overlay" />
        <span className={`product-card__tag ${tagClass[product.tag]}`}>{product.tag}</span>
      </div>

      <div className="product-card__body">
        <div className="product-card__category">{product.category}</div>
        <h3 className="product-card__name">{product.name}</h3>
        <div className="product-card__notes">{product.notes}</div>
        <p className="product-card__desc">{product.description}</p>

        <div className="product-card__footer">
          <span className="product-card__volume">{product.volume}</span>
        </div>
      </div>
    </article>
  );
}

function ProductModal({ product, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!product) return null;

  const orderMsg = encodeURIComponent(
    `Halo Narkoz! Saya tertarik order *${product.name}* (${product.volume}). Bisa info lebih lanjut?`
  );

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={`Detail parfum ${product.name}`}>
      <button className="modal__backdrop" aria-label="Tutup" onClick={onClose} />

      <div className="modal__panel" role="document">
        <button className="modal__close" onClick={onClose} aria-label="Tutup detail">✕</button>

        <div className="modal__grid">
          <div className="modal__media">
            <img className="modal__img" src={product.img} alt={`Narkoz ${product.name}`} />
            <div className="modal__media-overlay" aria-hidden="true" />
            <span className={`modal__tag ${tagClass[product.tag]}`}>{product.tag}</span>
          </div>

          <div className="modal__body">
            <div className="modal__category">{product.category}</div>
            <h3 className="modal__title">{product.name}</h3>
            <div className="modal__notes">{product.notes}</div>
            <p className="modal__desc">{product.description}</p>

            <div className="modal__details">
              <div className="modal__detail">
                <div className="modal__detail-label">Karakter</div>
                <div className="modal__detail-value">{product.details?.story}</div>
              </div>

              <div className="modal__detail-row">
                <div className="modal__detail">
                  <div className="modal__detail-label">Projection</div>
                  <div className="modal__detail-value">{product.details?.performance?.projection}</div>
                </div>
                <div className="modal__detail">
                  <div className="modal__detail-label">Longevity</div>
                  <div className="modal__detail-value">{product.details?.performance?.longevity}</div>
                </div>
              </div>

              <div className="modal__detail">
                <div className="modal__detail-label">Best for</div>
                <div className="modal__chips">
                  {(product.details?.bestFor ?? []).map((x) => (
                    <span key={x} className="modal__chip">{x}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="modal__footer">
              <span className="modal__volume">{product.volume}</span>
              <div className="modal__cta">
                <a
                  className="btn-whatsapp"
                  href={`${WHATSAPP_URL}?text=${orderMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Order via WhatsApp
                </a>
                <a className="btn-secondary" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  DM Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════
// Component: Nav
// ════════════════════════════════════
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const navLinks = [
    { label: "Koleksi", href: "/#koleksi" },
    { label: "Tentang", href: "/#tentang" },
    { label: "Kontak", href: "/kontak" },
  ];

  return (
    <>
      <nav className={`nav ${scrolled ? "nav--scrolled" : ""}`} role="navigation" aria-label="Main navigation">
        <Link to="/" className="nav__brand" aria-label="Narkoz Perfumery – Beranda">
          <img
            className="nav__logo"
            src="/media/profile.png"
            alt="Narkoz Perfumery logo"
            loading="eager"
            decoding="async"
          />
          <span className="nav__brand-text">
            <span className="nav__brand-name">Narkoz</span>
            <span className="nav__brand-sub">Perfumery</span>
          </span>
        </Link>

        <div className="nav__links">
          {navLinks.map(({ label, href }) => (
            <Link key={label} to={href} className="nav__link">{label}</Link>
          ))}
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="nav__cta">
            Order Sekarang
          </a>
        </div>

        <button
          className="nav__hamburger"
          onClick={() => setMenuOpen(true)}
          aria-label="Buka menu"
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`mobile-menu ${menuOpen ? "open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigasi mobile"
      >
        <button
          className="mobile-menu__close"
          onClick={() => setMenuOpen(false)}
          aria-label="Tutup menu"
        >
          ✕
        </button>
        {navLinks.map(({ label, href }) => (
          <Link
            key={label}
            to={href}
            className="mobile-menu__link"
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </Link>
        ))}
        <a
          href={WHATSAPP_URL}
          target="_blank" rel="noopener noreferrer"
          className="mobile-menu__cta"
          onClick={() => setMenuOpen(false)}
        >
          Order via WhatsApp
        </a>
      </div>
    </>
  );
}

// ════════════════════════════════════
// SEO Meta Injector
// ════════════════════════════════════
function SEOMeta({
  title = "Narkoz Perfumery | Parfum Premium Indonesia — Koleksi Eksklusif",
  description = "Narkoz Perfumery menghadirkan parfum premium Indonesia dengan karakter kuat, tahan lama, dan bercerita. Temukan koleksi eksklusif: Narkoz, Vandal, Hades, Raven, Amritha, Lusicious.",
  url = "https://narkoz.id",
  image = "/media/narkoz.png",
  structuredData,
}) {
  useEffect(() => {
    document.title = title;

    const setMeta = (name, content, prop = false) => {
      const sel = prop ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let el = document.querySelector(sel);
      if (!el) {
        el = document.createElement("meta");
        prop ? el.setAttribute("property", name) : el.setAttribute("name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("description", description);
    setMeta("keywords", "parfum premium indonesia, narkoz perfumery, parfum eksklusif, eau de parfum, parfum tahan lama, parfum jakarta");
    setMeta("robots", "index, follow");
    setMeta("viewport", "width=device-width, initial-scale=1");
    setMeta("theme-color", "#000000");

    // Open Graph
    setMeta("og:title", title, true);
    setMeta("og:description", description, true);
    setMeta("og:type", "website", true);
    setMeta("og:url", url, true);
    setMeta("og:image", image, true);
    setMeta("og:locale", "id_ID", true);
    setMeta("og:site_name", "Narkoz Perfumery", true);

    // Twitter Card
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    setMeta("twitter:image", image);

    // Canonical
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);

    let sd = document.querySelector('script[data-narkoz-seo="jsonld"]');
    if (!sd) {
      sd = document.createElement("script");
      sd.type = "application/ld+json";
      sd.setAttribute("data-narkoz-seo", "jsonld");
      document.head.appendChild(sd);
    }

    const jsonLd =
      structuredData ??
      {
        "@context": "https://schema.org",
        "@type": "Store",
        "name": "Narkoz Perfumery",
        "description": "Parfum premium Indonesia dengan karakter kuat dan aroma tahan lama.",
        "url": "https://narkoz.id",
        "telephone": "+6281217193797",
        "sameAs": [INSTAGRAM_URL],
        "priceRange": "$$",
        "image": "/media/narkoz.png",
      };
    sd.text = JSON.stringify(jsonLd);
  }, [title, description, url, image, structuredData]);

  return null;
}

// ════════════════════════════════════
// Component: FloatingCTA
// ════════════════════════════════════
function FloatingCTA() {
  return (
    <div className="float-cta" aria-label="Kontak cepat">
      <a
        href={WHATSAPP_URL}
        target="_blank" rel="noopener noreferrer"
        className="float-btn float-btn--wa"
        aria-label="Chat WhatsApp"
        title="Chat via WhatsApp"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
        </svg>
      </a>
      <a
        href={INSTAGRAM_URL}
        target="_blank" rel="noopener noreferrer"
        className="float-btn float-btn--ig"
        aria-label="Instagram Narkoz"
        title="Follow @narkoz.id"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5"/>
          <circle cx="12" cy="12" r="4"/>
          <circle cx="17.5" cy="6.5" r="0.5" fill="#fff"/>
        </svg>
      </a>
    </div>
  );
}

// ════════════════════════════════════
// MAIN APP
// ════════════════════════════════════
function HomePage() {
  const location = useLocation();
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace("#", "");
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [location.hash]);

  useEffect(() => {
    const root = document.getElementById("root");
    if (!root) return;

    const openFromEl = (el) => {
      const id = Number(el?.getAttribute?.("data-product-id"));
      if (!id) return;
      const p = products.find((x) => x.id === id);
      if (p) setSelectedProduct(p);
    };

    const onClick = (e) => {
      const el = e.target?.closest?.('[data-product-card="true"]');
      if (!el) return;
      openFromEl(el);
    };

    const onKeyDown = (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const el = e.target?.closest?.('[data-product-card="true"]');
      if (!el) return;
      e.preventDefault();
      openFromEl(el);
    };

    root.addEventListener("click", onClick);
    root.addEventListener("keydown", onKeyDown);
    return () => {
      root.removeEventListener("click", onClick);
      root.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <>
      <SEOMeta />
      <Nav />
      <FloatingCTA />
      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />

      {/* ─── HERO ─────────────────────────── */}
      <section id="beranda" className="hero" aria-label="Hero section">
        <div className="hero__bg" role="presentation" />
        <div className="hero__grain" role="presentation" />
        <div className="hero__vignette" role="presentation" />

        <div className="hero__content">
          <span className="hero__eyebrow">✦ &nbsp; Narkoz Perfumery &nbsp; ✦</span>
          <h1 className="hero__title">
            Aroma yang<br />
            <em>Berbicara</em>
          </h1>
          <p className="hero__subtitle">
            Setiap parfum adalah kisah. Temukan koleksi eksklusif kami — dirancang untuk jiwa yang menghargai kehalusan dan kedalaman.
          </p>
          <div className="hero__cta-group">
            <a href="#koleksi" className="btn-primary">Lihat Koleksi</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
              </svg>
              WhatsApp
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              Instagram ↗
            </a>
          </div>
        </div>

        <div className="hero__scroll" aria-hidden="true">
          <div className="hero__scroll-line" />
        </div>
      </section>

      {/* ─── MARQUEE ──────────────────────── */}
      <div className="marquee-strip" aria-hidden="true">
        <div className="marquee-track">
          <span className="marquee-text">
            {Array(8).fill("✦ Narkoz Perfumery · Parfum Premium Indonesia · Eksklusif · Tahan Lama · Berkarakter · Order via WA & IG · ").join("")}
          </span>
        </div>
      </div>

      {/* ─── CONTACT BAR ──────────────────── */}
      <div id="kontak" className="contact-bar" role="complementary" aria-label="Informasi kontak">
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="contact-bar__item">
          <span className="contact-bar__icon contact-bar__icon--ig">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="0.5" fill="#fff"/>
            </svg>
          </span>
          <span className="contact-bar__text">
            <span className="contact-bar__label">Instagram</span>
            <span className="contact-bar__value">{IG_HANDLE}</span>
          </span>
        </a>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="contact-bar__item">
          <span className="contact-bar__icon contact-bar__icon--wa">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
            </svg>
          </span>
          <span className="contact-bar__text">
            <span className="contact-bar__label">WhatsApp</span>
            <span className="contact-bar__value">{PHONE_DISPLAY}</span>
          </span>
        </a>
      </div>

      {/* ─── ABOUT ────────────────────────── */}
      <section id="tentang" aria-label="Tentang Narkoz Perfumery">
        <div className="about">
          <AnimatedSection>
            <div className="about__img-wrap">
              <img
                src="/media/narkoz.png"
                alt="Narkoz Perfumery — Parfum Premium Indonesia"
                className="about__img"
                loading="lazy"
              />
              <div className="about__img-frame" aria-hidden="true" />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.18}>
            <p className="about__eyebrow">Tentang Kami</p>
            <h2 className="about__title">
              Keanggunan dalam<br /><em>Setiap Tetes</em>
            </h2>
            <p className="about__text">
              Narkoz Perfumery lahir dari obsesi terhadap aroma berkualitas tinggi. Kami menghadirkan parfum dengan karakter kuat, tahan lama, dan bercerita — untuk mereka yang tahu bedanya.
            </p>
            <p className="about__text">
              Setiap botol adalah perpaduan antara bahan-bahan premium pilihan dan keahlian parfumer berpengalaman. Bukan sekadar wangi — ini adalah identitas.
            </p>
            <div className="about__divider" aria-hidden="true" />
            <div className="about__stats">
              <div>
                <div className="about__stat-num">6+</div>
                <div className="about__stat-label">Koleksi Signature</div>
              </div>
              <div>
                <div className="about__stat-num">100%</div>
                <div className="about__stat-label">Premium Quality</div>
              </div>
            </div>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn-outline">
              Ikuti {IG_HANDLE}
            </a>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── PRODUCTS ─────────────────────── */}
      <section id="koleksi" className="collection" aria-label="Koleksi parfum Narkoz">
        <AnimatedSection>
          <div className="section-header">
            <span className="section-header__eyebrow">Our Collection</span>
            <h2 className="section-header__title">Volume 1 Narkoz Perfume</h2>
            <p className="section-header__sub">
              Setiap koleksi dirancang dengan karakter berbeda — dari yang gelap &amp; intens hingga yang ringan &amp; elegan.
            </p>
          </div>
        </AnimatedSection>

        <div className="products-grid" role="list">
          {products.map((p, i) => (
            <div key={p.id} role="listitem">
              <ProductCard product={p} index={i} />
            </div>
          ))}
        </div>

        <AnimatedSection delay={0.12}>
          <section className="highlight" aria-label="Special highlight">
            <div className="highlight__media" aria-hidden="true">
              <video
                className="highlight__video"
                src="/media/vandalvideo.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
              <div className="highlight__overlay" />
            </div>

            <div className="highlight__content">
              <p className="highlight__eyebrow">Special Highlight</p>
              <h3 className="highlight__title">
                Vandal — <em>Strong. Tahan Lama.</em>
              </h3>
              <p className="highlight__desc">
                Untuk kamu yang suka aroma tegas dan “nempel” berjam‑jam. Satu semprot cukup untuk meninggalkan jejak — berkarakter, elegan,
                dan sulit dilupakan.
              </p>

              <div className="highlight__points" aria-label="Keunggulan Vandal">
                <span>• Projection kuat</span>
                <span>• Long lasting</span>
                <span>• Cocok untuk malam &amp; event</span>
              </div>

              <div className="highlight__cta">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                  Konsultasi via WhatsApp
                </a>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  DM Instagram
                </a>
              </div>
            </div>
          </section>
        </AnimatedSection>
      </section>

      {/* ─── CTA SECTION ──────────────────── */}
      <section className="cta-section" aria-label="Order parfum sekarang">
        <div className="cta-section__bg" role="presentation" />
        <div className="cta-section__content">
          <AnimatedSection>
            <span className="cta-section__eyebrow">Order Sekarang</span>
            <h2 className="cta-section__title">
              Siap Menemukan<br /><em>Aroma Dirimu?</em>
            </h2>
            <p className="cta-section__sub">
              Semua order &amp; konsultasi parfum dilayani langsung via Instagram dan WhatsApp. Hubungi kami sekarang!
            </p>
            <div className="cta-section__buttons">
              <a
                href={WHATSAPP_URL}
                target="_blank" rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
                Chat WhatsApp
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank" rel="noopener noreferrer"
                className="btn-secondary"
              >
                DM {IG_HANDLE}
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── FOOTER ───────────────────────── */}
      <footer className="footer" role="contentinfo">
        <div className="footer__inner">
          <div>
            <div className="footer__brand-name">Narkoz</div>
            <span className="footer__brand-sub">Perfumery</span>
            <p className="footer__tagline">
              Parfum premium Indonesia dengan karakter kuat dan aroma tahan lama.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <span className="footer__col-title">Navigasi</span>
            {[
              { label: "Koleksi", href: "/#koleksi" },
              { label: "Tentang", href: "/#tentang" },
              { label: "Kontak", href: "/kontak" },
              { label: "Instagram", href: INSTAGRAM_URL, external: true },
            ].map(({ label, href, external }) => (
              external ? (
                <a
                  key={label}
                  href={href}
                  className="footer__link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label}
                </a>
              ) : (
                <Link key={label} to={href} className="footer__link">
                  {label}
                </Link>
              )
            ))}
          </nav>

          <div>
            <span className="footer__col-title">Hubungi Kami</span>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="footer__social-link" style={{ display: "flex" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
              </svg>
              {IG_HANDLE}
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="footer__social-link" style={{ display: "flex" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
              </svg>
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <span className="footer__copy">© 2025 Narkoz Perfumery · All Rights Reserved</span>
          <span className="footer__credits">Parfum Premium Indonesia</span>
        </div>
      </footer>
    </>
  );
}

function ContactPage() {
  const phoneTel = "+6281217193797";
  const title = "Kontak | Narkoz Perfumery";
  const description = "Hubungi Narkoz Perfumery untuk order & konsultasi parfum. Contact person: Cleo Gelato (+62 812-1719-3797).";
  const url = "https://narkoz.id/kontak";
  const mapsQuery = encodeURIComponent("Narkoz Perfumery");

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url,
        "url": url,
        "name": title,
        "description": description,
        "isPartOf": { "@id": "https://narkoz.id/#website" },
      },
      {
        "@type": "WebSite",
        "@id": "https://narkoz.id/#website",
        "url": "https://narkoz.id",
        "name": "Narkoz Perfumery",
      },
      {
        "@type": "Store",
        "name": "Narkoz Perfumery",
        "url": "https://narkoz.id",
        "telephone": phoneTel,
        "sameAs": [INSTAGRAM_URL],
        "contactPoint": [
          {
            "@type": "ContactPoint",
            "telephone": phoneTel,
            "contactType": "sales",
            "areaServed": "ID",
            "availableLanguage": ["id", "en"],
          },
        ],
      },
      {
        "@type": "Person",
        "name": "Cleo Gelato",
        "telephone": phoneTel,
      },
    ],
  };

  return (
    <>
      <SEOMeta title={title} description={description} url={url} structuredData={structuredData} />
      <Nav />

      <main className="contact-page" aria-label="Halaman kontak">
        <section className="contact-hero" aria-label="Kontak Narkoz Perfumery">
          <video
            className="contact-hero__video"
            src="/media/backgroundCTA.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
          <div className="contact-hero__overlay" aria-hidden="true" />

          <div className="contact-hero__content">
            <p className="contact-hero__eyebrow">Kontak</p>
            <h1 className="contact-hero__title">
              Order &amp; Konsultasi<br /><em>Lebih Cepat</em>
            </h1>
            <p className="contact-hero__sub">
              Contact person: <strong>Cleo Gelato</strong><br />
              <a className="contact-hero__phone" href={`tel:${phoneTel}`}>
                {PHONE_DISPLAY}
              </a>
            </p>

            <div className="contact-hero__buttons" role="group" aria-label="Aksi kontak cepat">
              <a className="btn-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Chat WhatsApp</a>
              <a className="btn-secondary" href={`tel:${phoneTel}`}>Telepon</a>
              <a className="btn-outline" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a>
              <a className="btn-primary" href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`} target="_blank" rel="noopener noreferrer">
                Buka Google Maps
              </a>
            </div>
          </div>
        </section>

        <section className="contact-map" aria-label="Visit our store">
          <div className="contact-map__inner">
            <div className="contact-map__text">
              <p className="contact-map__kicker">Visit our store</p>
              <h2 className="contact-map__title">Google Maps</h2>
              <p className="contact-map__desc">
                Lihat lokasi kami di peta, atau buka langsung di aplikasi Google Maps untuk navigasi.
              </p>
              <a
                className="btn-outline"
                href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Buka di Maps
              </a>
            </div>

            <div className="contact-map__frame">
              <iframe
                title="Google Maps - Narkoz Perfumery"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
              />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/kontak" element={<ContactPage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}