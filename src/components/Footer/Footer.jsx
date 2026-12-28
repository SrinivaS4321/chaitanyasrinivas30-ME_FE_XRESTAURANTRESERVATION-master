import React from "react";
import "./Footer.css";
import FooterLink from "./FooterLink";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>Foodie</h2>
          <p>
            Discover great restaurants and book your favourite dining
            experiences with ease.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <FooterLink href="/">Home</FooterLink>
          <FooterLink href="/search">Restaurants</FooterLink>
          <FooterLink href="/my-bookings">My Bookings</FooterLink>
        </div>

        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>Email: support@foodie.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Foodie. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;