export default function PortfolioPage() {
  const projects = [
    {
      title: "Bakery Website",
      desc: "Doubled website traffic for a local bakery by redesigning and optimizing the website.",
      img: "/bakery.jpg",
      link: "#",
    },
    {
      title: "Law Firm SEO",
      desc: "Achieved top Google ranking for a regional law firm, boosting their visibility.",
      img: "/law.jpg",
      link: "#",
    },
    {
      title: "E-Commerce Platform",
      desc: "Boosted sales by 40% with a custom-built e-commerce platform tailored for local retailers.",
      img: "/ecommerce.jpg",
      link: "#",
    },
    {
      title: "Brand Strategy Campaign",
      desc: "Developed a complete brand strategy for a startup, establishing a strong market identity.",
      img: "/brand.jpg",
      link: "#",
    },
  ]

  return (
    <section className="py-16 px-6">
      <h1 className="text-5xl font-extrabold text-green-700 text-center mb-12">
        My <span className="text-gray-800">Portfolio</span>
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {projects.map((project, i) => (
          <div
            key={i}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 hover:shadow-2xl transition transform duration-300"
          >
            {/* Project Image */}
            <img
              src={project.img}
              alt={project.title}
              className="h-48 w-full object-cover"
            />

            {/* Project Details */}
            <div className="p-6">
              <h3 className="font-bold text-2xl text-green-700 mb-3">
                {project.title}
              </h3>
              <p className="text-gray-600 mb-4">{project.desc}</p>
              <a
                href={project.link}
                className="inline-block bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition"
              >
                Learn More
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
