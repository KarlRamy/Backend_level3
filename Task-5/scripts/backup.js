require("dotenv").config();

const { spawn } = require("child_process");
const path = require("path");
const fs = require("fs");
const log = require("./logger");

const backupDir = path.resolve(process.env.BACKUP_DIR);
const pgDump = "C:\\Program Files\\PostgreSQL\\18\\bin\\pg_dump.exe";

async function createBackup() {
    try {
        if (!fs.existsSync(backupDir)) {
            fs.mkdirSync(backupDir, { recursive: true });
        }

        const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
        const backupFile = path.join(
            backupDir,
            `backup_${timestamp}.dump`
        );

        log("BACKUP STARTED");

        const args = [
            "-h", process.env.DB_HOST,
            "-p", process.env.DB_PORT,
            "-U", process.env.DB_USER,
            "-d", process.env.DB_NAME,
            "-F", "c",
            "-f", backupFile
        ];

        const child = spawn(pgDump, args, {
            env: {
                ...process.env,
                PGPASSWORD: process.env.DB_PASSWORD
            }
        });

        child.stderr.on("data", (data) => {
            console.error(data.toString());
        });

        child.on("error", (error) => {
            log(`BACKUP ERROR | ${error.message}`);
            process.exitCode = 1;
        });

        child.on("close", (code) => {
            if (code === 0) {
                log(`BACKUP SUCCESS | File: ${backupFile}`);
            } else {
                log(`BACKUP FAILED | Exit code: ${code}`);
                process.exitCode = 1;
            }
        });

    } catch (error) {
        log(`BACKUP ERROR | ${error.message}`);
        process.exitCode = 1;
    }
}

createBackup();

