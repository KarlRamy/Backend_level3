require("dotenv").config();

const fs = require("fs");
const path = require("path");

const backupDir = path.resolve(process.env.BACKUP_DIR);

const backupFiles = fs.readdirSync(backupDir)
    .filter(file => file.endsWith(".dump"))
    .map(file => ({
        name: file,
        time: fs.statSync(path.join(backupDir, file)).mtimeMs
    }))
    .sort((a, b) => b.time - a.time);

if (backupFiles.length === 0) {
    console.error("No backup files found!");
    process.exitCode = 1;
} else {
    const latestBackup = backupFiles[0];

    const backupTime = latestBackup.time;
    const failureTime = Date.now();

    const rpo = failureTime - backupTime;

    console.log("Latest Backup:", latestBackup.name);
    console.log("Backup Age:", (rpo / 1000).toFixed(2), "seconds");
    console.log("Estimated RPO:", (rpo / 60000).toFixed(2), "minutes");
}