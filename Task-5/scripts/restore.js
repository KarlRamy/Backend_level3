
require("dotenv").config();

const { spawn } = require("child_process");
const path = require("path");
const fs = require("fs");
const log = require("./logger");

const pgRestore = "C:\\Program Files\\PostgreSQL\\18\\bin\\pg_restore.exe";
const backupDir = path.resolve(process.env.BACKUP_DIR);

function restoreBackup() {
    try {
        const backupFiles = fs.readdirSync(backupDir)
            .filter(file => file.endsWith(".dump"))
            .map(file => ({
                name: file,
                time: fs.statSync(path.join(backupDir, file)).mtimeMs
            }))
            .sort((a, b) => b.time - a.time);

        if (backupFiles.length === 0) {
            log("RESTORE FAILED | No backup files found");
            process.exitCode = 1;
            return;
        }

        const latestBackup = path.join(backupDir, backupFiles[0].name);

        log(`RESTORE STARTED | File: ${latestBackup}`);

        const restoreStartTime = Date.now();

        const args = [
            "-h", process.env.DB_HOST,
            "-p", process.env.DB_PORT,
            "-U", process.env.DB_USER,
            "-d", process.env.TEST_DB_NAME,
            "--no-owner",
            "--exit-on-error",
            "--clean",
            "--if-exists",
            latestBackup
        ];

        const child = spawn(pgRestore, args, {
            env: {
                ...process.env,
                PGPASSWORD: process.env.DB_PASSWORD
            }
        });

        child.stderr.on("data", data => {
            console.error(data.toString());
        });

        child.on("error", error => {
            log(`RESTORE ERROR | ${error.message}`);
            process.exitCode = 1;
        });

        child.on("close", code => {
            const restoreDuration = Date.now() - restoreStartTime;

            if (code === 0) {
                log(`RESTORE SUCCESS | RTO: ${restoreDuration} ms`);
                console.log("Restore completed successfully!");
                console.log("RTO:", restoreDuration, "ms");
            } else {
                log(`RESTORE FAILED | Exit code: ${code} | Duration: ${restoreDuration} ms`);
                process.exitCode = 1;
            }
        });

    } catch (error) {
        log(`RESTORE ERROR | ${error.message}`);
        process.exitCode = 1;
    }
}

restoreBackup();
