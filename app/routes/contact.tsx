export default function Contact() {
  return (
    <div className="min-h-screen bg-black text-white py-20 px-6">
      <div className="max-w-5xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-pink-500 mb-4">
            Contact
          </h1>

          <p className="text-gray-400 text-lg">
            Let’s connect and create something beautiful 💖
          </p>
        </div>

        {/* Contact Box */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Side */}
          <div>
            <h2 className="text-3xl font-bold mb-6">
              Get In Touch
            </h2>

            <p className="text-gray-400 leading-relaxed mb-8">
              Feel free to send a message for collaboration,
              friendship, or just to say hello ✨
            </p>

            <div className="space-y-4">
              
              <div className="bg-gray-900 p-5 rounded-2xl border border-gray-800">
                <h3 className="text-pink-400 font-semibold">
                  Email
                </h3>

                <p className="text-gray-400">
                  tanvinannie912@example.com
                </p>
              </div>

              <div className="bg-gray-900 p-5 rounded-2xl border border-gray-800">
                <h3 className="text-pink-400 font-semibold">
                  Instagram
                </h3>

                <p className="text-gray-400">
                  @tanvin_annie
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-gray-900 p-8 rounded-3xl border border-gray-800">
            
            <form className="space-y-5">
              
              <div>
                <label className="block mb-2 text-gray-300">
                  Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full bg-black border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-pink-500"
                />
              </div>

              <div>
                <label className="block mb-2 text-gray-300">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-black border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-pink-500"
                />
              </div>

              <div>
                <label className="block mb-2 text-gray-300">
                  Message
                </label>

                <textarea
                  rows={5}
                  placeholder="Write your message..."
                  className="w-full bg-black border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-pink-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-pink-600 hover:bg-pink-700 py-3 rounded-xl font-semibold transition duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}