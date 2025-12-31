import Link from "next/link";

export default function Navbar() {
  return (
    <div className="flex flex-col gap-3">
      <Link href="/" className="text-red-500 text-lg">
        Home
      </Link>

      <Link href="/about" className="text-blue-500 text-lg">
        About
      </Link>

      <Link href="/contactus" className="text-green-500 text-lg">
        Contactus
      </Link>
    </div>
  );
}