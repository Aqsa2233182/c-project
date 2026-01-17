import Image from 'next/image';

export default function Home() {
  return (
    <div className="scroll-smooth">
      {/* Header + Navbar */}
      <header className="bg-blue-600 text-white p-4 fixed w-full z-10">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <h2 className="text-2xl font-bold">PIB AI Bureau</h2>
          <nav className="space-x-4">
            <a href="#home" className="hover:underline">Home</a>
            <a href="#about" className="hover:underline">About</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
        </div>
      </header>

      <main className="pt-24 max-w-4xl mx-auto">
        {/* Home Section */}
        <section id="home" className="text-center py-16">
          <Image
            src="/aqsa.jpeg"
            alt="PIB AI Bureau Logo"
            width={150}
            height={150}
            className="mx-auto"
          />
          <h1 className="text-4xl font-bold mt-4">Welcome to PIB AI Bureau</h1>
          <p className="mt-2 text-lg text-gray-700">
            We provide innovative AI-based solutions to help businesses grow.
          </p>

          {/* AI Features */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white shadow-md p-4 rounded hover:shadow-lg transition">
              <h3 className="font-bold text-xl mb-2">AI Automation</h3>
              <p className="text-gray-600">Automate your business processes efficiently.</p>
            </div>
            <div className="bg-white shadow-md p-4 rounded hover:shadow-lg transition">
              <h3 className="font-bold text-xl mb-2">AI Analytics</h3>
              <p className="text-gray-600">Get insights from your data with AI tools.</p>
            </div>
            <div className="bg-white shadow-md p-4 rounded hover:shadow-lg transition">
              <h3 className="font-bold text-xl mb-2">AI Solutions</h3>
              <p className="text-gray-600">Custom AI solutions for your business needs.</p>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 bg-gray-50">
          <h2 className="text-3xl font-bold mb-4">About PIB AI Bureau</h2>
          <p className="text-gray-700 mb-4">
            PIB AI Bureau is a leading AI technology company providing innovative solutions. 
            Our mission is to empower businesses using AI for smarter decisions.
          </p>
          <h3 className="text-2xl font-semibold mb-2">Our Vision</h3>
          <p className="text-gray-600 mb-4">
            To become a trusted global AI solutions provider that transforms industries.
          </p>
          <h3 className="text-2xl font-semibold mb-2">Our Mission</h3>
          <ul className="list-disc list-inside text-gray-600">
            <li>Deliver high-quality AI solutions tailored to client needs.</li>
            <li>Innovate continuously in AI research and applications.</li>
            <li>Provide training and support for AI adoption.</li>
          </ul>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16">
          <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
          <p className="text-gray-700 mb-2">Email: info@piabaibureau.com</p>
          <p className="text-gray-700 mb-4">Phone: +92 300 0000000</p>

          <form className="flex flex-col gap-3 max-w-md mx-auto">
            <input type="text" placeholder="Your Name" className="p-2 border rounded" />
            <input type="email" placeholder="Your Email" className="p-2 border rounded" />
            <textarea placeholder="Message" className="p-2 border rounded" rows={4}></textarea>
            <button className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
              Send Message
            </button>
          </form>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-blue-600 text-white text-center p-4 mt-6">
        <p>© 2026 PIB AI Bureau. All rights reserved.</p>
        <p>Email: info@piabaibureau.com | Phone: +92 300 0000000</p>
      </footer>
    </div>
  );
}
