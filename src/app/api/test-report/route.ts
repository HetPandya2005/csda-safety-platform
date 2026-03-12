import { NextResponse } from "next/server";
import { createReport } from "@/lib/reports";

export async function POST(req: Request) {
    try {
        const body = await req.json();

        const report = await createReport(body);

        return NextResponse.json(report);
    } catch (error: any) {
        console.error("REPORT ERROR:", error);

        return NextResponse.json(
            { error: error.message || "Internal Server Error" },
            { status: 500 }
        );
    }
}
