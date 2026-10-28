import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import AOS from "aos";
import "../assets/style/Home.css";

/* Local Images */
import hero_1 from "../assets/images/hero_1.jpg";
import hero_2 from "../assets/images/hero_2.jpg";
import hero_3 from "../assets/images/hero_3.jpg";
import hero_4 from "../assets/images/hero_4.jpg";
import menu_1 from "../assets/images/menu_1.jpg";
import menu_2 from "../assets/images/menu_2.jpg";
import menu_3 from "../assets/images/menu_3.jpg";
import menu_4 from "../assets/images/menu_4.jpg";
import menu_5 from "../assets/images/menu_5.jpg";
import menu_6 from "../assets/images/menu_6.jpg";
import menu_7 from "../assets/images/menu_7.jpg";
import menu_8 from "../assets/images/menu_8.jpg";
import menu_9 from "../assets/images/menu_9.jpg";
import menu_10 from "../assets/images/menu_10.jpg";
import menu_11 from "../assets/images/menu_11.jpg";
import menu_12 from "../assets/images/menu_12.jpg";
import menu_13 from "../assets/images/menu_13.jpg";
import menu_14 from "../assets/images/menu_14.jpg";
import gallery_1 from "../assets/images/gallery_1.jpg";
import gallery_2 from "../assets/images/gallery_2.jpg";
import gallery_3 from "../assets/images/gallery_3.jpg";
import gallery_4 from "../assets/images/gallery_4.jpg";
import gallery_5 from "../assets/images/gallery_5.jpg";
import gallery_6 from "../assets/images/gallery_6.jpg";
import gallery_7 from "../assets/images/gallery_7.jpg";
import gallery_8 from "../assets/images/gallery_8.jpg";
import about_1 from "../assets/images/about_1.jpg";
import about_2 from "../assets/images/about_2.jpg";
import about_3 from "../assets/images/about_3.jpg";
import about_4 from "../assets/images/about_4.jpg";

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

const heroItems = [
  {
    id: "coffee",
    badge: "Slow-Brewed Ritual",
    title: "Artisanal Craft Coffee",
    subtitle:
      "Single-origin beans, roasted in-house and pulled to order — a cup built for people who take their mornings seriously.",
    tag: "Signature Brew",
    image:
      hero_1,
  },
  {
    id: "mawa-tea",
    badge: "House Speciality",
    title: "Royal Mawa Tea",
    subtitle:
      "A slow-simmered blend of cardamom, saffron and reduced mawa — rich, fragrant, and unmistakably ours.",
    tag: "Chef's Pick",
    image:
      hero_2,
  },
  {
    id: "burgers",
    badge: "Flame Grilled",
    title: "Signature Gourmet Burgers",
    subtitle:
      "Smash-pressed patties, aged cheddar and a toasted brioche bun — comfort food, elevated.",
    tag: "Best Seller",
    image:
      hero_3,
  },
  {
    id: "wok-bowls",
    badge: "Fired at 300°C",
    title: "Wok-Tossed Bowls",
    subtitle:
      "High-heat, high-flavor. Noodles and rice tossed to order with a smoky charred edge you can taste.",
    tag: "Guest Favourite",
    image:
      hero_4,
  },
];

const categories = [
  "All",
  "Coffee & Brew",
  "Chai & Tea",
  "Burgers",
  "Sandwiches",
  "Maggi Comfort",
  "Chinese Corner",
  "Shakes & Mocktails",
];

const menuItems = [
  {
    id: 1,
    name: "Hazelnut Cold Brew",
    category: "Coffee & Brew",
    veg: true,
    price: 220,
    desc: "18-hour steeped cold brew with roasted hazelnut cream.",
    img: menu_1,
    bestSeller: true,
    qty: "300 ml",
  },
  {
    id: 2,
    name: "Espresso Affogato",
    category: "Coffee & Brew",
    veg: true,
    price: 260,
    desc: "Double shot espresso drowning a scoop of vanilla bean gelato.",
    img: menu_2,
    bestSeller: false,
    qty: "150 ml",
  },
  {
    id: 3,
    name: "Royal Mawa Chai",
    category: "Chai & Tea",
    veg: true,
    price: 180,
    desc: "Cardamom, saffron and reduced mawa, simmered slow.",
    img: menu_3,
    bestSeller: true,
    qty: "1 cup",
  },
  {
    id: 4,
    name: "Kashmiri Kahwa",
    category: "Chai & Tea",
    veg: true,
    price: 190,
    desc: "Green tea, saffron strands, almonds and a whisper of rose.",
    img: menu_4,
    bestSeller: false,
    qty: "1 cup",
  },
  {
    id: 5,
    name: "Smoked Cheddar Smash",
    category: "Burgers",
    veg: false,
    price: 340,
    desc: "Double smash patty, smoked cheddar, burnt-onion aioli.",
    img: menu_5,
    bestSeller: true,
    qty: "Serves 1",
  },
  {
    id: 6,
    name: "Paneer Tikka Burger",
    category: "Burgers",
    veg: true,
    price: 290,
    desc: "Chargrilled paneer tikka, mint mayo, pickled onions.",
    img: menu_6,
    bestSeller: false,
    qty: "Serves 1",
  },
  {
    id: 7,
    name: "Truffle Grilled Cheese",
    category: "Sandwiches",
    veg: true,
    price: 260,
    desc: "Triple-cheese blend, black truffle butter, sourdough.",
    img: about_3,
    bestSeller: true,
    qty: "Serves 1",
  },
  {
    id: 8,
    name: "Peri-Peri Chicken Club",
    category: "Sandwiches",
    veg: false,
    price: 310,
    desc: "Grilled peri-peri chicken, smoked bacon, charred lettuce.",
    img: menu_8,
    bestSeller: false,
    qty: "Serves 1",
  },
  {
    id: 9,
    name: "Butter Masala Maggi",
    category: "Maggi Comfort",
    veg: true,
    price: 150,
    desc: "Classic Maggi tossed in a rich tomato-butter masala.",
    img: about_2,
    bestSeller: false,
    qty: "Serves 1",
  },
  {
    id: 10,
    name: "Cheese Explosion Maggi",
    category: "Maggi Comfort",
    veg: true,
    price: 170,
    desc: "Loaded with a triple-cheese melt and jalapeños.",
    img: menu_10,
    bestSeller: true,
    qty: "Serves 1",
  },
  {
    id: 11,
    name: "Wok-Tossed Schezwan Noodles",
    category: "Chinese Corner",
    veg: true,
    price: 240,
    desc: "High-flame noodles in a fiery schezwan glaze.",
    img: menu_11,
    bestSeller: true,
    qty: "Serves 1",
  },
  {
    id: 12,
    name: "Dragon Chicken",
    category: "Chinese Corner",
    veg: false,
    price: 320,
    desc: "Crispy fried chicken tossed in a smoky dragon sauce.",
    img: menu_12,
    bestSeller: false,
    qty: "Serves 1",
  },
  {
    id: 13,
    name: "Belgian Chocolate Shake",
    category: "Shakes & Mocktails",
    veg: true,
    price: 230,
    desc: "Dark Belgian chocolate blended thick and cold.",
    img: menu_13,
    bestSeller: true,
    qty: "350 ml",
  },
  {
    id: 14,
    name: "Virgin Mojito Blast",
    category: "Shakes & Mocktails",
    veg: true,
    price: 190,
    desc: "Fresh mint, lime, and soda over crushed ice.",
    img: menu_14,
    bestSeller: true,
    qty: "350 ml",
  },
];

const reviews = [
  {
    id: 1,
    name: "Sumit Rathore",
    initials: "SR",
    date: "July 3, 2026",
    platform: "Google",
    rating: 5,
    text: "The best cafe in Bengaluru for both quick bites and amazing coffee. The MB Special Burger is huge and absolute perfection, and their Mawa Tea is a unique speciality that everyone must try. Highly recommended!",
  },
  {
    id: 2,
    name: "Anjali Sharma",
    initials: "AS",
    date: "July 5, 2026",
    platform: "Swiggy",
    rating: 5,
    text: "Truly a food destination! Unlike other cafes that only serve good coffee but standard snacks, Mystic Bite takes their food very seriously. The Paneer Punjabi Maggi and Chilli Paneer Dry are phenomenal. Fast delivery too!",
  },
  {
    id: 3,
    name: "Kabir Meena",
    initials: "KM",
    date: "Nov 22, 2026",
    platform: "Zomato",
    rating: 4.8,
    text: "My absolute favorite spot near the Swiggy Hub. Their Cold Coffee with Ice-Cream is top class and incredibly reasonably priced. Warm environment and super relatable menu that fits a group budget.",
  },
  {
    id: 4,
    name: "Pooja Choudhary",
    initials: "PC",
    date: "July 10, 2026",
    platform: "Google",
    rating: 5,
    text: "Very cozy atmosphere and outstanding service. Their Corn Cheese Sandwiches are beautifully grilled and filled with cheese. Love ordering via Zomato for our weekend movie nights!",
  },
];

const galleryImages = [
  {
    id: 1,
    category: "Food",
    src: gallery_1,
    alt: "Plated signature dish",
  },
  {
    id: 2,
    category: "Interior",
    src: gallery_2,
    alt: "Restaurant interior",
  },
  {
    id: 3,
    category: "Food",
    src: gallery_3,
    alt: "Food spread on table",
  },
  {
    id: 4,
    category: "Drinks",
    src: gallery_4,
    alt: "Craft coffee",
  },
  {
    id: 5,
    category: "Interior",
    src: gallery_5,
    alt: "Dining area",
  },
  {
    id: 6,
    category: "Food",
    src: gallery_6,
    alt: "Gourmet burger"
  },
  {
    id: 7,
    category: "Drinks",
    src: gallery_7,
    alt: "Mawa tea being poured",
  },
  {
    id: 8,
    category: "Food",
    src: gallery_8,
    alt: "Wok tossed noodles",
  },
];

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Our Menu", href: "#menu" },
  { label: "Order Online", href: "#order" },
  { label: "Reviews", href: "#reviews" },
  { label: "Gallery & Contact", href: "#gallery" },
];

const featurePoints = [
  {
    icon: "☕",
    title: "Equal Priority on Food & Brews",
    desc: "Unlike standard cafes, we offer a dedicated, diverse kitchen alongside our coffee bar, ensuring every dish is a true culinary delight.",
  },
  {
    icon: "🍃",
    title: "Authentic Local Flavors",
    desc: "From aromatic Indian spices in our Punjabi Maggi to the sweetness of Mawa Tea, we balance global recipes with beloved local tastes.",
  },
  {
    icon: "🔥",
    title: "Always Freshly Prepared",
    desc: "We cook everything fresh-to-order. No pre-packaged meals, no stale ingredients—only pure, vibrant goodness.",
  },
  {
    icon: "🏠",
    title: "Cozy & Welcoming Vibe",
    desc: "An inviting space near line 9 Number Petrol Pump for friendly meets, casual work, laptop hours, and relaxed family dinners.",
  },
];

/* ------------------------------------------------------------------ */
/*  SMALL HELPERS                                                      */
/* ------------------------------------------------------------------ */

const NavHashLink = ({ to, children, className, style, onClick, target, rel }) => {
  const handleClick = (e) => {
    if (to.startsWith("http") || target === "_blank") {
      return;
    }
    e.preventDefault();
    const hash = to.replace("/", "");
    if (hash.startsWith("#")) {
      const id = hash.slice(1);
      const element = document.getElementById(id);
      if (element) {
        if (window.lenis) {
          window.lenis.scrollTo(element, { offset: -70 });
        } else {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
    if (onClick) onClick(e);
  };

  return (
    <a href={to} className={className} style={style} onClick={handleClick} target={target} rel={rel}>
      {children}
    </a>
  );
};

const Stars = ({ count = 5 }) => (
  <span className="stars" aria-label={`${count} star rating`}>
    {Array.from({ length: 5 }).map((_, i) => (
      <span key={i} className={i < count ? "star filled" : "star"}>
        ★
      </span>
    ))}
  </span>
);

/* ------------------------------------------------------------------ */
/*  NAVBAR                                                             */
/* ------------------------------------------------------------------ */

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__inner">
        <NavHashLink to="#home" className="navbar__logo" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontSize: "1.2rem" }}>☕</span>
          <span className="navbar__logo-text" style={{ letterSpacing: '0.05em' }}>
            MYSTIC <span style={{ color: "var(--gold)" }}>BITE</span>
          </span>
        </NavHashLink>

        <nav className={`navbar__links ${menuOpen ? "navbar__links--open" : ""}`}>
          {navLinks.map((link) => (
            <NavHashLink
              key={link.label}
              to={link.href}
              className="navbar__link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavHashLink>
          ))}
        </nav>

        <div className="navbar__actions">
          <NavHashLink
            className="pill pill--outline"
            to="#gallery"
            aria-label="Donate to Mystic Bite"
          >
            Donate
          </NavHashLink>
          <a
            className="pill pill--solid"
            href="https://www.swiggy.com"
            target="_blank"
            rel="noreferrer"
          >
            Swiggy
          </a>
          <button
            className="navbar__burger"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle navigation menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
};

/* ------------------------------------------------------------------ */
/*  HERO                                                                */
/* ------------------------------------------------------------------ */

const heroBackgrounds = [
  "#110d0c", // Index 0: Artisanal Craft Coffee - Dark Espresso Roast
  "#1d1109", // Index 1: Royal Mawa Tea - Warm Spiced Saffron-Brown
  "#0c0c0c", // Index 2: Signature Gourmet Burgers - Smoky Obsidian Black
  "#180a0a", // Index 3: Wok-Tossed Bowls - Smoked Chili Crimson
];

const heroGlows = [
  "radial-gradient(circle, rgba(212, 175, 55, 0.18) 0%, transparent 70%)",
  "radial-gradient(circle, rgba(242, 143, 56, 0.18) 0%, transparent 70%)",
  "radial-gradient(circle, rgba(224, 80, 63, 0.18) 0%, transparent 70%)",
  "radial-gradient(circle, rgba(252, 128, 25, 0.18) 0%, transparent 70%)",
];

const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = heroItems[activeIndex];

  return (
    <section 
      id="home" 
      className="hero"
      style={{ backgroundColor: heroBackgrounds[activeIndex] }}
    >
      <div 
        className="hero__glow" 
        style={{ 
          background: heroGlows[activeIndex],
          transition: "background 0.8s ease"
        }}
      />
      <div className="hero__inner">
        <div className="hero__left">
          <AnimatePresence mode="wait">
            <motion.span
              key={active.badge}
              className="badge"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
            >
              <span className="badge__dot" />
              {active.badge}
            </motion.span>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.h1
              key={active.title}
              className="hero__title"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              {active.title}
            </motion.h1>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.p
              key={active.subtitle}
              className="hero__subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
            >
              {active.subtitle}
            </motion.p>
          </AnimatePresence>

          <div className="hero__rating-row">
            <span className="rating-badge">
              <Stars count={5} /> 4.8 · Google Reviews
            </span>
            <span className="rating-badge rating-badge--muted">
              1,200+ Happy Guests
            </span>
          </div>

          <div className="hero__cta-row">
            <NavHashLink to="#menu" className="btn btn--primary">
              Explore Full Menu
            </NavHashLink>
            <NavHashLink to="#order" className="btn btn--ghost">
              Order Delivery Now
            </NavHashLink>
          </div>
        </div>

        <div className="hero__right">
          <div className="hero__frame">
            <AnimatePresence mode="wait">
              <motion.img
                key={active.image}
                src={active.image}
                alt={active.title}
                className="hero__image"
                initial={{ opacity: 0, scale: 1.08, x: 40 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.94, x: -40 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.span
                key={active.tag}
                className="hero__tag"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.35 }}
              >
                {active.tag}
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="hero__thumbs">
            {heroItems.map((item, index) => (
              <button
                key={item.id}
                className={`hero__thumb ${index === activeIndex ? "hero__thumb--active" : ""}`}
                onClick={() => setActiveIndex(index)}
              >
                <img src={item.image} alt={item.title} />
                <span>{item.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/*  ABOUT                                                               */
/* ------------------------------------------------------------------ */

const About = () => (
  <section id="about" className="about" data-aos="fade-up">
    <div className="about__inner">
      <motion.div
        className="about__visual"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="about__visual-grid">
          <div className="about__visual-col">
            <img
              className="about__grid-img about__grid-img--tall"
              src={about_1}
              alt="Artisanal Craft Coffee"
            />
            <img
              className="about__grid-img about__grid-img--short"
              src={about_2}
              alt="Gourmet Bowl"
            />
          </div>
          <div className="about__visual-col">
            <img
              className="about__grid-img about__grid-img--short"
              src={about_3}
              alt="Toasted Sandwich"
            />
            <div className="about__img-wrap">
              <img
                className="about__grid-img about__grid-img--tall"
                src={about_4}
                alt="Signature Brew"
              />
              <div className="about__badge-overlay">
                <span className="about__badge-percent">100%</span>
                <span className="about__badge-label">Pure Veg</span>
                <span className="about__badge-sub">Healthy prepared foods daily</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="about__content"
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
      >
        <span className="eyebrow">✦ Our Philosophy</span>
        <h2 className="section-title">
          Mystic Bite's Ultimate <span style={{ color: "var(--gold)" }}>Cafe &amp; Food Destination</span>
        </h2>
        <p className="about__text-dropcap">
          <span className="dropcap">M</span>ystic Bite is Bengaluru's premium café and culinary getaway, where rich, expertly crafted brews meet delicious, satisfying comfort food. We serve everything from hot comfort Maggi and sizzling burgers to classic, steaming Mawa Tea. Every dish is cooked fresh to order in our hygienic, 100% vegetarian kitchen.
        </p>

        <div className="about__features">
          {featurePoints.map((point) => (
            <div className="feature-card" key={point.title}>
              <div className="feature-card__icon-wrap">
                <span className="feature-card__icon">{point.icon}</span>
              </div>
              <h4>{point.title}</h4>
              <p>{point.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/*  MENU                                                                */
/* ------------------------------------------------------------------ */

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [bestSellersOnly, setBestSellersOnly] = useState(false);

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      const matchesQuery = item.name
        .toLowerCase()
        .includes(query.trim().toLowerCase());
      const matchesBestSeller = !bestSellersOnly || item.bestSeller;
      return matchesCategory && matchesQuery && matchesBestSeller;
    });
  }, [activeCategory, query, bestSellersOnly]);

  useEffect(() => {
    // Refresh AOS after filter changes so new cards animate in
    setTimeout(() => AOS.refresh(), 50);
  }, [filteredItems]);

  const categoryIcons = {
    "All": "🍽️",
    "Coffee & Brew": "☕",
    "Chai & Tea": "🍵",
    "Burgers": "🍔",
    "Sandwiches": "🥪",
    "Maggi Comfort": "🍜",
    "Chinese Corner": "🥡",
    "Shakes & Mocktails": "🥤"
  };

  return (
    <section id="menu" className="menu" data-aos="fade-up">
      <div className="menu__inner">
        <div className="section-head section-head--center">
          <span className="eyebrow">✦ Savor Our Culinary Creations</span>
          <h2 className="section-title">Our Complete Gourmet Menu</h2>
          <p className="section-text">
            Crafted fresh near Residency Road in Bengaluru. Explore our equal combination of premium beverages and sizzling food delicacies.
          </p>
        </div>

        <div className="menu__controls">
          <div className="menu__search-row">
            <div className="menu__search">
              <input
                type="text"
                placeholder="Search dishes (e.g. Punjabi Maggi, Cold Coffee...)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="menu__toggle-container">
              <label className="menu__toggle-label">
                <input
                  type="checkbox"
                  checked={bestSellersOnly}
                  onChange={(e) => setBestSellersOnly(e.target.checked)}
                />
                <span className="menu__toggle-slider" />
                <span className="menu__toggle-text">BEST SELLERS ONLY</span>
              </label>
              <span className="menu__toggle-count">Showing {filteredItems.length} items</span>
            </div>
          </div>

          <div className="menu__pills-container">
            <div className="menu__pills">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`pill-filter ${activeCategory === cat ? "pill-filter--active" : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  <span style={{ marginRight: '6px' }}>{categoryIcons[cat] || "✨"}</span>
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="menu__grid-horizontal">
            {filteredItems.map((item, idx) => (
              <article
                key={item.id}
                className="menu-horizontal-card"
                data-aos="fade-up"
                data-aos-delay={String(idx * 100)}
                data-aos-duration="700"
                data-aos-offset="60"
              >
                <div className="menu-horizontal-card__img-wrap">
                  <img src={item.img} alt={item.name} loading="lazy" />
                  
                  {/* Veg Tag */}
                  <span
                    className={`veg-tag ${item.veg ? "veg-tag--veg" : "veg-tag--nonveg"}`}
                    title={item.veg ? "Vegetarian" : "Non-Vegetarian"}
                    style={{ position: 'absolute', top: '10px', left: '10px' }}
                  >
                    <span className="veg-tag__dot" />
                  </span>

                  {/* Best Seller Overlay Tag */}
                  {item.bestSeller && (
                    <span className="menu-horizontal-card__tag">BEST SELLER</span>
                  )}
                </div>

                <div className="menu-horizontal-card__body">
                  <div className="menu-horizontal-card__top">
                    <h3>{item.name}</h3>
                    <span className="menu-horizontal-card__price">₹{item.price}</span>
                  </div>
                  <p className="menu-horizontal-card__desc">{item.desc}</p>
                  <div className="menu-horizontal-card__bottom">
                    <span className="menu-horizontal-card__qty">🕒 10-15 mins · {item.qty || "Serves 1"}</span>
                    <NavHashLink to="#order" className="menu-horizontal-card__link">
                      Order via Delivery <span className="arrow">→</span>
                    </NavHashLink>
                  </div>
                </div>
              </article>
            ))}
        </div>

        {filteredItems.length === 0 && (
          <p className="menu__empty">
            No dishes match your filters. Try another search.
          </p>
        )}
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/*  ORDER ONLINE                                                       */
/* ------------------------------------------------------------------ */

const OrderOnline = () => (
  <section id="order" className="order" data-aos="fade-up">
    {/* Floating Outline SVGs in background */}
    <div className="order__illustrations">
      <svg className="order__svg-left" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.08" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 80h80M20 80V50c0-5 4-9 9-9h22v38M51 41h20l12 18v21M65 80a7 7 0 100-14 7 7 0 000 14zM35 80a7 7 0 100-14 7 7 0 000 14z" />
      </svg>
      <svg className="order__svg-right" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.08" xmlns="http://www.w3.org/2000/svg">
        <path d="M25 35h50v45H25zM35 35V23c0-6 4-10 10-10h10c6 0 10 4 10 10v12" />
      </svg>
    </div>

    <div className="order__inner">
      <div className="section-head section-head--center">
        <span className="eyebrow">✦ Craving Comfort?</span>
        <h2 className="section-title">Order From Your Favorite Platforms</h2>
        <p className="section-text">
          We partner with the best food networks in India to bring Mystic Bite's cozy goodness straight to your living room. No login or checkout hassle here—just pure convenience.
        </p>
      </div>

      <div className="order__grid">
        <motion.div
          className="order-card"
          whileHover={{ y: -8 }}
          transition={{ duration: 0.3 }}
          data-aos="fade-right"
        >
          <div className="order-card__header-row">
            <div className="order-card__icon-box order-card__icon-box--zomato">
              <span className="order-card__icon">🎒</span>
            </div>
            <span className="order-card__tag order-card__tag--zomato">BEST FOR DEALS</span>
          </div>

          <div className="order-card__details">
            <h3 className="order-card__title">Order via Zomato</h3>
            <p className="order-card__desc">
              Browse our full digital catalog on Zomato. Read real user reviews, see local delivery maps, and earn massive super-saver Zomato Gold benefits on your orders.
            </p>
          </div>

          <div className="order-card__pill-row">
            <span className="order-card__pill order-card__pill--zomato">⭐ 4.8 Rating</span>
            <span className="order-card__pill order-card__pill--zomato">⚡ Super Fast</span>
            <span className="order-card__pill order-card__pill--zomato">🎁 Zomato Gold</span>
          </div>

          <a
            className="btn btn--zomato btn--full"
            href="https://www.zomato.com"
            target="_blank"
            rel="noreferrer"
          >
            Launch Zomato Store <span style={{ marginLeft: "4px" }}>↗</span>
          </a>
        </motion.div>

        <motion.div
          className="order-card"
          whileHover={{ y: -8 }}
          transition={{ duration: 0.3 }}
          data-aos="fade-left"
        >
          <div className="order-card__header-row">
            <div className="order-card__icon-box order-card__icon-box--swiggy">
              <span className="order-card__icon">🛵</span>
            </div>
            <span className="order-card__tag order-card__tag--swiggy">LIGHTNING DELIVERY</span>
          </div>

          <div className="order-card__details">
            <h3 className="order-card__title">Order via Swiggy</h3>
            <p className="order-card__desc">
              Instantly open Swiggy to get lightning-fast deliveries from our kitchen. Full support for Swiggy One memberships, free delivery offers, and real-time order tracking.
            </p>
          </div>

          <div className="order-card__pill-row">
            <span className="order-card__pill order-card__pill--swiggy">⭐ 4.9 Rating</span>
            <span className="order-card__pill order-card__pill--swiggy">📍 Delivery Tracking</span>
            <span className="order-card__pill order-card__pill--swiggy">💎 Swiggy One</span>
          </div>

          <a
            className="btn btn--swiggy btn--full"
            href="https://www.swiggy.com"
            target="_blank"
            rel="noreferrer"
          >
            Launch Swiggy Store <span style={{ marginLeft: "4px" }}>↗</span>
          </a>
        </motion.div>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/*  REVIEWS                                                             */
/* ------------------------------------------------------------------ */

const Reviews = () => {
  const dragRef = useRef(null);

  return (
    <section id="reviews" className="reviews" data-aos="fade-up">
      <div className="reviews__inner">
        <div className="section-head section-head--center">
          <span className="eyebrow">✦ Words of Love from Local Diners</span>
          <h2 className="section-title">Loved By Our Community</h2>
          <p className="section-text" style={{ maxWidth: "60ch" }}>
            Nothing makes us happier than happy faces and filled bellies. Here's what local food lovers and coffee enthusiasts in Bengaluru have to say about us.
          </p>
        </div>

        <motion.div className="reviews__track-wrap" ref={dragRef}>
          <motion.div
            className="reviews__track"
            drag="x"
            dragConstraints={dragRef}
            dragElastic={0.08}
          >
            {reviews.map((review) => (
              <div className="review-card" key={review.id}>
                <div className="review-card__header">
                  <span className="review-card__rating">⭐ {review.rating}</span>
                  <span className="review-quote-icon">“</span>
                </div>
                <p className="review-card__text">{review.text}</p>
                <div className="review-card__profile">
                  <div className="review-card__avatar">
                    {review.initials}
                  </div>
                  <div className="review-card__meta">
                    <h4>{review.name}</h4>
                    <div className="review-card__submeta">
                      <span>{review.date}</span>
                      <span className={`review-card__tag-badge review-card__tag-badge--${review.platform.toLowerCase()}`}>
                        {review.platform}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
        <p className="reviews__hint">← Drag horizontally to explore more reviews →</p>

        {/* Diners query & Instagram tag callout */}
        <div className="reviews__cta-box">
          <div className="reviews__checkbox-row">
            <span className="reviews__checkbox-custom">✓</span>
            <span className="reviews__checkbox-text">Have you dined with us at Mystic Bite near Residency Road?</span>
          </div>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noreferrer"
            className="btn btn--reviews-instagram"
          >
            TAG US ON INSTAGRAM IN YOUR FOOD REVIEWS! <span style={{ marginLeft: "6px" }}>→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/*  GALLERY + CONTACT                                                   */
/* ------------------------------------------------------------------ */

const galleryFilters = ["All", "Food", "Interior", "Drinks"];

const GalleryContact = () => {
  const [filter, setFilter] = useState("All");

  const filteredGallery = useMemo(
    () =>
      filter === "All"
        ? galleryImages
        : galleryImages.filter((img) => img.category === filter),
    [filter]
  );

  useEffect(() => {
    // Refresh AOS after gallery filter changes so new images animate in
    setTimeout(() => AOS.refresh(), 50);
  }, [filteredGallery]);

  return (
    <section id="gallery" className="gallery" data-aos="fade-up">
      <div className="gallery__inner">
        <div className="section-head section-head--center">
          <span className="eyebrow">Visual Gallery</span>
          <h2 className="section-title">A Glimpse Inside Mystic Bite</h2>
        </div>

        <div className="gallery__pills">
          {galleryFilters.map((f) => (
            <button
              key={f}
              className={`pill-filter ${filter === f ? "pill-filter--active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="gallery__grid">
            {filteredGallery.map((img, idx) => (
              <div
                key={img.id}
                className="gallery__item"
                data-aos="zoom-in"
                data-aos-delay={String(idx * 80)}
                data-aos-duration="600"
                data-aos-offset="50"
              >
                <img src={img.src} alt={img.alt} loading="lazy" />
                <span className="gallery__item-label">{img.category}</span>
              </div>
            ))}
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <h4>Location</h4>
            <p>14 Residency Road, Bengaluru, Karnataka 560025</p>
          </div>
          <div className="contact-card">
            <h4>Opening Hours</h4>
            <p>Mon – Sun · 8:00 AM – 11:30 PM</p>
          </div>
          <div className="contact-card">
            <h4>Contact</h4>
            <p>+91 98450 12345</p>
            <p>hello@mysticbite.in</p>
          </div>
          <div className="contact-card">
            <h4>Follow Us</h4>
            <div className="contact-card__socials">
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><i className="bi bi-instagram"></i></a>
              <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><i className="bi bi-facebook"></i></a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="X / Twitter"><i className="bi bi-twitter-x"></i></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/*  FOOTER + BACK TO TOP                                                */
/* ------------------------------------------------------------------ */

const Footer = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    if (window.lenis) {
      window.lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const footerLinks = [
    { label: "Home Base", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Our Menu", href: "#menu" },
    { label: "Guest Reviews", href: "#reviews" },
    { label: "Store Info", href: "#gallery" },
  ];

  return (
    <>
      <footer className="footer">
        <div className="footer__inner">
          <div className="footer__brand">
            <span className="footer__logo">
              <span className="footer__logo-icon">☕</span>
              MYSTIC <span style={{ color: "var(--gold)" }}>BITE</span>
            </span>
            <p className="footer__desc">
              Bengaluru's beloved food destination and premium café, crafting robust milkshakes, rich hot/cold coffees, traditional Mawa teas, comforting Maggis, toasted sandwiches, and wok-tossed Chinese corner favorites.
            </p>
            <div className="footer__socials" style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noreferrer"
                className="footer__social-box"
                aria-label="Instagram Profile"
              >
                <i className="bi bi-instagram" style={{ fontSize: '0.95rem' }}></i>
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noreferrer"
                className="footer__social-box"
                aria-label="Facebook Profile"
              >
                <i className="bi bi-facebook" style={{ fontSize: '0.95rem' }}></i>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="footer__social-box"
                aria-label="X Profile"
              >
                <i className="bi bi-twitter-x" style={{ fontSize: '0.95rem' }}></i>
              </a>
            </div>
          </div>

          <div className="footer__col">
            <h5>QUICK NAVIGATION</h5>
            {footerLinks.map((link) => (
              <NavHashLink key={link.label} to={link.href}>
                {link.label}
              </NavHashLink>
            ))}
          </div>

          <div className="footer__col">
            <h5>ORDER ONLINE</h5>
            <a href="https://www.zomato.com" target="_blank" rel="noreferrer">
              Order via Zomato <span style={{ fontSize: "0.75rem" }}>↗</span>
            </a>
            <a href="https://www.swiggy.com" target="_blank" rel="noreferrer">
              Order via Swiggy <span style={{ fontSize: "0.75rem" }}>↗</span>
            </a>
            <p className="footer__address">
              📍 Residency Road, Bengaluru
            </p>
          </div>
        </div>

        <div className="footer__bottom-row">
          <div className="footer__copyright-col">
            <p>© {new Date().getFullYear()} Mystic Bite. All rights reserved. Powered by love, premium grains, and spices.</p>
            <p>Made for foodies in Bengaluru, Karnataka </p>
          </div>
          
          <button onClick={scrollToTop} className="footer__back-to-top-btn">
            Back to Top ↑
          </button>
        </div>
      </footer>
    </>
  );
};

/* ------------------------------------------------------------------ */
/*  ROOT                                                                */
/* ------------------------------------------------------------------ */

const Home = () => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig1 = { stiffness: 900, damping: 50 };
  const springConfig2 = { stiffness: 700, damping: 45 };
  const springConfig3 = { stiffness: 500, damping: 40 };
  const springConfig4 = { stiffness: 350, damping: 35 };
  const springConfig5 = { stiffness: 220, damping: 30 };
  const springConfig6 = { stiffness: 120, damping: 25 };

  const x1 = useSpring(cursorX, springConfig1);
  const y1 = useSpring(cursorY, springConfig1);

  const x2 = useSpring(x1, springConfig2);
  const y2 = useSpring(y1, springConfig2);

  const x3 = useSpring(x2, springConfig3);
  const y3 = useSpring(y2, springConfig3);

  const x4 = useSpring(x3, springConfig4);
  const y4 = useSpring(y3, springConfig4);

  const x5 = useSpring(x4, springConfig5);
  const y5 = useSpring(y4, springConfig5);

  const x6 = useSpring(x5, springConfig6);
  const y6 = useSpring(y5, springConfig6);

  const [isHovering, setIsHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    // Check if the screen is desktop size
    const checkSize = () => {
      setIsMobile(window.innerWidth <= 1024);
    };
    checkSize();
    window.addEventListener("resize", checkSize);

    const handleMouseMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;
      
      const isInteractive = 
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.tagName === "INPUT" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest(".menu-horizontal-card") ||
        target.closest(".hero__thumb") ||
        target.closest(".feature-card");
      
      setIsHovering(!!isInteractive);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("resize", checkSize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <div className="mystic-bite">
      {/* Custom Cursor Trail Overlay for desktop screens */}
      {!isMobile && (
        <>
          <motion.div
            className="cursor-tail-dot cursor-tail-dot--1"
            style={{ x: x1, y: y1 }}
            animate={{ scale: isHovering ? 1.6 : 1 }}
          />
          <motion.div
            className="cursor-tail-dot cursor-tail-dot--2"
            style={{ x: x2, y: y2 }}
            animate={{ scale: isHovering ? 1.45 : 1 }}
          />
          <motion.div
            className="cursor-tail-dot cursor-tail-dot--3"
            style={{ x: x3, y: y3 }}
            animate={{ scale: isHovering ? 1.3 : 1 }}
          />
          <motion.div
            className="cursor-tail-dot cursor-tail-dot--4"
            style={{ x: x4, y: y4 }}
            animate={{ scale: isHovering ? 1.18 : 1 }}
          />
          <motion.div
            className="cursor-tail-dot cursor-tail-dot--5"
            style={{ x: x5, y: y5 }}
            animate={{ scale: isHovering ? 1.08 : 1 }}
          />
          <motion.div
            className="cursor-tail-dot cursor-tail-dot--6"
            style={{ x: x6, y: y6 }}
            animate={{ scale: isHovering ? 1.02 : 1 }}
          />
        </>
      )}

      <Navbar />
      <Hero />
      <About />
      <Menu />
      <OrderOnline />
      <Reviews />
      <GalleryContact />
      <Footer />
    </div>
  );
};

export default Home;
