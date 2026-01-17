import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="space-x-4">
      <Link href="/" className="hover:underline">Home</Link>
      <Link href="/about" className="hover:underline">About</Link>
      <Link href="/contact" className="hover:underline">Contact</Link>
    </nav>
  );
}
