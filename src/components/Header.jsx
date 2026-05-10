import React from "react";

function Header() {
  return (
    <header className="header">
      <div className="logo">Foodily</div>
      <nav>
        <a href="#">Home</a>
        <a href="#">Menu</a>
        <a href="#">Shop</a>
        <a href="#">Blog</a>
        <a href="#">Contact</a>
      </nav>
    </header>
  );
}

export default Header;