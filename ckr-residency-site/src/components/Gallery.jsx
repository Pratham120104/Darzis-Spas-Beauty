const images = [
  "https://res.cloudinary.com/diirjguvm/image/upload/q_auto/f_auto/v1780393965/unnamed_1_egakke.webp",
  "https://res.cloudinary.com/diirjguvm/image/upload/q_auto/f_auto/v1780393966/unnamed_2_v2sxij.webp",
  "https://res.cloudinary.com/diirjguvm/image/upload/q_auto/f_auto/v1780393966/unnamed_3_t41j7y.webp",
  "https://res.cloudinary.com/diirjguvm/image/upload/q_auto/f_auto/v1780393965/unnamed_4_x2yi6r.webp",
  "https://res.cloudinary.com/diirjguvm/image/upload/q_auto/f_auto/v1780393964/unnamed_bzzsfd.webp",
];

function Gallery() {
  return (
    <section id="gallery" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Our Spa
        </h2>

        <div className="grid md:grid-cols-3 gap-5">
          {images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt="Spa"
              className="w-full h-72 object-cover rounded-xl shadow-md"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;