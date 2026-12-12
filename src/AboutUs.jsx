
import React from "react";
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="about-page">

      {/* HERO SECTION */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-tag">
            WELCOME TO FRESHMART
          </span>

          <h1>
            Bringing Freshness
            <br />
            To Your Everyday Life
          </h1>

          <p>
            Your trusted destination for fresh vegetables,
            quality meat and everyday grocery essentials.
          </p>

          <a href="#about-story" className="about-hero-btn">
            Discover Our Story →
          </a>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="about-story" id="about-story">

        <div className="about-story-image">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=900"
            alt="Fresh fruits and vegetables"
          />
        </div>

        <div className="about-story-content">
          <span className="about-label">WHO WE ARE</span>

          <h2>Welcome to FreshMart</h2>

          <p>
            FreshMart is your online destination for fresh and
            quality food products. We make grocery shopping
            simple, convenient and enjoyable.
          </p>

          <p>
            From farm-fresh vegetables to quality non-vegetarian
            products, we bring a variety of everyday essentials
            together in one place.
          </p>

          <p>
            Our goal is to make shopping easier by helping
            customers find the products they need with just
            a few clicks.
          </p>
        </div>

      </section>

      {/* MISSION AND VISION */}
      <section className="about-purpose">

        <div className="about-purpose-card">
          <div className="about-purpose-icon">🎯</div>

          <h3>Our Mission</h3>

          <p>
            To make fresh and quality food shopping easy,
            accessible and convenient for everyone.
          </p>
        </div>

        <div className="about-purpose-card">
          <div className="about-purpose-icon">🌱</div>

          <h3>Our Vision</h3>

          <p>
            To become a trusted grocery shopping destination
            that brings freshness and convenience to every home.
          </p>
        </div>

      </section>

      {/* WHY CHOOSE US */}
      <section className="about-why">

        <div className="about-section-heading">
          <span className="about-label">
            THE FRESHMART DIFFERENCE
          </span>

          <h2>Why Choose FreshMart?</h2>

          <p>
            Making your everyday grocery shopping a better experience.
          </p>
        </div>

        <div className="about-feature-grid">

          <div className="about-feature-card">
            <div className="about-feature-icon">🥬</div>
            <h3>Fresh Products</h3>
            <p>
              Explore a variety of fresh vegetables and
              quality food products.
            </p>
          </div>

          <div className="about-feature-card">
            <div className="about-feature-icon">🛒</div>
            <h3>Easy Shopping</h3>
            <p>
              Browse products, search for essentials and
              add your favourites to the cart.
            </p>
          </div>

          <div className="about-feature-card">
            <div className="about-feature-icon">🚚</div>
            <h3>Convenience</h3>
            <p>
              Enjoy a simple shopping experience from
              the comfort of your home.
            </p>
          </div>

          <div className="about-feature-card">
            <div className="about-feature-icon">💚</div>
            <h3>Customer Focus</h3>
            <p>
              We aim to make every shopping experience
              smooth and enjoyable.
            </p>
          </div>

        </div>
      </section>

      {/* CORE VALUES */}
      <section className="about-values">

        <div className="about-values-content">
          <span className="about-label">
            WHAT WE BELIEVE IN
          </span>

          <h2>Our Core Values</h2>

          <div className="about-value-item">
            <span>✓</span>
            <div>
              <h3>Quality</h3>
              <p>
                We value quality in every product we offer.
              </p>
            </div>
          </div>

          <div className="about-value-item">
            <span>✓</span>
            <div>
              <h3>Trust</h3>
              <p>
                We believe in building lasting customer relationships.
              </p>
            </div>
          </div>

          <div className="about-value-item">
            <span>✓</span>
            <div>
              <h3>Convenience</h3>
              <p>
                We make everyday grocery shopping easier.
              </p>
            </div>
          </div>

          <div className="about-value-item">
            <span>✓</span>
            <div>
              <h3>Freshness</h3>
              <p>
                We celebrate fresh food and healthier choices.
              </p>
            </div>
          </div>

        </div>

        <div className="about-values-image">
          <img
            src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=900"
            alt="Fresh healthy food salad"
          />
        </div>

      </section>

      {/* CALL TO ACTION */}
      <section className="about-cta">

        <h2>Freshness Is Just a Click Away!</h2>

        <p>
          Explore our collection and make your everyday
          shopping simple with FreshMart.
        </p>

        <a href="/" className="about-cta-btn">
          Explore FreshMart →
        </a>

      </section>

      {/* FOOTER */}
      <footer className="about-footer">

        <h2>
          Fresh<span>Mart</span>
        </h2>

        <p>Fresh food, happy life. 💚</p>

        <small>
          © 2026 FreshMart. All rights reserved.
        </small>

      </footer>

    </div>
  );
}

export default AboutUs;
