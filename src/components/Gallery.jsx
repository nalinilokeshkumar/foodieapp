import React from "react";
import g1 from "../assets/gallery1.jpg";
import g2 from "../assets/gallery2.jpg";

function Gallery() {
  return (
    <section className="gallery">
      <div className="gallery-grid">
        <img src={g1} alt="" />
        <img src={g2} alt="" />
      </div>
    </section>
  );
}

export default Gallery;