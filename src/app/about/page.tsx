"use client";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-gradient-to-br from-slate-950 via-gray-900 to-black text-white px-6 py-20 flex justify-center">
            <div className="max-w-3xl space-y-10">

                <h1 className="text-4xl font-bold text-center">
                    About Safety Intelligence Platform
                </h1>

                <p className="text-gray-300 text-lg leading-relaxed">
                    The Safety Intelligence Platform is a community-driven system
                    designed to improve public safety by allowing people to share
                    and access safety information about vehicles.
                </p>

                <p className="text-gray-300 leading-relaxed">
                    Before riding in a vehicle, users can search the vehicle number
                    to view safety insights collected from community reports.
                    These reports help people make more informed decisions and
                    encourage safer driving behavior.
                </p>

                <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 space-y-4">
                    <h2 className="text-xl font-semibold">
                        How It Works
                    </h2>

                    <ul className="list-disc list-inside text-gray-300 space-y-2">
                        <li>Users search a vehicle number plate.</li>
                        <li>The system shows community safety reports.</li>
                        <li>A safety score is calculated based on reports.</li>
                        <li>Users can submit new incident reports after a ride.</li>
                    </ul>
                </div>

                <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 space-y-4">
                    <h2 className="text-xl font-semibold">
                        Our Mission
                    </h2>

                    <p className="text-gray-300">
                        Our goal is to create a transparent safety intelligence layer
                        for transportation. By sharing experiences, communities can
                        help each other avoid unsafe situations and promote
                        responsible behavior on the road.
                    </p>
                </div>

                <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 space-y-4">
                    <h2 className="text-xl font-semibold">
                        Important Disclaimer
                    </h2>

                    <p className="text-gray-400 text-sm leading-relaxed">
                        Reports displayed on this platform are community submissions
                        and may not be independently verified. The platform provides
                        safety insights for informational purposes only. Users should
                        always exercise personal judgment and caution.
                    </p>
                </div>

            </div>
        </main>
    );
}