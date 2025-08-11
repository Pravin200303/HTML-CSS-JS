import React from 'react';
import './Footer.css'; // Optional for styling

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Complaint Management System. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
