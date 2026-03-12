import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { normalizePlate } from "@/lib/normalization";

export async function GET(
    request: Request,
    context: { params: Promise<{ plate: string }> }
) {
    try {
        const { plate } = await context.params;

        const normalizedPlate = normalizePlate(plate);

        const vehicle = await prisma.vehicle.findUnique({
            where: { plateNumber: normalizedPlate },
            include: {
                reports: {
                    orderBy: { createdAt: "desc" },
                },
            },
        });

        if (!vehicle) {
            return NextResponse.json(
                { message: "Vehicle not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(vehicle);
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
