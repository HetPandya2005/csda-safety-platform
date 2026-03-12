export default function TermsPage() {
    return (
        <main className="min-h-screen bg-gradient-to-br from-slate-950 via-gray-900 to-black text-white px-6 py-20 flex justify-center">
            <div className="max-w-3xl space-y-8">

                <h1 className="text-4xl font-bold text-center">
                    Terms of Service
                </h1>

                <p className="text-gray-300">
                    By using SafetyIntel, you agree to submit accurate information
                    and use the platform responsibly.
                </p>

                <h2 className="text-xl font-semibold">Community Reports</h2>
                <p className="text-gray-300">
                    All safety reports are community submissions and may not be
                    independently verified.
                </p>

                <h2 className="text-xl font-semibold">Responsible Use</h2>
                <p className="text-gray-300">
                    Users should not submit false reports or misuse the platform
                    to target individuals.
                </p>

                <h2 className="text-xl font-semibold">Limitation of Liability</h2>
                <p className="text-gray-300">
                    SafetyIntel provides safety insights for informational purposes
                    only. Users should exercise their own judgment.
                </p>

            </div>
        </main>
    );
}