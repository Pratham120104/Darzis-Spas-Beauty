const heroImage =
  "https://res.cloudinary.com/diirjguvm/image/upload/q_auto/f_auto/v1780393966/unnamed_3_t41j7y.webp";

function Hero() {
  return (
    <section className="relative h-screen">
      <img
        src={heroImage}
        alt="Darzis Beauty Spa"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative h-full flex items-center justify-center text-center px-6">
        <div>
          <p className="text-pink-300 text-lg mb-4">
            ⭐ 4.5 Rating • 514 Reviews
          </p>

          <h1 className="text-white text-5xl md:text-7xl font-bold">
            Darzis Beauty & Spa
          </h1>

          <p className="text-gray-200 mt-6 text-lg md:text-xl">
            Relax • Rejuvenate • Refresh
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <a
              href="tel:9700309923"
              className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-lg"
            >
              Call Now
            </a>

            <a
              href="#contact"
              className="border border-white text-white px-6 py-3 rounded-lg"
            >
              Visit Us
            </a>

            <a
  href="https://wa.me/919700309923"
  target="_blank"
  rel="noreferrer"
  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
>
  WhatsApp
</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;