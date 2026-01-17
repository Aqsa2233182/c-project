import Navbar from './Navbar';

export default function Header() {
  return (
    <header className="bg-blue-600 text-white p-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <h2 className="text-2xl font-bold">PIB AI Bureau</h2>
        <Navbar />
      </div>
    </header>
  );
}
