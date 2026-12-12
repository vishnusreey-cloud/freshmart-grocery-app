
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="home-hero">
        <div className="hero-content">

          <h1 className="hero-logo">FreshMart<span>.</span></h1>

          <h2>
            Freshness in every basket
            <span> Hyderabad</span>
          </h2>

          <p>
            Shop fresh vegetables, fruits and everyday essentials.
            Enjoy quality products delivered straight to your doorstep.
          </p>

          <div className="home-search">
            <span className="location-icon">📍</span>

            <input
              type="text"
              placeholder="Hyderabad, Telangana"
            />

            <span className="search-divider"></span>

            <span className="search-icon">🔍</span>

            <input
              type="text"
              placeholder="Search vegetables, fruits and products..."
            />
          </div>

          <div className="hero-buttons">
            <Link to="/veg" className="explore-btn">
              Shop Vegetables
            </Link>

            <Link to="/aboutus" className="about-btn">
              Discover More
            </Link>
          </div>

        </div>
      </section>

      {/* WELCOME SECTION */}
      <section className="welcome-section">

        <div className="welcome-content">

          <span className="section-tag">
            WELCOME TO FRESHMART
          </span>

          <h2>
            Fresh Food.
            <span> Happy Living.</span>
          </h2>

          <p>
            FreshMart makes grocery shopping simple and convenient.
            Explore fresh vegetables, fruits and quality food products.
            Choose your favourites and get them delivered straight
            to your doorstep.
          </p>

        </div>

        <div className="welcome-image">

          <img
            src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800"
            alt="Fresh vegetables and healthy food"
          />

          <div className="image-label">

            <span>🌿</span>

            <div>
              <h4>Freshness You Can Trust</h4>
              <p>Quality products every day</p>
            </div>

          </div>

        </div>

      </section>

      {/* SERVICES SECTION */}
      <section className="services-section">

        <div className="section-heading">

          <span className="section-tag">
            WHAT WE OFFER
          </span>

          <h2>Everything Fresh, All in One Place</h2>

          <p>
            Your everyday shopping made easier with FreshMart.
          </p>

        </div>

        <div className="service-container">

          {/* SERVICE 1 */}
          <div className="service-card">

            <div className="service-image">
              <img
                src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600"
                alt="Fresh vegetables"
              />
            </div>

            <div className="service-details">

              <span className="service-number">01</span>

              <h3>Fresh Vegetables</h3>

              <p>
                Explore a wide selection of fresh vegetables
                for your everyday cooking needs.
              </p>

            </div>

          </div>

          {/* SERVICE 2 */}
          <div className="service-card">

            <div className="service-image">
              <img
                src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=600"
                alt="Fresh fruits"
              />
            </div>

            <div className="service-details">

              <span className="service-number">02</span>

              <h3>Fresh Fruits</h3>

              <p>
                Enjoy delicious seasonal fruits selected
                to bring freshness to your daily life.
              </p>

            </div>

          </div>

          {/* SERVICE 3 */}
          <div className="service-card">

            <div className="service-image">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=600"
                alt="Fresh grocery products"
              />
            </div>

            <div className="service-details">

              <span className="service-number">03</span>

              <h3>Quality Groceries</h3>

              <p>
                Find everyday food essentials and quality
                products conveniently in one place.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* WHY CHOOSE US */}
      <section className="why-section">

        <div className="section-heading">

          <span className="section-tag">
            WHY FRESHMART?
          </span>

          <h2>Why Choose FreshMart?</h2>

          <p>
            Making your everyday grocery shopping simple and enjoyable.
          </p>

        </div>

        <div className="why-container">

          <div className="why-card">
            <div className="why-icon">🥬</div>
            <h3>Fresh Products</h3>
            <p>
              Shop fresh vegetables and fruits for your family.
            </p>
          </div>

          <div className="why-card">
            <div className="why-icon">⭐</div>
            <h3>Quality Products</h3>
            <p>
              Discover quality food products for everyday needs.
            </p>
          </div>

          <div className="why-card">
            <div className="why-icon">🚚</div>
            <h3>Easy Shopping</h3>
            <p>
              Enjoy a convenient shopping experience from home.
            </p>
          </div>

          <div className="why-card">
            <div className="why-icon">🎁</div>
            <h3>Exciting Offers</h3>
            <p>
              Discover special offers and great shopping deals.
            </p>
          </div>

        </div>

      </section>

      {/* CALL TO ACTION */}
      <section className="home-cta">

        <div>

          <span>FRESHNESS IS JUST A CLICK AWAY</span>

          <h2>
            Make Every Basket a Fresh One!
          </h2>

          <p>
            Explore fresh products and enjoy convenient grocery shopping.
          </p>

          <Link to="/veg" className="cta-button">
            Start Shopping
          </Link>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="home-footer">

        <div className="footer-main">

          <h2>
            FreshMart<span>.</span>
          </h2>

          <p>
            Freshness in every basket.
            Bringing quality and convenience to your everyday shopping.
          </p>

        </div>

        <div className="footer-bottom">

          <p>
            © 2026 FreshMart. All rights reserved.
          </p>

          <p>
            Made with ❤️ for fresh living
          </p>

        </div>

      </footer>

    </div>
  );
}

export default Home;
