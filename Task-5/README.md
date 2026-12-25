# PostgreSQL Backup and Recovery Validation

## Project Overview
This project implements an automated backup and recovery workflow for a disposable PostgreSQL database using Node.js and PostgreSQL utilities.

It demonstrates how to:
- Create custom-format database backups using `pg_dump`.
- Restore backups using `pg_restore`.
- Validate recovered data.
- Simulate data loss and test recovery.
- Measure RTO and estimate RPO.
- Apply a 7-day backup retention policy.
- Record operations and errors in log files.

## Technologies Used
- PostgreSQL 18
- Node.js
- JavaScript
- pg (node-postgres)
- dotenv
- pg_dump
- pg_restore

## Project Structure
- `scripts/`: Backup, restore, validation, logging, RPO measurement, and cleanup scripts.
- `backups/`: Generated database backup files.
- `logs/`: Operation logs.
- `docs/`: Recovery runbook.
- `.env`: Local database configuration (not committed).

## Setup
1. Install Node.js and PostgreSQL.
2. Install dependencies:

   `npm install`

3. Configure database connection settings in `.env`.
4. Create the source database and test database.
5. Run the required scripts using npm commands.

## Available Commands

| Command | Description |
|---|---|
| `npm run backup` | Create a database backup |
| `npm run restore` | Restore the latest backup into the test database |
| `npm run validate` | Validate recovered data |
| `npm run rpo` | Estimate the latest backup age |
| `npm run cleanup` | Delete backups older than 7 days |

## Recovery Testing
A sample user record was deleted from the source database to simulate data loss. The previous backup was then restored into the separate test database.

The recovered database was checked for expected user and product records, including the deleted user, and a smoke query was executed.

## Recovery Metrics
- **RTO:** 172 ms in the recorded restore test.
- **RPO:** Estimated from the age of the latest backup.

These are local test measurements and may vary across environments.

## Security
- Database credentials are stored in `.env`.
- `.env`, `node_modules/`, backup files, and logs are excluded through `.gitignore`.

## Limitations
This is an educational local recovery implementation. It does not provide off-site backups, WAL archiving, Point-in-Time Recovery, high availability, or production disaster recovery guarantees.

For operational recovery procedures, refer to `docs/RUNBOOK.md`.