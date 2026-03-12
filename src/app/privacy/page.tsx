export default function PrivacyPage() {
    return (
        <main className="min-h-screen bg-gradient-to-br from-slate-950 via-gray-900 to-black text-white px-6 py-20 flex justify-center">
            <div className="max-w-3xl space-y-8">

                <h1 className="text-4xl font-bold text-center">
                    Privacy Policy
                </h1>

                <p className="text-gray-300">
                    SafetyIntel respects your privacy. This platform only collects
                    information necessary to provide safety insights about vehicles.
                </p>

                <h2 className="text-xl font-semibold">Information We Collect</h2>
                <p className="text-gray-300">
                    When submitting a report, the system stores the vehicle number,
                    report category, severity, optional description, and a device
                    fingerprint used to prevent spam or abuse.
                </p>

                <h2 className="text-xl font-semibold">How Data Is Used</h2>
                <p className="text-gray-300">
                    The collected data helps generate safety scores for vehicles
                    and provides safety intelligence to other users.
                </p>

                <h2 className="text-xl font-semibold">Data Protection</h2>
                <p className="text-gray-300">
                    We do not collect personal identity information unless
                    explicitly provided. All reports are anonymized.
                </p>

            </div>
        </main>
    );
}