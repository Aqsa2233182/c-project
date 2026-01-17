export default function Contact() {
  return (
    <div className="max-w-md mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>

      <p className="text-gray-700 mb-2">Email: aq2655194@gamil.com</p>
      <p className="text-gray-700 mb-4">Phone: +92 3472655194</p>

      <form className="flex flex-col gap-3">
        <input 
          type="text" 
          placeholder="Your Name" 
          className="p-2 border rounded" 
        />
        <input 
          type="email" 
          placeholder="Your Email" 
          className="p-2 border rounded" 
        />
        <textarea 
          placeholder="Message" 
          className="p-2 border rounded" 
          rows={4}
        ></textarea>
        <button 
          type="submit" 
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
