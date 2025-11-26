import React from 'react';

const About = () => {
  return (
    <div style={{paddingTop: '80px'}}>
      {/* Story Section */}
      <section className="section">
        <h1 className="section-title" style={{textAlign: 'center'}}>Our Story</h1>
        <div className="container">
          <div className="grid-2">
            <div className="about-content">
              <p style={{fontSize: '1.1rem', marginBottom: '1.5rem', lineHeight: '1.8'}}>
                Café Éclat began as a dream to create a community space where people could 
                connect over exceptional coffee and food. Founded in 2018, we've been serving 
                our neighborhood with passion and dedication ever since.
              </p>
              <p style={{fontSize: '1.1rem', marginBottom: '1.5rem', lineHeight: '1.8'}}>
                Our name "Éclat" means brilliance or excellence in French, and that's exactly 
                what we strive for in every cup we serve, every pastry we bake, and every 
                interaction we have with our valued customers.
              </p>
              <p style={{fontSize: '1.1rem', lineHeight: '1.8'}}>
                We believe in sustainable sourcing, supporting local farmers, and creating 
                a warm, inclusive environment where everyone feels at home.
              </p>
             
            </div>
            
            <div className="about-image">
              <div className="image-placeholder" style={{
                height: '400px', 
                background: "url('/about1.jpg') center/cover no-repeat",
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '1.2rem'
              }}>
              </div>
            </div>
          </div>
        </div>
      </section>

       {/* Gallery Section */}
      <section className="section" style={{background: '#f8f9fa'}}>
        <div className="container">
          <h2 className="section-title">Our Culinary Journey</h2>
          <div className="gallery-grid">
            {/* Row 1 */}
            <div className="gallery-item">
              <img src="image1.jpg" alt="Coffee Shop" />
            </div>
            <div className="gallery-item">
              <img src="image2.jpg" alt="Coffee Cup" />
            </div>
            <div className="gallery-item">
              <img src="image3.jpg" alt="Barista" />
            </div>
            
            {/* Row 2 */}
            <div className="gallery-item">
              <img src="exterior.jpg" alt="Latte Art" />
            </div>
            <div className="gallery-item">
              <img src="image4.jpg" alt="Cafe Interior" />
            </div>
            <div className="gallery-item">
              <img src="image5.jpg" alt="Pastries" />
            </div>

               {/* Row 3 */}
            <div className="gallery-item">
              <img src="image8.jpg" alt="Latte Art" />
            </div>
            <div className="gallery-item">
              <img src="image10.jpg" alt="Cafe Interior" />
            </div>
            <div className="gallery-item">
              <img src="image9.jpg" alt="Pastries" />
            </div>

               {/* Row 4 */}
            <div className="gallery-item">
              <img src="image12.jpg" alt="Latte Art" />
            </div>
            <div className="gallery-item">
              <img src="about.jpg" alt="Cafe Interior" />
            </div>
            <div className="gallery-item">
              <img src="image7.jpg" alt="Cafe Interior" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;