import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
  <div className="footer-col">
    <h4>Useful links</h4>
    <a>About us</a>
    <a>Events</a>
    <a>Blogs</a>
    <a>FAQ</a>
  </div>

  <div className="footer-col">
    <h4>Main Menu</h4>
    <a>Home</a>
    <a>Offers</a>
    <a>Menus</a>
    <a>Reservation</a>
  </div>

  <div className="footer-col">
    <h4>Contact Us</h4>
    <a>example@email.com</a>
    <a>+123 222 332 444</a>
  </div>

  <div className="footer-bottom">
    <div className="footer-socials">
      <a><i className="fa-brands fa-facebook-f"></i></a>
      <a><i className="fa-brands fa-instagram"></i></a>
      <a><i className="fa-brands fa-twitter"></i></a>
      <a><i className="fa-brands fa-youtube"></i></a>
    </div>
    <p className="copyright">Copyright 2026 Dscode | All rights reserved</p>
  </div>
</footer>
  )
}

export default Footer
