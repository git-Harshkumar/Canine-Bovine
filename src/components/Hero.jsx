import React from "react";

const Hero = () => {
  return (
    <section className="home" id="home">
      <div className="home-text">
        <h1>
          We care <br /> <span>Your dogs</span>
        </h1>
        <p>
          We are professionals in dog grooming, boarding, daycare and training.
        </p>
        <a href="#about" className="btn">Discover More</a>
      </div>
    </section>
  );
};

export default Hero;
