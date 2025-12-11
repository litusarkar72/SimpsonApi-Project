import React from "react";
import { Link } from "react-router-dom";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <h2>Simpsons API Project</h2>
        <p>Explore characters, episodes & locations from the Simpsons universe</p>
      </div>

      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/Characters">Characters</Link>
        <Link to="/Episodes">Episodes</Link>
        <Link to="/Locations">Locations</Link>
        <Link to="/Favorites">Favorites</Link>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Simpsons Fan App | Created by Litu</p>
      </div>
    </footer>
  );
};

export default Footer;
