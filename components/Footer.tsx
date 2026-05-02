import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-deep border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 bg-brand-light rounded-full" />
            <div className="w-2 h-2 bg-brand-mid rounded-full" />
            <div className="w-2 h-2 bg-brand-light rounded-full" />
          </div>
          <span className="font-semibold text-white">WGI Marketing</span>
        </div>
        <p className="text-sm text-blue-200">© 2026 WGI Marketing · Ottawa, Ontario</p>
        <p className="text-sm text-blue-200/60 mt-1">
          Helping Ottawa businesses navigate Meta advertising with clarity
        </p>
        <div className="flex gap-6 justify-center mt-4">
          <Link href="/privacy" className="text-sm text-blue-200/80 hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="text-sm text-blue-200/80 hover:text-white transition-colors">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
