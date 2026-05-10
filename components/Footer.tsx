import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-charcoal border-t-2 border-amber/20">
      <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-white/60 text-xs">
          © 2026 WGI Marketing. All rights reserved. · Ottawa, Ontario
        </p>
        <div className="flex items-center gap-5">
          <Link href="/terms" className="text-white/60 text-xs hover:text-white transition-colors duration-200">
            Terms of Service
          </Link>
          <Link href="/privacy" className="text-white/60 text-xs hover:text-white transition-colors duration-200">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
