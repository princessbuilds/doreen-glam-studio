
import { Link } from 'react-router-dom';
import CustomDesignRequest from '../CustomDesignRequest';


function Manicure() {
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

        <h1>Manicure</h1>

        <span>
          Beautifully groomed nails, finished with elegance.
        </span>
      </section>

      <section className="design-gallery">

        <div className="section-heading">
          <p>OUR COLLECTION</p>
          <h2>Explore Manicure Designs</h2>
          <span>Find a look you'll love.</span>
        </div>

        <div className="design-grid">

          <article className="design-card">
            <div className="design-placeholder">
              Your nail design photo
            </div>

            <h3>Classic Manicure</h3>

            <p>Simple, clean and timeless.</p>

            <a href="#booking" className="design-button">
              BOOK THIS DESIGN →
            </a>
          </article>

          <article className="design-card">
            <div className="design-placeholder">
              Your nail design photo
            </div>

            <h3>French Manicure</h3>

            <p>A graceful and elegant finish.</p>

            <a href="#booking" className="design-button">
              BOOK THIS DESIGN →
            </a>
          </article>

          <article className="design-card">
            <div className="design-placeholder">
              Your nail design photo
            </div>

            <h3>Luxury Manicure</h3>

            <p>A little extra beauty for your fingertips.</p>

            <a href="#booking" className="design-button">
              BOOK THIS DESIGN →
            </a>
          </article>

        </div>

      </section>
      <CustomDesignRequest service="Manicure" />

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

export default Manicure;
