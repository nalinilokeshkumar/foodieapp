// import React from "react";


import React, { useState } from "react";

function Deals() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Entered Email: " + email);
    setEmail("");
  };

  return (
    <section className="deals">
      <div className="deal-circle"> 
        <h4>30% offer for juice</h4>
        <h3>Big Deals of the Week</h3>
        <p>Us percipit urbanitas referrentur ea.<br/> Mei at numquam molestiae
intellegam. <br/>Ansed dictas accumsan.
</p>

        {/* Email Form */}
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          /><br/>
          <button type="submit">Subscribe</button>
        </form>

      </div>
    </section>
  );
}

export default Deals;