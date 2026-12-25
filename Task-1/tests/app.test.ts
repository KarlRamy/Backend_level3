import request from "supertest";
import app from "../src/app";

describe("API tests", () => {
    it("should return health issues", async() => {
        const response = await request(app).get("/health");

        expect(response.status).toBe(200);


        expect(response.body).toEqual({
            status: "ok"
        });
    });

    it("should return API message", async() => {
        const response = await request(app).get("/api");

        expect(response.status).toBe(200);

        expect(response.body).toEqual({
            message: "API is working"
        });
    })

    it("should reject requests with invalid API", async() => {
        const response = await request(app).get("/api/protected").set("x-api-key", "wrong-key");

        expect(response.status).toBe(401);

        expect(response.body).toEqual({
            message: "Unauthorized"
        })
    })

    it("should allow request with valid API key", async() => {
        const response = await request(app).get("/api/protected").set("x-api-key", "secret123");

        expect(response.status).toBe(200);

        expect(response.body).toEqual({
            message: "Access granted"
        })
    })

    it("should fail CI test", () => {
    expect(1).toBe(2);
});
})