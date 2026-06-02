function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/70 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo + Name */}
        <div className="flex items-center gap-3">
          <img
            src="https://res.cloudinary.com/dbm5zgvfc/image/upload/q_auto/f_auto/v1780402738/127665516_194655228922363_3592205261745069870_n_cvktyz.jpg"
            alt="Darzis Beauty & Spa"
            className="w-12 h-12 rounded-full object-cover border-2 border-pink-500"
          />

          <div>
            <h1 className="text-white font-bold text-lg md:text-xl">
              Darzis Beauty & Spa
            </h1>
            <p className="text-pink-300 text-xs">
              Habsiguda, Hyderabad
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="hidden md:flex gap-8 text-white font-medium">
          <a
            href="#about"
            className="hover:text-pink-400 transition"
          >
            About
          </a>

          <a
            href="#gallery"
            className="hover:text-pink-400 transition"
          >
            Gallery
          </a>

          <a
            href="#contact"
            className="hover:text-pink-400 transition"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;