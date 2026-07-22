import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex gap-6 p-4 bg-blue-600 text-white">
      <Link href="/home">Home</Link>
      <Link href="/team">Team</Link>
      <Link href="/events">Events</Link>
      <Link href="/resources">Resources</Link>
      <Link href="/results">Results</Link>
    </nav>
  );
}