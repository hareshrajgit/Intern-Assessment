export default function Footer() {
  return (
    <footer className="bg-black dark:bg-gray-950 text-white py-8">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h3 className="text-2xl font-bold mb-2">
          PixelCraft Studio
        </h3>

        <p className="text-gray-400 mb-4">
          Transforming ideas into impactful digital experiences.
        </p>

        <div className="flex justify-center gap-6 mb-4">
          <a
            href="#services"
            className="hover:text-indigo-400 transition"
          >
            Services
          </a>

          <a
            href="#portfolio"
            className="hover:text-indigo-400 transition"
          >
            Portfolio
          </a>

          <a
            href="#contact"
            className="hover:text-indigo-400 transition"
          >
            Contact
          </a>
        </div>

        <p className="text-sm text-gray-500">
          © 2026 PixelCraft Studio. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}