import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-5 bg-white dark:bg-gray-900 dark:text-white shadow sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-indigo-600">
        PixelCraft
      </h1>

      <div className="flex items-center gap-6">
        <ul className="hidden md:flex gap-6">
          <li>
            <a href="#services">Services</a>
          </li>

          <li>
            <a href="#portfolio">Portfolio</a>
          </li>

          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>

        <ThemeToggle />
      </div>
    </nav>
  );
}