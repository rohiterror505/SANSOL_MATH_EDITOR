import React from "react";

const Footer = () => {
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>MathRich Editor</h4>
          <p>Advanced WYSIWYG editor with LaTeX, tables, and rich formatting.</p>
        </div>
        <div className="footer-section">
          <h4>Technologies</h4>
          <ul>
            <li>React Quill</li>
            <li>KaTeX</li>
            <li>React.js</li>
            <li>CSS3</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Links</h4>
          <ul>
            <li><a href="#docs">Documentation</a></li>
            <li><a href="#examples">Examples</a></li>
            <li><a href="#api">API Reference</a></li>
            <li><a href="https://github.com">GitHub</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} MathRich Editor. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;