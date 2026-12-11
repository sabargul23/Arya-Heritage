import React from "react";
import "../Home.css";

function Home() {
  return (
    <div className="arya-home">

      {/* HEADER */}
      <header className="home-header">
        <a href="/" className="home-logo">
          <span className="logo-symbol">✳</span>
          <span>ARYA <b>HERITAGE</b></span>
        </a>

        <nav className="home-navigation">
          <a className="active" href="/">Home</a>
          <a href="#collections">Collections</a>
          <a href="#culture">Our Culture</a>
          <a href="#handmade">Handmade</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="home-header-actions">
          <a href="/login" className="home-login">Login</a>
          <a href="/register" className="home-account">
            <i className="bi bi-person"></i>
          </a>
          <a href="/cart" className="home-cart">
            <i className="bi bi-bag"></i>
          </a>
        </div>
      </header>

      {/* HERO */}
      <main>
        <section className="hero-section">

          <div className="hero-decoration hero-decoration-one"></div>
          <div className="hero-decoration hero-decoration-two"></div>

          <div className="hero-text">
            <span className="eyebrow">
              <span></span>
              A LEGACY OF CULTURE & ART
            </span>

            <h1>
              Where Tradition
              <br />
              Becomes <em>Art.</em>
            </h1>

            <p>
              Discover the beauty of Hazara heritage through
              traditional clothing, handcrafted details and
              timeless designs.
            </p>

            <div className="hero-buttons">
              <a href="#collections" className="gold-button">
                Explore Collection
                <i className="bi bi-arrow-up-right"></i>
              </a>

              <a href="#culture" className="text-button">
                Discover Our Story
              </a>
            </div>

            <div className="hero-caption">
              <span>01</span>
              <div></div>
              <span>THE BEAUTY OF HERITAGE</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame">
              <img
                src="/images/hero-hazara.jpg"
                alt="Traditional Hazara clothing"
              />
            </div>

            <div className="hero-image-label">
              <span>H</span>
              <div>
                <strong>HAZARA HERITAGE</strong>
                <small>Tradition in every detail</small>
              </div>
            </div>

            <div className="hero-side-text">
              CULTURE · ART · IDENTITY
            </div>
          </div>

        </section>

        {/* BRAND INTRO */}
        <section className="brand-intro" id="culture">
          <div className="intro-symbol">✳</div>

          <span className="eyebrow">MORE THAN FASHION</span>

          <h2>
            A Story Woven Through
            <br />
            <em>Generations.</em>
          </h2>

          <p>
            Arya Heritage celebrates the beauty of Hazara culture.
            We bring traditional clothing, artistic details and
            handmade craftsmanship together in a modern way.
          </p>
        </section>

        {/* CULTURE SECTION */}
        <section className="culture-section">
          <div className="culture-image">
            <img
              src="/images/hazara-culture.jpg"
              alt="Traditional Hazara textile and embroidery"
            />
            <span className="image-number">01 / HERITAGE</span>
          </div>

          <div className="culture-content">
            <span className="eyebrow">THE ART OF OUR PEOPLE</span>

            <h2>
              Preserving
              <br />
              <em>Our Heritage.</em>
            </h2>
            <p>
              Every traditional pattern, every embroidered detail
              and every carefully chosen fabric reflects a story
              of culture, identity and creativity.
            </p>

            <a href="#collections" className="underlined-link">
              Explore our world
              <i className="bi bi-arrow-up-right"></i>
            </a>

            <div className="culture-quote">
              "Our culture is not only what we wear,
              it is the story we carry."
            </div>
          </div>
        </section>

        {/* COLLECTIONS */}
        <section className="collections-section" id="collections">

          <div className="section-heading">
            <div>
              <span className="eyebrow">DISCOVER OUR WORLD</span>
              <h2>Our <em>Collections</em></h2>
            </div>

            <p>
              Traditional beauty, thoughtfully designed
              for every generation.
            </p>
          </div>

          <div className="collection-grid">

            <a href="/shop/women" className="collection-card women-card">
              <img src="/images/women.jpg" alt="Women's collection" />
              <div className="collection-overlay">
                <span>01 / COLLECTION</span>
                <h3>Women</h3>
                <div className="collection-link">
                  Discover <i className="bi bi-arrow-up-right"></i>
                </div>
              </div>
            </a>

            <a href="/shop/men" className="collection-card men-card">
              <img src="/images/men.jpg" alt="Men's collection" />
              <div className="collection-overlay">
                <span>02 / COLLECTION</span>
                <h3>Men</h3>
                <div className="collection-link">
                  Discover <i className="bi bi-arrow-up-right"></i>
                </div>
              </div>
            </a>

            <a href="/shop/kids" className="collection-card kids-card">
              <img src="/images/kids.jpg" alt="Kids collection" />
              <div className="collection-overlay">
                <span>03 / COLLECTION</span>
                <h3>Kids</h3>
                <div className="collection-link">
                  Discover <i className="bi bi-arrow-up-right"></i>
                </div>
              </div>
            </a>

          </div>
        </section>

        {/* WOMEN'S TRADITIONAL SET */}
        <section className="traditional-section">
          <div className="traditional-content">
            <span className="eyebrow">A SPECIAL PART OF OUR HERITAGE</span>

            <h2>
              The Beauty of
              <br />
              <em>Traditional Dress.</em>
            </h2>

            <p>
              Discover the traditional three-piece Hazara outfit:
              dress, trousers and chador. Choose a complete set
              or select each piece separately.
            </p>

            <a href="/shop/women" className="gold-button">
              View Women's Collection
              <i className="bi bi-arrow-up-right"></i>
            </a>

            <div className="traditional-pieces">
              <span>Dress</span>
              <span>Trousers</span>
              <span>Chador</span>
              <span>Complete Set</span>
            </div>
          </div>

          <div className="traditional-image">
            <img
              src="/images/women.jpg"
              alt="Hazara traditional women's outfit"
            />
          </div>
        </section>

        {/* HANDMADE */}
        <section className="handmade-section" id="handmade">
          <div className="handmade-image">
            <img
              src="/images/handmade.jpg"
              alt="Handmade traditional clothing"
            />
          </div>

          <div className="handmade-content">
            <span className="eyebrow">MADE ESPECIALLY FOR YOU</span>
            <h2>
              Your Style.
              <br />
              <em>Your Tradition.</em>
            </h2>

            <p>
              Have a special design in mind? Choose your fabric,
              color and measurements, or share a reference photo.
              We will help you create your own traditional outfit.
            </p>

            <a href="/custom-order" className="gold-button">
              Create Custom Order
              <i className="bi bi-arrow-up-right"></i>
            </a>
          </div>
        </section>

        {/* BRAND VALUES */}
        <section className="values-section">
          <div className="value-item">
            <i className="bi bi-flower1"></i>
            <h4>Rich Heritage</h4>
            <p>Inspired by Hazara culture and traditions.</p>
          </div>

          <div className="value-item">
            <i className="bi bi-scissors"></i>
            <h4>Handcrafted</h4>
            <p>Special attention to details and craftsmanship.</p>
          </div>

          <div className="value-item">
            <i className="bi bi-gem"></i>
            <h4>Timeless Style</h4>
            <p>Traditional beauty with a modern touch.</p>
          </div>

          <div className="value-item">
            <i className="bi bi-globe2"></i>
            <h4>Worldwide Vision</h4>
            <p>Sharing our heritage with the world.</p>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="home-footer" id="contact">

        <div className="footer-main">
          <div className="footer-brand">
            <a href="/" className="home-logo">
              <span className="logo-symbol">✳</span>
              <span>ARYA <b>HERITAGE</b></span>
            </a>

            <p>
              Celebrating the beauty of Hazara heritage
              through timeless traditional fashion.
            </p>
          </div>

          <div className="footer-column">
            <h4>Explore</h4>
            <a href="/">Home</a>
            <a href="#collections">Collections</a>
            <a href="#culture">Our Culture</a>
            <a href="#handmade">Custom Order</a>
          </div>

          <div className="footer-column">
            <h4>Information</h4>
            <a href="/about">About Us</a>
            <a href="/contact">Contact</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms & Conditions</a>
          </div>

          <div className="footer-column">
            <h4>Follow Our Story</h4>
            <div className="footer-socials">
              <a href="#" aria-label="Instagram">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" aria-label="Facebook">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" aria-label="Pinterest">
                <i className="bi bi-pinterest"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 ARYA HERITAGE. All Rights Reserved.</span>
          <span>Tradition Woven Into Every Thread.</span>
        </div>

      </footer>

    </div>
  );
}

export default Home;