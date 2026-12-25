
# PostgreSQL Backup and Recovery Runbook

## 1. Project Overview

This project implements a backup and recovery process for a disposable PostgreSQL database using Node.js and PostgreSQL utilities.

The backup process uses pg_dump with custom format (-Fc), while recovery is performed using pg_restore.

## 2. Environment Requirements

- PostgreSQL 18
- Node.js
- npm
- PostgreSQL command-line tools (pg_dump and pg_restore)

## 3. Configuration

Database connection settings are stored in the .env file.

Sensitive credentials must never be committed to version control.

## 4. Creating a Backup

Run:

npm run backup

The script creates a timestamped custom-format backup inside the backups directory.

## 5. Restoring a Backup

Run:

npm run restore

The script selects the latest available backup and restores it into the backup_test database.

Warning: The restore process cleans existing objects in the test database.

Never point this recovery script at a production database.

## 6. Validating Recovery

Run:

npm run validate

The script checks:

- Users table record count.
- Products table record count.
- Database connectivity through a smoke query.

## 7. Backup Retention

Run:

npm run cleanup

Backup files older than 7 days are removed automatically.

## 8. Recovery Metrics

- RTO: Measured using the time taken by the restore process.
- RPO: Estimated using the age of the latest backup.

## 9. Logs

Operation results are recorded in:

logs/backup.log

The log includes backup, restore, and validation events.

## 10. Limitations

- Backups are stored locally on the same machine.
- No off-site backup storage is configured.
- No continuous WAL archiving or Point-in-Time Recovery is implemented.
- No high-availability or automatic failover system is configured.
- The solution is intended for testing and educational purposes, not production disaster recovery.
