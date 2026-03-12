import { prisma } from "@/lib/db";
import { Report, ReportCategory, Severity } from "@prisma/client";
import { findOrCreateVehicle } from "@/lib/vehicles";

export interface CreateReportInput {
    vehiclePlate: string;
    severity: Severity;
    category: ReportCategory;
    description?: string;
    deviceFingerprint: string;
}

/**
 * Creates a new report for a vehicle.
 * @param input The report details.
 * @returns The created Report object.
 */
export async function createReport(input: CreateReportInput): Promise<Report> {
    const { vehiclePlate, severity, category, description, deviceFingerprint } = input;

    return await prisma.$transaction(async (tx) => {

        // 1. Find or create vehicle
        const vehicle = await findOrCreateVehicle(vehiclePlate);
        const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);

        const recentReport = await tx.report.findFirst({
            where: {
                vehicleId: vehicle.id,
                deviceFingerprint: deviceFingerprint,
                createdAt: {
                    gte: fiveMinutesAgo
                }
            }
        });

        if (recentReport) {
            throw new Error(
                "You have already submitted a report for this vehicle recently. Please wait before submitting again."
            );
        }

        // 2. Create report
        const report = await tx.report.create({
            data: {
                vehicleId: vehicle.id,
                severity,
                category,
                description,
                deviceFingerprint,
            },
        });

        // 3. Calculate risk increment
        let riskIncrement = 0;

        if (severity === "LOW") riskIncrement = 2;
        if (severity === "MEDIUM") riskIncrement = 5;
        if (severity === "HIGH") riskIncrement = 12;

        const newRiskScore = vehicle.riskScore + riskIncrement;

        // 4. Determine safety level
        let newSafetyLevel: "GREEN" | "YELLOW" | "RED" = "GREEN";

        if (newRiskScore >= 25) newSafetyLevel = "RED";
        else if (newRiskScore >= 10) newSafetyLevel = "YELLOW";

        // 5. Update vehicle ONCE
        await tx.vehicle.update({
            where: { id: vehicle.id },
            data: {
                riskScore: newRiskScore,
                safetyLevel: newSafetyLevel,
                reportCount: {
                    increment: 1,
                },
            },
        });

        return report;
    });
}


