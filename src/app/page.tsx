"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

interface Report {
  id: string;
  severity: string;
  category: string;
  description?: string;
  createdAt: string;

}

interface Vehicle {
  id: string;
  plateNumber: string;
  riskScore: number;
  safetyLevel: "GREEN" | "YELLOW" | "RED";
  reportCount: number;
  reports: Report[];
}

export default function Home() {
  const [plate, setPlate] = useState("");
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [displayScore, setDisplayScore] = useState(0);

  const searchParams = useSearchParams();

  /* Safety Tips */

  const safetyTips = [
    "Share your ride details with a trusted contact.",
    "Note the vehicle number before starting the ride.",
    "Keep your personal belongings within sight.",
    "Avoid sharing personal information with drivers.",
    "Trust your instincts if something feels unsafe.",
    "Sit where you feel most comfortable during the ride.",
    "Keep emergency contacts easily accessible.",
  ];

  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const [tipVisible, setTipVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setTipVisible(false);

      setTimeout(() => {
        setCurrentTipIndex((prev) =>
          prev === safetyTips.length - 1 ? 0 : prev + 1
        );
        setTipVisible(true);
      }, 400);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  /* Search Logic */

  const handleSearch = async (customPlate?: string) => {
    const searchPlate = customPlate ?? plate;

    if (!searchPlate || searchPlate.trim() === "") return;

    try {
      setLoading(true);
      setError("");
      setVehicle(null);

      const res = await fetch(`/api/vehicle/${searchPlate}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Vehicle not found");
      }

      setVehicle(data);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  /* Auto search if redirected with plate */

  useEffect(() => {
    const plateFromUrl = searchParams.get("plate");

    if (typeof plateFromUrl === "string" && plateFromUrl.length > 0) {
      setPlate(plateFromUrl);
      handleSearch(plateFromUrl);
    }
  }, [searchParams]);

  /* Risk score animation */

  useEffect(() => {
    if (!vehicle) return;

    let start = 0;
    const end = vehicle.riskScore;
    const duration = 500;
    const increment = end / (duration / 16);

    const counter = setInterval(() => {
      start += increment;

      if (start >= end) {
        setDisplayScore(end);
        clearInterval(counter);
      } else {
        setDisplayScore(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(counter);
  }, [vehicle]);

  const getBadgeColor = (level: string) => {
    if (level === "GREEN") return "bg-green-600";
    if (level === "YELLOW") return "bg-yellow-500 text-black";
    return "bg-red-600";
  };

  const getSeverityColor = (severity: string) => {
    if (severity === "HIGH") return "bg-red-600";
    if (severity === "MEDIUM") return "bg-yellow-500 text-black";
    return "bg-green-600";
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-gray-900 to-black text-white flex items-center justify-center px-6 py-20">
      <div className="w-full max-w-3xl space-y-12">

        {/* Header */}

        <div className="text-center space-y-3">
          <h1 className="text-5xl font-bold tracking-tight">
            Vehicle Safety Lookup
          </h1>
          <p className="text-gray-400">
            Check public safety intelligence for any vehicle number plate.
          </p>
        </div>

        {/* Search Form */}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch();
          }}
          className="flex gap-3"
        >
          <input
            value={plate}
            onChange={(e) => setPlate(e.target.value)}
            placeholder="Enter Vehicle Number (e.g. GJ01AB1234)"
            className="flex-1 px-4 py-3 rounded-lg bg-white text-black focus:outline-none focus:ring-2 focus:ring-red-500"
          />

          <button
            disabled={loading}
            className="min-w-[120px] px-6 py-3 rounded-lg font-semibold bg-green-600 hover:bg-red-700 transition flex items-center justify-center"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              "Search"
            )}
          </button>
        </form>

        {/* Safety Tip */}

        <div
          className={`bg-blue-900/30 border border-blue-700 p-3 rounded-lg text-center transition-opacity duration-400 ${tipVisible ? "opacity-100" : "opacity-0"
            }`}
        >
          💡 Safety Tip: {safetyTips[currentTipIndex]}
        </div>

        {/* Error */}

        {error && (
          <div className="bg-red-900/40 border border-red-700 p-3 rounded-lg text-center">
            {error}
          </div>
        )}

        {/* Vehicle Result */}

        {vehicle && (
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl shadow-2xl space-y-6">

            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold tracking-wide">
                {vehicle.plateNumber}
              </h2>

              <span
                className={`px-4 py-1 rounded-full text-sm font-bold ${getBadgeColor(vehicle.safetyLevel)}`}
              >
                {vehicle.safetyLevel}
              </span>
            </div>

            {/* Risk Score */}

            <div className="space-y-2">
              <p className="text-gray-400 text-sm">Risk Score</p>

              <div className="flex items-center gap-4">
                <span className="text-6xl font-extrabold">
                  {displayScore}
                </span>

                <div className="flex-1 h-3 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-700 ${vehicle.safetyLevel === "GREEN"
                      ? "bg-green-500"
                      : vehicle.safetyLevel === "YELLOW"
                        ? "bg-yellow-500"
                        : "bg-red-500"
                      }`}
                    style={{
                      width: `${Math.min(vehicle.riskScore, 100)}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            <p className="text-gray-400">
              Total Reports: {vehicle.reports.length}
            </p>

            {/* Reports */}

            <div>
              <h3 className="text-lg font-semibold mb-4">
                Recent Reports
              </h3>

              {vehicle.reports.length === 0 && (
                <p className="text-gray-500">
                  No reports available for this vehicle.
                </p>
              )}

              <div className="space-y-4">
                {vehicle.reports.map((report) => (
                  <div
                    key={report.id}
                    className="bg-gray-900/70 border border-gray-700 p-4 rounded-xl hover:border-gray-500 transition"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-sm tracking-wide">
                        {report.category.replaceAll("_", " ")}
                      </span>

                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${getSeverityColor(
                          report.severity
                        )}`}
                      >
                        {report.severity}
                      </span>
                    </div>

                    {report.description && (
                      <p className="text-gray-300 text-sm">
                        {report.description}
                      </p>
                    )}

                    <p className="text-xs text-gray-500">
                      {new Date(report.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </main>
  );
}