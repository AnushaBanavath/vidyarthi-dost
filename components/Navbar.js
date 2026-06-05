import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-6 bg-white border-b">
      <div className="font-black text-xl text-blue-600">
        VidyarthiDost.ai
      </div>

      <div className="space-x-8 text-sm font-bold uppercase text-gray-500">
        <Link href="/trends">Market Pulse</Link>
        <Link href="/analyze">Gap Analysis</Link> {/* ✅ FIXED */}
        <Link href="/tutor">AI Tutor</Link>
      </div>
    </nav>
  );
}