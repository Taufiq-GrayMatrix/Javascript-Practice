import { describe, it, expect } from "vitest";
import  request  from "supertest";
import app from "./app.js";

describe("User API",()=>{
    it("GET /users/1 return 200 and the user", async()=>{
        const res = await request(app).get("/users/1");
        expect(res.status).toBe(200);
        expect(res.body).toEqual({ id:1, name: "Taufiq" });
    });

    it("GET /users/99 returns 404", async () => {
        const res=await request(app).get("/users/99");
        expect(res.status).toBe(404);
        expect(res.body.message).toBe("User not found");
    });

    it("POST /users return 201 and the new user", async ()=>{
        const res=await request(app).post("/users").send({ name: "Sara" });
        expect(res.status).toBe(201);
        expect(res.body.name).toBe("Sara");
    });
});