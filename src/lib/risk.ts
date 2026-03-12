import { Severity } from "@prisma/client";

const INITIAL_RISK = 0.0;
const MAX_RISK = 100.0;
const MIN_RISK = 0.0;

const SEVERITY_RISK_ADDITION: Record<Severity, number> = {
    LOW: 5.0,
    MEDIUM: 15.0,
    HIGH: 30.0,
};

/**
 * Calculates the new risk score for a vehicle.
 * @param currentRisk The current risk score of the vehicle.
 * @param severity The severity of the new report.
 * @param reporterTrust The trust score of the reporter (0.0 to 1.0).
 * @returns The new risk score.
 */
export function calculateNewRiskScore(
    currentRisk: number,
    severity: Severity,
    reporterTrust: number
): number {
    const baseAddition = SEVERITY_RISK_ADDITION[severity];

    // Weighted addition: heavier impact if reporter is trusted.
    // We strictly enforce 0 <= trust <= 1.0 upstream, but clamp here just in case.
    const trust = Math.max(0, Math.min(1, reporterTrust));

    const addition = baseAddition * trust;

    const newRisk = currentRisk + addition;

    return Math.max(MIN_RISK, Math.min(MAX_RISK, newRisk));
}

export function getSafetyLevel(riskScore: number): "GREEN" | "YELLOW" | "RED" {
    if (riskScore <= 20) return "GREEN";
    if (riskScore <= 60) return "YELLOW";
    return "RED";
}
