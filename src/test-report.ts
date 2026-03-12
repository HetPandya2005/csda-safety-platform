console.log("FILE EXECUTING");

import { createReport } from "./lib/reports";

async function test() {
    console.log("Starting test...");

    const result = await createReport({
        vehiclePlate: "GJ01AB1234",
        severity: "MEDIUM",
        category: "UNSAFE_DRIVING",
        description: "Test report",
        deviceFingerprint: "device-123"
    });

    console.log("Report created:", result);
}

test()
    .then(() => {
        console.log("Finished test");
        process.exit(0);
    })
    .catch((err) => {
        console.error("Error occurred:", err);
        process.exit(1);
    });
