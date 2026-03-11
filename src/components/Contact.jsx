import React from "react";

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="center-text">
        <h2>Contact Us</h2>
      </div>

      <form action="#">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email Address" required />
        <textarea cols="30" rows="10" placeholder="Write Your Message" required></textarea>
        <input type="submit" value="Send Message" className="btn" />
      </form>
    </section>
  );
};

export default Contact;
