export default function About() {
  return (
    <div className="min-h-screen bg-black text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 text-pink-500">
            About Tanvin
          </h1>

          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Tanvin Annie is a creative, kind-hearted, and ambitious girl
            who loves beauty, creativity, and positivity.
          </p>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Image */}
          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330"
              alt="Tanvin"
              className="rounded-3xl border border-pink-500 shadow-2xl w-full max-w-md"
            />
          </div>

          {/* Text */}
          <div>
            <h2 className="text-3xl font-bold mb-6">
              A Girl With Dreams ✨
            </h2>

            <p className="text-gray-400 leading-relaxed mb-6">
              She enjoys exploring new ideas, learning modern technology,
              and expressing creativity through design and inspiration.
            </p>

            <p className="text-gray-400 leading-relaxed mb-6">
              Her personality shines through kindness, confidence,
              and the ability to inspire people around her.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">
              
              <div className="bg-gray-900 p-5 rounded-2xl border border-gray-800">
                <h3 className="text-pink-400 font-semibold text-xl mb-2">
                  Creativity
                </h3>
                <p className="text-gray-400 text-sm">
                  Loves art and beautiful aesthetics.
                </p>
              </div>

              <div className="bg-gray-900 p-5 rounded-2xl border border-gray-800">
                <h3 className="text-pink-400 font-semibold text-xl mb-2">
                  Confidence
                </h3>
                <p className="text-gray-400 text-sm">
                  Strong mindset and positive energy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}