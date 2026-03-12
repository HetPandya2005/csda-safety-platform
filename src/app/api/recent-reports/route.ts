import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const reports = await prisma.report.findMany({
            orderBy: {
                createdAt: "desc"
            },
            take: 10,
            include: {
                vehicle: true
            }
        });
        return NextResponse.json(reports);
    } catch (error) {
        console.error("RECENT REPORT ERROR:", error);
        return NextResponse.json(
            { error: "Failed to fetch recent reports" },
            { status: 500 }
        );
    }
}