import { FaInstagram, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="w-full bg-[#111827] text-white"
    >
      <div className="max-w-7xl mx-auto px-6 py-16">
        <footer className="flex flex-col">

          <div>
            <h2 className="text-3xl font-bold mb-10">
              Darzis Beauty & Spa
            </h2>

            <div className="flex flex-col md:flex-row md:justify-between gap-12">

              {/* About */}
              <div className="md:w-1/3">
                <h3 className="font-bold text-lg mb-3">
                  Relax • Rejuvenate • Refresh
                </h3>

                <p className="text-gray-300 leading-relaxed">
                  Darzis Beauty & Spa offers a relaxing wellness experience
                  with professional therapists, steam bath facilities,
                  hygienic spa treatments, and a calming atmosphere designed
                  to help you unwind and recharge.
                </p>

                <div className="mt-5">
                  <span className="bg-pink-600 px-4 py-2 rounded-full text-sm">
                    ⭐ 4.5 Rating • 514 Reviews
                  </span>
                </div>
              </div>

              {/* Contact Details */}
              <div>
                <h3 className="font-bold mb-4 text-lg">
                  Contact Us
                </h3>

                <div className="space-y-4 text-gray-300">

                  <div className="flex items-start gap-3">
                    <FaPhoneAlt className="mt-1" />
                    <a href="tel:9700309923">
                      +91 97003 09923
                    </a>
                  </div>

                  <div className="flex items-start gap-3">
                    <FaMapMarkerAlt className="mt-1" />
                    <p>
                      4-7-66/A, Flat #GB,
                      <br />
                      CKR Residency,
                      <br />
                      Habsiguda,
                      <br />
                      Hyderabad, Telangana 500007
                    </p>
                  </div>

                </div>
              </div>

              {/* Hours + Socials */}
              <div>
                <h3 className="font-bold mb-4 text-lg">
                  Opening Hours
                </h3>

                <div className="text-gray-300 space-y-2">
                  <p>Monday - Saturday</p>
                  <p>10:00 AM - 8:30 PM</p>

                  <div className="pt-3">
                    <p>Sunday</p>
                    <p>9:00 AM - 8:30 PM</p>
                  </div>
                </div>

                <div className="flex gap-4 mt-6 text-2xl">

                  <a
                    href="https://www.instagram.com/darzisspa/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-pink-400 transition"
                  >
                    <FaInstagram />
                  </a>

                </div>
              </div>

            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mt-12">

            <a
              href="tel:9700309923"
              className="bg-pink-600 hover:bg-pink-700 px-6 py-3 rounded-lg transition"
            >
              Call Now
            </a>

            <a
              href="https://maps.google.com/?q=Darzis+Beauty+Spa+Habsiguda"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition"
            >
              Get Directions
            </a>

            <a
              href="https://www.instagram.com/darzisspa/"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-pink-500 text-pink-400 px-6 py-3 rounded-lg hover:bg-pink-600 hover:text-white transition"
            >
              Follow on Instagram
            </a>

            <iframe
  title="map"
  src="https://maps.google.com/maps?q=Darzis%20Beauty%20Spa%20Habsiguda&t=&z=15&ie=UTF8&iwloc=&output=embed"
  className="w-full h-80 rounded-xl mt-10"
></iframe>

          </div>

          {/* Bottom */}
          <div className="border-t border-white/20 mt-12 pt-6 text-center text-sm text-gray-400">
            © 2026 Darzis Beauty & Spa. All Rights Reserved.
          </div>

        </footer>
      </div>
    </section>
  );
}

export default Contact;