import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-5xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">
        <p>
          <span className="font-semibold text-gray-700">WGI Marketing</span>
          {" · "}Ottawa, Ontario
        </p>
        <div className="flex gap-5">
          <Link href="/privacy" className="hover:text-gray-800 transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-gray-800 transition-colors">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
