
import { Link } from 'react-router-dom';
import CustomDesignRequest from '../CustomDesignRequest';

function NailArt() {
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

        <h1>Nail Art</h1>

        <span>
          Creative nail designs that express your unique style.
        </span>
      </section>

      <section className="design-gallery">

        <div className="section-heading">
          <p>OUR COLLECTION</p>
          <h2>Explore Nail Art Designs</h2>
          <span>Beautiful art. Endless inspiration.</span>
        </div>

        <div className="design-grid">

          <article className="design-card">
            <div className="design-placeholder">
              Your nail design photo
            </div>

            <h3>Minimalist Nail Art</h3>
            <p>Simple details with a touch of elegance.</p>

            <a href="#booking" className="design-button">
              BOOK THIS DESIGN →
            </a>
          </article>

          <article className="design-card">
            <div className="design-placeholder">
              Your nail design photo
            </div>

            <h3>Floral Nail Art</h3>
            <p>Delicate floral designs for a feminine look.</p>

            <a href="#booking" className="design-button">
              BOOK THIS DESIGN →
            </a>
          </article>

          <article className="design-card">
            <div className="design-placeholder">
              Your nail design photo
            </div>

            <h3>Creative Nail Art</h3>
            <p>Unique designs that make a statement.</p>

            <a href="#booking" className="design-button">
              BOOK THIS DESIGN →
            </a>
          </article>

        </div>

      </section>
      <CustomDesignRequest service="Nail Art" />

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

export default NailArt;
