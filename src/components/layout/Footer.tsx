import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-white text-gray-700 px-6 py-6 border-t border-gray-200">
            <div className="max-w-6xl mx-auto flex justify-between items-center text-sm">

                {/* Left Side */}
                <p>
                    © 2026 Safety Intelligence Platform. Built for safer roads.
                </p>

                {/* Right Side Links */}
                <div className="flex gap-6">
                    <Link href="/privacy" className="hover:text-red-500 transition">
                        Privacy Policy
                    </Link>

                    <Link href="/terms" className="hover:text-red-500 transition">
                        Terms of Service
                    </Link>
                </div>

            </div>
        </footer>
    );
}