export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white relative overflow-hidden">
      <div className="absolute w-96 h-96 bg-white/10 rounded-full blur-3xl top-10 left-10"></div>
      <div className="absolute w-96 h-96 bg-pink-300/20 rounded-full blur-3xl bottom-10 right-10"></div>

      <div className="text-center z-10 px-6">
        <span className="bg-white/20 px-4 py-2 rounded-full text-sm">
          Creative Design Agency
        </span>

        <h1 className="text-6xl md:text-7xl font-bold mt-6">
          PixelCraft Studio
        </h1>

        <p className="mt-6 text-xl max-w-2xl mx-auto">
          We design beautiful digital experiences that help brands
          grow and connect with their audience.
        </p>

        <div className="mt-8 flex gap-4 justify-center">
          <a
            href="#portfolio"
            className="bg-white text-indigo-600 px-8 py-3 rounded-full font-semibold hover:scale-105 transition"
          >
            View Work
          </a>

          <a
            href="#contact"
            className="border border-white px-8 py-3 rounded-full hover:bg-white hover:text-indigo-600 transition"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}