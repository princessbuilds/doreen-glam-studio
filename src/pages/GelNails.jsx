
import { Link } from 'react-router-dom';
import CustomDesignRequest from '../CustomDesignRequest';



function GelNails() {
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

        <h1>Gel Nails</h1>

        <span>
          Glossy, elegant nails that complete your look.
        </span>
      </section>

      <section className="design-gallery">

        <div className="section-heading">
          <p>OUR COLLECTION</p>
          <h2>Explore Gel Nail Designs</h2>
          <span>Find a look you'll love.</span>
        </div>

        <div className="design-grid">

          <article className="design-card">
            <div className="design-placeholder">
              Your nail design photo
            </div>

            <h3>Classic Gel</h3>
            <p>Clean, glossy and timeless.</p>

            <a href="#booking" className="design-button">
              BOOK THIS DESIGN →
            </a>
          </article>

          <article className="design-card">
            <div className="design-placeholder">
              Your nail design photo
            </div>

            <h3>French Gel</h3>
            <p>A soft and sophisticated finish.</p>

            <a href="#booking" className="design-button">
              BOOK THIS DESIGN →
            </a>
          </article>

          <article className="design-card">
            <div className="design-placeholder">
              Your nail design photo
            </div>

            <h3>Luxury Gel</h3>
            <p>Beautiful details with a glossy finish.</p>

            <a href="#booking" className="design-button">
              BOOK THIS DESIGN →
            </a>
          </article>

        </div>

      </section>
      <CustomDesignRequest service="Gel Nails" />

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

export default GelNails;
