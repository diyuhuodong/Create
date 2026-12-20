import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { auditBuild, assertAudit, auditMarkdown } from "./parity-artifact-audit.mjs";
import { verifyPackArchive } from "./parity-archive-audit.mjs";

export async function runParityArtifactAudit(bedrockRoot, { strict = false } = {}) {
    const baseline = JSON.parse(await readFile(resolve(bedrockRoot, "data/parity-known-conversions.json"), "utf8"));
    const report = await auditBuild({ bedrockRoot, baseline });
    const reports = resolve(bedrockRoot, "build/reports");
    await mkdir(reports, { recursive: true });
    await writeFile(resolve(reports, "parity-artifact-audit.json"), `${JSON.stringify(report, null, 2)}\n`);
    await writeFile(resolve(reports, "parity-artifact-audit.md"), auditMarkdown(report));
    assertAudit(report, { strict });
    return report;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const report = await runParityArtifactAudit(resolve(dirname(fileURLToPath(import.meta.url)), ".."), { strict: process.argv.includes("--strict") });
    console.log(JSON.stringify(report.summary));
    const archiveIndex = process.argv.indexOf("--archive");
    if (archiveIndex >= 0) {
        const argument = process.argv[archiveIndex + 1];
        if (!argument || argument.startsWith("--")) throw new Error("--archive requires an existing .mcaddon path");
        const verification = await verifyPackArchive({ archive: resolve(argument), inventories: report.inventories });
        const output = resolve(dirname(fileURLToPath(import.meta.url)), "../build/reports/parity-archive-audit.json");
        await writeFile(output, `${JSON.stringify(verification, null, 2)}\n`);
        console.log(JSON.stringify(verification));
        if (verification.problems.length) throw new Error("Archive does not match audited build");
    }
}
