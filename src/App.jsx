
import { useState } from 'react';
import './App.css';

import { Routes, Route, Link } from 'react-router-dom';

import Manicure from './pages/Manicure';
import GelNails from './pages/GelNails';
import NailExtensions from './pages/NailExtensions';
import NailArt from './pages/NailArt';
import AppointmentBooking from './AppointmentBooking';

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <div className="website">

      <div className="announcement">
        A LITTLE LUXURY FOR YOUR FINGERTIPS ✨
      </div>

      {/* NAVIGATION */}
      <nav className="navbar">

        <a href="#home" className="logo" onClick={closeMenu}>
          DOREEN
          <span>GLAM STUDIO</span>
        </a>

        <button
          className="hamburger"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div
          className={`nav-links ${menuOpen ? 'active' : ''}`}
          id="main-navigation"
        >
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#gallery" onClick={closeMenu}>Gallery</a>
          <a href="#reviews" onClick={closeMenu}>Reviews</a>
        </div>

        <a
          href="#appointment"
          className="nav-button"
          onClick={closeMenu}
        >
          Book Appointment
        </a>

      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">

        <div className="hero-content">

          <p className="eyebrow">
            WELCOME TO DOREEN GLAM STUDIO
          </p>

          <h1>
            Your nails,
            <br />
            your <span>statement.</span>
          </h1>

          <p className="hero-description">
            Beautiful nails are more than an accessory.
            They are an expression of your style.
            Discover elegance, creativity and exceptional
            nail care in Enugu.
          </p>

          <a href="#appointment" className="hero-button">
            BOOK YOUR EXPERIENCE →
          </a>

          <p className="hero-note">
            BEAUTY IN EVERY DETAIL.
          </p>

        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1200"
            alt="Elegant nail design"
          />
        </div>

      </section>

      {/* ABOUT SECTION */}
      <section className="intro" id="about">

        <p>THE DOREEN EXPERIENCE</p>

        <h2>Where beauty meets elegance.</h2>

        <p>
          Step into a world of beautiful nail artistry,
          thoughtful details and a little luxury.
          At Doreen Glam Studio, every set is created
          to make you feel confident and beautiful.
        </p>

      </section>

      {/* SERVICES SECTION */}
      <section className="services" id="services">

        <div className="section-heading">
          <p>WHAT WE OFFER</p>
          <h2>Our Beauty Services</h2>
          <span>Beautiful details. Beautiful results.</span>
        </div>

        <div className="service-grid">

          <article className="service-card">
            <div className="service-number">01</div>
            <h3>Manicure</h3>
            <p>
              Beautifully groomed nails with a polished finish.
            </p>
            <Link to="/manicure" className="service-button">
              VIEW DESIGNS →
            </Link>
          </article>

          <article className="service-card">
            <div className="service-number">02</div>
            <h3>Gel Nails</h3>
            <p>
              Glossy, elegant nails that complete your look.
            </p>
            <Link to="/gel-nails" className="service-button">
              VIEW DESIGNS →
            </Link>
          </article>

          <article className="service-card">
            <div className="service-number">03</div>
            <h3>Nail Extensions</h3>
            <p>
              Elegant length and shape designed around your style.
            </p>
            <Link to="/nail-extensions" className="service-button">
              VIEW DESIGNS →
            </Link>
          </article>

          <article className="service-card">
            <div className="service-number">04</div>
            <h3>Nail Art</h3>
            <p>
              Creative designs that make your nails stand out.
            </p>
            <Link to="/nail-art" className="service-button">
              VIEW DESIGNS →
            </Link>
          </article>

        </div>

      </section>

      {/* NAIL GALLERY */}
      <section className="gallery" id="gallery">

        <div className="section-heading">
          <p>INSPIRED BY BEAUTY</p>
          <h2>Our Nail Gallery</h2>
          <span>
            A little inspiration for your next appointment.
          </span>
        </div>

        <div className="gallery-grid">

          <img
            src="https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=800"
            alt="Nail art inspiration"
          />

          <img
            src="https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=800"
            alt="Beautiful manicure"
          />

          <img
            src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800"
            alt="Elegant nail design"
          />

        </div>

      </section>

      {/* QUOTE SECTION */}
      <section className="quote-section" id="reviews">

        <p>A MOMENT FOR YOURSELF</p>

        <h2>
          "Elegance is in every little detail."
        </h2>

        <span>THE DOREEN GLAM STUDIO EXPERIENCE</span>

      </section>

      {/* APPOINTMENT CTA */}
      <section className="appointment" id="booking">

        <p>YOUR NEXT BEAUTIFUL SET AWAITS</p>

        <h2>Ready for your nail moment?</h2>

        <p>
          Treat yourself to beautiful nails and an experience
          worth looking forward to.
        </p>

        <a href="#appointment" className="hero-button">
          BOOK AN APPOINTMENT →
        </a>

      </section>

      {/* APPOINTMENT FORM */}
      <AppointmentBooking />

      {/* FOOTER */}
      <footer className="footer">

        <h2>DOREEN GLAM STUDIO</h2>

        <p>Beauty in every detail.</p>

        <span>ENUGU, NIGERIA</span>

        <small>
          © 2026 Doreen Glam Studio. All rights reserved.
        </small>

      </footer>

    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/manicure" element={<Manicure />} />
      <Route path="/gel-nails" element={<GelNails />} />
      <Route path="/nail-extensions" element={<NailExtensions />} />
      <Route path="/nail-art" element={<NailArt />} />
    </Routes>
  );
}

export default App;
