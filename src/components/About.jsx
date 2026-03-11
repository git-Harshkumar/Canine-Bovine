import React from "react";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-img">
        <img src="images/about.jpg" alt="About" />
      </div>

      <div className="about-text">
        <h2>About Us</h2>
        <p>
          We have been taking care of dogs for over 10 years. Our experienced
          team provides high-quality grooming and daycare services.
        </p>
        <a href="#services" className="btn">Our Services</a>
      </div>
    </section>
  );
};

export default About;
