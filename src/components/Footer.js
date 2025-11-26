import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Café Éclat</h3>
            <p>Experience the best local flavors with us..</p>
            <br/>

        
            <h4>Follow Us On</h4>
            <img src="fb1.jpg" width="25px" height="25px"/>&nbsp;&nbsp;
            <img src="ig.jpg" width="25px" height="25px"/>&nbsp;&nbsp;
            <img src="twitter.jpg" width="25px" height="25px"/>&nbsp;&nbsp;
            <img src="pinterest.jpg" width="25px" height="25px"/>
          </div>
          
          <div className="footer-section">
            <h4>Contact Info</h4>
            <p>📍 456 Gourmet Lane, Culinary City, CC 98765</p>
            <p>📞 +94 775983569</p>
            <p>✉️ cafeeclat@gmail.com</p>
          </div>
          
          <div className="footer-section" align="right">
            <h4>Hours</h4>
            <p>Monday - Friday: 7am - 8pm</p>
            <p>Saturday - Sunday: 8am - 6pm</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Café Éclat. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;