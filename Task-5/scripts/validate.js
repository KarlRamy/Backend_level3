
require("dotenv").config();

const { Client } = require("pg");
const log = require("./logger");

async function validateRecovery() {
    const client = new Client({
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.TEST_DB_NAME
    });

    try {
        await client.connect();

        const users = await client.query(
            "SELECT COUNT(*) FROM users"
        );

        const products = await client.query(
            "SELECT COUNT(*) FROM products"
        );

        const recoveredUser = await client.query(
            "SELECT * FROM users WHERE email = $1",
            ["ahmed@gmail.com"]
        );

        const smokeTest = await client.query("SELECT 1");

        const usersCount = Number(users.rows[0].count);
        const productsCount = Number(products.rows[0].count);

        console.log("Recovered Database:", process.env.TEST_DB_NAME);
        console.log("Users:", usersCount);
        console.log("Products:", productsCount);
        console.log("Ahmed's record recovered:", recoveredUser.rowCount > 0);
        console.log("Smoke Test:", smokeTest.rows[0]["?column?"] === 1 ? "PASSED" : "FAILED");

        if (
            usersCount === 3 &&
            productsCount === 5 &&
            recoveredUser.rowCount > 0
        ) {
            log("RECOVERY VALIDATION SUCCESS");
            console.log("\nRecovery Validation: PASSED");
        } else {
            log("RECOVERY VALIDATION FAILED");
            console.log("\nRecovery Validation: FAILED");
            process.exitCode = 1;
        }

    } catch (error) {
        log(`VALIDATION ERROR | ${error.message}`);
        console.error(error.message);
        process.exitCode = 1;
    } finally {
        await client.end();
    }
}

validateRecovery();
