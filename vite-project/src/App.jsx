import React, { useState } from 'react';
import { Monitor, Layers, Terminal, Facebook, Twitter, Instagram, ChevronUp } from 'lucide-react';
import './App.css';

function App() {
  const [email, setEmail] = useState('');
  const [footerEmail, setFooterEmail] = useState('');

  const handleSubmit = (emailValue) => {
    if (emailValue && emailValue.includes('@')) {
      alert(`Thank you for signing up with: ${emailValue}`);
      setEmail('');
      setFooterEmail('');
    } else {
      alert('Please enter a valid email address');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="navbar-brand">Start Bootstrap</div>
        <button className="btn-signup">Sign Up</button>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Generate more leads with a<br />professional landing page!
          </h1>
          <div className="email-form">
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="email-input"
            />
            <button 
              onClick={() => handleSubmit(email)}
              className="btn-submit"
            >
              Submit
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <div className="feature-card">
            <div className="feature-icon">
              <Monitor size={40} strokeWidth={2} />
            </div>
            <h3 className="feature-title">Fully Responsive</h3>
            <p className="feature-text">
              This theme will look great on any device, no matter the size!
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <Layers size={40} strokeWidth={2} />
            </div>
            <h3 className="feature-title">Bootstrap 5 Ready</h3>
            <p className="feature-text">
              Featuring the latest build of the new Bootstrap 5 framework!
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <Terminal size={40} strokeWidth={2} />
            </div>
            <h3 className="feature-title">Easy to Use</h3>
            <p className="feature-text">
              Ready to use with your own content, or customize the source files!
            </p>
          </div>
        </div>
      </section>

      {/* Responsive Design Section */}
      <section className="split-section">
        <div className="split-content">
          <div className="split-text-dark">
            <h2 className="section-title">Fully Responsive Design</h2>
            <p className="section-text">
              When you use a theme created by Start Bootstrap, you know that the theme will look great on any device, whether it's a phone, tablet, or desktop the page will behave responsively!
            </p>
          </div>
        </div>
        <div className="split-image split-image-phone"></div>
      </section>

      {/* Bootstrap 5 Section */}
      <section className="split-section">
        <div className="split-image split-image-code"></div>
        <div className="split-content">
          <div className="split-text-light">
            <h2 className="section-title">Updated For Bootstrap 5</h2>
            <p className="section-text">
              Newly improved, and full of great utility classes, Bootstrap 5 is leading the way in mobile responsive web development! All of the themes on Start Bootstrap are now using Bootstrap 5!
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="testimonials-container">
          <h2 className="testimonials-title">What people are saying...</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <img 
                src="https://startbootstrap.github.io/startbootstrap-landing-page/assets/img/testimonials-1.jpg"
                alt="Margaret E."
                className="testimonial-image"
              />
              <h3 className="testimonial-name">Margaret E.</h3>
              <p className="testimonial-quote">"This is fantastic! Thanks so much guys!"</p>
            </div>

            <div className="testimonial-card">
              <img 
                src="https://startbootstrap.github.io/startbootstrap-landing-page/assets/img/testimonials-2.jpg"
                alt="Fred S."
                className="testimonial-image"
              />
              <h3 className="testimonial-name">Fred S.</h3>
              <p className="testimonial-quote">"Bootstrap is amazing. I've been using it to create lots of super nice landing pages."</p>
            </div>

            <div className="testimonial-card">
              <img 
                src="https://startbootstrap.github.io/startbootstrap-landing-page/assets/img/testimonials-3.jpg"
                alt="Sarah W."
                className="testimonial-image"
              />
              <h3 className="testimonial-name">Sarah W.</h3>
              <p className="testimonial-quote">"Thanks so much for making these free resources available to us!"</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Ready to get started? Sign up now!</h2>
          <div className="email-form">
            <input
              type="email"
              placeholder="Email Address"
              value={footerEmail}
              onChange={(e) => setFooterEmail(e.target.value)}
              className="email-input"
            />
            <button 
              onClick={() => handleSubmit(footerEmail)}
              className="btn-submit"
            >
              Submit
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-content">
            <div className="footer-links">
              <a href="#" className="footer-link">About</a>
              <span className="footer-separator">·</span>
              <a href="#" className="footer-link">Contact</a>
              <span className="footer-separator">·</span>
              <a href="#" className="footer-link">Terms of Use</a>
              <span className="footer-separator">·</span>
              <a href="#" className="footer-link">Privacy Policy</a>
            </div>
            <div className="footer-socials">
              <a href="#" className="social-link">
                <Facebook size={28} />
              </a>
              <a href="#" className="social-link">
                <Twitter size={28} />
              </a>
              <a href="#" className="social-link">
                <Instagram size={28} />
              </a>
            </div>
          </div>
          <p className="footer-copyright">
            © Your Website 2023. All Rights Reserved.
          </p>
        </div>

        {/* Scroll to Top Button */}
        <button
          onClick={scrollToTop}
          className="scroll-top-btn"
          aria-label="Scroll to top"
        >
          <ChevronUp size={20} />
        </button>
      </footer>
    </div>
  );
}

export default App;