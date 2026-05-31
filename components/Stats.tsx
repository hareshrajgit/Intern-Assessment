export default function Stats() {
  return (
    <section className="py-16 bg-indigo-600 text-white">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <div>
          <h3 className="text-4xl font-bold">50+</h3>
          <p>Projects</p>
        </div>

        <div>
          <h3 className="text-4xl font-bold">30+</h3>
          <p>Clients</p>
        </div>

        <div>
          <h3 className="text-4xl font-bold">5+</h3>
          <p>Years Experience</p>
        </div>

        <div>
          <h3 className="text-4xl font-bold">98%</h3>
          <p>Client Satisfaction</p>
        </div>
      </div>
    </section>
  );
}