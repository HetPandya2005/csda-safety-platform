import { prisma } from "@/lib/db";
import { normalizePlate } from "@/lib/normalization";
import { Vehicle, SafetyLevel } from "@prisma/client";

/**
 * Finds a vehicle by its normalized plate or creates a new one with default risk score.
 * @param rawPlate The raw input plate string (e.g. " abc-123 ").
 * @returns The Vehicle object.
 */
export async function findOrCreateVehicle(rawPlate: string): Promise<Vehicle> {
    const normalizedPlate = normalizePlate(rawPlate);

    const vehicle = await prisma.vehicle.findUnique({
        where: { plateNumber: normalizedPlate },
    });

    if (vehicle) {
        return vehicle;
    }

    // Create new vehicle with default risk score (0.0) and safety level (GREEN)
    return prisma.vehicle.create({
        data: {
            plateNumber: normalizedPlate,
            riskScore: 0.0,
            safetyLevel: SafetyLevel.GREEN,
            reportCount: 0,
        },
    });
}
