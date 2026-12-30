import { describe, it, expect } from "vitest";
//Supertest to send HTTP requests to our Express application during testing.
const request = require("supertest");
const app= require("./app");

describe("Health API",()=>{
    it("should return 200 and API working message", async()=>{
        const response = await request(app).get("/health");
        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            message:"API is working",
        });
    });
});