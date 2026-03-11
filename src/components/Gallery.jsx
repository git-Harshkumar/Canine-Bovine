import dog1 from "../assets/dog1.jpg";
const Gallery = () => {
  const sectionStyle = {
    backgroundImage: `url(${dog1})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };

  return (
    <section className="gallery" id="gallery" style={sectionStyle}>
      {/* dark overlay so text is readable */}
      <div className="gallery-overlay" />
      <div className="center-text">
        <h2>Gallery</h2>
      </div>
      <div className="gallery-content">
        {/* first image used as background; show other gallery images */}
        <img src="images/gallery2.jpg" alt="Gallery2" />
        <img src="images/gallery3.jpg" alt="Gallery3" />
        <img src="images/gallery4.jpg" alt="Gallery4" />
      </div>
    </section>
  );
};

export default Gallery;
