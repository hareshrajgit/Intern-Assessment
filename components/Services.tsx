const services = [
  {
    title: "UI/UX Design",
    desc: "User-centered design solutions.",
    icon: "🎨",
  },
  {
    title: "Web Development",
    desc: "Responsive web applications.",
    icon: "💻",
  },
  {
    title: "Branding",
    desc: "Building strong brand identities.",
    icon: "🚀",
  },
  {
    title: "Marketing",
    desc: "Growing digital presence.",
    icon: "📈",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-20 px-8 bg-gray-50 dark:bg-gray-900 dark:text-white"
    >
      <h2 className="text-4xl text-center font-bold mb-10">
        Our Services
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service) => (
          <div
            key={service.title}
            className="p-6 shadow rounded-lg bg-white dark:bg-gray-800"
          >
            <div className="text-4xl">
              {service.icon}
            </div>

            <h3 className="text-xl font-bold mt-4">
              {service.title}
            </h3>

            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}