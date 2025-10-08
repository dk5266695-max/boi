import React from 'react';
import { Link } from 'react-router-dom';
import '../css/Contact.css';

function Contact() {
  return (
    <div className="contact-layout">
      {/* Left Slider Navigation */}
      <aside className="contact-slider">
        <h3>Explore</h3>
        <ul>
          <li><Link to="/">About</Link></li>
          <li><Link to="/projects">Projects</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </aside>

      {/* Middle Contact Info */}
      <main className="contact-main">
        <h2>Contact Me</h2>
        <p><strong>Email:</strong> <a href="mailto:devendra@example.com">dk5266695@gmail.com</a></p>
        <p><strong>Phone:</strong> +91 73079 99096</p>
        <p><strong>Location:</strong> Banda, Uttar Pradesh, India</p>
        <p><strong>Availability:</strong> Open to freelance, collaboration, and full-time opportunities</p>
        <p><strong>Social:</strong> 
          <a href="https://github.com/devendra" target="_blank" rel="noopener noreferrer"> GitHub</a> | 
          <a href="https://linkedin.com/in/devendra" target="_blank" rel="noopener noreferrer"> LinkedIn</a>
        </p>

        {/* Footer with About Summary */}
        <footer className="contact-footer">
          <h3>About Me</h3>
          <p>
            I’m Devendra, a creative and persistent web developer from Banda. I specialize in HTML, CSS, React, and bold design. I love solving bugs, building responsive layouts, and pushing my creativity to beast mode.
          </p>
        </footer>
      </main>

      {/* Right Google Map */}
      <div className="contact-map">
        <iframe
          title="Devendra Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.902377728934!2d81.5147!3d25.4751!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3984e2c9e5f2c3a1%3A0x8f0f3f3f3f3f3f3f!2sBanda%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1696765432109!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}

export default Contact;