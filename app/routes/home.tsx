export default function Home() {
  return (
    <div className="text-white bg-black">
      
      {/* Hero Section */}
      <section className="min-h-[85vh] flex items-center">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Side */}
          <div>
            <p className="text-pink-400 text-lg mb-4 tracking-wide">
              Welcome To My World ✨
            </p>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Hello!This is <br />
              <span className="text-pink-500">
                Tanvin Annie
              </span>
            </h1>

            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              A passionate dreamer, creator, and future developer.
              I love beautiful designs, creative ideas, and building
              amazing experiences on the web.
            </p>

            <div className="flex gap-4">
              <button className="bg-pink-600 hover:bg-pink-700 px-7 py-3 rounded-2xl font-semibold transition duration-300">
                About Me
              </button>

              <button className="border border-pink-500 hover:bg-pink-500 px-7 py-3 rounded-2xl font-semibold transition duration-300">
                Contact
              </button>
            </div>
          </div>

          {/* Right Side Image */}
          <div className="flex justify-center">
            <div className="relative">
              
              {/* Glow */}
              <div className="absolute inset-0 bg-pink-500 opacity-20 blur-3xl rounded-full"></div>

              {/* Image */}
              <img
                src="https://i.ibb.co/f1Y0Q6T/girl.png"
                alt="Tanvin"
                className="relative w-[320px] md:w-[430px] rounded-[40px] border border-pink-500 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              About Tanvin
            </h2>

            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              A simple girl with big dreams, positive energy,
              and a beautiful heart. Passionate about learning,
              creativity, and inspiring others.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            
            {[
              {
                title: "Creative",
                desc: "Loves art, design, and creative thinking.",
              },
              {
                title: "Friendly",
                desc: "Kind-hearted and always supportive.",
              },
              {
                title: "Dreamer",
                desc: "Believes in achieving goals and success.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-gray-900 border border-gray-800 rounded-3xl p-8 hover:border-pink-500 hover:-translate-y-2 transition duration-300"
              >
                <h3 className="text-2xl font-semibold mb-4 text-pink-400">
                  {item.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          
          <h2 className="text-4xl font-bold text-center mb-16">
            Beautiful Moments 📸
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            
            {[
              "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
              "https://images.unsplash.com/photo-1517841905240-472988babdf9",
              "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
            ].map((img, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-3xl border border-gray-800 hover:border-pink-500 transition duration-300"
              >
                <img
                  src={img}
                  alt="gallery"
                  className="w-full h-[400px] object-cover hover:scale-110 transition duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          
          <div className="bg-gradient-to-r from-pink-600 to-rose-600 rounded-[40px] p-12 text-center shadow-2xl">
            
            <h2 className="text-4xl font-bold mb-6">
              “Stay kind, stay beautiful, stay yourself.”
            </h2>

            <p className="text-lg text-pink-100">
              — Tanvin Annie 💖
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}