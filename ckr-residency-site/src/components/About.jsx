const features = [
  "Professional Therapists",
  "Steam Bath Facility",
  "Hygienic Environment",
  "Affordable Rates",
  "Relaxing Ambience",
  "Trusted by 500+ Customers",
];

function About() {
  return (
    <section id="about" className="py-20 bg-pink-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Why Choose Darzis?
        </h2>

        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
          Darzis Beauty & Spa provides a relaxing wellness experience with
          trained therapists, steam bath facilities, and a hygienic
          environment designed to help you unwind and recharge.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((item) => (
            <div
              key={item}
              className="bg-white p-6 rounded-xl shadow-sm text-center"
            >
              <h3 className="font-semibold text-lg">{item}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;