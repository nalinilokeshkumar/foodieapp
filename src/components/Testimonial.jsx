import React from "react";
import user from "../assets/user.jpg";

function Testimonial() {
  return (
    <section className="testimonial">
      <h6>Testimonial</h6>
      <h2>What People Say</h2>

      <div className="testimonial-card">
        <img src={user} alt="User" />
        <p>
          “Absolutely love their fresh smoothies! The taste is natural
          and refreshing. Highly recommended.”
        </p>
        <h4>- Happy Customer</h4>
      </div>
    </section>
  );
}

export default Testimonial;