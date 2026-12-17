
import { Link } from 'react-router-dom';
import CustomDesignRequest from '../CustomDesignRequest';

function NailExtensions() {
  return (
    <div className="service-page">

      <header className="service-page-header">
        <Link to="/" className="back-home">
          ← BACK TO HOME
        </Link>

        <p>DOREEN GLAM STUDIO</p>
      </header>

      <section className="service-page-hero">
        <p>THE ART OF BEAUTIFUL NAILS</p>

        <h1>Nail Extensions</h1>

        <span>
          Beautiful length, elegant shapes and flawless finishes.
        </span>
      </section>

      <section className="design-gallery">

        <div className="section-heading">
          <p>OUR COLLECTION</p>
          <h2>Explore Nail Extension Designs</h2>
          <span>Find your perfect nail inspiration.</span>
        </div>

        <div className="design-grid">

          <article className="design-card">
            <div className="design-placeholder">
              Your nail design photo
            </div>

            <h3>Classic Extensions</h3>
            <p>Beautiful length with a timeless finish.</p>

            <a href="#booking" className="design-button">
              BOOK THIS DESIGN →
            </a>
          </article>

          <article className="design-card">
            <div className="design-placeholder">
              Your nail design photo
            </div>

            <h3>French Extensions</h3>
            <p>Elegant French tips for a refined look.</p>

            <a href="#booking" className="design-button">
              BOOK THIS DESIGN →
            </a>
          </article>

          <article className="design-card">
            <div className="design-placeholder">
              Your nail design photo
            </div>

            <h3>Luxury Extensions</h3>
            <p>Statement nails with beautiful details.</p>

            <a href="#booking" className="design-button">
              BOOK THIS DESIGN →
            </a>
          </article>

        </div>

      </section>
      <CustomDesignRequest service="Nail Extensions" />
      
      <section className="service-page-booking" id="booking">
        <p>READY FOR YOUR NEXT NAIL MOMENT?</p>

        <h2>Let's create something beautiful.</h2>

        <Link to="/" className="design-button">
          RETURN TO HOMEPAGE →
        </Link>
      </section>

    </div>
  );
}

export default NailExtensions;
