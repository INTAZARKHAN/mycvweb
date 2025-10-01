export default function AboutPage() {
  return (
    <section className="py-16 px-6 text-center bg-gradient-to-b from-white via-gray-50 to-green-50 rounded-xl shadow-lg">
      {/* Heading */}
      <h1 className="text-5xl font-extrabold text-green-700 mb-6 tracking-wide">
        About <span className="text-gray-800">Me</span>
      </h1>

      {/* Intro Line */}
      <p className="text-xl text-gray-600 italic mb-10 max-w-3xl mx-auto">
        "Crafting digital experiences that inspire, innovate, and leave a lasting impact."
      </p>

      {/* Content Grid */}
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10 text-left">
        {/* Left Block */}
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition">
          <h2 className="text-2xl font-semibold text-green-700 mb-4">
            Who I Am
          </h2>
          <p className="text-gray-700 leading-relaxed">
            I’m <span className="font-bold">Intazar Khan</span>, a passionate developer
            driven by curiosity and creativity. My mission is to transform ideas
            into digital realities that speak innovation and quality.
          </p>
        </div>

        {/* Right Block */}
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition">
          <h2 className="text-2xl font-semibold text-green-700 mb-4">
            What I Do
          </h2>
          <p className="text-gray-700 leading-relaxed">
            With expertise in <span className="font-bold">Next.js, TypeScript</span> and{" "}
            <span className="font-bold">Tailwind CSS</span>, I design scalable,
            modern, and creative solutions that empower businesses to grow and
            compete globally.
          </p>
        </div>
      </div>
    </section>
  )
}
