import React from "react";

const Services = () => {
  return (
    <section className="services" id="services">
      <div className="center-text">
        <h2>Our Services</h2>
      </div>

      <div className="services-content">
        <div className="box">
          <img src="images/grooming.jpg" alt="Grooming" />
          <h3>Dog Grooming</h3>
          <p>Professional grooming services for all breeds.</p>
        </div>

        <div className="box">
          <img src="images/daycare.jpg" alt="Daycare" />
          <h3>Daycare</h3>
          <p>Fun and safe daycare environment for your pets.</p>
        </div>

        <div className="box">
          <img src="images/training.jpg" alt="Training" />
          <h3>Dog Training</h3>
          <p>Expert training sessions to improve your dog’s behavior.</p>
        </div>
      </div>
    </section>
  );
};

export default Services;
