import { NextResponse } from "next/server";
import { createReport } from "@/lib/reports";
import { Severity, ReportCategory } from "@prisma/client";

export async function POST(req: Request) {
    try {
        const body = await req.json();

        const { plateNumber, severity, category, description } = body;

        if (!plateNumber || !severity || !category) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        const report = await createReport({
            vehiclePlate: plateNumber,
            severity: severity as Severity,
            category: category as ReportCategory,
            description,
            deviceFingerprint: "web-user",
        });

        return NextResponse.json({ success: true, report });
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { error: "Failed to create report" },
            { status: 500 }
        );
    }
}
