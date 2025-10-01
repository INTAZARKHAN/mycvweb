export default function ServicesPage() {
  const services = [
    {
      title: "Web Development",
      desc: "Building responsive and scalable websites tailored to client needs.",
      img: "/web.jpg",
    },
    {
      title: "UI/UX Design",
      desc: "Designing sleek, modern, and user-friendly interfaces for great experiences.",
      img: "/uiux.jpg",
    },
    {
      title: "E-Commerce Solutions",
      desc: "Creating online stores that drive conversions and boost business growth.",
      img: "/ecomm.jpg",
    },
    {
      title: "SEO Optimization",
      desc: "Enhancing search engine rankings and online visibility effectively.",
      img: "/seo.jpg",
    },
    {
      title: "Brand Strategy",
      desc: "Helping businesses build strong and lasting brand identities.",
      img: "/brand.jpg",
    },
    {
      title: "Digital Marketing",
      desc: "Crafting campaigns that maximize engagement and global reach.",
      img: "/digital.jpg",
    },
  ]

  return (
    <section className="py-16 px-6">
      <h1 className="text-5xl font-extrabold text-green-700 text-center mb-12">
        My <span className="text-gray-800">Services</span>
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {services.map((service, i) => (
          <div
            key={i}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 hover:shadow-2xl transition transform duration-300"
          >
            {/* Image Section */}
            <img
              src={service.img}
              alt={service.title}
              className="h-48 w-full object-cover"
            />

            {/* Content Section */}
            <div className="p-6 text-center">
              <h3 className="font-bold text-2xl text-green-700 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
