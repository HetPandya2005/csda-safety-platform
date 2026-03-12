"use client";

import Link from "next/link";

export function Header() {
    return (
        <header className="bg-white text-black px-6 py-4 shadow-sm">

            <div className="flex items-center justify-between">

                {/* Left Side */}
                <div className="flex items-center gap-8">

                    {/* Logo */}
                    <Link
                        href="/"
                        className="flex items-center gap-2 font-bold text-lg hover:opacity-80 transition"
                    >
                        🛡 SafetyIntel
                    </Link>

                    <Link href="/about" className="hover:text-red-500">
                        About Us
                    </Link>

                </div>

                {/* Right Side */}
                <div className="flex items-center gap-6">

                    <Link
                        href="/"
                        className="text-sm font-medium hover:underline"
                    >
                        Search Vehicle
                    </Link>

                    <Link
                        href="/report"
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md font-semibold transition"
                    >
                        Report Incident
                    </Link>

                </div>

            </div>

        </header>
    );
}