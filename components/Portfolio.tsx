import Image from "next/image";

const projects = [
  {
    title: "Smart Project Planning & Tracking Website",
    image: "/project1.jpg",
  },
  {
    title: "AI-Based Cyber Threat Detection System",
    image: "/project2.jpg",
  },
  {
    title: "Employee Performance Analytics Dashboard",
    image: "/project3.jpg",
  },
];

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="py-20 px-6 md:px-12 bg-white dark:bg-gray-950 dark:text-white"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">
          Our Portfolio
        </h2>

        <p className="text-center text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto">
          Explore some of our recent projects that showcase creativity,
          innovation, and exceptional digital experiences.
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group overflow-hidden rounded-2xl shadow-lg bg-white dark:bg-gray-800 hover:shadow-2xl transition duration-300"
            >
              <div className="overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={400}
                  className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-5">
                <h3 className="text-xl font-semibold mb-2">
                  {project.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  A creative digital solution designed to deliver
                  engaging user experiences and strong business results.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}