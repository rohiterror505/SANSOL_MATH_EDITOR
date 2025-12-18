import React from "react";

const Header = () => {
  return (
    <header className="app-header">
      <div className="header-content">
        <div className="logo">
          <h1>MathRich Editor</h1>
          <p className="tagline">Advanced editor with LaTeX & table support</p>
        </div>
        <nav className="nav-links">
          <a href="#features">Features</a>
          <a href="#examples">Examples</a>
          <a href="#docs">Documentation</a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
};

// Make sure you have this line:
export default Header;  // <-- This is the default export