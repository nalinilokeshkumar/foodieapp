import React from "react";
import upcoming from "../assets/upcoming.jpg";

function Upcoming() {
  return (
    <section className="upcoming">
      <div className="upcoming-content">
        <div className="upcoming-text">
          <h2>Upcoming Our Beverage</h2>
          <p>
            Try our new refreshing summer drinks made with fresh fruits
            and natural ingredients.<br/>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, 
            <br/>sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. <br/>
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi<br/>
             ut aliquip ex ea commodo consequat.
          </p><br/><br/>
          <button>View More</button>
        </div>

        <div className="upcoming-img">
          <img src={upcoming} alt="Upcoming Drink" />
        </div>
      </div>
    </section>
  );
}

export default Upcoming;