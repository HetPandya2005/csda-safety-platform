import { Severity } from "@prisma/client";

const INITIAL_SCORE = 50.0;
const MAX_SCORE = 100.0;
const MIN_SCORE = 0.0;

const SEVERITY_DEDUCTIONS: Record<Severity, number> = {
    LOW: 2.0,
    MEDIUM: 5.0,
    HIGH: 10.0,
};

/**
 * Calculates the new safety score for a vehicle.
 * @param currentScore The current safety score of the vehicle.
 * @param severity The severity of the new report.
 * @param reporterTrust The trust score of the reporter (0.0 to 1.0).
 * @returns The new safety score.
 */
export function calculateNewSafetyScore(
    currentScore: number,
    severity: Severity,
    reporterTrust: number
): number {
    const baseDeduction = SEVERITY_DEDUCTIONS[severity];

    // Weighted deduction: heavier impact if reporter is trusted.
    // If trust is low (e.g. 0.1), deduction is small.
    // We strictly enforce 0 <= trust <= 1.0 upstream, but clamp here just in case.
    const trust = Math.max(0, Math.min(1, reporterTrust));

    const deduction = baseDeduction * trust;

    const newScore = currentScore - deduction;

    return Math.max(MIN_SCORE, Math.min(MAX_SCORE, newScore));
}

export function getSafetyLevel(score: number): "GREEN" | "YELLOW" | "RED" {
    if (score >= 80) return "GREEN";
    if (score >= 40) return "YELLOW";
    return "RED";
}
