
require("dotenv").config();

const { Client } = require("pg");

const client = new Client({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

async function testConnection() {
    try {
        await client.connect();

        console.log("Connected to PostgreSQL successfully!");

        const result = await client.query(
            "SELECT current_database() AS database_name"
        );

        console.log("Database:", result.rows[0].database_name);

    } catch (error) {
        console.error("Connection failed:", error.message);

    } finally {
        await client.end();
    }
}

testConnection();
