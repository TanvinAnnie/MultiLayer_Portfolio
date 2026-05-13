export default function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      desc: "A modern responsive portfolio design using React and Tailwind CSS.",
      img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    },
    {
      title: "Creative Design",
      desc: "Beautiful UI/UX focused design with modern animations.",
      img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    },
    {
      title: "Fashion Gallery",
      desc: "A stylish gallery website with elegant layouts.",
      img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-pink-500 mb-4">
            Projects
          </h1>

          <p className="text-gray-400 text-lg">
            Some beautiful and creative works ✨
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-3xl overflow-hidden border border-gray-800 hover:border-pink-500 hover:-translate-y-2 transition duration-300"
            >
              <img
                src={project.img}
                alt={project.title}
                className="h-60 w-full object-cover"
              />

              <div className="p-6">
                <h2 className="text-2xl font-bold mb-3">
                  {project.title}
                </h2>

                <p className="text-gray-400 mb-5">
                  {project.desc}
                </p>

                <button className="text-pink-400 hover:text-pink-300">
                  View Project →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}