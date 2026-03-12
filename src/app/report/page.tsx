"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Severity = "LOW" | "MEDIUM" | "HIGH";
type ReportCategory =
    | "UNSAFE_DRIVING"
    | "ROADRAGE"
    | "DRUNKDRIVING"
    | "OVERSPEEDING"
    | "OVERCHARGING"
    | "MISBEHAVIOR"
    | "OTHER";


export default function ReportPage() {
    const router = useRouter();

    const [plate, setPlate] = useState("");
    const [severity, setSeverity] = useState<Severity>("MEDIUM");
    const [category, setCategory] =
        useState<ReportCategory>("UNSAFE_DRIVING");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!plate) {
            setError("Vehicle number is required.");
            return;
        }

        try {
            setLoading(true);
            setError("");
            setSuccess("");

            const res = await fetch("/api/test-report", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    vehiclePlate: plate,
                    severity,
                    category,
                    description,
                    deviceFingerprint: "web-client",
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Failed to submit report");
            }

            setSuccess("Report submitted successfully.");

            // Redirect after short delay
            setTimeout(() => {
                router.push(`/?plate=${plate}`);
            }, 1500);

        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white flex items-center justify-center px-6">
            <div className="w-full max-w-2xl bg-slate-900/70 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-slate-800">

                <h1 className="text-3xl font-bold mb-6 text-center">
                    Report Incident
                </h1>

                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Plate */}
                    <div>
                        <label className="block mb-2 text-sm text-gray-400">
                            Vehicle Number
                        </label>
                        <input
                            value={plate}
                            onChange={(e) => setPlate(e.target.value)}
                            placeholder="e.g. GJ01AB1234"
                            className="w-full px-4 py-3 rounded-lg bg-white text-black focus:outline-none focus:ring-2 focus:ring-red-500"
                        />
                    </div>

                    {/* Severity */}
                    <div>
                        <label className="block mb-2 text-sm text-gray-400">
                            Severity
                        </label>
                        <select
                            value={severity}
                            onChange={(e) =>
                                setSeverity(e.target.value as Severity)
                            }
                            className="w-full px-4 py-3 rounded-lg bg-white text-black"
                        >
                            <option value="LOW">LOW</option>
                            <option value="MEDIUM">MEDIUM</option>
                            <option value="HIGH">HIGH</option>
                        </select>
                    </div>

                    {/* Category */}
                    <div>
                        <label className="block mb-2 text-sm text-gray-400">
                            Category
                        </label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value as ReportCategory)}
                            className="w-full p-3 rounded-md bg-white text-black"
                        >
                            <option value="UNSAFE_DRIVING">Unsafe Driving</option>
                            <option value="ROADRAGE">Road Rage</option>
                            <option value="DRUNKDRIVING">Drunk Driving</option>
                            <option value="OVERSPEEDING">Overspeeding</option>
                            <option value="OVERCHARGING">Overcharging</option>
                            <option value="MISBEHAVIOR">Misbehavior</option>
                            <option value="OTHER">Other</option>
                        </select>


                    </div>

                    {/* Description */}
                    <div>
                        <label className="block mb-2 text-sm text-gray-400">
                            Description (Optional)
                        </label>
                        <textarea
                            value={description}
                            onChange={(e) =>
                                setDescription(e.target.value)
                            }
                            rows={4}
                            className="w-full px-4 py-3 rounded-lg bg-white text-black"
                            placeholder="Add details about the incident..."
                        />
                    </div>

                    {/* Error */}
                    {error && (
                        <p className="text-red-500 text-sm">{error}</p>
                    )}

                    {/* Success */}
                    {success && (
                        <div className="bg-green-900/40 border border-green-700 p-3 rounded-lg text-center animate-fade-in">
                            {success}
                        </div>
                    )}


                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-lg font-semibold transition disabled:opacity-50"
                    >
                        {loading ? "Submitting..." : "Submit Report"}
                    </button>

                </form>
            </div>
        </main>
    );
}
