import React from "react";
import img1 from "../assets/juice1.jpg";
import img2 from "../assets/juice2.jpg";
import img3 from "../assets/juice3.jpg";
import img4 from "../assets/juice4.jpg";
import img5 from "../assets/juice5.jpg";
import img6 from "../assets/juice6.jpg";
import img7 from "../assets/juice7.jpg";
import img8 from "../assets/juice8.jpg";

function Beverage() {
  const items = [
    { img: img1, name: "Strawberry Juice" },
    { img: img2, name: "Frape" },
    { img: img3, name: "Boba drinks" },
    { img: img4, name: "Mint Mojito" },
    { img: img5, name: "Slushy"},
    { img: img6, name:"Smoothie"},
    { img: img7, name:"Hot Chocolate"},
    { img: img8, name:"Coffee"},
  ];

  return (
    <section className="beverage">
      <h6>Best For You</h6>
      <h2>Our Beverage</h2>
      <div className="grid">
        {items.map((item, index) => (
          <div className="card" key={index}>
            <img src={item.img} alt={item.name} />
            <h4>{item.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Beverage;