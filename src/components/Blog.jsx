import React from "react";
import blog1 from "../assets/blog1.jpg";
import blog2 from "../assets/blog2.jpg";
import blog3 from "../assets/blog3.jpg";

function Blog() {
  return (
    <section className="blog">
      <h6>News & Receipes</h6><br/>
      <h2>Our Fruitsome Blog</h2>
      <p>Cras mattis consectetur purus sit amet fermentum. Praesent commodo cursus magna,
vel scelerisque nisl consectetur et.
</p><br/><br/>
      <div className="grid">
        <div className="card">
          <img src={blog1} alt="" />
          <h4>Fresh Orange Juice</h4>
        </div>
        <div className="card">
          <img src={blog2} alt="" />
          <h4>Mango Smoothie</h4>
        </div>
        <div className="card">
          <img src={blog3} alt="" />
          <h4>Banana Shake</h4>
        </div>
      </div>
    </section>
  );
}

export default Blog;