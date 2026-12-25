require("dotenv").config();

const fs = require("fs");
const path = require("path");

const backupDir = path.resolve(process.env.BACKUP_DIR);
const retentionDays = 7;

function cleanupBackups() {
    const now = Date.now();
    const maxAge = retentionDays * 24 * 60 * 60 * 1000;

    const backupFiles = fs.readdirSync(backupDir)
        .filter(file => file.endsWith(".dump"));

    for (const file of backupFiles) {
        const filePath = path.join(backupDir, file);
        const fileAge = now - fs.statSync(filePath).mtimeMs;

        if (fileAge > maxAge) {
            fs.unlinkSync(filePath);
            console.log("Deleted old backup:", file);
        }
    }

    console.log(`Backup cleanup completed. Retention: ${retentionDays} days.`);
}

cleanupBackups();