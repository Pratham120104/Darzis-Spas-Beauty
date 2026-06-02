const features = [
  "Professional Therapists",
  "Steam Bath Facility",
  "Hygienic Environment",
  "Affordable Rates",
  "Relaxing Ambience",
  "Trusted by 500+ Customers",
];

const bgImages = [
  "https://res.cloudinary.com/dbm5zgvfc/image/upload/q_auto/f_auto/v1780403527/pexels-kampus-8790292_uilavs.jpg",
  "https://res.cloudinary.com/dbm5zgvfc/image/upload/q_auto/f_auto/v1780403527/pexels-castorlystock-3610006_yqigqe.jpg",
  "https://res.cloudinary.com/dbm5zgvfc/image/upload/q_auto/f_auto/v1780403525/pexels-jonathanborba-19666205_cgnudu.jpg",
];

function About() {
  return (
    <section
      id="about"
      className="py-24 bg-gradient-to-b from-pink-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-pink-600 font-semibold tracking-wider uppercase">
            Wellness & Relaxation
          </span>

          <h2 className="text-4xl md:text-6xl font-bold mt-4 mb-6">
            Why Choose Darzis?
          </h2>

          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Darzis Beauty & Spa provides a relaxing wellness experience
            with trained therapists, steam bath facilities, and a hygienic
            environment designed to help you unwind, rejuvenate and feel
            your absolute best.
          </p>
        </div>

        {/* Lifestyle Images */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {bgImages.map((img, index) => (
            <div
              key={index}
              className="
                overflow-hidden
                rounded-3xl
                shadow-xl
                group
              "
            >
              <img
                src={img}
                alt="Spa Experience"
                className="
                  h-80
                  w-full
                  object-cover
                  transition
                  duration-500
                  group-hover:scale-110
                "
              />
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((item) => (
            <div
              key={item}
              className="
                bg-white
                p-8
                rounded-2xl
                shadow-lg
                border
                border-pink-100
                hover:-translate-y-2
                hover:shadow-2xl
                transition
                duration-300
                text-center
              "
            >
              <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-pink-100 flex items-center justify-center">
                ✨
              </div>

              <h3 className="font-semibold text-xl text-gray-800">
                {item}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default About;