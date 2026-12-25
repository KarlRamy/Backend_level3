require("dotenv").config();

const fs = require("fs");
const path = require("path");

const logDir = path.resolve(process.env.LOG_DIR);
const logFile = path.join(logDir, "backup.log");

function log(message) {
    if (!fs.existsSync(logDir)) {
        fs.mkdirSync(logDir, { recursive: true });
    }

    const timestamp = new Date().toISOString();

    const logMessage = `${timestamp} | ${message}`;

    console.log(logMessage);

    fs.appendFileSync(logFile, logMessage + "\n");
}

module.exports = log;