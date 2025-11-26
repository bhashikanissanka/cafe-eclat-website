import React from 'react';
import Hero from '../components/Hero';

const Home = () => {
  return (
    <div>
      <Hero />
      
      {/* Features Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Story</h2>
          <p align="center">At Cafe Eclat, we believe in bringing people together through exceptional food and a warm,<br/>inviting atmosphere. Our passion for fresh, locally sourced ingredients <br/>shines through in every dish we craft.</p><br/><br/><br/><br/>
          <div className="grid-3">
            <div className="feature-card">
              <div className="feature-icon">🍽️</div>
              <h3>Fresh Ingredients</h3>
              <p>We partner with local farms to bring you the freshest seasonal produce and highest quality meats.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏅</div>
              <h3>Award-Winning Chefs</h3>
              <p>Our talented culinary team brings years of experience and creativity to every exquisite plate.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⭐</div>
              <h3>Cozy Ambiance</h3>
              <p>Experience dining in a space designed for comfort and intimacy, perfect for any occasion.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section" style={{background: '#f8f9fa'}}>
        <div className="container">
          <h2 className="section-title">Our Culinary Delights</h2>
          <p align="center">A visual journey through some of our most beloved dishes and the vibrant atmosphere of <br/>our restaurant.</p>
          <br/> <br/> <br/>
          <div className="gallery-grid">
            {/* Row 1 */}
            <div className="gallery-item">
              <img src="img1.jpg" alt="Coffee Shop" />
            </div>
            <div className="gallery-item">
              <img src="img2.jpg" alt="Coffee Cup" />
            </div>
            <div className="gallery-item">
              <img src="img3.jpg" alt="Barista" />
            </div>
            
            {/* Row 2 */}
            <div className="gallery-item">
              <img src="img4.jpg" alt="Latte Art" />
            </div>
            <div className="gallery-item">
              <img src="img5.jpg" alt="Cafe Interior" />
            </div>
            <div className="gallery-item">
              <img src="img6.jpg" alt="Pastries" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;