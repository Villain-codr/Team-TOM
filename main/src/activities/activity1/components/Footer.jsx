import React from 'react'

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>✦ TeamTom</h3>
          <p>Building better websites for better businesses.</p>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        
        <div className="footer-section">
          <h4>Contact</h4>
          <p>WassupIm@Tom.com</p>
          <p>+1 (555) 123-4567</p>
          <p>123 Kahit Street, Saan City</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>© 2026 TeamTom. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer